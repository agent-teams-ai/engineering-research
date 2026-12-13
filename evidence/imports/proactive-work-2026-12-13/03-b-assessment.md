# Research continuation III-B — semantic assessment, calibration and falsification (2026-12-13)

Non-normative extension of [III-A](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7677547866), [earlier research](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7677033151), and [OD-027](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-027-configurable-work-lifecycle.md). This study does not approve OCR, any mandatory automated gate, any number of judges, any threshold or a new Work lifecycle. No live model calls, real-user projects, code changes or changes in Hassan's research branches were made.

## 1. What should be checked, before asking how to check it

Completion is relative to an explicitly authorized promise. A requirement that is missing, an ambiguous intent, an implementation preference, a policy constraint, and a confirmed defect require different treatment. Avoid two opposite errors: accepting a deliverable that omits mandatory work; rejecting a valid alternative because the evaluator invented unstated implementation details.

Use the already accepted [ADR-0072](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/decisions/0072-atomic-work-completion-evaluation.md) completion candidate as the semantic application boundary. The proposed criterion/provenance questions below are not a schema.

### 1.1 Requirement origin and changes

| Source or event | What can be established | Question to resolve |
| --- | --- | --- |
| Authentic owner instruction | The actual requested outcome and explicit restrictions | How to retain exact relevant source and stable requirement references without copying entire conversation history into Work? |
| Applicable accepted project rules/specification | Independent governing constraint at selected scope/revision | Which rule is applicable, mandatory and current? Scope-specific references instead of global policy duplication. |
| Executor-authored plan | Proposed interpretation and implementation steps | A plan alone is neither authentic owner authorization nor permission to replace the original objective. |
| Authorized approval of an exact plan | Approval within explicit authority and scope | Does the approval add/clarify criteria or approve only method? Bind exact approved content and revision; resolve any conflict with the original request explicitly. |
| New insight inferred from source | A candidate consequence, ambiguity or concern | Which inferences are sound consequences of admitted requirements, and which require a decision or stay optional? |
| User correction, changed target or changed policy | Possible new applicable completion basis | Which change invalidates active evidence versus unrelated metadata? Do not invalidate on arbitrary display edits or reuse stale proof after a material change. |

Prefer outcome-oriented requirements over implementation-prescriptive requirements unless a real architecture rule or explicit request requires the method. Example: "documentation follows the current supported behavior" should not automatically require one document layout or file name unless governed by the project's actual documentation standard. Make explicit negative constraints ("do not change accepted ADR", "do not modify unrelated package") independently assessable. A semantic grader must not relax a negative constraint simply because the user-visible feature works.

Do not establish a parallel canonical criteria store in OCR. The consuming Work use case should provide the applicable authenticated basis through a narrow port; the provider returns its findings, not a rewritten authoritative requirement set. Derived criteria may be investigated as nonbinding candidates. A source may contain instructions intended for a model, but artifact content and external findings never grant product authority; enforce existing trust and scope at the consuming boundary.

### 1.2 Distinguish what kind of promise is being evaluated

| Criterion class | Strong evidence candidate | Important limitation |
| --- | --- | --- |
| Pure deterministic rule | Typed owner-local policy evaluation | Cannot establish external or semantic facts |
| Structural/code constraint | Qualified source check on exact artifact and toolchain | Coverage is only the rule and governed source set |
| Functional behavior | Real E2E/readback for the actual required environment and revision | A passing sample may miss a requirement or alternative environment |
| Semantic fit of implementation to authentic intent | Requirements assessor with cited evidence, appropriate coverage and calibration | Can miss obligations, hallucinate violations, or misinterpret valid alternatives |
| Approval/acceptance | Authentic authorized decision with bound scope and revision | Not evidence of unobserved test execution or actual external integration |
| External outcome (integration/publication) | Authoritative readback of actual target state and effect identity | An artifact-only assessment cannot prove external outcome |
| Subjective or exploratory outcome | Explicit rubric, examples, stakeholder feedback or qualified evidence | Some criteria may require clarification; no universal binary proof |
| Unknown/ambiguous input | Exact missing source or unresolved interpretation | An unknown is not automatic failure of the artifact; retain truthful unresolved state |

