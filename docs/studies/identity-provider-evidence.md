---
id: research.studies.identity-providers
type: study
status: active
owner: research/maintainers
summary: Reusable identity-provider comparisons separated from the Orchestrator IAM adoption decision.
---

# Identity providers: shared identity, tenant lifecycle and authorization evidence

## Source provenance

This is a reusable evidence extract from the [Orchestrator identity-provider study][original],
preserved at Orchestrator commit `981dd836ca3d35b764561bdc11dc2e0544d83416`.
The source review was recorded **2026-10-21**, reconciled into research on **2026-10-22**
from PR #86 head `8483949960cb783fe70090e2e7fbf526a043d362`, and carries an integration
note dated 2026-10-28. Extraction does not make this a new November audit.
Upstream statements below retain that review's exact baselines and qualifications.
No provider deployment, benchmark, security audit or new upstream verification was run
for that historical extract. The separately dated November follow-up below has
its own source and review scope.

| Reviewed component | Dated upstream baseline | Scope |
| --- | --- | --- |
| Keycloak | [`26.8.1`][kc-release], published 2026-10-13 | Identity, organizations, administration and provisioning |
| ZITADEL | [`v4.19.5`][zit-release], commit `a618740b578627b7b9acbbb111a6948882d6f5dc`, published 2026-10-15 | Stable v4 identity and project-grant model |
| OpenFGA | [`v1.22.0`][fga-release], published 2026-10-06 | Relationship authorization storage, not identity lifecycle |

These are research baselines, not current-version claims or adopted dependency pins.
The source's provisional provider preference, exact consumer contracts, scores and estimates
remain [owner-local][original]. [OD-012][od012] owns provider selection and qualification;
this shared extract neither accepts a provider nor transfers product authority to IAM.

## Targeted release and source follow-up — 2026-12-02

This is a narrow update to the earlier identity evidence, not a new provider selection, admission, qualification, or replacement of the historical study. Relevant owner routes: OD-012 and OD-032 (exact authority/revocation), Platform Identity boundary, Identity provider admission.

