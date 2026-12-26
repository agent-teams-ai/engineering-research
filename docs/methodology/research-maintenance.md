---
id: research.methodology.maintenance
type: methodology
status: active
owner: research/maintainers
summary: Maintain source identities, refresh stale claims and review changes without automatic product adoption.
---

# Research Maintenance

This workflow keeps shared research useful without creating another platform. Research records, source inventories, dated review queues and ordinary draft PRs are the maintained mechanism. Product owners retain accepted decisions and release qualification. The [evaluation method](evaluation-methodology.md) defines score semantics; this document owns the maintenance procedure.

## Record and update contract

Every maintained assessment identifies its subject, edition, exact commit/version, deployment/configuration scope, review date, scenario, method version and evidence depth. Each material claim distinguishes source fact, inspected upstream test, author-reported evidence, independently executed reproduction, inference and unknown. Retain the strongest relevant counterevidence and the source of any deliberate limitation.

An update is a change to claims, not a replacement of all old text with a new date. Start from the last pinned source, inspect the relevant diff, and decide which claims changed. A rolling documentation page can support watchlist relevance; it cannot silently refresh an immutable source audit. If a reported defect is fixed, retain the historical lesson and remove it from the current-defect view only with the fix/release scope recorded.

| Step | Output | Owner |
| --- | --- | --- |
| Detect a relevant change or due review | Small triage entry: subject, changed source, affected claim IDs, decision it could change | Research maintainer |
| Inspect and pin | Exact before/after identities, edition/profile scope, source class, counterevidence | Subject reviewer |
| Draft the consequence | Claim update, score/range/confidence change if justified, affected lessons and product links | Research author |
| Challenge material conclusions | Independent check of rival strengths, our gaps, alternative explanations and scope | Reviewer other than author |
| Publish the reviewed record | Coherent commit pushed immediately; draft PR while review is incomplete | Publication owner |
| Notify the existing product route | Link the evidence in the affected owner issue/PR when that action is authorized; no silent ADR adoption | Product owner |

Separate factual corrections from score-policy changes. A source correction can be immediate; changing criterion applicability, weights or thresholds updates the versioned method before recalculating a board. Do not choose a new weighting after seeing which competitor wins.

## Foundation-first evidence-to-decision route