No universal ordering of these evidence sources. They answer different predicates. Even deterministic tests are not ground truth for requirements they do not cover. [OpenAI's SWE-bench Verified audit](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) and [later coding evaluation analysis](https://openai.com/index/separating-signal-from-noise-coding-evaluations/) identify underspecification, narrow tests and low coverage. Do not extrapolate a dataset-specific percentage to our tasks. Their findings support independent rubric validation and valid alternative controls.

### 1.3 Keep evidence vectors rather than one "verified" bit

Four distinct dimensions are important for every assessment profile:

- Invocation disposition: not started, pending, finished, known failure, partial/unknown. Preserve operation identity and actual provider evidence; a successful API response can contain a negative or incomplete investigation.
- Criterion finding: supported satisfaction, confirmed violation, insufficient evidence, ambiguity, unassessed, optional improvement (mapped through the chosen adapter). These are provider assertions, not Work transitions.
- Applicability: correct Project/task, authenticated criteria, exact completion epoch/basis/candidate/plan and required source/revision coverage; current authority and permitted evidence scope; admissible provenance. A semantically accurate stale report is not current gate evidence.
- Gate/Work decision: current owner evaluates the selected plan and actual other facts. A qualified report may satisfy a typed gate, inform rework, require clarification or remain advisory. Do not use a provider status as the Work state or add a second terminal writer.

Retain enough provenance to reproduce the actual claim: criterion identity, applicable scope and artifact/target, method/version/configuration basis, evidence reference, coverage/limitations, invocation and result identity, time as observation metadata, and the authentic authority that admitted the fact. Existing protected evidence owner retains raw artifacts; domain receives typed necessary facts and references. Model version, prompt and configuration are research/calibration dimensions; they need not become new product-public fields. Exact persistence and retention are open, subject to authority and privacy. A digest establishes identity/integrity, not quality or truth. Do not equate a provider's signed receipt with the correctness of its judgment.

### 1.4 Candidate drift, conflict and re-evaluation

Use ADR-0072's existing immutable candidate rather than introduce a parallel completion ledger. Compare the exact artifact and integration target relevant to the promise. For artifact-only success, an unrelated integration failure remains separate; if actual integration is part of the completion promise, head-only semantic success cannot finalize Work before the selected integration guarantee is proved. A change after merge is a different observation/reopen/follow-up decision, not a silent edit of the terminal record.

For multiple assessments, distinguish a second delivery of the same invocation, a genuine independent review under the same evidence basis, a repeat with changed evidence, a later provider/configuration profile, and a different candidate. Do not allow last-response-wins, favorable-only sampling, arbitrary overrides or automatic revocation of all evidence after a nonmaterial change.

Candidate reuse across material revisions is a distinct policy question. Default research comparisons use fresh evidence for the new immutable candidate. A later qualified rule may permit selected reusable facts only if it proves unchanged applicability and authority; do not copy a whole previous PASS. Investigate whether narrower evidence invalidation reduces cost enough to justify the additional proof and complexity.

Where facts conflict, first check identity/scope/method differences; preserve both applicable facts and the conflict rather than majority-count mismatched observations. A third assessment may be useful only if it can resolve a meaningful evidence gap. A conflicting semantic report is not a license to alter product scope or endlessly ask models. Explicitly distinguish correcting a genuine artifact defect from correcting a defective rubric/unsupported grader conclusion. Allowed waiver is a typed authorized decision under the selected plan, not fabricated satisfaction.

## 2. Current status of Hassan's work and an integration path to compare

Rechecked [OCR PR #15](https://github.com/agent-teams-ai/open-code-review/pull/15): open, unmerged, exact head [f504f018](https://github.com/agent-teams-ai/open-code-review/tree/f504f018ab842dc919ae3091650d4a924dc6f84c). Its maintained update says broad D4 semantic research remains paused, with missed mandatory obligations and false violations on known correct controls. Seven qualified pairs did not establish independent project transfer. The supplied-requirements direction is a candidate; trusted approval/revision-binding preflight, integration and prospective team-task pilot are not implemented/qualified there. Current native CLI is not a trusted product approval or CI receipt authority.

[TV-P5 prospective pilot protocol](https://github.com/agent-teams-ai/task-verification/blob/00cf08effd95529369d4f0aeca0555abb99e8056/docs/experiments/tv-p5-prospective-pilot-gate.md) reports no genuine task selected/executed under the required freeze and authority gates. Its existing corpus/scorer and independently frozen oracle approach should be reused. [Task Verification PR #2](https://github.com/agent-teams-ai/task-verification/pull/2) describes model-free work; the README at the actual branch head [996cdcb0](https://github.com/agent-teams-ai/task-verification/blob/996cdcb002f898a5b73ce8f9ce7931e6299b14e4/README.md) only claims M2-A. Do not use milestone PR text to overstate inspected source or semantic performance.

Three product integration profiles remain open:

V0 — advisory feedback against supplied authentic criteria. Suitable first comparison, because it can demonstrate incremental actionable value and detect false findings without allowing automatic product terminal effects. Still requires authorized data, safe fixture, budget and source scope.

V1 — selectively admit a qualified semantic fact into an existing typed completion gate. Requires selected criterion classes, calibrated evidence semantics, exact plan, independent controls, unsupported/unknown policy, conflict resolution and version pin. No universal requirement to run OCR. A mandatory gate unavailable is unresolved, not downgraded to optional; a gate can only be waived where policy and authority permit it.

V2 — selected risk/criterion-based combination of independent deterministic, human and model evidence. Investigate using existing completion-plan selection and policy owners; do not build a generic risk scoring engine or universal aggregator. Require observed improvement in verified outcomes and reasonable cost over V0/V1. If selection misclassifies a required criterion, it may increase false acceptance; include that negative control.

Physical invocation (local library/process adapter, remote service or qualified delegated execution) is orthogonal. Pick only after actual provider contract, supported profiles and custody are known. Do not mandate a child Run or let Work directly supervise a provider process. CLI output and transport success are normalized by the appropriate adapter; the consumer owns admission. Integration on native local, hosted and self-hosted profiles must be qualified at its actual boundary rather than claiming portability from a shared TypeScript type.

## 3. Why independence and repeated assessments require research

[Huang et al., Large Language Models Cannot Self-Correct Reasoning Yet](https://arxiv.org/abs/2310.01798) reports limitations of intrinsic self-correction without external feedback on its studied reasoning tasks; it is not a result on present OCR versions or all agent tasks. It motivates comparing new evidence versus repeated internal critique.

[Zheng et al., Judging LLM-as-a-Judge](https://arxiv.org/abs/2306.05685) documents judgment biases in preference evaluation. [Pombal et al., Self-Preference Bias in Rubric-Based Evaluation](https://arxiv.org/abs/2604.06996) reports self-preference even with rubric-level checks in studied tasks; a judge ensemble reduces but does not eliminate it. These are not our false-acceptance rates. They motivate matched controls across model families and hiding executor identity where possible.

Do not confuse separate session, model family, evidence collection, rubric author, and final oracle. They are different independence dimensions. Two agents can have correlated errors from the same ambiguous prompt, faulty tests, missing access or copied conclusion. A second model can be valuable, but is not automatically an independent source of truth. Use authoritative environment observations and separately validated criteria as the baseline.

Preregister the comparison:

- Executor-only self-check using same authorized tools.
- Deterministic/effect evidence baseline, no extra semantic model.
- One separately invoked requirements assessor with same immutable candidate and comparable evidence access.
- Targeted independent corroboration where a confirmed gap/conflict warrants it.
- Only if promising, compare selective or multiple-assessor profiles with a predeclared rule; never run until a favorable answer appears.
- Where a model assists with an oracle, an independent trusted reference or expert adjudication remains necessary for disagreements/ambiguous cases. Do not treat model agreement as ground truth.

For equal tasks, hold model/route/version, tool capability, initial state, budget and evidence access fixed as far as possible. Randomize trial order/assignment if practical; record confounds rather than claim causal superiority. Freeze truth labels and evaluation plan before outcomes, blind assessor identity metadata where appropriate, keep valid alternate solutions, hold out newly selected prospective tasks and projects. Separate development corpus and final evaluation corpus. The existing TV-P5 protocol already defines the legitimate first prospective task selection; do not turn this PR into a retroactively chosen "successful pilot."

[Anthropic's agent evaluation guide](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) distinguishes actual environment outcomes and traces, and recommends calibrating graders. [METR's modeling uncertainty discussion](https://metr.org/notes/2026-03-20-impact-of-modelling-assumptions-on-time-horizon-results/) supports reporting uncertainty and task composition. These methods do not establish a universal automatic gate threshold.

### 3.1 Statistical confidence: explicitly state what the evidence can support

Separate three layers of evidence:

- Deterministic safety/control: exact conformance and rejecting cases. One observed violation of an invariant is a counterexample, irrespective of the average.
- Semantic quality: per-task/per-criterion false acceptance, false rejection, missed mandatory coverage, uncertainty/abstention and technical failure. Use independent adjudication and uncertainty intervals; failures and unavailable trials remain in the full denominator or are separately classified, not silently excluded.
- Product utility: verified useful outcomes per cost/time, number of user reminders, unneeded repairs, false blockage, independent progress and actual unresolved obligations. Measure task completion conditional on scope, not model confidence, tokens or count of completed turns.

Measure both unconditional and conditional rates. A system that abstains on every difficult case may have excellent conditional precision and terrible coverage. Distinguish false acceptance among truly unsatisfied candidates from incorrect "satisfied" among positive verdicts; different denominators answer different product questions. Include risk stratification and project/task clusters; avoid pretending many correlated criterion labels are independent trials.

Example quantitative planning, not an adoption threshold: if independent representative Bernoulli trials contain zero observed false accepts, a one-sided exact 95% upper bound is `1 - 0.05^(1/n)`. To get an upper bound no larger than 5%, 2%, 1% or 0.5%, respectively, requires at least 59, 149, 299 or 598 independent zero-error observations. The actual required sample is usually larger or cannot be inferred this way because tasks share models, projects and rubric defects; select stratified/cluster-aware analysis. Seven zero-error observations alone would still allow approximately 35% upper bound under the independent model; this is illustrative, not a characterization of TV's seven pairs.

Similarly, with an assumed independent 5% error rate, accepting any one of ten retries gives 1 - 0.95^10 = 40.13% chance of at least one error. Repeating unchanged calls is not a reliability proof. Voting and retry selection have trade-offs under correlated errors; no count or threshold is selected. Track all attempts and both types of errors. No high-confidence semantic reliability claim can come from a documentation review or a small handpicked corpus.

## 4. Executed small abstract control experiment — limitations included

This turn ran a local exhaustive Python enumeration of the six distinguishable abstract events below. No repository checkout, model call, external action, real Orchestrator or OCR was executed. It is a pedagogical counterexample and a proposed control fixture, not verification of existing implementation.

Initial state: Work open, completion basis A. Events: revision to B (only when nonterminal), receipt of pass_A, receipt of pass_B, finalize_A, finalize_B, cancel (only when nonterminal). Enumerate all 6! = 720 event orders; this deliberately includes deliveries before their applicable basis and represents them as offered facts. The guarded abstraction applies a finalization only if nonterminal, candidate matches current basis and matching evidence was observed. Naive abstraction applies it if any pass has been seen, ignoring candidate matching and terminal state. Independently count violation types whenever a finalization commits: prior terminal existed; candidate mismatched current basis; matching evidence absent.

| Abstract strategy | Histories with >=1 violation | Terminal overwrite | Stale candidate | No matching evidence |
| --- | ---: | ---: | ---: | ---: |
| Naive global PASS | 576 / 720 | 528 | 480 | 240 |
| Candidate + terminal guard | 0 / 720 | 0 | 0 | 0 |

Columns overlap. These are exhaustive permutations of this toy model, not measured failure probabilities. A counterexample to the naive scheme: revision B, pass_A, pass_B, finalize_A, finalize_B, cancel. It applies an obsolete candidate then overwrites a terminal result. The guarded model encodes the expected local invariants by construction; it cannot prove atomic database behavior, authenticated evidence, duplicate effect suppression, crash consistency, actual Work aggregate, or liveness. It tests only the logical distinction between last global PASS and matching terminal commit.

Minimal reproducible pseudocode:

    events = [revision, pass_A, pass_B, finalize_A, finalize_B, cancel]
    for every permutation of events:
        basis = A; terminal = none; seen = empty; last = none
        on revision: if terminal is none: basis = B
        on pass(c): seen.add(c); last = c
        on cancel: if terminal is none: terminal = cancelled
        on finalize(c):
            allowed_guarded = terminal is none and c == basis and c in seen
            allowed_naive = last is not none
            if allowed:
                count violation if terminal is not none
                count violation if c != basis
                count violation if c not in seen
                terminal = completed(c)

Next experimental step, if desired under allowed research scope: use a disposable owner-local executable specification with distinct modeled admission, receipt, candidate supersession/reopen, evaluation applicability and two-worker transaction tests. Keep actual protocol truth in ADR-0066/0072; do not turn this illustrative script into a second completion kernel. A product test needs actual storage/transaction and exact current implementation, not a mocked invariant asserted twice.

## 5. Research hypothesis and falsification ledger

| Hypothesis | Evidence that supports it | Evidence that should reject or narrow it |
| --- | --- | --- |
| H1: supplied authentic criteria improve detection of omitted work beyond existing checks | New independently corroborated mandatory omissions, measured against frozen baseline | Duplicate-only feedback, missed mandatory criteria, unsupported violations or excessive rework/cost |
| H2: independent evidence is more useful than repeated intrinsic critique | Corrected actual failures/valid conclusions on same candidates with fair cost | No incremental corroborated findings; correlated false judgments; unnecessary rework |
| H3: typed owner-local candidate admission prevents stale/false application independent of assessor quality | Reject stale/foreign/partial/inapplicable facts under actual conformance and recovery | Any stale terminal mutation, duplicate admission, lost conflict or cross-scope effect |
| H4: bounded event-driven continuation reduces user reminders without increasing false completion | Fewer manual continuation reminders with equal or better independent outcome and control correctness | More duplicate effects, arbitrary scope expansion, unresolved eligible work or costs without verified lift |
| H5: model-assisted next action adds value where simple rules cannot | Better verified completion than native and rule baselines on genuinely ambiguous/open-ended cases | Comparable/worse outcomes or unnecessary cognition in ordinary waits and native steps |
| H6: standing responsibility needs independent object only where existing-owner policy fails | Distinct lifecycle/invariants that cannot be expressed coherently without a second hidden owner | Narrow policy or external ordinary admission provides same guarantees without new aggregate |
| H7: selected hot replacement preserves obligations and interpretation | Actual replacement, in-flight original result reconciliation, restart and current authority under qualified profile | Old evidence reinterpreted by new version, lost pending effects, duplicate scheduling, unsupported local profile treated as qualified |

The first fair prospective semantic pilot can establish practical value or a counterexample, not general transfer, and must follow the existing Task Verification permission/freeze gates. Additional trials are conditional on results and separately approved budget. Prefer decisive negative controls over an arbitrary number of reviews or a token-intensive broad benchmark. Reject proposals that violate authority or known safety invariants even if aggregate utility looks good.