# Decade-scale architecture follow-through: delivery evidence

Observed on **2026-11-28, 21:29 UTC**. This is a factual delivery checkpoint for
the [study](../../../docs/studies/decade-scale-architecture-follow-through-2026-11-28.md),
not adoption of a new product contract or implementation qualification.
The owner explicitly authorized immediate publication to `main` without PRs.

Later [follow-up verification](follow-up.md) records additional native checks,
the remaining Runtime qualification failure, central-base refresh and fresh
publication-rule readbacks. The observations below retain their original scope
and date.

## Actual published state

The research study, indexes and agent reading route are on Engineering Research
`main` at [`a0140f3392a2bcfb2f853f08118f172d935f6741`](https://github.com/agent-teams-ai/engineering-research/commit/a0140f3392a2bcfb2f853f08118f172d935f6741).
Its tree is `c12aa81afd2abacd0af6b03baa5c9de26b153993`; four intended files changed.
Raw published study bytes match the independently reviewed candidate.
Author and committer both resolve to owner account `777genius`; the parent and
all changed Git blobs were independently read back.

[Research Documentation run 46191451765, attempt 1](https://github.com/agent-teams-ai/engineering-research/actions/runs/46191451765/attempts/1)
passed on the actual published revision. Job `141122921411` used Node **24.22.1**,
pnpm **11.25.0**, the frozen lockfile and Docs Protocol **0.6.2**: complete catalog,
**46 documents**, valid adoption. All job steps succeeded. Local `pnpm check`
also passed on Node 24.22.3 for that initial study candidate published as
`a0140f3392a2bcfb2f853f08118f172d935f6741`. These results cover documentation,
not product E2E.

For the subsequent checkpoint-only update, a local `pnpm check` invocation
was killed with exit 137 before returning a catalog result; its cause was not
established. One bounded follow-up using the same installed Docs Protocol 0.6.2
CLI (`node --max-old-space-size=128 node_modules/@agent-teams/docs-protocol/dist/cli.js check`)
passed the complete 46-document catalog and adoption check. The original killed
invocation remains distinct from that success.

The following **reviewed candidate commits are published on branches, not main**:

| Repository | Candidate and exact file scope | Main publication result |
| --- | --- | --- |
| [Organization `.github`](https://github.com/agent-teams-ai/.github/commit/ca5340eec26b7825e0195fad13a9706f880aebb6) | `ca5340eec26b7825e0195fad13a9706f880aebb6`; evolution guide, quality-standard navigation and root AGENTS; 3 files | Rejected: required checks, identity and PR route |
| [Orchestrator](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/278e3d2b77a27e1afece0c85f7842a0be9e4c5b4) | `278e3d2b77a27e1afece0c85f7842a0be9e4c5b4`; OD-016/027/029, tooling, security and evolution navigation; 6 files | Rejected: required checks, identity and PR route |
| [Platform](https://github.com/agent-teams-ai/agent-teams-platform/commit/2be0947051e811d40320a92565bd7d7c1d63fec1) | `2be0947051e811d40320a92565bd7d7c1d63fec1`; Project Management, Deployment Management and integration plan; 3 files | Rejected: required identity status |
| [Runtime v3](https://github.com/agent-teams-ai/agent-runtime/commit/0dffae5597206fa1dc29f30df3fdeabaf920677d) | `0dffae5597206fa1dc29f30df3fdeabaf920677d`; greenfield plan, S3–S5 plan and docs index; 3 files | Rejected: required checks, identity and PR route |

All four use branch `docs/decade-scale-follow-through-2026-11-28`.
Native `git ls-remote` readback confirmed each branch's exact commit and the
unchanged main baseline. Commit API readback confirmed canonical owner author
and committer identities, one expected parent, exact tree and only the reviewed
file blobs. No production code, dependency, frozen ADR or protection setting was
changed. No PR was created.

The [machine-readable checkpoint](delivery.json) retains exact bases, trees,
file lists, native refusal messages and observed runs. Branch protection was
not weakened, checks were not fabricated, and no force update was attempted.
The shared identity rule requires `commit-author-identity`; the inspected
consumer identity workflow is triggered by `pull_request_target`. Creating an
ordinary branch does not produce that PR-owned status. Central, Orchestrator
and Runtime also returned an explicit requirement to use a PR.

The branch push produced no central workflow run and only skipped Documentation
Protocol runs on the three products at this observation. A skipped run is not
validation. Product/central main delivery remains blocked until the owner
selects a permitted route; do not infer that these branch changes are active
policy. A later main delivery must refresh its base and retain exact review.

## Independent review and corrections

- `/root/platform_docs` independently reviewed the four Research files and
  three central files. Final verdict: **APPROVED for documentation publication**.
  Review corrected required rotation cases being described as executed tests,
  made B304 preparation explicitly Runtime-incident-specific, and removed an
  unbounded framework from the list of credible planning alternatives.
- `/root` independently reviewed the six Orchestrator changes. Final verdict:
  **APPROVED_DOCUMENTATION**. The stale local-without-Temporal sentence was
  reconciled with accepted ADR-0116, without creating another engine or changing
  accepted ownership.
- `/root/runtime_docs` independently reviewed Platform. Final verdict:
  **APPROVED**. Review clarified that retired-target/stale-epoch writes must be
  rejected; separately authorized historical copying into a new identity is
  not automatically prohibited.
- `/root/orchestrator_docs` independently reviewed Runtime. Final verdict:
  **APPROVED_DOCUMENTATION**. Actual contracts/fixtures support the distinction
  between passive configuration inspection, adopted state and safe recovery.

These are technical review findings by collaborating agents, not GitHub owner
approval events, production certification or acceptance of open product decisions.

## Validation and limits by owner

| Scope | Executed positive evidence | Remaining limitation |
| --- | --- | --- |
| Research | Initial study: registered preview/apply with exact Plan digest, context, full `pnpm check`, independent review, actual main hosted check and byte readback. Checkpoint: same pinned CLI passed complete catalog with bounded memory | Checkpoint wrapper invocation was killed with exit 137 before a verdict; no product execution or build benchmark implied |
| Central | `node tools/feature-module-standard/check.mjs`; its **3/3** tests; actual runtime-policy **3/3** tests; diff and 54 local link/anchor checks | Full `pnpm check` and protected-source/consumer qualification are not claimed; no runtime code changed |
| Orchestrator | Docs Protocol 0.6.2: **248 documents**, valid adoption; exact blob/frontmatter, ten new link/anchor and diff checks; native profile tests **6/6**; native parity tests **14 passed, 1 Windows-only skip** | Full frozen install failed `ENOSPC`; later native structure/impact checks lost an external cached parser dependency, and Vale extraction failed before prose execution. No full repository gate claimed |
| Platform | Exact 22 source blobs; reconstructed base/candidate trees; unchanged metadata; 11 new links/anchors; patch applicability; independent review | Full consumer gate/runtime E2E not executed; old nested TypeScript parser not invoked |
| Runtime | Docs Protocol **112 documents**; frozen-doc tests **5/5**; docs typecheck with TypeScript **7.0.2**; serial docs qualification **30/30** with explicit Node 24.21.0 launcher; exact metadata/links/patch and independent review | Full portable qualification failed: ADR child received `SIGKILL` at about 264 seconds, then reporter rejected an unexpected identity; cause unestablished. Aggregate exit 7 is not PASS |

Runtime's broader Foundation route statically resolves API Extractor 7.58.12
and TypeScript 5.9.3, so it was not executed under the current compiler floor.
No dependency pins, gates or parser imports were changed to evade that boundary.
The native/product E2E scenarios introduced by the documents remain future
acceptance work at the existing owners. Failed, skipped, inspected and executed
evidence stays separate.

## Next authorized work

Keep the researched constraints and owner routes available from the published
study. Preserve the four reviewed branches. Do not create a PR under the current
no-PR instruction or alter access/protection to manufacture a direct-main path.
To finish product/central main delivery, obtain the owner's route decision, then
refresh actual refs, reconcile any overlap and use the existing review and native
gates. Do not rerun completed research or turn this checkpoint into a new product
feature assignment.