The [organization ecosystem vision](https://github.com/agent-teams-ai/.github/blob/main/docs/architecture/ecosystem-vision.md) describes many intended consumers
and the owner direction to design the shared foundation before main greenfield
implementation. Research evaluates that direction critically; it does not
silently adopt a competitor mechanism or reopen an accepted ADR.

Use the existing collections as follows, rather than creating another database,
taxonomy engine or duplicate document tree.

| Material | Canonical route | Required distinction |
| --- | --- | --- |
| Technology or competitor assessment | Technology catalog, Competitors or Studies | Pinned subject, scope, strengths, limitations and evidence |
| Raw source, measurement or experiment | Existing evidence path or owning external source | Immutable identity; an inspected test is not an executed reproduction |
| Reusable pattern | Existing Lessons record | Applicability and counterexample, not just similar syntax |
| Antipattern | Existing failure lesson or owning register | Confirmed defect versus inference, historical/fixed versus current |
| Candidate design change | Owner-linked preimplementation decision | Actual owner, motivation, options, evidence and reversal criteria |
| Accepted decision and implementation status | Owning product/foundation ADR, plan or issue | Link only; research has no adoption authority |

For a material candidate, compare the current accepted direction, the proposed
alternative and another plausible option when available. Record usefulness,
reliability, complexity, confidence and incremental production/test LOC;
do not average incomparable workloads or treat estimates as measurements.
Record counterevidence and whether the result should be adopted, tested,
deferred, rejected or retained as reference. Only the owner can accept a
change; use a successor ADR for a superseded decision and retain the old proof.

Prioritize research that can change expensive preimplementation choices:
composition/compile scaling, portable module and extension lifecycles,
placement and failure isolation, distributed resource budgets, cross-store
recovery, semantic compatibility and agent delegation. First reconcile
existing studies and open PRs (including enterprise execution research)
against the current owner plans; do not start redundant research merely
because a prior conclusion is not yet implemented.

## Cross-repository references and current authority

Keep one maintained research record and the existing owner decision or plan.
For a material finding, link the specific evidence from the affected owner
record with its relevance and disposition; link back to that owner record from
the research. Reuse those routes when a decision changes, rather than copying
the finding into every repository or creating an ADR for every observation.

| Reference purpose | Target and meaning |
| --- | --- |
| Current owner guidance | The owning repository's current document and stable document ID; read its status and any explicit consumer adoption before applying it |
| Historical evidence | The full commit, file and useful section, with the observation date; preserve the original evidence when a later correction is added |
| Unaccepted work | The existing proposal document and PR, visibly marked proposed/open; merging prose does not accept its design |

Use relative Markdown links inside a repository and explicit repository URLs
between repositories. Existing `related` and `blocked_by` metadata resolve IDs
inside one catalog; do not put foreign IDs or URLs there. Keep document IDs and
cited anchors stable. When a document moves, update its index and known callers;
retain a small old-path forwarding note when callers cannot move together.

A pinned citation records what was inspected; it does not advertise the current
rule. Add a separate current-owner or corrected-research link when readers need
both. An `active` research record remains evidence, not an accepted product
contract. Preserve superseded decisions and link their successor or resolving
ADR from the live owner record.

Before a substantive decision or implementation, open the relevant owner target
and record the revision/status used. If it is unavailable, identify the retained
snapshot and unresolved freshness; continue independent work whose authority is
already known. Ordinary prose edits need no organization-wide fetch, new
registry or freshness gate. Use existing metadata checks and focused link checks
for changed references; neither a working link nor a content hash proves semantic
agreement with code.

## Critical research and late-refactor prevention

Owner direction, 2026-12-03: use research to prevent expensive architectural mistakes, not to maximize competitor feature parity, research volume or ADR count. This is an ordinary engineering practice, not an extra admission gate. Apply it proportionally to substantive choices in the new Agent Teams products; legacy implementations are compatibility/reference evidence only when the task calls for them.

### Select the question before the solution

Start with the current owner plan, accepted decisions, actual code and open PR diffs at exact revisions. Check existing studies and finding IDs before calling something missing. Rank questions by affected guarantee, plausible applicability and the cost of changing it after implementation. Pay particular attention to serious historical and open incidents involving lost or repeated work, wrong authority or disclosure, failed cancellation/recovery, stalled teams, overload, runaway spend, data/version migration and extension trust. An old, fixed incident can be more valuable than a popular new feature. Votes, comments and issue labels are discovery signals, not severity or correctness evidence.

Use the current [competitor watchlist](../competitors/competitor-watchlist.md) and dossiers to select relevant products (including Multica, Paperclip, OpenClaw/OpenCloud when their exact identities and applicability are established, Conductor and others); compare appropriate reference infrastructure and frameworks as well. Do not force a full comparison of every project or assume the vendor's selected approach fits our deployment profiles. One carefully investigated failure with a concrete owner-local consequence is more useful than a broad feature inventory.

### Investigate, challenge and route

1. Read the original report and its conditions, maintainer discussion, actual fix/PR and available tests or release evidence. Separate symptom, suspected cause, verified cause and current fix status; report inaccessible evidence and remaining uncertainty. Never treat a maintainer assertion, a contributor PR description, a passing narrow check or a closed issue as proof of an invariant.
2. Compare current accepted Agent Teams design and implementation evidence with at least one materially different approach when credible. Include reuse/no change and the smallest adequate design; compare more alternatives for consequential choices. Identify the strongest counterexample, tradeoffs, assumptions, scope, compatibility and migration effects. Cite primary issue/PR URLs, immutable commit/path (and line or section when helpful), version/configuration, scenario and observation date; distinguish inspected source/tests, reported behavior, independently executed evidence, inference and unknown. Keep the [evaluation method](evaluation-methodology.md) for cross-product scores; do not confuse target quality with deployed behavior.
3. Challenge the diagnosis and evidence first; then challenge necessity, proportionality, ownership and cost of the recommendation. Label self-critique and independent review honestly; keep existing independent-review obligations for disputed or substantial recommendations. No required number of sources or new approval ritual follows from this guidance. If evidence is weak, retain an explicit question and a small next investigation instead of selecting a detailed design.
4. Route the finding to its existing owner: already covered (cite the invariant and missing proof, if any); minimal proposed invariant/direction; unresolved open question; defer/reject with rationale; or an accepted choice only when supported by its recorded authority. For irreversible early choices, propose the smallest durable invariant and a rejecting acceptance case before the affected schema, identity, protocol or public boundary is frozen. For reversible internal algorithms, leave implementation choices open until real evidence justifies them.

### Compact decision record

For a material finding, adapt the following outline in ordinary Markdown; omit inapplicable items with a reason, rather than forcing a new document or schema.

| Item | What to record |
| --- | --- |
| Question and consequence | Affected user guarantee, profile, owner and exact current baseline; why it matters now |
| Evidence | Primary sources, pinned revisions, scenario, evidence class, fix status, strongest contrary evidence and unknowns |
| Alternatives and recommendation | Existing approach/reuse, smallest credible alternative, other viable choices; conditional preference and why |
| Scores | U (confidence in fitness), N (expected reliability within declared scope), C (implementation and maintenance complexity), integer 1–10; brief justification for each and separate evidence/estimate uncertainty |
| Priority and late-change exposure | P0 before offering the affected safety/correctness guarantee; P1 before freezing a costly durable/public boundary; P2 incremental; describe what would need migration or refactoring and why; no automatic global gate |
| Disposition and next evidence | Already covered/prove, proposal, open question, defer/reject or owner-accepted; smallest falsifying scenario, owning record, dependencies and next step |

Follow the organization [owner-facing architecture decision format](https://github.com/agent-teams-ai/.github/blob/main/docs/engineering-quality-standard.md#owner-facing-architecture-decisions-and-estimates) for substantive unresolved choices, including scoped production/test LOC and engineer-day ranges when estimable. Low-confidence estimates may be explicitly provisional or unknown pending a named spike. U and N are higher-is-better, C higher-is-more-complex; 1–3 means low, 4–6 limited/moderate, 7–8 strong/high and 9–10 exceptional/very high within the named dimension. State why the band fits, especially if the evidence is indirect. U is not statistical probability, N is not a measured SLA, and C is not a penalty to average into a reliability score. Unknown is not zero. A high score cannot override counterevidence, an accepted owner constraint or an unmet safety guarantee. Severity and late-change cost are separate from confidence; do not invent precision or change the existing 30-criterion product rubric.

Example (hypothetical, not a finding): a completed remote action loses its response and is retried after agent replacement. If our existing durable intent and reconciliation contract prevents a duplicate in this scenario, keep the design and add the missing owner-local proof. If the logical action identity is not retained, propose that invariant before persisting the operation schema, and record exact storage/adapter choices as open until tested. Avoid a universal deduplication service unless a real owner boundary requires it.

### Keep publication and follow-through small

Shared evidence belongs in the existing dossier/study/lesson; concrete open questions and acceptance scenarios belong in the affected product plan/decision/issue, linked to the evidence. Do not copy the same research into every repository or create an ADR for a suggestion. A meaningful research iteration can update one canonical record and leave an exact-head review comment or a scoped proposal in the owner repository; a no-change finding needs no empty PR. Preserve source and review history, explain why each change was made, push coherent commits and keep uncertain conclusions in draft review. Critically review contributor patches and respect concurrent work and existing permissions. Research must not silently adopt an ADR, weaken gates, claim qualification or assign unrelated implementation work.

After publishing an automated research PR or material update, re-read its actual head, complete changed-file list and diff, the changed document and the author-written PR description. Perform a separate skeptical review of claim/source alignment, current versus historical status, uncertainty, counterevidence, decision ownership, scope, links, and U/N/C rationale. Check new review findings and existing exact-head CI; a green check is not semantic approval. Fix material errors in your own research with a normal follow-up commit and verify the resulting head. Leave disputed or unsupported claims open, preserve attribution, and do not overwrite concurrent contributor work or invent independent approval. Reconcile outstanding feedback on subsequent iterations; do not create a new mandatory gate or review ritual.

Label automated research prominently in the PR description and once in each new or materially updated research document; keep individual evidence classes explicit without repeating the notice for every finding: **Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** A verified source fact or narrowly executed test may still be reported as such, with its scope and evidence; the inferred applicability and recommendation remain proposals.

Use the existing Docs Protocol profile for discovery, registered document types/metadata, direct indexes and structural checks. For edits to existing records use the normal edit route; for new documents use the reviewed create-only preview/apply route. Keep the decision outline and judgments as human-readable prose or tables. Do not add scoring fields, mandatory thresholds, new semantic validators, cohort changes or a custom research system merely to enforce this method.

## Initial review queue

Review dates apply to individual claims. The original queue started on
2026-11-03. Imported studies retain their source dates. Before starting a
pass, compare the last dated section in the dossier with the
[open research PRs](https://github.com/agent-teams-ai/engineering-research/pulls?q=is%3Apr+is%3Aopen).
Continue an existing review when it covers the same change. The
[automation history](#automation-boundary) describes the intended cadence.
Check run records separately before reporting that a scheduled review ran.

| Scope | Next review / trigger | Concrete action |
| --- | --- | --- |
| Paperclip lock, queue, native cursor and deployment findings | Relevant source or release change, then the full review below | Start with [trigger recovery](../competitors/paperclip.md#trigger-recovery-and-missed-fire-semantics--2026-12-03) and the [capability audit](../competitors/paperclip-capability-audit-2026-12-03.md). Check the remaining claims individually. |
| Agent Teams selected plans and open-owner links | Relevant decision or merge, then the full review below | The [December 9 review](../competitors/agent-teams.md#targeted-owner-plan-follow-up--2026-12-09) covered OD-004/006/012/024/032 and Runtime #245/#246. Recheck the [owner plans](../README.md#delivery-boundary) for later changes. |
| Paperclip and Agent Teams full subject scope | 2027-02-01 or material architecture/edition change | Refresh the whole declared scope and identify untouched unknown cells |
| Imported identity/provider and framework claims | Before their next adoption decision; first triage by 2026-12-03 | Refresh exact provider/library versions and security/edition claims that affect that decision |
| Extension Foundation plugin research | A change to the plugin contract or admission evidence | [#55 merged](research-migration.md#later-publication-disposition--observed-2026-11-25). Preserve the draft pin and use the [current reference](https://github.com/agent-teams-ai/extension-foundation/blob/main/docs/research/plugin-system-research-reference.md) for new questions. |
| Next competitor | After a question justifies expansion | Start one named LangSmith Deployment or CrewAI AMP edition; keep library and product rows separate |

The baseline cadence is weekly triage and claim-specific review windows, not weekly rescoring of every project. Security/edition changes, major releases, changed licensing/deployment restrictions and contradictory evidence can trigger immediate targeted review. Stable unchanged semantics can retain their historical source with an explicit no-change review.

## Automation boundary

The historical creation checkpoint recorded **Обновлять технические исследования** as enabled on 2026-11-03 UTC after central corpus publication and access verification, with weekly Wednesday triage beginning **2026-11-11 around 10:00 Europe/Kiev** (a flexible schedule, not an execution SLA). That checkpoint confirmed task creation and scheduling, not a completed scheduled run. It is not a statement of current scheduler state; use the existing task and run records when that state matters.

The initial corpus merged through [PR #1](https://github.com/agent-teams-ai/engineering-research/pull/1) on 2026-11-05; subsequent updates use the current default branch and reconcile existing open PRs. The historical pre-merge dependent-draft route no longer applies to that initial publication. The task inspects relevant upstream diffs and due claims, preserves edition/commit identities and historical dates, and prepares source-linked draft updates only for material changes. It leaves scores unchanged without sufficient reviewed evidence; substantial disputes require two independent critics. If nothing material changed, it reports the inspected revisions without creating an empty PR.

The task may push coherent documentation commits and open draft PRs under the owner's continuing research request. By owner instruction updated **2026-11-18**, it may also merge *uncontroversial, source-linked factual documentation corrections* after reconciling existing research PRs, verifying current base/head, successful required checks on the exact PR head, no blocking review findings and GitHub mergeability, and supplying an expected-head SHA during merge. Contested conclusions, score/method revisions, unreviewed claims, production or product decisions stay out of automatic merge. It cannot adopt an ADR, change production code, promote qualification, alter access, or send messages to other people. Product decisions stay with their existing owners. This task is an existing assistant capability; no scheduler service, crawler or scoring engine is implemented in this repository.

Use existing GitHub notifications, the available research assistant and ordinary repository files before adding a custom collector. Add maintained tooling only after missed updates or measured reviewer effort expose a real gap. There is no custom scraper, scoring engine or always-running service in this repository.


The recorded **Agent Teams · Architecture Research** assistant task was updated on 2026-12-03 for hourly, bounded investigations of high-impact competitor failures and costly late architectural changes. This is a research cadence, not an implementation or delivery SLA. Each run follows [critical research and late-refactor prevention](#critical-research-and-late-refactor-prevention), prioritizes one material question, checks actual owner/PR evidence, and produces source-linked proposals or an explicit no-change result. It may publish draft documentation PRs and scoped advisory review feedback under the owner's continuing request; it may not treat scores as approval or automatically adopt product decisions. Reuse the existing hourly task rather than starting duplicate polling; the historical weekly triage route remains distinct. No new scheduler, scorer or protocol capability is required.

## Corrections and retractions

Keep an append-only correction note with the original claim/assessment, reason, exact replacement evidence, affected scores and affected product recommendations. Update the live view and retain the superseded record. `Not inspected`, `not reproduced`, `fixed in source`, `released`, and `deployed` are separate states.

Unknown cells stay `null`/unknown rather than zero. A missing source, inaccessible hosted edition or expired review window cannot be converted into a proven product defect. A strong targeted source invariant does not require a fleet benchmark; a numerical active-capacity claim requires the matching campaign.

## Smallest sufficient checks

For each change, run Docs Protocol and inspect the changed risk: exact source path and commit, local link/anchor resolution, direct index reachability, provenance hash for migrated evidence, criterion mask/coverage/arithmetic for score updates. No test is added merely to mirror prose. Product changes use their own documented gates.

For a disputed technical recommendation, request two independent critics with the same user vision and owner source packet. Record the concrete disagreement and resolution. Do not count multiple summaries of the same upstream claim as independent evidence, and do not manufacture agreement by averaging incompatible scopes.

## Repeatable update prompt

> Review the named subject at its previous pinned identity and the candidate new identity. Preserve SaaS, self-hosted and Fully Local scope; ordinary Runtime S1–S5 and separate C0–C3; thousands of active executions rather than idle identities; minimal boilerplate and owner-local decisions. Identify changed claims, strengths, counterevidence and unknowns. Propose only source-supported score changes under the existing method and one fixed board mask. Update the relevant records and indexes in a draft PR, push each coherent commit immediately, and leave adoption/qualification with the existing product owner.
