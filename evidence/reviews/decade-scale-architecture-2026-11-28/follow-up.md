# Follow-up verification — 2026-11-29

Later delivery status is recorded in [publication and final verification](publication.md).
The owner authorized one PR per repository, and all four reviewed documentation
changes reached main. This checkpoint preserves the earlier failed attempts
and then-current route decision; the later evidence does not rewrite them.

This record continues the [initial delivery checkpoint](delivery.md) and the
[architecture study](../../../docs/studies/decade-scale-architecture-follow-through-2026-11-28.md).
The date above uses Europe/Kyiv. Machine timestamps and linked GitHub logs retain
UTC. Research conclusions, accepted product decisions and the reviewed product
documentation are unchanged. This continuation finishes additional checks,
records a concurrent central update and distinguishes publication from
qualification. It does not certify product E2E.

The [structured evidence](follow-up.json) contains exact revisions, commands,
input identities, positive and negative results, independent reviews and live
delivery observations. Temporary paths in embedded execution receipts describe
the original execution environment; they are not permanent navigation links.

## Published research and completed documentation merges

Engineering Research main already contains the study, its index and agent route
at `a0140f3392a2bcfb2f853f08118f172d935f6741`, followed by the delivery checkpoint
at `604ca94c2748d4c5b6cdedfeb15517b538ab16b7`.
[Research Documentation run 46192399617, attempt 1](https://github.com/agent-teams-ai/engineering-research/actions/runs/46192399617/attempts/1)
passed on the latter exact main commit. Job `141125946137` installed the frozen
toolchain and ran the repository check: Node 24.22.1, pnpm 11.25.0, Docs Protocol
0.6.2, complete 46-document catalog and valid adoption. This is actual hosted
main evidence, distinct from the earlier locally killed wrapper invocation.

Fresh GitHub readback confirmed these earlier Orchestrator documentation merges:

| PR | Accepted documentation scope | Actual merge commit |
| --- | --- | --- |
| [#93](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/93) | Agent-harness research, reconciled with accepted native Temporal and current navigation | `497eef7c963719e71a86f5e4ee99293f2c9a775f` |
| [#104](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/104) | Asynchronous-question research and its existing open-decision route; obsolete Vale implementation excluded | `3d6d4d7ee0238597c3ff848d2dce267ea55d14ce` |
| [#115](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/115) | Selected IAM planning directions extracted from the active mixed tooling work in #111 | `2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2` |

No remaining documentation/planning-only PR was identified in the current open
inventory of the three product repositories. The retained inventory has eight
Orchestrator, one Platform and ten Runtime PRs. Their code, dependency and CI
work remains separate; the active mixed Orchestrator #111 was not rewritten or
merged as a documentation shortcut. These inventory observations do not approve
the remaining implementation PRs.

On Orchestrator main `2034493`, the native
[Documentation run](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46183978053)
and [Architecture run](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46183978050)
succeeded. The separate
[Documentation Protocol run](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46183978343)
failed before consumer document validation. Its trusted-authorization job
`141099646989` used controller `b30455e32cf5d54ade6d8301637701347e4ce57c` and
returned `DOCS_GATE_POLICY_REJECTED` for unsupported central policy constants.
This is the existing DS-01 observation, not evidence of a newly introduced
document defect or proof that the trust gate passed.

## Additional native checks

All product candidates retain their independently reviewed content. No package
pin, consumer lock, assertion, gate, frozen ADR or implementation was changed
to obtain these results.

| Scope | Executed or precisely reused evidence | Claim boundary |
| --- | --- | --- |
| Central | Community-files checker passed for 39 required files, including a new execution on the refreshed central candidate | Not the complete central `pnpm check` or an admission qualification |
| Orchestrator documents | Native structure validation passed for 248 documents and unique IDs with Mermaid 11.16.1 enabled; strict impact check had no missing required document; Markdown, CSpell and Vale each reported zero issues across 248 files | Same reviewed six-file candidate; direct native entrypoints, not one aggregate invocation |
| Orchestrator tests and agent instructions | Across the five existing docs test files: 41 passes and one expected Windows-only skip; native skill validation passed for one skill and all four skill tests passed | Separate focused executions; the OS skip is not a successful Windows execution |
| Orchestrator architecture model | Existing hosted native validator success on exact base `2034493` reused only after complete input comparison | Model-specific reuse, not new candidate CI or reuse of changed-document checks |
| Platform | Docs Protocol 0.6.2 passed the complete 42-document catalog and adoption; native review validator passed; adoption tests passed 7/7; Markdown checked 47 files with zero issues; deployment references and domain/materialization validators passed | All current documentation aggregate components passed individually; no literal aggregate, whole-product gate or production E2E claim |
| Runtime | Existing 112-document catalog/adoption, five frozen/governance tests, strict documentation typecheck with TypeScript 7.0.2 and 30 serial qualification tests remain valid on the unchanged candidate | These positive components do not replace the failed full portable qualification below |

### Dependency and model evidence

Orchestrator's disposable tooling projection retained 384 original lock
snapshots for the 12 documentation roots, including exact peer contexts. Its
consumer lock and scripts were unchanged. An earlier pnpm wrapper unexpectedly
attempted a full consumer installation and failed with `ENOSPC`; that attempt
remains a bootstrap failure. The subsequent unchanged native entrypoints passed
with the exact prepared dependencies. Vale 3.15.2 used its checksum-pinned
binary. No older TypeScript implementation was initialized for these checks.

For LikeC4, both actual hosted jobs
[141099646473](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46183978050/job/141099646473)
and [141099646177](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46183978050/job/141099646177)
show the existing native model validator passing inside `pnpm check`, on Node
26.11.1 and 24.21.0 respectively. Thirteen complete inputs are byte-identical:
the four C4 files, JSON configuration, catalog, validator and tests, dependency
and runtime/workflow inputs. The six changed documents retain their identity,
status, owner and summary fields; this model validator reads neither their
prose nor their frontmatter. Four documents add related links, also outside
its inputs. The input proof permits
reuse for this model check. LikeC4 was not installed or rerun locally; the
proposed module observer was not executed. A successful baseline is not being
relabelled as a complete candidate run or as compiler-floor conformance of the
rest of that hosted job.

Platform's isolated frozen projection preserved 125 original lock records;
117 packages applied to this operating system. All install scripts were
disabled. Markdownlint-cli2 0.23.2, markdownlint 0.41.1 and the declared parser
helpers used their exact versions and peer contexts. The native domain check
uses the scoped Foundation scaffolding API; its inspected imports exclude
the root CLI and API Extractor. The initial adoption invocation that exited
without output remains separate from the later direct 7/7 success. The install
also retained pnpm's ignored-option warning; actual executable and completion
output identify pnpm 11.25.0, with both locks unchanged.

## Runtime portable qualification remains unsuccessful

The complete retained [portable run log](runtime-portable-final256.log) reports
**exit 1, four passes and one failure, after 833.44 seconds**. It ran the
original five files, concurrency two and both original reporters on Node
26.11.1/pnpm 11.18.0 with an inherited 256 MiB old-space cap. Fixtures and logs
were placed in an owned temporary allocation. No scenario or assertion was
removed. The inventory reporter correctly rejected the nonpassing index case.

| Original scenario | Actual result |
| --- | --- |
| `runtime-adr` | Passed |
| `runtime-architecture` | Passed |
| `runtime-evidence` | Passed |
| `runtime-index` | Failed |
| `runtime-qualification-plan` | Passed |

The index stack identifies the outer consumer fixture's `docs new --apply
--expect <planDigest>` call. Source control flow places it after the installed
qualification call and receipt assertions, but no separate index receipt was
retained. This ordering is an inference from the unchanged source and stack,
not a passing complete index scenario. Its helper catches both JSON parsing
and envelope-schema validation and prints only stderr. Raw child stdout,
status, signal and spawn error were not retained. Empty stderr therefore does
not identify the cause, prove absent output or establish an OOM/SIGKILL.

The telemetry has 827 samples, 3,968 repeated Node observations and 35 distinct
sampled Node PIDs. Every sampled Node observation inherited the selected heap
option without an explicit CLI override; unsampled short-lived children are
outside that claim. Peak sampled aggregate descendant RSS was 1,168,772 KiB,
which does not establish a fixed 1 GiB process-tree limit. Old-space limits are
not total process-memory limits. The four passing cases emitted current-run
cleaned-scope receipts. The final fixture directory was empty and no residual
process group required manual cleanup; this does not invent a passing receipt
for the failed index case.

The earlier ADR SIGKILL, workspace observer ENOSPC and later 1024 MiB ADR SIGKILL
remain separate failed or incomplete attempts. The formerly killed ADR passed
in the final full run, but the earlier signal's origin remains unknown.
Independent review checked the crash-driver ownership, actual control flow,
complete final log, input hashes and telemetry arithmetic. Its approval is
approval of accurate reporting, not approval of the failed qualification.

### Focused index diagnostic

One separately scoped diagnostic selected the original index test alone with
one test process and TAP output. A strictly typechecked TypeScript 7.0.2 external
observer preserved the original subprocess call/result while preparing bounded
capture of the known outer apply's stdout, stderr, status and signal. Its source
and launcher received independent review; the repository's tests, profile and
five-case gate were unchanged. The frozen probe sources and their exact hashes
are retained in the structured evidence as an experiment, not an installed tool.

The [first diagnostic attempt](runtime-index-initial-setup.log) stopped before
fixture allocation because TAP-only setup lacked `DOCS_PORTABLE_RUN_ID`, which
the full gate's reporter initializes. A reviewed launcher-only correction added
a fresh UUID through that existing contract. The failed setup remains retained.

The [corrected diagnostic](runtime-index-corrected.log) also failed: exit 1 after
110.446 seconds, with the index test worker receiving `SIGKILL` at approximately
109.261 seconds and zero passes out of one. It produced no completed targeted
apply capture. The observer records a call after return/throw; absence of that
record does not establish that the call never began. This failure differs from
the earlier full run's parse/envelope assertion and does not recover its missing
child diagnostics. No observer deadline or manual process-group termination
caused the observed completion. The signal's origin remains unknown.

Read-only inspection retained one failed disposable scope. Its inner consumer
contains a `PUBLISHING` transaction, a matching 304-byte owned temporary file and
seven retired transaction records; the intended index was absent in both outer
and inner consumers. These are serialized partial-progress observations, not
successful publication, recovery, cleanup qualification or a reconstructed
execution history. The source hashes remain unchanged. No recovery command or
additional test was run on that retained evidence.

Independent review approved the accuracy of this failed diagnostic and its
forensics. It did not approve the qualification. The full five-case result
remains **4/5, failed**; neither the diagnostic nor historical success below
provides permission to waive it. A specific content repair was not established.

Two historical base jobs passed all five cases using the exact portable
command: [push CI](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46083506446/job/140787676731)
and [nightly docs](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46128053311/job/140926934802)
on `9655a4d5ccd97f1dee823fe7bc1660f72a58648c`. Their PASS cannot be reused as
candidate qualification: each fixture copies the whole live docs tree, including
all three candidate edits. The seed-tree identity changed. This differs from
the complete unchanged-input proof for Orchestrator's model check.

The broader Runtime Foundation route statically loads API Extractor 7.58.12
with TypeScript 5.9.3. It was not executed under the current compiler floor;
no dependency or gate was changed to bypass that boundary. Existing tooling
adoption and central recovery work retain their owners.

## Central refresh and native publication boundary

During the final audit, central main advanced from `f18bc15` to
[`57e3f5b91a9a0699b50d3553009b13112e0b1823`](https://github.com/agent-teams-ai/.github/commit/57e3f5b91a9a0699b50d3553009b13112e0b1823)
through PR #447. Its six admission-related changes do not overlap the three
reviewed documentation files. The refreshed candidate is
[`c94c3134cdc12463631e085745622a5af420b01b`](https://github.com/agent-teams-ai/.github/commit/c94c3134cdc12463631e085745622a5af420b01b),
with one parent `57e3f5b` and tree `9b01cd6195b7d6e80cc0bf05a358ad8479e4ac05`.
An independent reconstruction checked all 456 tracked entries: precisely the
three original reviewed blobs differ from the new base, +61/-0, and all other
entries, including the six upstream files and modes, remain identical.
The native community-files checker passed again on this refreshed tree.

The successor is preserved on
`docs/decade-scale-follow-through-2026-11-28-refresh`. The original central
`ca5340eec26b7825e0195fad13a9706f880aebb6` branch remains historical evidence;
no force rewrite or merge commit was used. API readback verified the successor's
complete tree, one parent, changed blobs and canonical owner identity for both
author and committer, linked to `777genius`.

An ordinary, non-force compare-and-swap attempt to publish this successor on
main was rejected again at 22:18:47 UTC on November 28: five required checks and
`commit-author-identity` were expected, and changes must use a PR. This is a new
native refusal against the refreshed base, not reliance on an old error.

The other reviewed candidates remain:

| Repository | Exact preserved candidate |
| --- | --- |
| [Orchestrator](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/278e3d2b77a27e1afece0c85f7842a0be9e4c5b4) | `278e3d2b77a27e1afece0c85f7842a0be9e4c5b4` |
| [Platform](https://github.com/agent-teams-ai/agent-teams-platform/commit/2be0947051e811d40320a92565bd7d7c1d63fec1) | `2be0947051e811d40320a92565bd7d7c1d63fec1` |
| [Runtime](https://github.com/agent-teams-ai/agent-runtime/commit/0dffae5597206fa1dc29f30df3fdeabaf920677d) | `0dffae5597206fa1dc29f30df3fdeabaf920677d` |

All three retain branch `docs/decade-scale-follow-through-2026-11-28`. The live
audit verifies refs and applicable rules separately from local check results.
In all four repositories, the owner account's identity-rule bypass is
`pull_request`; the identity workflows trigger only on `pull_request_target`.
Central and Orchestrator also have PR-only main-rule bypass. Runtime's main-rule
owner bypass does not remove its separate PR-only identity rule. Platform's
active identity rule alone rejected its direct publication.

The exact candidates have no successful identity status. No relevant candidate
workflow is waiting to produce it: the three original product branch Docs runs
were completed/skipped, and central had no candidate run at the observed
checkpoint. Repository-wide activity and unrelated historical queued runs are
not being described as absent. A missing PR-owned status is different from a
queued job. The standard Git transport was also checked once without force and
failed because no Git credentials were configured. The connected GitHub API
is authenticated; a different transport would not remove the native rules.
[GitHub's ruleset documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)
confirms that a PR-only bypass does not grant direct-push permission.

## Remaining route decision

Before publication, the exact installed Docs Protocol 0.6.2 CLI passed the
updated Research study navigation and complete 46-document catalog/adoption
check on Node 24.22.3 with a 128 MiB old-space cap. The configured catalog is
the `docs` collection; the evidence records and retained probe sources above
are not being presented as a newly installed or qualified toolchain.

The owner requested direct main publication without new PRs. No PR was created
for these four candidates, and no protection, status or permission was changed.
Research publication can continue independently, and its hosted check must be
verified on each new actual main commit.

Completing the four product/central main deliveries requires the owner to
authorize the ordinary PR route as an exception to that instruction. Existing
connected access can then be used; a fresh login or reduced protection is not
the requested action. Refresh actual bases, keep the reviewed content and exact
source identities, reconcile any overlap, obtain the real required results,
resolve applicable failures, merge through the normal route and verify actual
main and post-merge CI. A branch, approved prose, isolated successful scenario
or skipped workflow does not satisfy that delivery.
