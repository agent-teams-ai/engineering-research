# Research continuation V — delegation boundaries, collective failures and evidence quality (2026-12-13)

**Non-normative research, not an accepted ADR or a production implementation proposal.** Follow-up to [IV-A](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7677995365) and [IV-B](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7678022952). This pass compares native and product delegation, collective coordination, shared resource contention, independent evidence and actual durable execution semantics. Rechecked Orchestrator PR #176 at `e0019cbd511537deea1a516fc84593ce7a5bf1e8`, OCR #15 and Task Verification #2, current primary documentation and the exact Claude teaching-harness source. Executed three deterministic, local, standard-library research models on synthetic data. No real model calls, production code, Runtime changes, external effects, product E2E or new decisions.

## 1. Newly relevant evidence and critical interpretation

The evidence below is deliberately separated by type. Product documentation describes a claimed capability; source inspection describes a particular revision; controlled study results describe that study's population; none qualifies our provider, product or deployment.

| Evidence | Observation | Architectural implication, to investigate |
| --- | --- | --- |
| [Anthropic, The political economy of multi-agent governance, Dec 9 2026](https://www.anthropic.com/research/multi-agent-governance) | Internal agents depleted shared limits, made overlapping changes, accumulated rules and propagated erroneous conclusions. Controlled interventions sometimes helped; peer incentives were not reliably sufficient. | Explicit resource ownership, scoped responsibility, versioned constraints and evidence provenance matter even if individual models improve. Do not replicate human organizational bureaucracy. |
| [Anthropic, Patterns and problems in emerging multiagent systems, Aug 13 2026](https://www.anthropic.com/research/multiagent-systems) | Distinguishes bounded subagent tool invocations from harder long-lived peer coordination. | Native helpers and durable product participants must not collapse into one identity/lifecycle. |
| [Google Research, Towards a science of scaling agent systems](https://www.research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/) and [paper](https://arxiv.org/abs/2512.08296) | 180 configurations in four benchmarks; coordination helped decomposable work but could hurt sequential tasks. | Compare one strong executor, native delegation and product collaboration at comparable budgets. No universal coordinator mandate or transferable performance multiplier. |
| [Anthropic, multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system) | Parallel research benefited from separate context windows, but coordination/cost grew; independent artifact references and version-aware deployments were useful. | Measure actual artifact fidelity and total cost; don't force all content through a coordinator or kill in-flight work on a policy upgrade. |
| [Google, Budget-Aware Tool Use Enables Effective Agent Scaling](https://research.google/pubs/cost-effective-agent-test-time-scaling/) | Search experiments include tool costs as well as tokens when comparing sequential and parallel test-time compute. | Token budget alone is an incomplete measure. Compare real authorized downstream resource use and evidence quality. |
| [Cemri et al., Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657) | Identified specification, inter-agent alignment and verification/termination failure categories on studied frameworks. | A clear role prompt is not a sufficient correctness mechanism. |
| [HORIZON: The Long-Horizon Task Mirage?](https://arxiv.org/abs/2604.11978) | Cross-domain trajectories investigate degradation over extended dependent sequences. | Stratify comparisons by actual dependency length and recovery burden, not just token count or wall time. |
| [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) | Distinguishes at least one successful trial from repeatable success, and recommends evaluating actual outcome and calibrating graders. | A retry-until-success metric is not a reliability promise. Separate control invariants, outcome quality and coverage. |

The December 9 study is especially pertinent: the measured internal GitHub resource incident and experimentally observed information cascades are examples of system-level failure, not simply a weak individual model. Do not adopt its specific rules as product policy. Its quota experiment had a known stylized workload; a fixed quota can also waste idle capacity. Its evidence-only communication intervention improved some configurations, not every model. Our conclusion is to test scoped mechanisms rather than add universal rules or a complex incentive economy. Do not build an economic reputation system, hierarchy or voting protocol merely because these are familiar from human institutions.

## 2. Correct a possible category error: three different kinds of delegation

The existing [OD-047](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-047-team-coordination-model.md) is resolved by ADR-0101, not another open decision to select a permanent supervisor. The coordinator is optional and an ordinary participant. [OD-048](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-048-mixed-human-and-ai-team-participation.md) retains tactical questions for accepted equal human/AI executor policy. A Task may have multiple equal executors; assignment is not permission, a private provider task, mandatory approval or all-executor quorum. Human manual work must not require Runtime or a fake heartbeat.

| Type | Purpose and existing ownership | Required distinction |
| --- | --- | --- |
| Native helper inside an admitted execution | Provider/harness technical mechanics behind qualified AR; a bounded question or internal investigation | May use a fresh context, return a result and remain/reopen within native session mechanics. Not automatically a new persistent Agent, Team member, product Work, independent approval or Run. |
| Product Work delegation/assignment | Work Coordination owns assignment/dependencies; Run owns AI placement/occupancy, communication owner delivers; current grants checked by owners | Independent product obligation with real user-visible custody and applicable completion policy. Can involve human or AI executor; may exist outside any Run. Not a provider child hierarchy. |
| Independent requirements assessment | Selected provider executes an investigation through existing qualified custody; Work owns gate applicability | Assessment result is a fact/proposal, not a second executor, vote or terminal authority. Independent evidence may require different context and source access, not necessarily a child Run. |
| Remote peer/task collaboration | Actual supported protocol behind existing qualified ports/ACL, with owned operation identity and result reconciliation | Remote acceptance, remote protocol completion, local admitted evidence and product completion are distinct. Exact delegation cancellation and authorization remain current owner questions. |

Do not require all these capabilities in first slice. Internal native subagents can reduce cognitive and context overhead without materializing new product Work. Conversely, use ordinary Work when there is a genuine independent user-facing obligation, different accountable executor, durable dependency or separate authorized outcome; do not hide it in opaque provider tasks. Shared work does not necessarily need artificial subtasks; use the accepted joint executor semantics. Do not infer new recursive organizational relationships, persistent agent copies or one-agent-per-step.

### 2.1 Native capability counterevidence to rebuilding all collaboration

- [OpenCode v2.3.0 release note, Nov 13 2026](https://opencode.ai/changelog/v2.3.0) and [current tools documentation](https://opencode.ai/docs/tools) describe asynchronous child sessions: initial response with session identity, reports on idle, later work in the same child. Thus an idle report is not necessarily lifetime completion. [Agent documentation](https://opencode.ai/docs/agents) distinguishes parent launch authorization and child configured permissions. Check actual provider version, scope, technical custody and limits; current v2 documentation does not qualify the pinned Runtime v1 implementation or authorize resuming paused Runtime work.
- [LangChain Deep Agents v0.5](https://www.langchain.com/blog/deep-agents-v0-5) and [async subagent reference](https://reference.langchain.com/python/deepagents/deepagents) describe persisted task references and a provider/server-dependent mechanism that notifies a parent and can start a new run when a child completes. Its internal wake is another reason to compare exact native continuation ownership. Do not add an Orchestrator wake for the same cause solely because we observed the native event. Actual reconnect, delivery, cancellation and idle behavior must be verified in the chosen profile; SDK docs are not our evidence.
- [OpenAI Responses multi-agent guide](https://developers.openai.com/api/docs/guides/responses-multi-agent) describes separate message, follow-up and wait actions, plus an active descendant concurrency limit across the tree. A limit on active descendants is not a bound on lifetime number of tasks, accumulated cost or recursive fanout. Do not equate hosted provider agents or API tools with our persistent Agents and their product grants. Reuse an eligible native primitive instead of building a second parent process graph.
- [Microsoft Agent Framework workflows](https://learn.microsoft.com/en-us/agent-framework/journey/workflows) distinguishes model-driven delegation from explicit process ordering; [Durable Task extension](https://learn.microsoft.com/en-us/azure/durable-task/sdks/durable-agents-microsoft-agent-framework) warns that durable checkpoints do not make external tool writes transactional. This corroborates our selected boundary rather than reopening the Temporal decision.
- [A2A latest specification](https://a2a-protocol.org/latest/specification/) separates task creation, state observation, streaming/subscription and push delivery. Notification retries/expiry and remote task results still require application-level effect and evidence reconciliation; an older [v0.2.4 specification](https://a2a-protocol.org/v0.2.4/specification/) separately enumerates unknown/interrupted states. Do not conflate versions, infer non-execution from unknown or treat a remote completed Task as our Work completion. The protocol remains an adapter boundary; exact capabilities and version selection remain with their existing owners.

None of these source claims imply an implemented Orchestrator/AR feature. Investigate exactly one qualified execution profile before generalizing. Native delegation can be efficient yet inappropriate for independently revocable long-lived product assignments. Explicit product collaboration can supply accountability yet impose overhead if all we need is one isolated reading question. The research goal is to find the smallest correct boundary for each use case, not to choose one framework for all cases.

## 3. Completion with asynchronous delegation: do not use a blanket join

The question is not simply whether the parent and all of its children have stopped. Work completion uses the selected typed completion plan on an immutable candidate, as ADR-0072 already specifies. Separate required evidence, hard Work dependencies, any explicitly required technical/effect settlement, optional assistance and separately owned cleanup. A parent turn may finish while a child is active; an idle child can have produced insufficient evidence. Equally, a useful optional independent activity does not necessarily justify blocking a valid product completion. A blanket wait-all would introduce a new completion policy and contradict scoped semantics.

Important caveat: optional activity cannot be used as an excuse to ignore active writes that invalidate an evaluated candidate, required effects, current authorization or outstanding cancellation obligations. Work terminal state and technical cleanup may differ under OD-013/ADR-0066; effect owners continue reconciliation even when the chosen Work plan does not require it before finalization. No orphaned effects or automatic release of occupancy from an idle projection. Preserve explicitly authorized independent obligations; cancellation or completion of one does not blindly cancel or authorize another.

### 3.1 Compare concrete cases

| Case | Incorrect shortcut | Required qualification question |
| --- | --- | --- |
| Native parent reports success while required child's proof is missing | Complete parent on native status | Does selected Work gate still correctly remain unresolved? |
| Child returns an idle report; later evidence changes | Treat all native child work as terminal | Exact report/candidate, native lifecycle and current admissibility distinguished |
| Required Work dependency completes but result arrives for superseded candidate | Count any child result as success | Current plan/revision and applicability before finalization |
| Optional read-only assistance remains active, all actual required gates satisfied | Hold Work until all sessions quiet | Work applies selected gates, no artificial global join; independent custody preserved |
| A selected gate requires effect settlement; remote outcome unknown | Treat native success/timeout as settled | Real owner evidence required; retain uncertainty |
| Optional activity becomes material to the user's promise | Implicitly change dependency/approval | Current authorized completion basis and explicit revision, no silent change |
| Two product executors work jointly on one Task | Require both to vote "done" | Existing equal assignment and selected completion policy, not mandatory quorum |
| Parent cancelled while related remote/native helper has pending effect | Infer stop of entire subtree | Selected scoped stop, actual technical effect/closure evidence and reconciliation |

No new required dependency graph, workflow DSL or universal join manager is selected. Work's hard dependency semantics, existing assignment and evaluation owners must remain authoritative. Agent Attention identifies relevant admitted findings; it does not establish dependency or completion policy. Run owns eligible placement and technical activation; AR owns native mechanics.

### 3.2 Executed synthetic gate comparison

Python standard-library model enumerates 64 combinations of child foreground idle, proof supported, proof matches immutable candidate, optional activity busy, selected settlement gate required and effect settled. Assume one parent completion request, all unrelated guards satisfied, immutable candidate and no unmodeled concurrent mutation of that candidate. The abstract oracle is matching supported proof plus confirmed effect settlement only where the selected plan requires it.

| Abstract shortcut / policy | False accepts | False blocks |
| --- | ---: | ---: |
| Parent completion claim alone | 52 | 0 |
| Required child's foreground idle | 26 | 6 |
| Require every session quiet and effect settled in addition to selected gates | 0 | 10 |
| Apply exactly the selected typed gates | 0 | 0 |

These are counts across artificial combinations, not a measured rate. The final row implements the oracle by construction; this demonstrates the distinction, not correctness of an implementation. The first two reject status-only completion. The third rejects overbroad joining as a universal prerequisite. Actual evaluation needs authenticated evidence, exact applicability, owner-local atomic finalization, selected effect/cleanup policy and real dependency/placement tests. Use this fixture to refine existing OD-027/OD-006/OD-013 tests, not to implement a second completion kernel.

## 4. Shared resource failure: product budget is not runtime capacity

A single finite quota or rate-limited service can become a dependency of many independently correct agents. An individual model can honor its own objective while the whole system exhausts the shared capacity needed for an authorized control/recovery operation. The December 9 Anthropic study provides a real motivating example; do not infer our own load/throughput from it.

Distinguish four controls:
- Product monetary/quota allowance and reservations: Consumption Governance, using Usage Metering and Usage Accounting facts as already designed.
- Native model token/turn counters and per-session limits: qualified provider evidence; not independent authority for product allowance.
- Technical capacity/availability and provider-side/API quota: actual resource/adapter/Host owner, with current limit scope and consumption evidence. The existing tactical owner of a particular provider limit must be clarified where necessary; do not automatically transfer every third-party rate limit into Consumption Governance.
- Fairness and safety capacity for eligible product coordination: OD-033 and existing owner processes. Applicable control/reconciliation requests must remain accounted for, not be starved by repetitive optional work.

A hard limit is enforced at an appropriate trusted owner boundary, not an instruction given to an agent. A model's estimate of remaining requests is not sufficient. Where the provider offers authoritative limits, use the appropriate supported readback; where visibility is partial, preserve uncertainty and conservative limits. If a downstream limit is shared outside our control, an internal reservation cannot guarantee actual external success. Never falsely report successful effect or indefinite unavailable work as complete. Keep separate user-facing wait reason and actual authority/eligibility.

### 4.1 Competing policies

| Alternative | Strength | Weakness |
| --- | --- | --- |
| Simple FIFO / shared allowance | Minimal machinery | A noisy producer can consume capacity before important eligible work |
| Fixed per-owner share | Predictable isolation | Unused shares can waste throughput; rigid allocation can block a legitimate workload |
| Bounded shared pool with owner-specific fairness and reserved eligible control capacity | Can protect critical work and reuse available capacity | Needs measured workload and actual resource owner, and explicit limits on reserved/borrowed work |
| Instructions or price signals alone | Useful cognitive guidance | No enforceable hard bound or guaranteed coordination |

These are comparisons, not a selected rate-limiting service or scheduling algorithm. Reuse existing local/hosted scheduling and resource controls if sufficient. A separate adapter policy may be needed only for a proven resource-specific contract; no global resource service, second cost ledger or universal shared semaphore. Hard authorization still holds; a "control" label from a model is never a privileged resource grant.

### 4.2 Executed synthetic resource comparison

One abstract window of 12 equal-cost operations; three owners with one legitimate control obligation each. All ordinary work is queued before these controls, all are present by dispatch time. Enumerate six owner arrival orders under concentrated ordinary demand A=12/B=6/C=3, and sparse demand A=12/B=0/C=0. Compare FIFO, four operations per owner (one reserved control), and pooled control-first with round-robin ordinary work.

| Workload and policy | Minimum control obligations served (of 3) | Minimum total operations served (of 12) | Maximum unused slots |
| --- | ---: | ---: | ---: |
| Concentrated / FIFO | 0 | 12 | 0 |
| Concentrated / fixed share | 3 | 12 | 0 |
| Concentrated / pooled reserved | 3 | 12 | 0 |
| Sparse / FIFO | 0 | 12 | 0 |
| Sparse / fixed share | 3 | 6 | 6 |
| Sparse / pooled reserved | 3 | 12 | 0 |

Under the concentrated toy case, FIFO can leave B or C with zero ordinary service. The reserved variants give three ordinary operations to every owner in this fixture. In sparse demand, fixed shares leave six slots unused; the pooled comparison avoids it. This assumes equal cost, finite window and all requests admitted before selection; no actual latency, external provider capacity, rate horizon, variable request cost, arrival dynamics, starvation proof or production algorithm is claimed. Real qualification must include independently authorized control, bounded priority demand, heterogeneous cost, changing limits, slow requests, multiple Projects, unavailable target and actual outcome evidence. No numerical SLO selected.

## 5. Information cascades, verification and memory

A shared discussion or multiple identical reviews may reproduce the same mistaken premise. A new review ID does not make a new independent source. Distinguish independent execution, independent model, independent rubric, independent evidence collection and independent reference outcome. Different providers can still share missing input or incorrect acceptance criteria. An unchanged artifact need not be rejudged repeatedly unless the selected policy calls for meaningful new evidence or corroboration.

The useful inference from the December 9 study is to preserve raw/authoritative evidence references and separate observations from derived interpretations. Do not ban all peer communication, invent a voting system, or copy every conversation into the Work domain. Where independent assessment matters, compare blind initial assessment to shared context and targeted later evidence exchange; do not show the evaluator a builder verdict as if it were ground truth. Where collaboration needs synthesis, preserve source coverage and conflicts rather than silently copying consensus. Source owners and access/retention still apply.

### 5.1 Source audit of Anthropic's teaching harness

Inspected [anthropics/cwc-long-running-agents](https://github.com/anthropics/cwc-long-running-agents/tree/ad107a974bced5244f74dd283dbf2bfd3baee3a1) at exact commit `ad107a974bced5244f74dd283dbf2bfd3baee3a1`. It is explicitly a demonstration, not a maintained turnkey harness.

- [Readme](https://github.com/anthropics/cwc-long-running-agents/blob/ad107a974bced5244f74dd283dbf2bfd3baee3a1/README.md) contrasts native /goal with an externally assembled generator/evaluator loop. Default-fail result file, separate evaluator context and handoff notes are useful conventions; not a reason to force the same three layers on every provider.
- [Evaluator definition](https://github.com/anthropics/cwc-long-running-agents/blob/ad107a974bced5244f74dd283dbf2bfd3baee3a1/claude-code-config/.claude/agents/evaluator.md) asks an independent context to examine the spec and evidence. Its own description distinguishes a limited tool list from a hard read-only authority boundary. Separate session is not a qualified security boundary or proof of semantic correctness.
- [Verification hook](https://github.com/anthropics/cwc-long-running-agents/blob/ad107a974bced5244f74dd283dbf2bfd3baee3a1/claude-code-config/.claude/hooks/verify-gate.sh) is explicitly a teaching control. Evidence-read tracking is session-level, not a criterion/artifact binding; merely opening evidence does not prove it supports the result. Do not use an agent-editable status file, a PASS string, or hook activity as authoritative Work completion.
- [Handoff convention](https://github.com/anthropics/cwc-long-running-agents/blob/ad107a974bced5244f74dd283dbf2bfd3baee3a1/claude-code-config/.claude/CLAUDE.md) preserves useful context in progress notes and Git history. It is not an authority to override the user's new correction, repository policy or exact current grants. It does not need to become a product-wide mandatory progress-file format.

Our architecture already has a stronger semantic location for actual gate evidence in ADR-0072 and the Task Verification research owner. Reuse the conceptual lesson (fresh relevant evidence), not the demo's full workflow. Do not convert every tool hook into an Orchestrator callback or require a duplicate evaluator on each native turn.

[OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-053-agent-working-memory.md) is open and explicitly records the planned reusable Memory SDK direction. [OD-028](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-028-agent-context-lifecycle.md) is resolved strategically by ADR-0073. Memory, semantic context and native continuation state are different from Work/Run control state. Useful notes may survive a Run, but source trust/revision/current access and retention matter, particularly after supersession or rejection. Do not copy authoritative Work status into editable memory and then infer completion from retrieval. Do not turn learned suggestions into higher-precedence policy without the existing authorized versioned edit. A provider-native summary, a progress note or recalled heuristic can orient an executor; it cannot regrant action authority or prove a previous uncertain effect did not occur. Later review evidence must be tied to current immutable candidate, not memory of a favorable review.

Compare no dedicated memory, current authorized source retrieval, selected durable notes, and model-assisted memory only if it improves independently verified continuity. Keep the separate Memory SDK owner direction; don't create a new memory store to make existing finite Work continuation possible.

### 5.2 Executed correlated-judge calculation

Illustrative probability model, **not measured OCR or Claude accuracy**. Candidate is genuinely unsatisfied. Assume a common evidence/rubric failure occurs with probability q=4%, causing all judges to accept incorrectly; outside that event judges independently err with p=1%. Marginal error is 4.96%. Compare majority voting under an independence assumption with this shared-failure model at the same marginal individual rate.

| Judges | Independent false acceptance | Common-failure model |
| ---: | ---: | ---: |
| 1 | 4.9600% | 4.9600% |
| 3 | 0.7136% | 4.0286% |
| 5 | 0.1131% | 4.0009% |
| 9 | 0.003196% | 4.000001% |

The common failure cannot be eliminated by voting; it is a lower bound of this hypothetical model. This is why adding another model is not necessarily as valuable as improving evidence, rubric, source coverage or using an actually independent observation. Real errors may have different structures and correlations, so do not adopt a fixed judge count or calculate our production probability from this toy assumption. Keep false rejection and abstention in real comparisons too. When comparing outcome quality, report per-task and per-criterion results, pass@k versus consistency, all attempts/cost and independent oracle uncertainty. Never select the most favorable assessment after seeing outcomes.

Rechecked [OCR #15](https://github.com/agent-teams-ai/open-code-review/pull/15), open/unmerged at `f504f018ab842dc919ae3091650d4a924dc6f84c`: D4 still paused and independent project transfer not established in maintainer update. [Task Verification #2](https://github.com/agent-teams-ai/task-verification/pull/2), open at `996cdcb002f898a5b73ce8f9ce7931e6299b14e4`, describes model-free work with live inference not authorized; the exact source and PR milestone summary were distinguished in earlier research. [TV-P5](https://github.com/agent-teams-ai/task-verification/blob/00cf08effd95529369d4f0aeca0555abb99e8056/docs/experiments/tv-p5-prospective-pilot-gate.md) remains the reference for a legitimate prospective supplied-criteria advisory pilot. Do not create another grader/corpus in Orchestrator or adopt any mandatory multi-judge gate. Exact provider and evidence policy remain open.

## 6. A particularly important Temporal counterexample to "retry means previous attempt stopped"

[Temporal Detecting Activity Failures](https://docs.temporal.io/encyclopedia/detecting-activity-failures) states that an Activity timeout can be recorded and a retry scheduled while original worker code continues running; a late result may be discarded by the engine. This sharpens the distinction in OD-005/OD-013/OD-032: the scheduler's timeout/outcome and the actual external operation's custody are not identical. A heartbeat or cancellation request does not independently prove downstream action stopped. Timeout may release a workflow's wait but not Agent occupancy or unresolved effect. Use the existing owner receipt/fence/reconcile semantics, and qualified target guarantees, for actual side effects; no new retry owner.

[Temporal TypeScript message passing](https://docs.temporal.io/develop/typescript/workflows/message-passing) also distinguishes asynchronous handlers and normal workflow end/continue-as-new. A workflow rollover must not lose accepted business obligations. This is not a reason to put Work state in the engine or make a workflow-wide mutex the domain boundary. Preserve owner-local durable intent/receipt/outbox and current applicable state; technical workflow generations are separate from product Run authority and Work epochs.

Add these concrete rejecting cases to existing qualification routes:
- Timeout occurs after accepted external action but before receipt. Next attempt must reconcile or use only an actually qualified same-identity operation; it must not infer no effect.
- A previously timed-out worker produces an actual late result after a replacement; preserve true external observation and current applicability; do not silently release a current occupancy or rewrite terminal Work.
- A cancellation/stop arrives while native subagent or delegated remote task is still active; distinguish accepted cancellation, proven prevention, stopped/contained, unknown and later settlement. No blanket tree-level proof from foreground idle.
- Continue-as-new/restart with unresolved accepted input; recover exact owner obligation, do not duplicate native or external continuation.
- An external wake arrives while native harness has already admitted the next turn; one selected current execution owner, no duplicate dispatch merely because both observations exist.

Use appropriate synthetic/disposable benign fixtures for early control tests and actual qualified process/receiver evidence later. Runtime's owner pause is unchanged. No live provider retry or recovery campaign was launched.

## 7. Refined comparison plan: do not test all mechanisms simultaneously

| Comparison | Hold constant | Question | Reject candidate when |
| --- | --- | --- | --- |
| Native goal vs external continuation | Same admitted task, provider capability/version, outcome, authority, budget | Is native continuation controllable and enough for the selected finite Work? | Lost obligation, duplicate native/external turn, cannot stop/observe, false completion or unfavorable measured utility |
| Native helper vs independent product Work | Same independent question, artifact and source rights | Is a separate business obligation actually necessary? | Forced child Work creates ceremony; native-only hides durable responsibility/independently authorized effects |
| One executor vs parallel independent helpers vs product collaboration | Same task cohort, provider, comparable resource budget and outcome oracle | Does real parallelism improve verified result? | More coordination and context cost without benefit; shared edits conflict; dependent steps degrade |
| Selected typed gates vs wait-all | Same actual immutable candidate and chosen completion promise | Are both false closure and needless waits avoided? | Optional activity blocks valid Work, required evidence absent, or outstanding effects erased |
| Resource allocation | Actual scope and measured capacity/authority | Can eligible control and ordinary work progress under mixed load? | Starvation, invented quota, unsafe fallback, excessive idle capacity |
| Fresh independent assessment vs repeated critique vs shared board | Same supplied criteria/candidate and controlled access | Is evidence independently corroborated, not an information cascade? | Missed mandatory criteria, invalid alternative rejection, favorable-only selection or source confusion |
| Current-source handoff vs persistent memory | Same goal, changed source and authorization conditions | Useful recall without stale authority or duplicated compaction? | Old notes override current instructions, unsupported evidence survives as fact, privacy/retention failure |
| Durability/cancellation and version replacement | Same admitted original effect, exact actual capabilities, bounded test profile | Are receipt custody, current authority and pending obligations preserved? | Lost or duplicate effect, stale application, unsupported mode passed as qualified |

Suggested sequence, still open: (1) identify the existing supported native profile and exact continuation ownership; (2) owner-local completion/placement/wait/effect tests with negative controls; (3) existing supplied-criteria advisory pilot and matched native/external continuation; (4) compare native helper versus genuine team Work with independent/dependent tasks; (5) add a bounded recurring responsibility only if needed; (6) selected deployment, scale and hot-replacement qualification. Keep the first real comparison narrow, including one supported provider and a single real outcome. Do not make all of R0–R7, all three model strategies, all native providers, Memory SDK or external source discovery prerequisites for finite Work.

### Scope and estimate refinement

Earlier ranges assumed qualified existing owner/adapter ports and remain alternatives, not additive forecasts. Do not inflate production LOC merely to implement every matrix row. Native goal/child reuse can avoid building a parallel scheduler or cognitive hierarchy, but exact supported adapter gaps, custody and limits need inspection before revising earlier estimates. The three new research models are disposable code and add zero production LOC. No new bounded context, package, database, workflow engine, permission store, scheduler, Plan service, global resource service, or automatic memory extractor is justified here. Technical reuse belongs at the qualified foundation/adapter boundary; share only genuinely identical semantics and keep one capability owner. Current main architecture admission and Runtime pause retain full authority.

Confidence (engineering judgments, not measured rates): high for distinct completion/custody/authorization and native-vs-product identity, narrow gate dependencies and independently retained evidence; moderate for native-first plus bounded existing-owner control and for benefit of separate context when evidence warrants it; low until actual measurements for native goal conformance on every provider, multi-agent strategy selection, resource policy, semantic assessor calibration and memory benefit. Negative evidence is valuable; do not strengthen confidence by counting more documentation pages or self-review cycles.

## 8. Reproducibility and publication

Executed local Python 3.13.5 with standard library only. `models.py` SHA-256 `4b606196db87bdec83a219d2ea7f3b6cd251efc1630ce939043d9439c6a41b1b`; `results.json` SHA-256 `70d5580eef0ba16c660eea03d1dc70868939d8649ef8539009d279f7ffe33aff`. The conversation artifact contains code, exact synthetic witnesses and raw results; run `python models.py > results.json` to reproduce. It does not contain credentials, projects or provider data. No claims of actual Orchestrator test success.

Publication limitation remains: inspected [organization identity policy](https://github.com/agent-teams-ai/.github/blob/main/governance/commit-author-identity.json) still admits exact raw names `iliya` and `Илия`; previous connector-generated commit used `Iliya`. No new commit or policy bypass. Save this research to existing PR #176, then integrate material findings into the existing governed research dossier and narrow links to OD-005/006/013/027/032/033/053/055 and relevant resolved decisions without changing their accepted status. Review exact revised source and run ordinary Docs Protocol/required checks when a correctly attributed successor is published. Neither existing CI nor these comments qualify new implementation.