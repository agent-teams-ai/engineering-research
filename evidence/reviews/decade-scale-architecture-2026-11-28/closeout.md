# Architecture documentation closeout — 2026-11-29

The original architecture changes are already merged through Central #487,
Orchestrator #116, Platform #68 and Runtime #268, as recorded in the
[previous publication](publication.md). This follow-up verifies that unfinished
acceptance work remains reachable and fixes one factual contradiction in the
shared agent instructions. It adds **0 production LOC and 0 test LOC** and does
not qualify planned product behavior.

## Corrections and owner handoff

Central `GOVERNANCE.md` still described the owner PR-only grants as deferred.
The maintained engineering guide, dated installation/merge evidence and fresh
owner-full GitHub reads showed they were already installed.
[PR #488](https://github.com/agent-teams-ai/.github/pull/488) corrects that stale
paragraph. The existing PR-only scope, source/review requirements, applicable
qualification and prohibition on direct protected-main pushes remain.
No permission setting, workflow, required check, controller, admission policy
data or pin changed.

The [study's execution handoff](../../../docs/studies/decade-scale-architecture-follow-through-2026-11-28.md#execution-handoff--2026-11-29)
links the existing owner record and activation milestone for DS-01–06. Those
records remain the implementation/acceptance authority; no second normative
tracker is created. Independent review corrected DS-06 wording: algorithm, key
and context identities belong in the first storage format, while transition
qualification is conditional on a selected second algorithm profile.

## Product audits: preserve the existing records

| Repository and audited main | Result |
| --- | --- |
| Orchestrator `88e3d6081055b3d16b0369197729adab2fa2867d` | Six findings already have owners, activation/stage, dependencies and positive/rejecting acceptance; no additional product edit |
| Platform `7b3b271ed33c6c477470d4358797af64fd1e4a57` | DS-02–04 already connect first public surfaces to Project/Deployment owners and proposed acceptance; no additional product edit |
| Runtime `be8a55df3f5cf177a08fe7e2c5492c957872cbaf` | Slice cards already connect feedback, S5-API and archive boundaries to concrete owners; no additional product edit |

These are source/trackability audits. They did not rerun unchanged product
test suites or convert proposed contracts into accepted decisions. Runtime's
existing qualified implementation target retains its scope; it is not demoted
and its evidence is not transferred to another greenfield v3 profile.
The [structured record](closeout.json) retains all three audits and source identities.

## Actual Central delivery and validation

PR #488 merged at `2026-11-29T01:26:35Z` as
[`1abb3d62e359b93920360b664bbcc43975954ca1`](https://github.com/agent-teams-ai/.github/commit/1abb3d62e359b93920360b664bbcc43975954ca1).
The actual main tree `b28a3308e175a608d5d6a281e2dc6d633975d110` matches the
reviewed source `29b33cb7c68d93e5f860900696f7f937f8193f4f`, with sole parent
`f6562287041042bd347f8b6cd1356416d05726a7`. The only changed file is the
approved GOVERNANCE blob `60c432c49ef5f71fbc6216ba4e47cb4c28d69910`, +9/-8.
Raw main content and the complete requested squash message were read back.
The author is the canonical owner; GitHub/web-flow is the technical committer.

| Exact native execution | Runtime | Result |
| --- | --- | --- |
| [PR CI](https://github.com/agent-teams-ai/.github/actions/runs/46210426165/job/141182669955) | Node 26.11.1 | Full `pnpm check` succeeded |
| [PR compatibility](https://github.com/agent-teams-ai/.github/actions/runs/46210426166/job/141182670001) | Node 24.21.0 | Full `pnpm check` succeeded |
| [Actual-main CI](https://github.com/agent-teams-ai/.github/actions/runs/46211208617/job/141185103699) | Node 26.11.1 | Full `pnpm check` succeeded |
| [Actual-main compatibility](https://github.com/agent-teams-ai/.github/actions/runs/46211208559/job/141185103714) | Node 24.21.0 | Full `pnpm check` succeeded |

Each actual log reports 5912/5912 tests and the separate 9/9 frozen tests, with
zero failures, cancellations, skips or todos. PR jobs checked synthetic merge
`6d44d4efdd16e551784eefc100727bb98f505e79`, whose full tree was independently
verified equal to the reviewed tree. Main jobs checked out the actual merge SHA.
Independent content review approved the exact file; ReviewRouter completed 1/1
with no findings. Native execution evidence is not new product acceptance.

### Owner route and later V4 results

The ordinary synchronous merge request used the already installed owner PR-only
route after fresh actor, PR/head/base, source attribution, ruleset and review reads.
Both native PR lanes had passed. V4 publication was not successful at merge;
no all-required-checks-green claim is made. Rulesets and protection were unchanged.
The optional rule-suite decision-detail read returned `403 Resource not accessible
by integration`; this record establishes the installed grant and observed merge,
not a new independent practical-bypass qualification.

Both already-created V4 runs reached terminal failure after merge:

- [46210426631](https://github.com/agent-teams-ai/.github/actions/runs/46210426631):
  qualifier and source jobs passed; publisher failed at `01:26:43Z` with
  `Invalid live source PR metadata` after the PR was closed.
- [46210452994](https://github.com/agent-teams-ai/.github/actions/runs/46210452994):
  qualifier failed at the authority-binding step with `Live protected main moved`;
  source was skipped; publisher rejected `Invalid live source PR metadata`.

These strict live-state guard results remain failures, separate from successful
native main checks. They were not rerun, suppressed, rebound or relabeled.
Nonrequired historical source-transition guards also retain their own results.
This delivery does not claim the entire CI fleet is green.

## Still-owned work

- [Central #477](https://github.com/agent-teams-ai/.github/issues/477) remains the
  shared B304 compatibility incident. At the audit checkpoint,
  [#486](https://github.com/agent-teams-ai/.github/pull/486) was a draft
  Runtime/Token transition with an unbound production target;
  [Orchestrator #111](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/111)
  retained its separate managed migration. Other bound consumers still require
  their actual admission result. The prior [failure analysis](publication.md#managed-docs-admission-remains-failed)
  remains unchanged.
- [Runtime #245](https://github.com/agent-teams-ai/agent-runtime/issues/245)
  remains the pre-S2 ownership/packaging decision and proof;
  [#246](https://github.com/agent-teams-ai/agent-runtime/issues/246) remains scoped
  adoption and Supervisor integration for the already accepted native PostgreSQL
  choice. The database selection is not reopened.
- Offline-first remains the separately assigned
  [proposal #475](https://github.com/agent-teams-ai/.github/pull/475) and owner
  delivery plan. This closeout selects no merge algorithm or synchronization engine.
- New archive/settings/error scenarios, representative change-cost measurements
  and capacity C0–C3 remain owner acceptance work. Merged Markdown and passing
  legacy suites do not close them.

## Research publication boundary

The semantic handoff, including the DS-06 correction, passed the installed
`pnpm check`: a complete 46-document catalog and valid adoption. That local
result binds study blob `3414f99c865201d46e1fbb61627497fe341f69d0`, before the
final three-line evidence link. The final study blob is
`dd7ec04107fe0f6267fb4e659b16b414826d5dcc`; the link and final publication receive
separate exact-content review. The original frontmatter, historical observations
and previous failure artifacts are retained.

The final publication's own Research Documentation, Effect Diagnostics
Qualification and CodeQL runs must be read on its actual main commit; an earlier
green revision is not substituted. Final review is retained in
[the independent publication receipt](closeout-independent-review.json).