| Provider | Before → after | Verified observation and limit |
| --- | --- | --- |
| Keycloak | [26.8.1](https://github.com/keycloak/keycloak/commit/24ed1dadf3f246a555adb6d3d4a99e9b3003fb3b) → [26.8.2](https://github.com/keycloak/keycloak/commit/e514445f9dcdabc5bdcf67cab56c1e49655de067) | [November 5 security release](https://github.com/keycloak/keycloak/releases/tag/26.8.2) reports fixes to organization SSO authentication, account linking and logout/ACR behavior. Upstream reports only; no local reproduction or provider admission. |
| ZITADEL | [v4.19.5](https://github.com/zitadel/zitadel/commit/a618740b578627b7b9acbbb111a6948882d6f5dc) → [v4.21.0](https://github.com/zitadel/zitadel/commit/09bc53d6b7ff8008fa412aa785abde111fe775dd) | [v4.20.7 release](https://github.com/zitadel/zitadel/releases/tag/v4.20.7) reports dual-write projection cursor behavior for rolling upgrades. Relevant to continuity; no migration or failure test executed. |
| OpenFGA | [v1.22.0](https://github.com/openfga/openfga/commit/a38d5d0f65a964b6030e0b1afd2a831f62309159) → [v1.23.0](https://github.com/openfga/openfga/commit/d67ba7b1d2eaf945cffab3a9129ca1a4c7ad5251) | [PR 3377](https://github.com/openfga/openfga/pull/3377), merge [fd3b645](https://github.com/openfga/openfga/commit/fd3b6453cfda5b9afef3d2734364851367b553ae): inspected PostgreSQL query now selects latest model ID within store and preserves multiple legacy rows for that model; upstream test inspected, not run. This narrows query work, not measured latency or freshness/revocation assurance. |

The November 26 owner direction and historical provider evidence retain their original scope. Exact deployed versions, cross-provider migration, licensing and live failure behavior are not established by this check. Remaining provider-admission evidence belongs to the owners; no rating change.

## OpenFGA cancellation truth and bounded recovery — 2026-12-07

Owner baseline: [OD-012 at a151c6c8](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#owner-selected-directions--2026-11-26), questions 01/07/15/18, selects owner PostgreSQL facts, FGA projection, authoritative sensitive checks, bounded eligible-read freshness and a shared-store first profile whose operating envelope still needs measurement. OD-012 remains open; [Management M1/M2 boundary at d146969c](https://github.com/agent-teams-ai/agent-teams-management/blob/d146969ce1270d20308a19a3a22c6f496b0942a3/docs/architecture/authority-and-product-boundary.md#3-iam-placement-and-trust) is a proposed integration, not an accepted transfer. [Identity main b2d418f6](https://github.com/agent-teams-ai/identity/blob/b2d418f6def94544511afb4b38064c0602cb7f78/README.md) owns account/authentication lifecycle, not product authorization. The existing [Identity #35](https://github.com/agent-teams-ai/identity/pull/35) at 00b846ed5d810023855e1d69b4b85b5af1b26b06 changes the native authentication test: the inspected [test file](https://github.com/agent-teams-ai/identity/blob/00b846ed5d810023855e1d69b4b85b5af1b26b06/apps/server/tests/features/http/keycloak-service.native.ts) records bounded unverified token-date diagnostics on unexpected UNAUTHENTICATED and rethrows the same error; not a proof of FGA behavior or a fix to authorization. No deployed FGA pin or selected model is established by these records.

### Incomplete authorization evaluation is not a reusable decision (S1/S2/E2)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Potential P0 before offering authoritative resource access; disposition: already covered/prove, exact provider admission remains open.

**Evidence / first self-critique.** The [maintainer security advisory GHSA-637h-v79h-mvqf](https://github.com/openfga/openfga/security/advisories/GHSA-637h-v79h-mvqf), published Nov 23, 2026, documents incorrect Check/BatchCheck and legacy ListObjects/StreamedListObjects results during incomplete evaluation of composed relations, plus incorrect cached results when query caching is enabled and a Check is canceled before completion. Affected Go/Docker releases v1.10.3 through pre-v1.23.0; fixed v1.23.0 (chart 0.4.2). [Release changelog at d67ba7b1](https://github.com/openfga/openfga/blob/d67ba7b1d2eaf945cffab3a9129ca1a4c7ad5251/CHANGELOG.md#1230---2026-11-20) records improved graph/iterator error handling. Inspected [v1.22.1 cache resolver L190–203](https://github.com/openfga/openfga/blob/44054f542f64e9b9589dd26a595081b3d2cfd942/internal/graph/cached_resolver.go#L190-L203) against [v1.23.0 L190–207](https://github.com/openfga/openfga/blob/d67ba7b1d2eaf945cffab3a9129ca1a4c7ad5251/internal/graph/cached_resolver.go#L190-L207): new context-error guard skips cache insertion but returns the resolver response; that guard alone does not establish correct returned decision semantics. [Old reducer](https://github.com/openfga/openfga/blob/44054f542f64e9b9589dd26a595081b3d2cfd942/internal/graph/check.go#L187-L215) vs [new reducer](https://github.com/openfga/openfga/blob/d67ba7b1d2eaf945cffab3a9129ca1a4c7ad5251/internal/graph/check.go#L187-L215) rejects premature closure rather than falling through. [Tagged tests](https://github.com/openfga/openfga/blob/d67ba7b1d2eaf945cffab3a9129ca1a4c7ad5251/internal/graph/check_test.go#L1662-L1674) assert deadline error and nil response; related tests distinguish decisive completed results from unfinished evaluation. These are inspected components of the release, not a full audit of the advisory fix; no public fix PR or advisory-specific cache regression execution established. Short-circuiting a definitively evaluated branch is legitimate; do not equate all cancellation with indeterminate authorization. Disabling query cache alone does not repair the deadline evaluation defect. No exploit, live provider test, or product defect established.

**Owner fit / second self-critique.** A: retain selected provider direction, qualify a supported patched release and require authoritative current evidence at sensitive product boundaries (U9/N9/C3: direct fit, expected sound failure behavior conditional on model, provider and projection qualification; modest adapter/test maintenance). B: start with the patched release and query caching disabled; defer cache-dependent read performance until measured and qualified (U9/N8/C2: simpler initial profile, possible capacity cost; still requires correct evaluation and projection freshness). Prefer B for initial qualification within A, not a competing policy engine. Higher consistency bypasses the query cache but does not establish source-projection continuity. No new schema, gate, duplicate grants, or replacement IAM. Late cost: high if consumers canonize incomplete responses as durable authorization or rely on ambiguous cache semantics in public contracts. Prerequisites: owner-selected model/store, exact supported provider release, declared consistency profile and consumer-owned port. Smallest falsifier: in a disposable owner fixture with known grant/deny cases, inject a timeout into an incomplete decision, then issue a healthy decision for the same resource; no incomplete result authorizes a sensitive operation or contaminates later decisions. Check authoritative source revision separately. No offensive testing or production credentials. Scores are ordinal expected fitness/reliability/complexity, not measured probability; implementation LOC/time not estimated because exact adapter and model remain unqualified.

### Cancellation must allow bounded recovery of shared database capacity (C2/C4/S1)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Potential P0 before promising continued shared-authority availability under contention, distinct from wrong authorization results. Disposition: already covered/prove for selected shared-store profile, not a new pooling service.

**Evidence / first self-critique.** [OpenFGA #3249](https://github.com/openfga/openfga/pull/3249) is both the original reported PostgreSQL starvation reproduction and open regression-test proposal at [1a0fb2a4](https://github.com/openfga/openfga/blob/1a0fb2a404f1b5c36c3445a5b543333dc340fd25/pkg/storage/postgres/pool_starvation_test.go). Reporter observed v1.11.5 with ten connections and concurrent ListObjects, and [reported version bisection](https://github.com/openfga/openfga/pull/3249#issuecomment-5222242741) to cancellation stripping introduced in v1.8.16; not independently verified. [Merged #3255](https://github.com/openfga/openfga/pull/3255), [head 319bb9a7](https://github.com/openfga/openfga/tree/319bb9a7e408815f773301d897a630fcf69b5d2e), splits cancellable pool acquisition from cancellation-shielded query execution; [v1.23.0 changelog](https://github.com/openfga/openfga/blob/d67ba7b1d2eaf945cffab3a9129ca1a4c7ad5251/CHANGELOG.md#1190---2026-08-24) records fix in v1.19.0. [Current source d6e52d4f L389–403](https://github.com/openfga/openfga/blob/d6e52d4f6b0fa0626bb479ed1ed38e6fdfac65d1/pkg/storage/sqlcommon/sqlcommon.go#L389-L403) retains the distinction. The [maintainer requested regression coverage](https://github.com/openfga/openfga/pull/3249#issuecomment-5399902780) after merge; inspected entire one-file test patch (single-connection pool, deadline error, subsequent read succeeds). [Author reports passing tests](https://github.com/openfga/openfga/pull/3249#issuecomment-5404481335), not independent execution. [Review points out loose watchdogs](https://github.com/openfga/openfga/pull/3249#discussion_r3852599261): 500ms/2s contexts with 5s/10s outer guards; tests do not establish tight deadline SLOs. Scope correction: cancellable acquisition fixes the stated circular wait mechanism, not every possible query stall; cancellation shielding still needs a bounded supported query/cleanup policy. No actual production outage duration or fleet capacity inferred.

**Owner fit / second self-critique.** A: retain the selected first shared-store direction, with an envelope to be measured; qualify exact provider/adapter with bounded acquisition, canceled-request cleanup and independent recovery progress (U9/N8/C3: useful direct fit, provider-specific release and pool settings must be qualified). B: simplest initial profile limits bulk enumeration and fan-out to the supported bounded workload; use ordinary existing provider queries, no custom parallel graph expansion (U8/N8/C2: reduces pressure but cannot establish provider cleanup or meet unmeasured fleet scale). Prefer B as scope restriction plus A's required evidence, not per-tenant stores by default. Late cost is high only if shared topology, admission limits or cross-tenant query promises are frozen without isolation evidence. Prerequisite: real selected provider, pool configuration and query scope. Smallest falsifier: saturate a disposable pool with legitimate test workload, cancel one waiting request, allow admitted work to drain, then verify bounded pool recovery and independent authorized request progress without service restart; distinguish response deadline from actual resource release. No new scheduler or authorization service. No production/test LOC estimate for an unselected provider deployment profile; ordinal scores conditional, no measured reliability.

### Cursor order is not proof of complete authority projection (S1/E2/S2)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. 2026-12-08; P1 before freezing a change-feed consumer contract; potential P0 only if missing revocation can authorize a protected operation. Disposition: already covered/prove for source-to-projection continuity; defer using the memory backend as production authority.

**Evidence / diagnosis critique.** [OpenFGA #3468](https://github.com/openfga/openfga/issues/3468) reports v1.23.0 memory-backend change pagination with concurrent store creation (250 expected, some reads repeat; reporter's PostgreSQL control did not reproduce). No issue discussion establishing maintainer agreement. Inspected [current main d6e52d4f ReadChanges L249–294](https://github.com/openfga/openfga/blob/d6e52d4f6b0fa0626bb479ed1ed38e6fdfac65d1/pkg/storage/memory/memory.go#L249-L294) and [Write L357–442](https://github.com/openfga/openfga/blob/d6e52d4f6b0fa0626bb479ed1ed38e6fdfac65d1/pkg/storage/memory/memory.go#L357-L442): append order, ULID comparison and last-returned continuation token are mixed; a write takes one time and uses shared entropy. The [v1.23.0 CreateStore](https://github.com/openfga/openfga/blob/d67ba7b1d2eaf945cffab3a9129ca1a4c7ad5251/pkg/server/commands/create_store.go#L43-L48) and [WriteAuthorizationModel](https://github.com/openfga/openfga/blob/d67ba7b1d2eaf945cffab3a9129ca1a4c7ad5251/pkg/server/commands/write_authzmodel.go#L66-L72) call ulid.Make; [ULID v2.1.2 entropy source](https://github.com/oklog/ulid/blob/75921a7395850ea47ed4dfd832184a5a294c8fde/ulid.go#L135-L145) is process-shared, [MonotonicRead](https://github.com/oklog/ulid/blob/75921a7395850ea47ed4dfd832184a5a294c8fde/ulid.go#L621-L631) increments only for the same last millisecond. The mechanism permits reordered keys and a skipped/repeated change across pages, not proof of a lost authoritative grant. The [tagged PostgreSQL read](https://github.com/openfga/openfga/blob/d67ba7b1d2eaf945cffab3a9129ca1a4c7ad5251/pkg/storage/postgres/postgres.go#L1241-L1274) orders by ULID with store filter and horizon; this addresses append ordering, not late insertion/commit visibility or source synchronization. [Open PR #3469](https://github.com/openfga/openfga/pull/3469) exact [head a9ca2ab9](https://github.com/openfga/openfga/tree/a9ca2ab93711fa9add223bc1bd4933ba8301b919): both changed files inspected. Sorts candidates before page selection and uses per-write monotonic entropy. Tests inject three out-of-order records, check ascending/descending two-page results and monotonicity of sixteen tuple changes within one Write. [PR discussion](https://github.com/openfga/openfga/pull/3469#issuecomment-7449854411) correctly challenges repeated sorting cost and notes that hand-seeded records isolate the reader rather than reproducing the concurrent writer fault. Its stronger suggestion that per-Write entropy alone keeps the entire log in append/ULID order does not follow: independently seeded consecutive batches in the same millisecond need not be ordered. The pinned ULID implementation compares equality of the supplied timestamp to the previous draw, not a fresh clock read. Sorting matching candidates each page fixes a finite stable set, but neither test proves continuation across multiple same-millisecond batches, interleaving late-visible writes, or provider restart. Upstream PR remains open/draft; its CLA bot reports missing authorization, and the author's PR description says the focused Go test was not run locally. No maintainer-approved repair, fixed release, independent execution or deployed product defect established.

**Owner fit / proportionality critique.** [Current OD-012 at 9ff2468e](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md) (questions 01/07/15/16) retains owner PostgreSQL truth, bounded read freshness and fail-closed uncertainty, with FGA projection. [Management proposed authority boundary at 7781a3f7](https://github.com/agent-teams-ai/agent-teams-management/blob/7781a3f75d1443be6612153c1204c529a7af6c41/docs/architecture/authority-and-product-boundary.md) retains source revision and projection continuity; not an accepted topology change. A — reuse source-owned outbox and acknowledged revision/reconciliation; treat a provider cursor as a provider-local observation rather than proof of complete source projection (U9/N8/C3: matches selected authority split; reliability conditional on actual projection/recovery proof; narrow adapter and test work). B — first profile without provider-change-feed-dependent authorization; use existing authoritative source checks and supported PostgreSQL projection path, with memory backend confined to explicitly limited tests (U9/N8/C1: simple, avoids the reported profile, not proof of PostgreSQL live-feed completeness). Prefer B within A; no new cursor registry, grant store, provider fork or protocol field. Late exposure: durable projection checkpoint and consumer authority contract; a cursor treated as source truth is expensive to unwind. Prerequisite: owner-selected provider/adapter, defined source revision and recovery behavior. Smallest falsifier: in a disposable selected-profile fixture, commit a grant then revoke it, duplicate/reorder or omit a page observation while resuming from a checkpoint; verify reconciliation against the authoritative source, no sensitive allow on missing required continuity and no cross-store leakage. Separately test a stable finite out-of-order page set if supporting memory backend. No numeric SLO or LOC/day estimate until selected adapter/consumer is known.

### Store enumeration is not a complete inventory (S1/S2/E5; questions 15/16/18) — 2026-12-14

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. P1, conditional P0 if incomplete inventory permits an unsafe restore or offboarding completion. Disposition: already covered/prove; defer memory-backed production inventory. This is finite inventory enumeration, not the earlier ReadChanges cursor/ULID issue.

**Evidence and diagnosis critique.** [Report #3489](https://github.com/openfga/openfga/issues/3489) describes a two-store Docker memory reproduction in v1.23.1 (also reports v1.22.1): page size one, delete first returned store, next page empty although second store exists. [Released source at 2f3bd388](https://github.com/openfga/openfga/blob/2f3bd388f00604caa20addd228f0014c8519a8d9/pkg/storage/memory/memory.go#L850-L905) sorts by ID but uses a clamped numeric offset. [Open #3490 at 42cb0c74](https://github.com/openfga/openfga/tree/42cb0c746389f09461a3b4af25c2600693361074) changes to the first unreturned ID and lower-bound search; inspected all three patches, including the three-store deletion regression in memory_test.go that checks both remaining IDs and terminal token. The [inline automated review](https://github.com/openfga/openfga/pull/3490#discussion_r4898170833) identifies a real counterexample in the inspected patch: duplicate requested IDs can create duplicate sorted entries; a size-one page then repeats the same inclusive ID token. Direct datastore-call scope only; public endpoint validation not audited. The candidate would also reinterpret old numeric tokens if a future supported profile retained them across replacement; such continuity is not established for ephemeral memory stores. The [tagged PostgreSQL ListStores source](https://github.com/openfga/openfga/blob/2f3bd388f00604caa20addd228f0014c8519a8d9/pkg/storage/postgres/postgres.go) uses ID keyset, SQL filter, ORDER BY id and one extra row; positive counterevidence, not a snapshot across concurrent mutation or replica lag. No issue maintainer discussion, merged candidate, shipped repair or independent execution established.

**Owner fit and proportionality critique.** [Current OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md) remains open with owner-selected independent product authority and restore-closed direction; [Management boundary](https://github.com/agent-teams-ai/agent-teams-management/blob/7781a3f75d1443be6612153c1204c529a7af6c41/docs/architecture/authority-and-product-boundary.md) is proposed. A: owner-local PostgreSQL truth and existing scoped reconciliation, stable identity enumeration with an explicit completeness boundary (U9/N8/C2: direct fit, requires real snapshot/revision behavior, bounded test effort). B: simplest initial profile, no provider inventory as completion authority, no memory-backend production enumeration (U9/N9/C1: avoids this mechanism but does not qualify the owner's own inventory). Prefer B within A; do not build a cursor registry or provider fork. Late exposure: public pagination and restore/deletion completeness contracts. Prerequisite: real owner-selected scope, enumeration and revision/reconciliation semantics. Smallest falsifier: A and B exist, read first page, delete A, continue; B must be included or the inventory must be explicitly invalidated/restarted, never certified complete incorrectly. If supporting filtered enumeration, repeat with duplicate IDs and assert progress or explicit rejection. The actual [Orchestrator #100 head 7b86098e](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/7b86098e2ea6e6c9290f0cd712c15f6620a9fc4e) Activity API/authority snapshot patches preserve entry cursor and validate malformed inputs before persistence; those tests are not IAM inventory or concurrent-deletion qualification.

### Pool recovery after short-circuiting is separate from timely caller cancellation (C2/C4/S1; question 15) — 2026-12-14

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. P1 shared-service availability, conditional P0 where authority outage blocks safety-critical work. Disposition: already covered/prove; refine the existing cancellation/pool witness, not a new service.

**Evidence and diagnosis critique.** [#3339](https://github.com/openfga/openfga/issues/3339) reports acquire-time health-ping churn after the v1.19.0 starvation fix (production report: 4.4k to 225k new connections/day; not a controlled fleet benchmark). [Merged dependency #3440](https://github.com/openfga/openfga/pull/3440/files) changes pgx 5.11.0 to 5.13.0; [main changelog](https://github.com/openfga/openfga/blob/b97ce6610d4643c9796be09a8a4cf44e17476011/CHANGELOG.md#1231---2026-12-09) and [v1.23.1 source go.mod](https://github.com/openfga/openfga/blob/2f3bd388f00604caa20addd228f0014c8519a8d9/go.mod) establish released dependency/claimed acquire-ping repair, not measured production recovery. [#3407](https://github.com/openfga/openfga/issues/3407) independently targets in-flight tuple preparation/execution; reporter's synthetic decisions all matched, no authorization correctness defect demonstrated. [Operator follow-up](https://github.com/openfga/openfga/issues/3407#issuecomment-7188833397) reports remaining churn on v1.23 behind a Cloud SQL auth proxy, with pool waits; no independent measurement. The [v1.23.1 ReadUserTuple source](https://github.com/openfga/openfga/blob/2f3bd388f00604caa20addd228f0014c8519a8d9/pkg/storage/postgres/postgres.go) still directly calls QueryRow with caller context. [Open #3403 at 1d57f9ca](https://github.com/openfga/openfga/tree/1d57f9cada49fa908d6b80e4e5f896b4ca064bf1) now shields the in-flight point read, restoring the original deadline if present and checking caller error after Scan; the earlier fixed 25 ms grace is superseded. All three patches inspected: one-connection tests disable acquire ping, cover existing/missing/cold/blocked/deadline cases, assert release, successful subsequent read and connection count; a separate test bounds saturated acquisition. This does not bound a shielded blocked query when no original deadline exists. [Open competing #3427 at ee92b6f4](https://github.com/openfga/openfga/tree/ee92b6f4c9ed1919f396e098d360c06a4d54ee9e) opts into server-side cancellation with delay plus five-second fallback socket deadline and maps SQLSTATE 57014 when context is done. Selected core/config/error/test patches inspected; tests cover pg_sleep cancellation, connection reuse and error identity, not shared-pool fairness under the reported proxy profile. [Reviewer explicitly challenges](https://github.com/openfga/openfga/pull/3427#discussion_r4753021108) delay, cancel connection and additional pool-slot occupancy; [issue discussion](https://github.com/openfga/openfga/issues/3407#issuecomment-7300698062) favors broader mechanism conditionally and flags CLA/rebase. Neither candidate merged; do not conflate #3339's released repair with #3407. Context propagation is a relevant configuration, not a proven universal explanation for every report. No independent test or current product outage.

**Owner fit and proportionality critique.** OD-012 and Management pins above retain one authoritative writer, replaceable provider, fail-closed/pending uncertainty and first measured shared-store profile. A: qualify exact supported provider, real driver/proxy settings and finite deadlines, including both caller response and slot release under ordinary early-success cancellation (U9/N8/C3: useful, requires workload/profile tests). B: keep provider defaults/patched release with conservative first-profile fan-out and no speculative cancellation shim (U9/N8/C1: fewer operational variables, unknown under contention); prefer B within A until measurements justify an upstream-supported knob. Do not copy either candidate or increase pool size by default. Late exposure: shared-store topology, independent authority/control progress and response contracts; tuning alone is reversible. Prerequisites: selected provider/adapter, context propagation, pool envelope and deadline policy; no new numeric SLO. Smallest falsifier: legitimate short-circuiting checks with an intentionally slow sibling plus an independent bounded check, then a deadline-expiring query; assert correct decisions/errors, released/replaced slots, independent progress and no restart; capture connection churn and latency separately. No production/test LOC estimate without selected owner profile.

### Immutable policy identity is not the mutable latest-model pointer (S1/S5; questions 07/10/16) — 2026-12-14

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Conditional P0 for sensitive dispatch using superseded policy. Disposition: already covered/prove; upstream documented tradeoff, not an incident or vulnerability claim.

**Evidence and diagnosis critique.** [Merged #3483 at 94c02e59](https://github.com/openfga/openfga/tree/94c02e5952f4af6215b9a4576519403bf1e25f68) adds an opt-in latest-model TTL cache, default disabled. [Main at b97ce661 documentation](https://github.com/openfga/openfga/blob/b97ce6610d4643c9796be09a8a4cf44e17476011/docs/caching.md#latest-authorization-model-cache) explicitly states local-only invalidation, remote TTL staleness and replica-lag-plus-TTL exposure; HIGHER_CONSISTENCY does not bypass model caches, explicit model ID avoids this latest-pointer cache. [Main changelog](https://github.com/openfga/openfga/blob/b97ce6610d4643c9796be09a8a4cf44e17476011/CHANGELOG.md) lists it under Unreleased, not v1.23.1. Inspected selected wrapper/config/docs and tests in #3483: model_caching.go pre-registers an atomic entry before lookup, forgets flight and deletes on local write even on error; tests cover disabled TTL, failed-write invalidation, late fill versus replacement and concurrent writers settling on last model. Counterevidence: the tests exercise local wrappers, not two production nodes or the replica freshness guarantee; an in-flight request may still receive the old model, which the documentation acknowledges. Model definitions are immutable, selection of the effective model is not; a correct explicit ID can itself be superseded. Distinct from the previous incomplete decision cache advisory and tuple-feed continuity. No first released feature version, independent execution, or actual incorrect sensitive dispatch established.

**Owner fit and proportionality critique.** The same OD-012 pins require evidence of policy/model identity, owner/generation and source/projection revision at actual dispatch; Management already recommends pinning the immutable model ID and store. A: retain owner-selected effective policy/model binding and explicit provider model ID; reject or re-evaluate stale binding according to current owner contract (U9/N9/C2: narrow existing port, expected strong behavior conditional on freshness checks). B: no latest-model cache in first profile, ordinary current model lookup (U8/N7/C1: simplest avoids opt-in TTL but does not prove correct model or replica/source continuity). Prefer B operationally within A; no additional policy store, global revision, protocol field or new decision gate. Late exposure: stable public decision provenance and model activation semantics; expensive if a generic provider response is treated as proof of current authority. Prerequisites: current model selection is owner-bound, exact provider release and store/replica profile. Smallest falsifier: two disposable provider instances, old model allows and new model denies the synthetic operation, delay one node's latest-pointer observation, then send an authenticated request for the newly denied synthetic operation through each path; neither may dispatch under the superseded policy. A separately declared non-sensitive historical read is outside this dispatch guarantee. Repeat for a correct old explicit model ID to distinguish immutable identity from current selection. No offensive test, live credential or product qualification.

All ratings are ordinal U (fitness confidence), N (expected reliability), C (complexity, higher worse), not probabilities or approval. These three owner-local witnesses reuse the existing IAM question IDs and criteria; no change to accepted decisions, product code, board scores, or new gap IDs. Two author critiques are recorded above; independent review and actual owner qualification remain open. Screening also considered LangGraph SDK stream overflow/failed replacement, Paradev and Conductor OSS (reference infrastructure, not the closed-source Conductor product); their separate source/owner matches were not completed in this batch.

## Comparative evidence

| Concern | Keycloak 26.8.1 | ZITADEL v4.19.5 | Reusable implication |
| --- | --- | --- | --- |
| Shared human identity | Documents multiple organization memberships; `UNMANAGED` membership removal preserves the realm account, while `MANAGED` membership can carry account-deletion consequences. [Source][kc-members] | External project roles permit A/B access without copying an account, but the user has one owning organization. [Roles][zit-external], [B2B ownership][zit-b2b] | Cross-organization access and independent customer offboarding are separate capabilities. |
| Existing membership migration | New organization-IdP links default to `UNMANAGED` in 26.8; existing links migrate as `MANAGED`. [Source][kc-268] | User/owning-organization deactivation affects authentication beyond one external role assignment. [Source][zit-auth] | Inspect inherited relationships and identity ownership rather than infer lifecycle from a current default. |
| Required organization SSO | Existing local credentials can affect identity-first routing. [Source][kc-login] | The reviewed Login V2 organization-bound request rejects a session whose user owner differs from the requested organization. [Source][zit-auth-request] | An organization claim or IdP hint does not prove target-organization authentication provenance. |
| Delegated administration | Organization-member deletion requires organization and user-management authority; global user deletion also uses user management. [Member endpoint][kc-member-api], [user endpoint][kc-user-api] | Project Grants delegate a bounded role subset; permission roles separate grant mutation from user mutation. [Grants][zit-grants], [permissions][zit-permissions] | Native delegated administration can save product work if the ownership model fits; broad IAM administration is not automatically a tenant-safe product admin API. |
| SCIM support | 26.8 documents supported Users and Groups; realm User deletion removes the realm account, and organization groups are excluded from the reviewed SCIM path. [Release][kc-268], [deletion][kc-scim-delete], [groups][kc-scim-groups] | Tagged SCIM API is Preview and User-only; `active` maps to user state and deletion calls `RemoveUserV2`. [Guide][zit-scim], [API][zit-scim-api], [handler][zit-scim-handler] | Protocol availability does not establish membership-only offboarding for shared identity. |
| TypeScript clients | Official TypeScript admin client. [Source][kc-client] | Typed Protobuf client and Node transport. [Source][zit-client] | SDKs reduce protocol work while product identity bindings and authorization policy remain consumer-owned. |

The original study's neutral-owner proposal for shared ZITADEL users is an **inference**
about product fit, not evidence that every SSO/provisioning path works under that model.
Likewise, choosing `UNMANAGED` membership is not a complete Keycloak security integration:
administrative permissions, linking, recovery roots and revocation still need explicit policy.

## Cross-system consistency

OpenFGA's [tuple storage contract][fga-storage] defines its own transaction boundary.
It does not atomically commit an IAM change or a consumer business transaction.
The reviewed ZITADEL event store queues executions transactionally, but its worker can
cancel failed or expired executions; asynchronous targets are not proof of complete
downstream delivery. [Enqueue][zit-enqueue], [worker][zit-worker], [target execution][zit-targets].

Reusable engineering consequences from those facts are:

- Give projection commands stable identities and source revisions; reconcile gaps and retries.
- Distinguish JWT validation, expiry, introspection and relationship checks: they prove different facts.
- Decide stale-data behavior per consuming capability rather than apply one global cache TTL.
- Keep membership removal, authorization revocation and runtime-effect cutoff as separate evidence.
- Do not report that a running external effect stopped merely because a webhook was received.

These are comparison lessons. Exact freshness windows, failure policy and cutoff contracts
belong to each consuming product's accepted decisions; the shared study creates no new gate.

## Reusable modeling lessons

One person can have independent memberships in A and B while retaining stable identity.
Removing A should be modeled separately from destroying that person's account or recovery root.
An IAM organization, project, group or grant is an external representation; naming similarity
does not make it the authority for a product Team, Task, Tenant or deployment.

OAuth client, service account, human subject, acting principal, persistent agent and ephemeral
execution identity also have different lifecycles. The reviewed ZITADEL [token exchange][zit-exchange]
records an actor and requires impersonation permission; that is not proof of bounded,
task-specific AI delegation.

Provider-neutral technical adapters can be reused across products while membership policy,
commercial entitlements and operation preconditions stay with their existing owners.
Neither native Console workflows nor custom admin UI should be presumed cheaper without
comparing the actual safe workflow and measured implementation/operational effort.

## Limits and retained owner questions

The dated review does not establish mandatory target-organization SSO under every existing
session, linking or reauthentication path. It does not qualify customer-scoped SCIM,
cross-tenant administration, HA, backup/restore, last-administrator recovery or deployment cost.
Its backend LOC envelopes and /10 fit scores were low-confidence planning judgments;
they are intentionally not promoted into shared measured facts here.

Thousands of accounts are not evidence of thousands of concurrently active agents.
A relevant workload would specify authentication/renewal rates, relationship checks/writes,
revocation fan-out, saturation, tail latency and recovery. No such campaign was run in this study.
The reviewed ZITADEL core and Login application have separate [AGPLv3][zit-license] and
[MIT][zit-login-license] license files; exact distribution choices remain an adoption concern.
Current provider versions and behavior require a fresh source review before a new selection.

## Primary references retained from the dated review

[original]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/981dd836ca3d35b764561bdc11dc2e0544d83416/docs/research/identity-provider-comparison-2026-10-21.md
[od012]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/981dd836ca3d35b764561bdc11dc2e0544d83416/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md
[kc-release]: https://github.com/keycloak/keycloak/releases/tag/26.8.1
[zit-release]: https://github.com/zitadel/zitadel/releases/tag/v4.19.5
[fga-release]: https://github.com/openfga/openfga/releases/tag/v1.22.0
[kc-members]: https://github.com/keycloak/keycloak/blob/26.8.1/docs/documentation/server_admin/topics/organizations/managing-members.adoc
[kc-268]: https://www.keycloak.org/2026/10/keycloak-2680-released
[kc-login]: https://github.com/keycloak/keycloak/blob/26.8.1/docs/documentation/server_admin/topics/organizations/authenticating-members.adoc
[kc-member-api]: https://github.com/keycloak/keycloak/blob/26.8.1/services/src/main/java/org/keycloak/organization/admin/resource/OrganizationMemberResource.java
[kc-user-api]: https://github.com/keycloak/keycloak/blob/26.8.1/services/src/main/java/org/keycloak/services/resources/admin/UserResource.java
[kc-scim-delete]: https://github.com/keycloak/keycloak/blob/26.8.1/scim/model/src/main/java/org/keycloak/scim/model/user/UserResourceTypeProvider.java
[kc-scim-groups]: https://github.com/keycloak/keycloak/blob/26.8.1/scim/model/src/main/java/org/keycloak/scim/model/group/GroupCoreModelSchema.java
[kc-client]: https://github.com/keycloak/keycloak/blob/26.8.1/js/libs/keycloak-admin-client/README.md
[zit-external]: https://github.com/zitadel/zitadel/blob/v4.19.5/apps/docs/content/concepts/features/external-user-grant.mdx
[zit-b2b]: https://github.com/zitadel/zitadel/blob/v4.19.5/apps/docs/content/guides/solution-scenarios/b2b.mdx
[zit-auth]: https://github.com/zitadel/zitadel/blob/v4.19.5/internal/command/user_auth.go
[zit-auth-request]: https://github.com/zitadel/zitadel/blob/v4.19.5/internal/command/auth_request.go
[zit-grants]: https://github.com/zitadel/zitadel/blob/v4.19.5/apps/docs/content/concepts/structure/granted_projects.mdx
[zit-permissions]: https://github.com/zitadel/zitadel/blob/v4.19.5/cmd/defaults.yaml
[zit-scim]: https://github.com/zitadel/zitadel/blob/v4.19.5/apps/docs/content/guides/manage/user/scim2.mdx
[zit-scim-api]: https://github.com/zitadel/zitadel/blob/v4.19.5/apps/docs/content/apis/scim2.mdx
[zit-scim-handler]: https://github.com/zitadel/zitadel/blob/v4.19.5/internal/api/scim/resources/user.go
[zit-client]: https://github.com/zitadel/zitadel/blob/v4.19.5/packages/zitadel-client/README.md
[zit-enqueue]: https://github.com/zitadel/zitadel/blob/v4.19.5/internal/eventstore/v3/push.go
[zit-worker]: https://github.com/zitadel/zitadel/blob/v4.19.5/internal/execution/worker.go
[zit-targets]: https://github.com/zitadel/zitadel/blob/v4.19.5/internal/execution/execution.go
[zit-exchange]: https://github.com/zitadel/zitadel/blob/v4.19.5/apps/docs/content/guides/integrate/token-exchange.mdx
[fga-storage]: https://github.com/openfga/openfga/blob/v1.22.0/pkg/storage/storage.go
[zit-license]: https://github.com/zitadel/zitadel/blob/v4.19.5/LICENSE
[zit-login-license]: https://github.com/zitadel/zitadel/blob/v4.19.5/apps/login/LICENSE

## IAM follow-up and Identity plan review — 2026-11-26

### Checkpoint and preserved history

The owner asked to record the recommended answers from the 28 October IAM review,
including the alternatives, and to compare them with the expanded Identity and
Review Router plans. The original [18-question report](../../evidence/imports/iam/iam-open-decisions-review-2026-10-28.md)
is preserved byte-for-byte, including its then-unaccepted status, low-confidence
estimates, sources and statement that the requested model was unavailable in that
earlier round. Its SHA-256 is
`17b419739e86f0dfd286914d070be85d3152160e1c312966b703642f3f791c65`
(90,525 UTF-8 bytes). The accompanying [historical status patch](../../evidence/imports/iam/platform-agent-principal-status.patch)
is evidence of the earlier unpublished correction, not an instruction to apply
it blindly to a later checkout.

The owner's 26 November endorsement selects the recommended **design directions
with their stated scope and growth conditions**. It does not retroactively change
the October report, accept every alternative, approve implementation, qualify a
provider, choose numerical SLOs or resolve the newly identified trust-policy
questions below. Product records retain their decision authority. In particular,
Keycloak plus OpenFGA is the preferred stack direction; exact provider admission
and OD-012's remaining contracts are still open.

### Recommended answers endorsed by the owner

Numbers are the stable question numbers in the archived report. This table is a
selection/history index, not a second product policy or a complete IAM schema.

| Question | Selected direction and limit | Product owner |
| --- | --- | --- |
| 01 | Product authority owns membership and rich grant lifecycle in its PostgreSQL; Keycloak authenticates and OpenFGA projects the needed relations. One writer per fact; no shared business database. | Platform / standalone authority; Orchestrator OD-012 |
| 02 | Independent common account first; corporate authentication and recovery must be scoped before enterprise SSO is admitted. Target remains independent A/B memberships with no A-controlled root opening B. Enforceability of social-root custody remains the November P0/P2 question below. | Identity plus each product authority |
| 03 | Personal Fully Local uses one owner and protected Desktop/CLI enrollment; collaboration uses the server self-hosted profile. No allow-all or hosted-service prerequisite. | Orchestrator OD-012 / OD-040 |
| 04 | Versioned fixed roles, explicit bounded permissions and a separate grantable set first; custom-role growth is deferred. | Product Access and Authority |
| 05 | Editing an Agent version, activating it and binding execution authority are distinct permissions. | Orchestrator Agent / Access owners |
| 06 | Finite human delegation; authorized administrators issue autonomous organization grants. Bounded self-service templates are a later growth path. | Product authority / Run Orchestration |
| 07 | Authoritative sensitive decisions, declared bounded freshness for eligible lower-risk reads, and fail-closed uncertainty. No numerical freshness target selected here. | Each consuming feature / OD-012 / OD-031 |
| 08 | Owning operations atomically reserve or consume single-use approvals and budgets; an FGA eligibility check does not reserve capacity. | Owning effect / budget context |
| 09 | Narrowed access closes affected disclosure and starts clean authorized context; use isolated contexts for particularly sensitive work. No promise that a model or human forgets data already disclosed. | Agent context / information owners |
| 10 | Exact-action approval bound to arguments and scope, followed by execution-time revalidation; begin with one concrete dangerous operation. MFA and assignment remain distinct. | Orchestrator OD-032 / owning feature |
| 11 | Redacted support diagnostics and authority-reducing emergency behavior by default; customer-authorized temporary support access only when needed. Recovery is a separate operation. | Each product's administration owner |
| 12 | Product-owned BFF and server-held tokens; protected cookies and exact Target binding. | Each product session owner |
| 13 | Verified workload identity plus audience-bound product invocation context at real service boundaries. Dapr/mTLS is not a product grant; rare sensitive calls may resolve an opaque context reference. | Service / consuming feature owners |
| 14 | Personal and organization connection ownership are distinct; connect/configure/use remain separate capabilities. Start with one provider. | External integration owner, OD-034 |
| 15 | Shared FGA store for the first measured authority/environment envelope, with explicit scope and limits; routing port permits later measured separation. No speculative fleet manager. | Product authority |
| 16 | Restore closed, establish authority continuity, and rebuild/reconcile projections before reopening. Unprovable continuity needs explicit new-target/recovery treatment. | Authority / deployment owners |
| 17 | Offboard-to-rehire creates a new membership period with baseline roles only; sensitive grants require fresh decisions. Temporary suspension is a different transition. | Product Access and Authority / provisioning adapter; Identity supplies principal lifecycle |
| 18 | Bounded personal-queue queries with current authorization before disclosure, counts and pagination; deduplicate the same Task across membership paths. | Orchestrator Work / query owner |

The archive retains all three alternatives, confidence/reliability/complexity
scores and scoped production TS estimates for every question. Those estimates are
dated, overlap and are not additive. Selecting a direction does not make that
old code estimate a commitment or transfer product ownership to this repository.

### Independent review of the new plans

Three separate critics were actually run on **gpt-6.1-sol, xhigh** in this round:
account security, product/authority boundaries, and Review Router migration.
They then cross-checked each other's concrete counterexamples. The coordinator
re-read the owning text and primary sources. These are assistant-agent source
reviews, not human approval or executed exploit/provider qualification.

| Source | Exact reviewed revision |
| --- | --- |
| Identity PR #1 | `ae61c972c8e4b40062c36dcc13c8075a5e1b002e` |
| Review Router PR #1010 | `5c6b78776244d22c30a6d02aa05a0fa8c7d52959` |
| Orchestrator main | `3dccf2c53bf11f3939a19734a58f5e64d96673d0` |
| Platform main | `76fc9734f6128b78c7a8b1bc858859fb1cbe835a` |
| Review Router source | `f20a75edbc7eff11be4f2423fb2e723f6e484223` |

The Orchestrator difference from Identity's `b622026a` baseline was one AGENTS
navigation edit, not an IAM semantic change. Review Router #1007 subsequently
advanced from `1a80c51e` to `2bb8a08da0f1ec6915750fcf3db01036dca0defd`;
the inspected one-commit, seven-path delta did not change auth, SCM custody or
SQL/schema paths. Neither observation adopts that unmerged PR.

**Preserved boundaries:** Keycloak handles login/factors; Identity handles stable
global account lifecycle; products retain local principals, memberships, grants,
SCM credentials, sessions and business data. Platform consumes Orchestrator
API/SDK; standalone and Fully Local have no unconditional hosted Identity
dependency. Mandatory meaningful Get Modular composition, independent public
contracts and actual Dapr/Protobuf process boundaries remain compatible.
OpenFGA need not be installed in the account-lifecycle service or in a simple
consumer merely because it is selected for Orchestrator resource authorization.

Existing corrections are real and are not new findings: immutable account and
attachment generations; no generation upgrade through status refresh; original
evidence expiry; never-bound legacy migration; terminal cleanup participants,
receipts and product fences; actual factor provenance; monotonic first-factor
bootstrap restrictions; and controlled competing Keycloak mutation channels.

| Review ID | Disposition and counterexample | Minimal owner action |
| --- | --- | --- |
| IAM-N26-01 | Security-critical **open profile decision**, confidence 8/10. A public social account initially treated as personal can later come under company-controlled recovery; correct B membership checks do not stop A from authenticating as the same person. Existing D3 already acknowledges the risk, but no ongoing custody/proof mechanism is qualified. | Identity D3/P0/P2 specifies unknown/changing custody, independent or scoped proof, and a falsifying A-to-B continuation test. Preserve direct GitHub/GitLab login. Do not claim a runtime vulnerability or silently impose MFA on every ordinary login. |
| IAM-N26-02 | **Contract clarification**, confidence 8/10. First consumer attachment must not commit after closure captured a manifest that omitted it. A generic account transaction may intend this, but the exact interleaving was not named. | Serialize first attach/reattach and closure through the existing account lifecycle gate. Attach wins: included in manifest. Closure wins: no new attachment or usable active response. Test both orders and a delayed callback. |
| IAM-N26-03 | **P2 wording/test correction**, confidence 8/10. Review Router permits a new central-only user without native proof, yet universally promises webhook/first-login convergence. A later GitHub webhook can create an uncorrelated native owner; no-auto-merge correctly yields a conflict. | Promise convergence for the same proven native identity only. Preserve the deliberate new-account path and add the deferred-proof collision case; do not invent email correlation or an account-merging system. |
| IAM-N26-04 | **Open session-scope contract**, confidence 8/10 that the bound needs specifying. Missed native Keycloak single-session/client logout is invisible to an unchanged account epoch and attachment generation; workload account-status refresh does not prove the particular SSO session still exists. | Identity D8 and consumer R0 inventory exposed session controls. Select canonical product revocation, a qualified provider-session check, or an explicitly finite best-effort horizon. Do not label the account freshness candidate as the native-session bound. |

These are two precise consistency fixes and two remaining admission choices.
They do not justify replacing the approved service architecture. Related root
removal/credential recovery must be assigned an explicit session-invalidation
scope in the same operation inventory; the open-ended prior wording is not
evidence of a separate confirmed defect.

### Fresh primary evidence and limits

[GitLab enterprise-user documentation](https://docs.gitlab.com/user/enterprise_user/)
describes automatic claiming of eligible accounts after domain verification,
including existing accounts. The [enterprise-user API](https://docs.gitlab.com/api/group_enterprise_users/)
documents primary-email administration and disabling 2FA. The inference is that
enrollment-time classification alone cannot prove continuing independent custody;
these sources do not demonstrate an end-to-end takeover of our unimplemented
Keycloak profile. Ordinary provider ID/email output is not itself such proof.

[Keycloak administration](https://www.keycloak.org/docs/latest/server_admin/)
distinguishes native session/application termination and client notification,
and warns that session sign-out does not itself invalidate outstanding access
tokens. Our account/attachment status is a different fact. The actual deployed
version, enabled channels and resulting enforcement remain P2/P4 qualification.

Review Router [CI 45834320649](https://github.com/777genius/review-router-ai/actions/runs/45834320649)
was successful for the **reviewed old head**: two jobs executed successfully and
ten were skipped by Draft policy. That was not an executed auth/DB/E2E campaign.
Identity had no configured workflow at that snapshot. Subsequent documentation
heads require their own evidence; earlier hashes and CI results remain historical.

### Owning continuation

- [Identity planning PR #1](https://github.com/agent-teams-ai/identity/pull/1):
  account/proof/session choices and precise closure contract.
- [Review Router planning PR #1010](https://github.com/777genius/review-router-ai/pull/1010):
  actual local migration, callback and SCM boundaries.
- [Orchestrator OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md):
  selected product directions, local authority and graph qualification.
- [Platform boundary](https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/architecture/platform-orchestrator-boundary.md):
  hosted product authority and independent Orchestrator relationship.

These PR/main links are navigation to current owner state; the exact snapshots
above remain the evidence for this review. Research cannot close their decisions,
accept an ADR or authorize implementation. The current assignment remains
Markdown documentation and review.

### Publication disposition — observed 2026-12-01

The November 26 review and its archived source pins remain historical; no claim
is made that the later merged implementation has been independently requalified.
The companion planning documents have since been merged: [Identity #1](https://github.com/agent-teams-ai/identity/pull/1)
(2026-11-27, [6cf83fc5](https://github.com/agent-teams-ai/identity/commit/6cf83fc591b8fb0942fff0f840bc4a57c419b5d3)),
[Review Router #1010](https://github.com/777genius/review-router-ai/pull/1010)
(2026-11-27, [935202f3](https://github.com/777genius/review-router-ai/commit/935202f39136c8848b1f174a1758d1dfadb43f5e)),
and [Platform #64](https://github.com/agent-teams-ai/agent-teams-platform/pull/64)
(2026-11-28, [9e3526fa](https://github.com/agent-teams-ai/agent-teams-platform/commit/9e3526faf18a9a0ca9dab0e666c86d3107ebec4f)).
[Orchestrator #111](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/111)
remains open and in Draft at observed head `ac6784212d9714b6d0572c8e7112b37b573a06ab`.
This is GitHub publication evidence only. Product-owner records, not this
research or the merge of a planning PR, determine the current selection and
qualification of account, session and provider contracts.
