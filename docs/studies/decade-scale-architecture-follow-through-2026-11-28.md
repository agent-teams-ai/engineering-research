---
id: research.studies.decade-scale-architecture-follow-through-2026-11-28
type: study
status: active
owner: research/maintainers
summary: Pinned audit of costly-to-change contracts, existing coverage, concrete missing acceptance evidence and bounded owner follow-through.
---

# Decade Scale Architecture Follow Through 2026-11-28

## Scope and status

Research date: **2026-11-28**. The owner requested a decade-long view of the
greenfield Platform, Orchestrator and **Runtime architecture PROGRAM v3**,
with emphasis on omissions that become expensive after public contracts and
durable data exist. This is a source audit and a bounded planning follow-through,
not a claim that the products already implement or qualify the scenarios below.

### Agent start here

1. Refresh the affected owner's current plan and accepted decisions. Use the
   findings below only for the assigned boundary; an interesting finding is
   not an assignment to build another subsystem.
2. Preserve the already-covered requirements in the counterevidence table.
   Distinguish a missing principle from a missing first acceptance record.
3. For the first applicable slice, put the owner, promised behavior, unsupported
   behavior and smallest falsifying scenario in its existing plan. Resolve
   public/durable semantics before dependent implementation; independent slices
   may continue. Record actual execution separately from planned checks.
4. Update the affected owner record and this study's evidence if a result changes
   the conclusion. Keep past source identities rather than redating old evidence.

The [central evolution guide][central-evolution] owns common authoring guidance.
The [publication and verification record](../../evidence/reviews/decade-scale-architecture-2026-11-28/publication.md)
records the four completed product/central merges and actual main checks on
2026-11-29. It distinguishes successful native validation from the remaining
shared managed-Docs authorization failure; it does not qualify the new planned
product behaviors or decade-scale capacity.
The [delivery checkpoint](../../evidence/reviews/decade-scale-architecture-2026-11-28/delivery.md)
distinguishes the published research from reviewed product/central branches
whose direct-main delivery was refused by native protection.
The [follow-up verification](../../evidence/reviews/decade-scale-architecture-2026-11-28/follow-up.md)
records additional native checks, the remaining qualification failure and the
refreshed publication boundary without relabeling earlier evidence.
Product decisions remain in [Orchestrator evolution attributes][orchestrator-route],
[Platform research integration][platform-route] and the
[Runtime greenfield plan][runtime-route]. Offline-first, local LLM and
cross-instance synchronization already have a separate assigned workstream in
the [central delivery plan][central-plan]; this study does not select their
merge algorithm or create a second workstream.

### Execution handoff — 2026-11-29

The four documentation deliveries above are complete. The existing owner plans
already contain the promised observations and rejecting cases; they remain the
single implementation and acceptance records. The table below is navigation to
their next activation point, not another normative backlog or a claim that those
scenarios ran. Refresh the linked owner state before assigning the next slice.

**Planning scope clarified on 2026-11-29:** this follow-through completes plans
and documentation. Its acceptance is coherent selected/proposed status, one
semantic owner per concern, explicit dependencies and activation points, and
positive/rejecting acceptance at the existing owner. Product implementation is
not assigned by this task. An explicitly owned future implementation or
qualification gate does not keep this planning delivery open; it still applies
before its dependent product slice. Unresolved choices remain open and must be
resolved through their owner before dependent contracts or code are fixed.

| Finding | Existing owner and acceptance record | Next activation point |
| --- | --- | --- |
| DS-01 | Central [incident #477](https://github.com/agent-teams-ai/.github/issues/477), Orchestrator's [managed migration #111](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/111), and [Platform's owned admission follow-through][current-platform-admission] | Continue the qualified reader/policy/registry transition under its existing owner; close only with actual affected-consumer authorization and semantic results, including Platform |
| DS-02 | Orchestrator [OD-029 archive questions][current-archive] and Platform [Project Management portable records][current-project-records] | Resolve the promised archive/import meaning before exposing that contract; implement its independent-read and rejecting cases with the selected product slice |
| DS-03 | Orchestrator [OD-027 settings][current-settings], Platform [Deployment Management][current-deployment-settings] and Runtime [S3–S5][current-runtime-explanation] | At the first relevant settings surface, qualify its value/revision/apply/reset meaning; keep observed engine files distinct from verified application |
| DS-04 | Orchestrator [OD-016 recovery][current-recovery] and Platform [Project Management outcomes][current-project-outcomes] | Before the first public SDK/wire outcome, qualify stable reasons, safe fallback and authorized recovery through the owning adapter |
| DS-05 | Orchestrator [repository tooling][current-feedback] and the [Runtime greenfield plan][runtime-route] | Capture the first real private-leaf/public-contract feedback baseline at the existing consumer milestone, before accepting affected-selection/cache optimizations |
| DS-06 | Orchestrator [protected-payload security owner][current-crypto] | Preserve the existing algorithm/key/context identities in the first storage format; qualify mixed readers and interrupted migration when a second algorithm profile is selected |

DS-02–05 have pending product acceptance in this study; DS-06 transition
qualification is conditional.
They do not hold up independent slices. For the assigned slice, the existing
owner record should link the accepted scope, implementation revision and exact
executed command/environment, with both the promised observation and rejecting
result. Preserve an explicit unsupported or still-unqualified result instead of
closing the item from a merged plan, compilation or an unrelated successful suite.
Runtime's [current implementation boundary][current-runtime-instructions]
specifically treats existing code as historical behavioral evidence, not the
greenfield v3 baseline; ordinary S1–S5 and capacity C0–C3 stay separate.

DS-01 remains an open execution incident. At the **2026-11-29 11:30 UTC**
checkpoint, Central [#486](https://github.com/agent-teams-ai/.github/pull/486)
is Ready and unmerged at `9fe56c877016fa797c1979173d89c21ff4895fad`.
Its [finite subject set][current-transition-subjects] is Runtime, Token,
Extension Foundation and Orchestrator; its [operational authorization slots][current-transition-authority]
remain null. Source preparation and successful native checks do not activate
the transition or establish consumer admission. **Platform is outside that
finite set** and follows its [own existing plan][current-platform-admission]
under issue #477; merging #486 alone cannot close Platform's failure.
Refresh the current source and owner before executing either route. Do not
substitute an unqualified pin change, policy rollback or copied success receipt
for a qualified consumer transition. The earlier unbound/draft observation and
its actual failures remain in the [historical closeout](../../evidence/reviews/decade-scale-architecture-2026-11-28/closeout.md).

Offline-first remains the separately assigned workstream in the
[central delivery plan][central-plan] and
[proposal #475](https://github.com/agent-teams-ai/.github/pull/475). Its draft
status does not select a synchronization engine or qualify conflict/deletion
behavior. Follow its owner before dependent offline implementation.

The [closeout record](../../evidence/reviews/decade-scale-architecture-2026-11-28/closeout.md)
retains the owner audits, exact reviews and subsequent delivery observations.
The [planning completion record](../../evidence/reviews/decade-scale-architecture-2026-11-28/plan-completion.md)
records the later scope clarification, bounded corrections and their own
review/publication evidence without redating those earlier observations.

### Refresh of open decision routes — 2026-11-30

The previous three product planning heads are unchanged at this inspection:
[Platform `3a5316bf`](https://github.com/agent-teams-ai/agent-teams-platform/commit/3a5316bfa2949ab87b00406b08e4738d9f175568),
[Orchestrator `88e3d608`](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/88e3d6081055b3d16b0369197729adab2fa2867d)
and [AR `be8a55df`](https://github.com/agent-teams-ai/agent-runtime/commit/be8a55df3f5cf177a08fe7e2c5492c957872cbaf).
The six findings above remain applicable at their existing activation points.
Their implementation evidence has not been refreshed by this source comparison.

- Central [`1784dbe5`](https://github.com/agent-teams-ai/.github/commit/1784dbe5fcf41e1f3329e8aa0c563fc4346f7f4b)
  includes the qualified Orchestrator-v6 cohort. The newer finite transition
  [#498](https://github.com/agent-teams-ai/.github/pull/498) and independent
  rollout proposal [#496](https://github.com/agent-teams-ai/.github/pull/496)
  are still Draft at inspection. DS-01 remains owner work under #477;
  qualification of a cohort is not consumer activation, and Platform requires
  its own admission evidence.
- [Orchestrator #111](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/111)
  at `1516c9e89aee737fe80e3debf4a532c37df004ac` adds a substantive IAM
  first-capability candidate under OD-012. Reuse and reconcile that candidate
  rather than starting a parallel identity design. Exact principal/provider
  topology, proof freshness, accepted ADR and actual managed/standalone
  conformance remain unresolved.
- [Offline proposal #475](https://github.com/agent-teams-ai/.github/pull/475)
  remains Draft. AR [#245](https://github.com/agent-teams-ai/agent-runtime/issues/245)
  and [#246](https://github.com/agent-teams-ai/agent-runtime/issues/246) remain
  open; PostgreSQL selection for Fully Local is not an open engine choice.
- [Central #499](https://github.com/agent-teams-ai/.github/pull/499)
  is a new Draft contract-first authoring proposal, not automatic consumer
  adoption. Its independently packaged contract/implementation direction
  complements, rather than replaces, producer-owned semantic languages and
  consumer-owned ports. The
  [new memory study](agent-memory-multi-agent-architecture-2026-11-30.md)
  reinforces owner-controlled grant, fact provenance and revision semantics;
  it does not establish a selected Memory engine or transfer identity,
  runtime custody or orchestration authority to a memory library.

The joint [Platform-Orchestrator review](https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/architecture/platform-orchestrator-review/README.md)
already owns the eight boundary matrices and failure traces. Its strategic
ownership need not be redesigned. The remaining exact boundary decisions
concern principal/scope identity, composite scope request/recovery, revocation
at the receiver, independent restore/retention, commercial/deployment
authority and supported producer/consumer versions. Capture their closure in
the existing owner records before dependent implementation, not by adding a
second backlog or treating a proposed contract as accepted.

Prepared owner-document deliveries at this checkpoint:
[Platform #70](https://github.com/agent-teams-ai/agent-teams-platform/pull/70),
[Orchestrator #117](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/117)
and [AR #269](https://github.com/agent-teams-ai/agent-runtime/pull/269).
They add navigation and review ordering only; their own PR/merge and check
status must be read from GitHub, not inferred from this checkpoint.
No production implementation or new product E2E is assigned or claimed.

### Inspected source identities

| Subject | Exact baseline | Evidence class and limits |
| --- | --- | --- |
| Organization guidance | `.github` `f18bc15cc5fc649e4a1ca32780de82ab907f7d70` | Maintained guidance, governance and selected recovery source; no new source qualification |
| Orchestrator | `2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2` | Accepted ADRs, open decisions, context dossiers and tooling plan after the documentation merges |
| Platform | `9e3526faf18a9a0ca9dab0e666c86d3107ebec4f` | Current plans, Project Management application/domain contracts and inspected tests; not a deployed durability result |
| Runtime v3 | `9655a4d5ccd97f1dee823fe7bc1660f72a58648c` | Architecture PROGRAM, ordinary S1–S5 and configuration/Host contracts; C0–C3 remains separate |
| Engineering Research | `44be6dd27bd4fd26e0184365d6275aca988845b1` | Existing composition, enterprise execution and preimplementation studies reused, not replaced |

Repository evidence is pinned below. External sources were read on this date;
books are supported by their authors' chapters, official excerpts or publisher
tables of contents. A publisher description is not a claim to have executed its
examples or read unavailable chapters. `Not found in inspected scope` is a
bounded search result, not proof of repository-wide absence.

## Evidence and counterevidence

### DS-01. Independent evolution includes the development control plane

**Finding: concrete dated failure and existing owner work, not a newly discovered
unowned incident.** The actual Platform and Orchestrator main runs
[46183269689][platform-docs-run] and [46183978343][orchestrator-docs-run]
failed in trusted authorization on 2026-11-28 with `DOCS_GATE_POLICY_REJECTED`.
The pinned `b30455e32cf5d54ade6d8301637701347e4ce57c` controller encountered
current policy fields outside its closed schema before validating consumer
documentation. These observations do not establish that every global policy
dependency is accidental or that authorization should be scoped away.

The current central baseline already contains bounded B304 incident/recovery
preparation for one exact Runtime registry incident and explicit generation/runtime
policy handling. That preparation supplies no active authority or consumer
qualification; Platform authority/proof staging remains explicitly denied. It
does not establish a repair of these Platform/Orchestrator failures. Separately,
[central PR #467][central-467] was merged at 19:34:55 UTC; it repaired ordinal
authorization-digest serialization, a different failure from the later
policy-schema rejection. Do not label #467 still open, treat it as fixing every
consumer failure, or replace the assigned recovery with another controller.

**Architectural consequence (inference):** independently versioned consumers
need an explicit supported-reader policy for shared development infrastructure,
just as public data protocols do. Before a new registry/policy version is
published, test one still-supported unchanged consumer against it. Preserve
global revocation, relevant cross-consumer invariants and exact selected-receipt
validation. Unknown security semantics must remain rejected. Reader-first
rollout or a qualified versioned envelope are options for the existing owner;
ignoring unknown authority fields is not a valid compatibility mechanism.

**First falsifier:** adding a genuinely irrelevant, supported new profile breaks
an unchanged valid consumer; the counterpart rejects a malformed selected
receipt or a relevant revoked authority. Record why a global dependency is
relevant rather than blindly excluding it. Reuse existing central/native
fixtures, source succession and consumer qualification.

**Counterevidence and verification:** on the pinned central baseline,
`node --test scripts/docs-managed-runtime-policy.test.ts` was executed on
Node 24.22.3: **3 passed, 0 failed/skipped**. It confirms closed historical/patched
runtime selection and rejection of unknown policy identities. This focused
execution neither reproduces the two hosted failures nor qualifies a repair,
the whole central repository or a new Node lane. The existing source is
[runtime policy][central-runtime-policy] and [bounded recovery][central-recovery].
Google's dependency-management and large-scale-change chapters supply the
general reasoning; the incident supplies our concrete case. [S1, S2, S5]

### DS-02. A user's project must have an explicit survival promise

**Finding: partial.** Versioned owner exports, provenance, erasure and retention
already exist in the [central baseline][central-evolution-baseline]. Orchestrator's [ADR-0085][observation-adr]
specifies protected diagnostic export, while [Orchestration Scope][scope-dossier]
does not own the product's export semantics. The first user-facing project
archive/read/import contract remains a specific follow-through in OD-029,
not a missing universal portability principle.

Keep three promises separate: an independently readable archive of permitted
user material; import through owner-approved format/migration rules; and new
execution or continuation under current authority. A physical backup, native
Temporal history and a provider checkpoint do not automatically satisfy any
other promise. [ADR-0116][temporal-adr] already rules out pretending to make
native engine history provider-independent.

**First falsifier:** export one completed Work with an artifact and permitted
history, then read it on a clean setup without the original cloud and optional
extension. Report missing extension-owned content or unsupported versions
explicitly. For an offered import, preserve source identities, redaction,
erasure/retention constraints and incompleteness; reject corruption. Imported
grants, secrets or old effect receipts cannot confer execution authority.
Continuation creates an authorized successor operation and never replays old
external effects merely because import succeeded.

**Ownership and cost:** product owners define meaning and permitted disclosure.
For a selected archive slice, [Runtime's owner boundary][current-runtime-archive]
contributes selected safe operation facts, provenance and supported references
through owner-public contracts, with explicit gaps. Native/provider history and
continuation retain their separate qualified owner contracts. A readable archive
does not promise native-history portability. The smallest useful
route is existing owner exports plus a readable manifest, not a universal state graph,
all-provider migrator or an extra runtime service. Long-term access in the
original local-first paper motivates this distinction without selecting CRDTs
for financial, grant or execution state. [S6]

### DS-03. Effective settings are a human-facing contract

**Finding: partial, with important existing constraints.** [OD-027][settings-od]
already uses immutable Work lifecycle definitions and explicit migration;
[ADR-0063][resilience-adr] already captures typed resilience snapshots. Typed
updates and explicit clear are already covered. The missing first-surface
acceptance is explaining which value took effect, why, and when it can change.

For the first applicable UI/CLI/API setting, show its safe effective value or
redacted reference, source/scope, revision and apply timing. Distinguish absent,
an explicit value equal to today's default, and reset/inherit; do not collapse
them during an upgrade. Bind a preview to the revision that is actually applied
or reject/recompute it after concurrent change. Separate desired, observed and
verified-applied state when these differ. Current authorization remains fresh
even when an operation's configuration is frozen.

Runtime supplies a useful counterexample to overclaiming: passive harness
configuration inspection may report observed files while precedence is
`not-evaluated` and compatibility is `unqualified`. It cannot truthfully display
an engine's effective configuration without evidence. Creation-time Host
snapshots also differ from settings for the next Host. The owner follow-through
belongs in the [S3–S5 plan][runtime-s3-s5], not a new configuration authority.

**First falsifiers:** a changed default silently changes an existing Work;
preview and applied revision differ without warning; resetting means different
things across upgrades; a found config file is presented as engine adoption.
A setting that can lock an operator out needs a recovery route at its existing
owner before exposure. Platform applies this to Deployment Management's desired
and observed plan revisions, not to Orchestrator Work semantics. [S3]

### DS-04. Stable outcomes must survive localization and operator recovery

**Finding: narrow concrete gap before a public boundary.** Platform application
[contracts][platform-contract] already distinguish result kinds, but
`denied`/`unavailable` carry `reason: string` and `dependency: string`, and
`invalid` carries `readonly string[]`. Its domain readiness model already has
enumerated reasons and allowed actions. Existing behavior is not thereby proven
incorrect. Before these outcomes become a public SDK/wire promise, select
owner-scoped stable reasons, typed safe parameters, diagnostic references and
applicable recovery independently of rendered prose.

Do not solve this by giving every context one global error enum. Translate the
owning domain outcome at its public adapter and preserve concealment and
disclosure rules. A newer unknown reason needs a safe client fallback that does
not infer permission or retryability. RFC 9457 is a useful HTTP example of
machine-readable problems, not a reason to replace the selected transport. [S7]

Orchestrator already requires operational explanations and safe intervention in
[OD-033][convergence-od] and observation contracts. Its [OD-016][sdk-od]
follow-through should connect one blocked/uncertain Run to a current safe
reason, freshness/evidence and an available authorized action. Runtime keeps
native/provider facts separate from product policy and localized presentation.

**First falsifiers:** a client branches on an English sentence; the UI offers
blind retry after an unknown external effect; policy changes leave a reason
looking current; a stop request is shown as physical termination. Corrections
after an applied context are successor evidence, not history rewrites. Efficient
human correction is a supported interaction goal, not access to hidden model
reasoning or a universal undo guarantee. [S8]

### DS-05. Measure the cost of an ordinary change on real consumers

**Finding: existing requirement, missing representative acceptance record in the
inspected scope.** Runtime already calls for cold and changed-leaf builds,
public-contract fan-out, memory/editor latency and focused feedback. Orchestrator
already plans affected checks and cache qualification. Existing composition
benchmarks are valuable; they are not the same as a product engineer's complete
feedback loop. Do not call build architecture absent or turn line count into a
performance result. [Runtime review][runtime-review], [tooling][orchestrator-tooling]

For one actual private leaf change preserving its contract and one intentional
public-contract change, record affected files/packages/owners, cold bootstrap,
warm local diagnostics, and required-gate wall time. Separate queue time from
execution and legitimate consumers from false dependencies. Include editor
memory/latency only where it is an observed constraint. Keep machine/toolchain,
cache state and command identities with the measurement. Choose budgets after
the baseline; no universal five-second target or new telemetry platform follows.

**First falsifier:** a private change unexpectedly rebuilds unrelated products,
or an affected-only gate misses a real dependent contract. Preserve full gates
until affected selection and cache inputs are qualified. The accepted graph and
Foundation tooling own this work; Google build-system experience does not
mandate Bazel, a new monorepo or one package per helper. Parnas and Ousterhout
explain why hiding changeable decisions and reducing change amplification
matter; architecture fitness functions make a selected claim checkable. [S1, S4, S9, S10]

### DS-06. Algorithm transition is distinct from rotating a key

**Finding: conditional follow-through, not immediate implementation.**
ADR-0085 already has envelope encryption, algorithm/key identity, per-object
keys, rewrap and required interrupted-rotation conformance cases. Only before a second real algorithm
profile is supported, specify permitted mixed readers, explicit unsupported
outcomes, interrupted migration and a ban on silent weaker fallback. Preserve
erasure and retention semantics during migration. The existing security/data
owner and manifest seam suffice; no universal crypto manager or new algorithm
is selected. RFC 7696 supports the distinction, not a particular urgent migration.
[S11]

### Candidates that the audit did not establish as omissions

| Candidate principle | Existing counterevidence | Correct next question |
| --- | --- | --- |
| Domain/module ownership and replaceable composition | Central FMS/CMS, consumer-owned ports, GM/EF/LMU boundaries | Does the first real seam obey its adopted version? |
| Single authority, durable effects and failure isolation | Product owners; outbox/inbox, idempotency, fencing, explicit uncertainty; Runtime S1–S5 | Does the selected provider/profile qualify the promised failure behavior? |
| Capacity, fairness and cancellation cleanup | Separate Runtime C0–C3 and Orchestrator execution/observation contracts | Which active workload and resource envelope is measured? |
| Time, ordering and DST | Orchestrator [ADR-0049][time-adr] separates occurrence/receipt/effect time and uses revision/sequence ordering | Does the actual calendar owner pass the selected DST cases? |
| Numbers, missing/null/clear and canonicalization | Orchestrator typed transport/updates and Runtime semantic digest preimages | Are the public wire meaning and independent golden vectors correct? |
| Projection repair, deletion and encryption rotation | ADR-0085's rebuild generations, fencing, corruption and erasure/rotation cases | Can the actual first implementation recover without resurrection? |
| Accessibility and localization | [OD-042][ui-od] requires host-enforced keyboard/accessibility and localization by rendering tier | What is the first plugin/UI tier's concrete acceptance evidence? |
| Deprecation and dependency exit | Central removal-owner rule, product compatibility/support decisions and ADR-0116 exit case | Fix the window and migration behavior before making the public promise |
| Reproducible failure testing | Central explicit time/randomness/scheduling where relevant and independent outcomes | Which actual fault distinguishes correct from defective behavior? |
| AI evaluation and provenance | Central versioned behavior/evaluation guidance and product Run/evidence owners | Which selected model/prompt/tool revision and empirical criterion are compared? |

Covered design is not implemented or production-qualified design. This table
prevents duplicate framework proposals; it does not close the owners' open work.
Existing [preimplementation decisions](../lessons/preimplementation-decisions.md),
[composition evidence](composition-and-scale-evidence.md) and
[enterprise execution study](one-agent-through-enterprise-execution.md) remain
canonical for their subjects.

## Critical cross-product boundary review — 2026-11-30

This is a deeper decision review of the existing Platform/Orchestrator/AR
boundary, not a fourth product architecture or another normative backlog.
The earlier dated checkpoint remains historical. At this later inspection,
Central [#499](https://github.com/agent-teams-ai/.github/pull/499) had merged
as [`6621fe57`](https://github.com/agent-teams-ai/.github/commit/6621fe57f25f4fbb44afb81733b6edaba2495832).
The common contract-first authoring direction is now maintained guidance;
consumer admission, exact contracts and versions remain owner-local.
The three product main baselines in the refresh above remained unchanged.
The active IAM candidate in Orchestrator #111 is substantive counterevidence
against starting a second authority design. It already requires current
source facts, matching projection evidence, FGA allow and local disclosure
checks, a finite deadline, no reusable positive cache and no managed-to-local
fallback. Exact fields, profile and parameters remain proposed.

### CB-01. Scope and authority are different from product ownership

**Keep the existing strategic choice.** Platform ADR-0007 owns the commercial
customer/tenancy/authority boundaries; ADR-0004 owns ProductProject identity and
retirement; ADR-0008 owns the composite managed preparation requirement.
Orchestrator ADR-0080 owns stable orchestration scopes and binding/disposition
coordination; ADR-0079 owns Run/AR binding and cutoff semantics. The
[authority matrix](https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/architecture/platform-orchestrator-review/01-authority-ownership-matrix.md)
and [identity matrix](https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/architecture/platform-orchestrator-review/02-resource-identity-binding-matrix.md)
already distinguish these models. Fowler's
[Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) explains why
related names need not share one domain object.

For the first actual managed authority contract, distinguish verified account
proof, PlatformPrincipal, membership period, exact grant and authority realm,
Orchestrator authorship and its actual resource scope, and AR technical
authority. CustomerOrganization is not Agent Organization; Tenant is not a
deployment; identity is not a grant. OAuth
[RFC 8707](https://www.rfc-editor.org/rfc/rfc8707.html) (resource audience) and
[RFC 8693](https://www.rfc-editor.org/rfc/rfc8693.html) (actor and subject) support
explicit target and delegation binding, not permission to reuse a token or
turn delegation history into current authority. A service credential plus a
caller-supplied user ID is not human authority.

**Preferred delivery:** one configured product-authority owner for the relevant
realm/scope, consuming the same narrow feature semantics in independent
standalone and managed compositions; compose the appropriate adapter at the
Host, not in business domain logic. Reuse the selected I1 direct-human
GetTask candidate under [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md)
before designing a second SPI. A mandatory Platform proxy for all operations
adds a fault dependency and cannot establish standalone independence. A shared
business grant database or duplicated grant writer defeats accepted ownership.
Neither is a viable new default. The first provider/consumer record must
specify how resource existence is concealed, how principal detachment differs
from global account closure, and how a new membership period differs from
temporary suspension. Test A/B membership independence, wrong issuer/audience,
wrong scope, repeated login after offboarding, and provider outage without
authority substitution. Keep later SSO, delegation and public administration
outside this first direct-read proof.

### CB-02. A valid decision must not disclose a newer unqualified resource

**Refinement, not a claim of a current security vulnerability.** OD-012 already
requires a current source predicate and projection proof. The additional
question is whether the resource version actually returned is covered by that
decision. An authorization observation can precede a revoke, while a later
content read returns material published after it. Google's
[Zanzibar paper](https://www.usenix.org/conference/atc19/presentation/pang)
calls the relevant causal consistency problem the new-enemy problem.
[OpenFGA consistency modes](https://openfga.dev/blog/query-consistency-options-announcement)
offer cache bypass; they do not by themselves establish freshness of an
external source database or bind the returned content to a decision.
[SpiceDB consistency tokens](https://authzed.com/docs/spicedb/concepts/consistency)
provide a useful comparator, not a selected replacement or a token contract
that can be assumed for OpenFGA.

For the first I1 direct read, propose using the actual selected immutable
resource snapshot or revision and a bounded invocation decision. Before
disclosure, verify the returned resource/version still meets its bound
preconditions; otherwise re-evaluate or refuse. The current source/projection
checks still apply. The Work owner may use a local transaction/snapshot or
validated version comparison; do not require a cross-service transaction.
A content version alone is not a fresh grant, and a grant revision alone is
not a content snapshot. If a later profile needs a causal minimum authorization
revision, qualify the actual owner-specific mechanism and its comparison
semantics. Do not invent a global timestamp across PostgreSQL, FGA and AR.

**Three options in the first bounded read:** (A) current source/projection plus
exact resource snapshot or version check, preferred; (B) owner-qualified causal
minimum proof with explicit content/proof lineage, useful for later protected
feeds and shared content; (C) query the authority on every read but fetch
arbitrary content afterwards, rejected as a sufficient guarantee. A has a
narrower proof and lower operational dependency than B. B may improve scalable
reads but needs an actual ordering primitive; a cache TTL alone is insufficient.
Neither promises an instantaneous global revoke.

First independent cases: old projection permits after source revoke; source
decision precedes revoke and a later content revision; policy or scope changes
between request and disclosure; old decision applied to another invocation;
new grant after revoke must not retroactively authorize the previous invocation.
Do not claim these cases establish write, search, list/count/cursor or effect
authorization. Route to OD-012/019 and the existing first-capability conformance,
not an independent authorization service.

### CB-03. Managed preparation and customer-visible readiness

**Existing contract wins.** Platform already selects asynchronous visible
ProductProject creation with denied admission, one composite Orchestrator
capability, and typed BLOCKED recovery. Platform owns its process identity,
desired state and admission CAS. The Orchestrator owns create/bind/admit
internally, original command fingerprint, Operation and terminal composite
receipt. Its producer receipt cannot by itself assert current Platform
permission; Platform READY cannot assert current Orchestrator or AR authority.
The [concurrency traces](https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/architecture/platform-orchestrator-review/concurrency-failure-traces.md)
already cover lost response, delayed predecessor and suspension.

Before implementing the real Managed Lifecycle ACL, the existing producer
and consumer owners should record one exact first contract: scoped command
identity and canonicalization; trusted principal/Project incarnation and
preconditions; initial acceptance versus terminal outcome; exact query/replay
and authoritative-negative evidence; readiness vector and independent capacity
view; cancellation and abandonment semantics; current authorization for
disclosing a previous receipt. The operation lifecycle is not a resource
lifecycle: cancellation after an irreversible remote commit cannot imply that
the effect never happened. Preserve the existing BLOCKED-and-denied project
rather than deleting it automatically. Reject a scope ID without readiness,
same request ID with changed meaning, stale retirement/binding generation,
wrong provider outcome and a late successful predecessor. This is a contract
selection and fixture obligation, not new field spellings or a second process.

A synchronous distributed create across both stores and separate Platform
calls to each Orchestrator internal step were already rejected. The current
composite boundary should not be reopened merely for easier CRUD. A future
standalone-to-managed import requires an explicit mapping and new authority;
preserve the current new-scope default rather than treating install/profile
change or a copied database as authority transfer. A name or identifier match
is not continuity; compare
[Kubernetes object identity](https://kubernetes.io/docs/concepts/overview/working-with-objects/names/).

### CB-04. Restore continuity and safe receipt compaction

**Highest remaining durability question.** Existing OD-009/029, Platform
retirement semantics and AR guard/recovery contracts cover deletion and
replay. They leave concrete retention/reuse windows and independently
restored stores open. PostgreSQL
[PITR timelines](https://www.postgresql.org/docs/17/continuous-archiving.html)
distinguish divergent database histories. They cannot prove whether an effect
occurred in another database or at an external provider.
[etcd restore guidance](https://etcd.io/docs/v3.6/op-guide/recovery/) explicitly
invalidates stale watch caches after a revision rollback; bumping a revision
is not recovery of missing business facts.

Two histories may yield the same restored local snapshot: an external effect
occurred after the snapshot in one, and did not in the other. No purely local
algorithm can both always retry safely and always report a truthful outcome.
An absent record is not authoritative negative evidence when its continuity
cannot be proved. Treat restoration as a distinct authority/recovery boundary.

Preferred managed direction for the first exact profile: hold affected
admission closed; identify source/incarnation and required continuity evidence
for the affected owners; invalidate old projections/positive proofs and
unreconciled sender state; recover each original identity using a qualified
receiver receipt or effect-specific reconciliation; reopen only on current
owner authority and known compatible recovery/cutoff conditions. Preserve
access-minimizing cleanup/reconciliation paths. A retained checkpoint or
receipt can help only if its durability/authority survives the claimed failure
domain; it cannot be trusted simply because it has a higher timestamp.
If proof was also rolled back or lost, keep the affected lineage quarantined
and explicitly select a successor/recovery-only route. New authorization or
incarnation alone does not reconcile an old physical effect. Preserve
Fully Local independence: do not require a new cloud witness for ordinary
local work; state what complete local snapshot rollback cannot prove.

Compare (A) independent restore with owner-qualified surviving continuity
and receiver reconciliation, preferred for supported managed profiles;
(B) coordinated backup/restore of the actual participating stores plus
independent external-effect reconciliation, useful in a selected operational
profile but not a general guarantee; (C) fail-closed recovery/new incarnation
for unprovable history, necessary fallback rather than a promise of transparent
resumption. Do not introduce a new global epoch service or cross-product
transaction. Do not select retention or RPO numbers from intuition.

Before freezing a durable contract, separate full replayable receipt retention,
minimal non-sensitive reuse/deduplication guard, deletion/retirement fence,
and external-effect recovery obligation. The receiving owner may compact
only once no supported ingress, queue, offline client, old compatible writer
or accepted backup recovery path can make that old identity admissible as
new, and outstanding recovery obligations are preserved. Express the latest
admissible arrival in an explicit end-to-end timeline: consecutive offline
delay and delivery retry can compose; the maximum of unrelated TTL constants
alone is not a bound. A restore must not revive a forgotten key. Full receipt
expiry can change the response to a typed expired/unavailable outcome; it is
not permission for another effect. Exact replay also requires current
disclosure authorization; a past successful write does not entitle a caller
to its retained payload. Preserve deletion/privacy constraints and avoid
indefinitely retaining raw content just to deduplicate. AWS's
[Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
provides the late-arrival/deleted-resource example; its service-specific
retention choice is not our default.

First rejecting cases: restore Platform and Orchestrator independently before
and after retirement, restore AR before acceptance of an already executed
effect, old receipt plus revoked principal, old cursor on new source
incarnation, delayed original command after receipt compaction, and retry
after guard continuity loss. Also prove legitimate new intent can proceed
once its authority is accepted; avoid making indefinite quarantine the normal
operation. Route to OD-009/029, the existing Platform failure traces and AR
S2 recovery contract. No retention number or new storage dependency is chosen.

### CB-05. Platform availability is not permission continuity

The preferred architecture stays consistent with the accepted product split:
Platform supplies managed authority/commercial/installation decisions and
Orchestrator owns its business admission and work. Ordinary standalone does
not depend on Platform. For managed operation, distinguish unavailable
authority, verified revocation, expiry, explicit restriction and valid
independent tenant-autonomous basis. Do not revoke every autonomous Run on
one user's logout; do not renew a subject-bound grant from stale evidence.
The [Platform freshness matrix](https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/architecture/platform-orchestrator-review/05-decision-freshness-failure-matrix.md)
and [OD-037](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-037-commercial-capability-entitlements.md)
already establish much of this distinction. AWS
[control/data plane static stability](https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/)
motivates keeping valid owner-local execution and recovery off an unavailable
management dependency; it does not authorize stale security decisions.

Before each managed capability ships, record a finite decision class and its
failure behavior: read disclosure, new mutation, external dispatch, continuing
already admitted work, recovery/cutoff, commercial feature admission. Select
maximum evidence age, expiry/skew, refresh trigger, outage behavior and
reconciliation owner per class. Prefer an exact live proof for the first
protected I1 read; selectively cached decisions need separate qualification.
New effects require the applicable receiver check and cutoff guarantees;
in-flight behavior follows the existing authority basis and profile rather
than a blanket allow or blanket kill. Commercial expiry cannot itself block
system cleanup or customer-owned baseline/export; current user authorization
is still required for user-initiated access or action. No unsafe fail-open
fallback. Separate commercial eligibility from operational reservations,
actual provider consumption, cost attribution and eventual invoicing; OD-024
owns usage and budget semantics, AR owns technical capacity, Platform
Commercial Access owns entitlement. Do not infer payment or resource
reservation from a grant, or charge twice from replayed observation.

An outage/revoke matrix must demonstrate both safety and useful continued
behavior where explicitly promised. A per-operation global synchronous
Platform lookup has high latency/fault coupling; unlimited stale allow is
unsafe. Scoped online checks plus owner-local durable work and separately
qualified bounded evidence are the preferred incremental direction, not an
adopted lease schema. Bound retries and recovery queues at existing owners
([AWS retry guidance](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.html)).
Resolve OD-012/032/037 exact conditions before affected exposure.

### CB-06. Compatibility of behavior, not only schemas

The new contract-first common guidance and existing owner contracts complement
each other. Producer-owned versioned public contract packages are appropriate
at independent consumer seams; a private managed Platform artifact remains
private. Consumer-owned ports remain consumer abstractions. Do not publish
a shared Platform/Orchestrator domain package or require every private helper
to be a package. Distinguish generated binary/JSON/source compatibility,
semantic meaning, authority, persisted-format readability and recovery.
[Protobuf practices](https://protobuf.dev/best-practices/dos-donts/) prohibit
reusing tags; [Buf breaking categories](https://buf.build/docs/breaking/)
separately check source and encoding. Even a wire-compatible optional field
can change behavior: an older receiver ignoring a newly required authority
precondition must not be allowed to perform the protected effect.

For the first actual producer/consumer pair, publish the exact required
capabilities, supported previous/current matrix, allowed additive changes,
stable outcome/reason mapping, unknown-required refusal, receipt and durable
format horizon, migration/rollback and removal conditions. Exercise old
consumer/new producer and new consumer/old producer, including a deliberately
ignored required safety field, new unknown outcome, lost acknowledgement
across upgrade, and old compatible recovery path. A schema checker and
same-version compilation do not prove semantic compatibility. Prefer
producer-owned conformance and consumer-local negative cases rather than a
shared implementation-derived oracle or fleet-wide lockstep release. Existing
OD-004/008/016/019 and the Platform
[conformance ownership matrix](https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/architecture/platform-orchestrator-review/08-contract-conformance-ownership.md)
own these choices. Apply the common contract-only package requirement at the
selected independent seams without silently changing current pins.

### Executed bounded design counterexamples

A disposable Python 3 model was run locally on 2026-11-30. It is a
self-contained abstract state enumeration, not the real repositories,
PostgreSQL/OpenFGA, an implementation conformance suite or an E2E claim.
The models deliberately simplify facts to isolate failure mechanisms.

| Model | Weaker candidate | Refined candidate and limits |
| --- | --- | --- |
| Causal disclosure, 20 valid event orders | Graph-only: 16 disclosures, 8 new-content violations. Source plus graph: 8 disclosures, 3 violations. | Add equality of selected/returned resource version: 5 disclosures, 0 new-content violations in this model. It does not prove zero-window revocation or actual source/projection atomicity. |
| Restore, two indistinguishable histories | Retry duplicates the effect in one history; reporting not-executed or done is false in one respective history. | Quarantine has zero false claims or duplicate effects, but both histories remain unresolved without additional evidence. |
| Receipt replay, 8 already-executed identity/authorization/incarnation combinations | Full receipt TTL alone: 7 cases violate no-repeat or current disclosure. | Separate guard and current authorization: 0 violations in this corpus; assumes the old identity remains excluded from new admission. |
| Compaction plus fresh-intent control | Receipt-only policy: 11 violations in 20 enumerated states, one legitimate fresh admission. | Retain guard or reject old epoch: 0 in 18 valid states and one legitimate fresh admission. Two states with forgotten executed identity in current epoch are deliberately excluded by the required invariant; actual retention/restore must prove exclusion, not assume it. |

Reproducer of the causal model (R revoke, G projection catch-up, N new
content after revoke, C check, D disclosure). The independent oracle is
disclosure of version 1 after its causal revoke, not equality to the check
implementation:

```python
from itertools import permutations
orders = [p for p in permutations("RGNCD")
          if p.index("R") < p.index("G")
          and p.index("R") < p.index("N")
          and p.index("C") < p.index("D")]
for mode in ("graph", "source+graph", "source+graph+version"):
    leaks = []
    delivered = 0
    for p in orders:
        grant = graph = True
        version, checked_version, allow = 0, -1, False
        for a in p:
            if a == "R": grant = False
            elif a == "G": graph = False
            elif a == "N": version = 1
            elif a == "C":
                allow = graph and (mode == "graph" or grant)
                checked_version = version
            elif a == "D":
                disclose = allow and (
                    mode != "source+graph+version"
                    or checked_version == version)
                delivered += disclose
                if disclose and version == 1:
                    leaks.append("".join(p))
    print(mode, len(orders), delivered, len(leaks), leaks[:1])
```

The graph-only witness is RNCGD; the source-plus-graph witness is CRGND.
The model assumes one revoke and no re-grant. In a real implementation an
exact immutable returned snapshot, evidence version and subsequent
authorization deadline must be verified by the owning feature.

For the restore witness, begin with the same snapshot lacking an operation
record. Toggle whether the external non-idempotent action happened before
restore; retry, deny past execution, declare completion and quarantine are
the four evaluated decisions. For compaction, enumerate Boolean original
execution, full receipt, retained guard, old epoch and current authorization;
discard receipt/guard without original execution. Receipt-only admits on
authorized absent receipt and discloses any present receipt. The refined
policy admits only if authorized and receipt/guard/old epoch are all absent;
it discloses only an authorized same-epoch receipt. Exclude the two forgotten
current-epoch old-identity states explicitly, which is the missing compaction
proof. The independent oracle rejects a new effect on an executed or old-epoch
identity or disclosure without current authorization/same epoch. This model
does not account for corruption, forged epoch, re-grants or multi-effect
commands; add those at the actual owner contract.

### Decision priority and bounded recommendation

| Decision | Preferred next result | Fit / expected reliability / complexity (1–10) | Incremental planning scope |
| --- | --- | --- | --- |
| CB-01/02 | Reuse I1; bind selected content and exact decision, test managed and standalone separately | 9 / 8 / 5 | Extend the existing I1 decision and corpus; do not count the underlying IAM implementation twice |
| CB-03 | Specify one producer composite scope contract and two independent replay/negative oracles | 9 / 8 / 5 | Existing Platform/Orchestrator owner records, not another state machine |
| CB-04 | Owner-specific recovery continuity plus fail-closed unresolved history and explicit compaction admission horizon | 9 / 8 / 8 | Profile-specific retention/recovery choice must precede estimates; external target abilities are unknown |
| CB-05 | Capability-specific availability/freshness matrix, no unconditional fallback | 9 / 8 / 6 | Extend OD-012/032/037 and existing Platform matrix; numerical policies require owner selection |
| CB-06 | Independent producer/consumer version pair and safety-relevant negative evidence | 9 / 8 / 5 | Existing contract owners and contract-first rule; no new shared domain |

These scores are comparative engineering judgments under stated assumptions,
not measured reliability. Confidence in exact implementation cost is low
(3/10): the draft I1, first actual composite API, recovery profile and artifact
support window are not yet selected. Production/test LOC for this documentation
delivery are both zero; do not present unknown future implementation LOC as
zero. Size each concrete owner-selected slice once, using the existing I1 and
S2 estimates where applicable. The scope is not all seven Platform contexts
or every future runtime. The immediate next planning action is to agree the
first two producer/consumer contracts and their rejecting cases, followed by
the durable recovery decision for the affected storage profile. Later
availability and compatibility refinements should be resolved at the same
owners before exposing their dependent surfaces.

## Owner-selected product split and first contract design — 2026-11-30

Owner decision, 2026-11-30: **independent products, narrow contracts, replaceable
Authority Provider**. This confirms the strategic direction in CB-01 and
the existing Platform/Orchestrator ownership sources. It is not an acceptance
of a particular public SPI, authority transfer protocol, wire schema,
retention number, supported deployment or implementation.

Keep Platform, Orchestrator and AR independently released and semantically
owned. Standalone and Fully Local Orchestrator do not need commercial
Platform or cloud Identity. Managed composition uses the explicitly configured
product authority. Share reusable technical implementations, not business
state, identity namespaces or a database transaction. The organization
[contract-first guidance](https://github.com/agent-teams-ai/.github/blob/6621fe57f25f4fbb44afb81733b6edaba2495832/docs/engineering-quality-standard.md#contract-first-module-and-plugin-authoring)
applies to the real independent contracts; it does not authorize a new generic
authority framework or change a consumer pin.

### CB-07. What replaceable authority means

**Refinement:** implementation substitution, authentication provider migration,
and transfer of product authority are three distinct operations. The existing
[resource binding matrix](https://github.com/agent-teams-ai/agent-teams-platform/blob/3a5316bfa2949ab87b00406b08e4738d9f175568/docs/architecture/platform-orchestrator-review/02-resource-identity-binding-matrix.md)
already requires a write-unique reverse binding, realm/incarnation continuity
and quarantine for conflicting restore. The
[authorization port catalog](https://github.com/agent-teams-ai/agent-teams-platform/blob/3a5316bfa2949ab87b00406b08e4738d9f175568/docs/architecture/platform-orchestrator-review/04-capability-authorization-port-catalog.md)
already separates consumer-owned feature ports, a proposed public composition
SPI and the private Managed ACL. Build on those, rather than introduce a
second registry.

| Actual change | Proposed behavior for first supported contract | Reject |
| --- | --- | --- |
| Adapter/replica update, same logical authority and continuity | Explicit compatibility and continuity checks; unchanged business identities; refresh affected evidence under the current binding | Treating binary version or hostname as a new authority, or silently accepting incompatible semantics |
| Authentication issuer/key change | Identity owner proves the account/principal binding and assurance continuity; product grant authority is unchanged unless separately altered | Linking by email or accepting a credential for the wrong issuer, audience, type or tenant |
| Change of product authority or independent source incarnation | Explicit owner-approved binding/recovery decision; stop affected new admissions while continuity and old obligations are established; successor binding accepted through its owner | Automatic managed-to-local fallback, union of independent allows, copying grants as if they were current |
| Source temporarily unavailable | Follow the selected capability's freshness/outage policy, with no new authority source | Choosing the first responding or most permissive adapter |
| Capability absent or incompatible | Refuse affected capability before mutation; other independently supported capabilities can continue | Permissive default, silent security downgrade |

A physical replacement need not change an authority incarnation; a different
authority does not become the same merely because it implements the same
interface. Compare source identity and continuity through the owning contract.
Provider selection is trusted composition and scope binding, not request
payload, credential hint, latency or an exception handler. An older response
must not authorize a successor binding. If a future in-place authority
migration is selected, the owner must specify fencing of old writers,
identity and membership-period mapping, policy/model migration, disclosure
revalidation, old-effect recovery and a truthful cutover or rollback rule.
Do not require migration machinery for the first static provider selection.
Preserve the already selected new-scope default for standalone-to-managed
transfer.

**Recommended first interface direction:** use the I1 direct-human GetTask
candidate already under Orchestrator OD-012, with one feature-owned decision
request and typed outcome. The contract is semantic, not a generic
`check(any action, any subject, any resource)` grant API. Distinguish the
trusted invocation (actor, subject, client, audience, deadline, proof),
actual resource and scope binding (including relevant snapshot/revision),
required capability, selected authority and its evidence, and typed result
with bounded validity. The consumer owns resource resolution, local domain
preconditions and disclosure. Provider grants cannot override local denial.
A no-op implementation is not a viable provider. At independent public seams
publish a small provider-neutral contract package without concrete adapter
dependencies, following the common standard and owning ADR. Do not export
private application ports or Platform DTOs as public SPI. Provider A and B
must pass the same applicable consumer corpus, with actual integrations
qualified separately; equality of method names is not substitutability.
For the first read, no general-purpose offline allow cache is assumed.

[RFC 8725 sections 3.8–3.12](https://www.rfc-editor.org/rfc/rfc8725.html)
motivate exact issuer, subject, audience and token-kind validation.
[RFC 8693 section 2.1](https://www.rfc-editor.org/rfc/rfc8693.html#section-2.1)
explicitly does not supply general revocation propagation for exchanged
tokens. AWS's
[confused deputy guidance](https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html)
illustrates why even a trusted service principal must be bound to the intended
resource/account. These are analogies and requirements lenses, not selection
of a new credential mechanism or AWS deployment. The
[anti-corruption layer pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer)
supports narrow translation without a shared domain. The ACL need not be a
separate service and must not own a second grant ledger.

### CB-08. Avoid the scope-preparation admission cycle

The [existing Platform state machine](https://github.com/agent-teams-ai/agent-teams-platform/blob/3a5316bfa2949ab87b00406b08e4738d9f175568/docs/architecture/platform-orchestrator-review/06-project-provisioning-binding-state-machine.md#creation-safety-requirements)
already requires closed Platform admission initially, one Orchestrator-owned
composite capability, and a terminal composite readiness receipt. The
[Orchestration Scope owner](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/domain/contexts/orchestration-scope/README.md)
owns its own lifecycle and admission. It is possible to implement these
intentions incorrectly by requiring the ordinary Platform Project admission
gate to be open before the composite preparation can even start. That is a
circular prerequisite, not a reason to open the gate early.

**Preferred candidate:** authorize preparation as a narrow distinct
capability of the existing owners, while ordinary Work/Run mutation remains
denied. Bind trusted workload and its permitted customer/tenant/project
incarnation, the original preparation intent and relevant preconditions;
evaluate the applicable source authority and restrictions. A closed ordinary
gate alone does not deny this explicitly permitted administrative capability,
and service identity alone does not grant it. Orchestrator internally resolves
scope identity, binding and local admission under its owner contract, and
emits terminal evidence. Platform independently validates its current
incarnation, authority, restrictions and original attempt at its owner-local
commit. Effective ordinary managed use requires each current applicable gate
and feature authorization; local readiness or a previous receipt is never
a substitute. No AR activation or fleet-capacity promise is needed to prepare
scope. This is a candidate clarification of ADR-0008, not a new lifecycle
state, two-phase commit or accepted schema.

Resolve the first contract with the existing Project Management and
Orchestration Scope owners before implementing the Managed Lifecycle ACL.
The counterpart [AIP-151](https://google.aip.dev/151) distinguishes durable
long-running operations from resource availability; the existing project
already has an owner-specific Operation contract, so do not copy Google's
operation schema. The following scenario sequence is the minimal review:

1. Platform atomically creates visible ProductProject, closed gate, receipt
   and durable original preparation intent; no remote call inside its UoW.
2. A currently authorized preparation dispatch targets exactly that binding.
   Receiver checks its own trusted scope, operation identity and preconditions.
   The response may be lost after acceptance or terminal completion.
3. Query or exact replay of the original producer identity follows its
   declared recovery semantics. An intermediate binding or ordinary not-found
   is not terminal composite evidence or durable prevention of a delayed send.
4. Apply terminal evidence under current Platform incarnation, process
   generation, attempt and authority conditions. A later restriction,
   retirement or conflicting receipt cannot reopen the gate. A delayed
   predecessor can be retained for reconciliation, not applied as new intent.
5. Test that ordinary user operations remain denied throughout preparation,
   a permitted preparation can progress, revoke-before-send and
   revoke-after-check do not open stale admission, and cancel after remote
   commit remains distinct from effect prevention. The remote owner must
   reconcile/contain accepted predecessor obligations; compensation is an
   authorized successor operation, not proof of atomic rollback.

The [compensating transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction)
supports the last distinction. Do not implement general Saga infrastructure
for this one process. Keep the existing scope and retirement machinery.

### CB-09. Stable intent across retry, rotating credentials and restore

Existing Orchestrator public contracts and Platform ADR-0008 already separate
command scope/descriptor/request identity, semantic fingerprint,
server-generated Operation, Platform attempt and terminal receipt. Preserve
those identities when specifying the actual producer API. A refreshed access
token, connection, transport timeout, wait preference or trace ID is not new
business intent. Use the receiving owner's canonical stable command scope,
not a hash of the current credential, as the replay key. Canonicalization
must define the actual semantic fields and its version, including which
stable actor/subject/authority-scope properties affect intent. Excluding an
ephemeral credential does not exclude authentication or delegation binding.
If stable identity or semantic preconditions change, use the owner-defined
conflict or successor route, not a retry that bypasses the original command.

Distinguish these operations:

| Operation | Required result |
| --- | --- |
| New admission | Current authorization and current preconditions, stable semantic command identity |
| Same identity and same meaning | Recover original acceptance/outcome; no second effect |
| Same identity, changed meaning | Typed conflict without requested mutation |
| Lookup after credential refresh or revoke | Current lookup/disclosure authorization; a retained outcome is not an access grant |
| Owner-authorized background reconciliation | Original process/effect identity and its scoped recovery authority; it cannot impersonate a revoked user or start unrelated work |
| Missing original outcome after retention/restore | Explicit expired, unavailable or unknown according to contract; no new identity inferred from absence |

[AIP-155](https://google.aip.dev/155) and the
[AWS idempotent API article](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
distinguish request identity, repeated intent and bounded retention. Our
existing contract is stricter where returning a current resource would
misrepresent the original terminal receipt. Do not import a service-specific
retention default. The supported lookup/replay interval, receiver continuity
and stale-key rejection must be selected with CB-04 and OD-009/029.
For a feed used as a wake-up hint, [Kubernetes API concepts](https://kubernetes.io/docs/reference/using-api/api-concepts/#efficient-detection-of-changes)
give an example of explicit expired history and snapshot/resubscribe; they
do not guarantee our broker or authorization semantics. An expired cursor
must trigger the declared owner recovery path, not reconstructed success.

### Additional executed abstract models

Locally executed on 2026-11-30 with Python 3 standard library. These models
exercise deliberately small counterexamples, not real IAM, SQL, transport,
AR custody or product E2E. The input ordering and output counts are recorded
for reproduction.

| Model and assumptions | Weaker design | Refined design |
| --- | --- | --- |
| Authority change, four valid orders of issue/reply/switch/consume; A grants and successor B denies | Old valid signature alone: 3 allows, 2 under B | Current binding equality: 1 allow, 0 under B |
| Preparation, both ordinary P and local O gates initially closed; one valid narrow preparation authorization | O waits for P and P waits for O: only initial state reachable | O may prepare under distinct capability: 3 reachable states, joint readiness reachable |
| Credential rotation, eight combinations of rotation/meaning change/current authorization, original command already accepted | Credential-dependent replay key: 2 unsafe new mutations, 1 replay, 1 conflict | Stable command key: 0 new mutations, 2 authorized replays, 2 conflicts |

Reproducer (the reply event is delivery of the source observation captured at
issue; the bootstrap model assumes the narrow preparation authority is valid
and has no revoke/restore event):

```python
from itertools import permutations, product

orders = [p for p in permutations("IRSC")
          if p.index("I") < p.index("R") < p.index("C")]
for aware in (False, True):
    allows, stale = [], []
    for p in orders:
        binding = 1
        for e in p:
            if e == "I":
                proof = (binding, binding == 1)
            if e == "S":
                binding = 2
            if e == "C":
                ok = proof[1] and (not aware or proof[0] == binding)
                if ok:
                    allows.append("".join(p))
                    if binding == 2:
                        stale.append("".join(p))
    print(aware, len(orders), len(allows), stale)

for distinct in (False, True):
    states = {(False, False)}
    while True:
        nxt = states.copy()
        for p, o in states:
            if p or distinct:
                nxt.add((p, True))
            if o:
                nxt.add((True, o))
        if nxt == states:
            break
        states = nxt
    print(distinct, sorted(states))

for stable in (False, True):
    effects = replays = conflicts = 0
    for rotated, changed, authorized in product((False, True), repeat=3):
        samekey = not rotated or stable
        effects += authorized and not samekey
        replays += authorized and samekey and not changed
        conflicts += authorized and samekey and changed
    print(stable, effects, replays, conflicts)
```

The authority witnesses are IRSC and ISRC. This example assumes a real
binding change, not an ordinary compatible replica update; it proves no
revocation timing bound. The bootstrap result is a liveness counterexample,
not proof that preparation is secure. The replay example holds stable caller
scope constant; a separate fixture must reject wrong scope and authority
incarnation. An actual owner contract must exercise positive cases as well
as rejection: same-lineage replica replacement, managed and standalone
composition, legitimate preparation, renewed credential of the same authorized
principal, and fresh independently authorized intent. Also check delayed
receipts, changed content, cancelled attempts, lost authority continuity and
old provider proof after a successor binding. Models do not validate a real
migration or permission format.

### Restore continuity: equal revisions are not equal histories

Follow-up review of CB-02, CB-04 and CB-07: a revision value is meaningful
only within its owner's proven comparison domain. An independent restore can
reuse a binding or resource revision for a different history (the ABA case).
A previously issued decision may still be within its original deadline and
match both numeric revisions while no longer covering the actual source or
content. Comparing only those numbers cannot establish continuity.

For the bounded I1 contract, use the owner's immutable snapshot identity or
a version comparison that cannot confuse divergent histories. At disclosure,
verify the applicable current authority binding and actual selected resource
snapshot within their proven continuity domains. If continuity is unknown,
the affected old proof is inadmissible; re-evaluate under established current
authority and local disclosure conditions, or retain the existing recovery
quarantine. The same logical authority can have compatible replicas without
changing the binding when continuity is established. Do not prescribe a new
global epoch service, additional mandatory infrastructure, public field name,
or a numerical expiry. A new incarnation does not settle predecessor effects.

Locally reproduced on 2026-11-30 with Python 3 standard library: the original
three models above reproduce their recorded results. This additional bounded
counterexample holds revision values and invocation deadline equal while
varying the actual authority history, resource history and continuity
evidence. Equality-only allows all eight cases: six known or possible history
mismatches and one matching-history case without continuity evidence are
unqualified, while one established matching-history case is valid. The
lineage-aware admission predicate rejects all seven unqualified cases and
retains the positive control. This is a model of proof adequacy, not a claim
of seven observed product disclosures or proof of instantaneous revocation.

```python
from itertools import product

for lineage_aware in (False, True):
    unsupported = valid = 0
    for same_binding, same_content, continuity in product(
        (False, True), repeat=3
    ):
        admissible = same_binding and same_content and continuity
        # Both revision numbers already compare equal.
        allow = not lineage_aware or admissible
        unsupported += allow and not admissible
        valid += allow and admissible
    assert (unsupported, valid) == (
        (0, 1) if lineage_aware else (7, 1)
    )
    print(lineage_aware, unsupported, valid)
```

The actual owner corpus should include separately restored binding and Work
histories with reused revision values, an unprovable restore with unchanged
visible values, a current decision for a new proven history, and a
continuity-preserving adapter replacement. For command recovery, preserve
the predecessor identity and reconcile original effects even if the new
history permits independently authorized fresh work. An expired receipt or
new proof is not an authoritative negative about an older effect. These are
refinements of the existing OD-012/019 and restore/retention choices, not new
product implementation or a new readiness gate.

### Replay compatibility across contract versions

CB-06 and CB-09 interact when an accepted command survives an independent
producer or consumer upgrade. A stable command key is necessary but not
sufficient: comparing raw wire representations can reject an equivalent
retry, while interpreting a retained historical request with the current
parser can silently erase an effect-relevant field. The receiver owns the
semantic comparison domain, not a transport or adapter version.

The following synthetic case is a refinement of the existing
[OD-016 recovery/error contract](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/open-decisions/OD-016-public-error-model.md)
and CB-09. For a supported retry window, compare requests using a retained
owner-defined semantic identity, or an explicitly qualified mapping between
the supported representations. Keep the original outcome and identity
unchanged. If equivalence cannot be established, refuse the affected retry
under the selected error/recovery contract rather than infer a new command.
Authorize disclosure under current authority, independently of equivalence.
Do not require retention of full request payloads, a universal canonical
schema, or arbitrary backwards compatibility; the owner selects the
retained evidence and supported version pairs.

Executed on 2026-11-30 using Python standard library. A single retained
preview command is replayed across two hypothetical wire versions. Eight
cases are crossed with current disclosure authorization (16 cases total).
The wire-only comparison produces 4/16 classification mismatches (including
one equivalent cross-version retry); applying the current parser to old
requests produces 6/16 (including false equivalence of preview and apply).
The explicit version-aware mapping produces 0/16 mismatches with both
equivalent replay cases retained. This is a comparison/disclosure model;
it does not execute product commands, establish a production error taxonomy,
or prove migration, storage continuity or timing-channel behavior.

```python
from itertools import product

original = (1, {"scope": "project", "preview": True})
replays = [
    (1, {"scope": "project", "preview": True}, "same"),
    (2, {"scope": "project", "mode": "preview"}, "same"),
    (1, {"scope": "project", "preview": False}, "conflict"),
    (2, {"scope": "project", "mode": "apply"}, "conflict"),
    (2, {"scope": "other", "mode": "preview"}, "conflict"),
    (2, {"scope": "project"}, "unsupported"),
    (3, {"scope": "project", "mode": "preview"}, "unsupported"),
    (1, {"scope": "project"}, "unsupported"),
]


def semantic(version, body):
    if version == 1 and set(body) == {"scope", "preview"}:
        if type(body["preview"]) is bool:
            return body["scope"], "preview" if body["preview"] else "apply"
    if version == 2 and set(body) == {"scope", "mode"}:
        if body["mode"] in ("preview", "apply"):
            return body["scope"], body["mode"]
    return None


def current_only(version, body):
    return body["scope"], body.get("mode", "apply")


for normalize, expected_count in [
    (lambda v, b: (v, tuple(sorted(b.items()))), 4),
    (current_only, 6),
    (semantic, 0),
]:
    wrong = 0
    for (version, body, expected), authorized in product(
        replays, (True, False)
    ):
        baseline, incoming = normalize(*original), normalize(version, body)
        if not authorized:
            outcome, expected = "denied", "denied"
        elif incoming is None:
            outcome = "unsupported"
        else:
            outcome = "same" if incoming == baseline else "conflict"
        wrong += outcome != expected
    assert wrong == expected_count
    print(wrong)
```

The model's `unsupported` combines malformed and unsupported representations
only for the rejection oracle; OD-016 owns their actual distinction.
Both unsafe comparators already use a stable key and neither is allowed
to execute a second effect. The model tests classification, not execution.
The real producer/consumer corpus should include equivalent old/new intent,
a changed effect-relevant field, an unsupported representation, a retained
outcome with revoked disclosure authority, and a retry after independent
restore. Use the existing operation/receipt owners and first supported
version pair rather than add another infrastructure module or readiness gate.

### Compaction across delayed delivery and restored queues

CB-04's admission-horizon constraint needs a reachable positive and negative
corpus, not only an assumption that a forgotten identity cannot arrive. Two
independent delays may be sequential. Restoring a queue may also reintroduce
an original command after its former delivery horizon, while restoring the
receiver may lose an otherwise unexpired deduplication guard.

For the first selected profile, map each supported ingress path to its
latest admissible arrival, including offline time, enqueue/retry time,
redelivery and accepted restoration behavior. A path bound composes
consecutive delays and takes the latest applicable bound across alternative
paths. Unknown or unbounded paths cannot justify a finite guard retirement
time. Receiver-owned admission must enforce the original identity's proven
cutoff or reject the affected old lineage; a refreshed sender timestamp or
reset queue retry timer is not a new intent. Preserve recovery obligations
separately from full payload/receipt retention. The affected receiver history
must remain provable before reopening admission. No new central service,
global epoch, production TTL or timestamp field is selected here.

Executed with Python 3.13.5 on 2026-11-30. In this toy model an original
effect has already executed. Offline delay 0–2 and delivery delay 0–3
produce twelve paths; three restored-queue arrivals are beyond the original
combined horizon. Each path is evaluated with retained receiver continuity
and with a receiver restore that lost the guard. This gives thirty old
arrivals; two separately authorized fresh identities in a proven history
are the positive controls. The comparison is deliberately conditional on
the receiver being able to establish original age and continuity, not proof
that a real backup or broker supplies them.

| Guard retirement and admission policy | Duplicate admissions / old arrivals | Fresh controls admitted |
| --- | --- | --- |
| Maximum of component delays | 21/30 | 2/2 |
| Composed sequential delay | 18/30 | 2/2 |
| Composed delay, proven continuity and enforced original cutoff | 0/30 | 2/2 |

```python
from itertools import product

# Illustrative ticks from original intent, not production TTLs.
offline, delivery = 2, 3
horizon = offline + delivery
old_ages = [
    a + b for a, b in product(
        range(offline + 1), range(delivery + 1)
    )
]
old_ages += list(range(horizon + 1, horizon + 4))
old_cases = list(product(old_ages, (True, False)))


def admit(mode, age, continuity, guard):
    if mode == "composed+continuity+cutoff":
        return not guard and continuity and age <= horizon
    return not guard


for mode, expected in [
    ("max", (21, 2)),
    ("composed", (18, 2)),
    ("composed+continuity+cutoff", (0, 2)),
]:
    limit = max(offline, delivery) if mode == "max" else horizon
    # Test generator knows the old effect executed; admission does not.
    duplicates = sum(
        admit(mode, age, continuity, continuity and age <= limit)
        for age, continuity in old_cases
    )
    fresh = sum(
        admit(mode, age, True, False) for age in (0, horizon)
    )
    assert (duplicates, fresh) == expected
    print(mode, len(old_cases), duplicates, fresh)
```

The ordinary late-arrival witness is offline 2 plus delivery 3, which
exceeds the maximum-component bound of 3 but equals the composed bound of
5. The latter alone still fails when a restored receiver has lost its
guard or a recovered sender can arrive beyond the original cutoff. The
last policy relies on independent, trustworthy evidence of continuity and
the original horizon; the model does not prove such evidence exists, nor
does it decide a recovery or disclosure outcome. An implementation must
verify its actual owner-specific ingress, retained guard/retirement fence,
restoration and reconciliation paths. Route these cases to CB-04/CB-09,
OD-009/029 and the existing Runtime S2 recovery owner. Keep the original
identity excluded after compaction while allowing legitimate fresh intent.
No product implementation or additional readiness gate is authorized.

### Partial preparation across successor attempts

A separate owner-local question follows from ADR-0008's "resolve or create"
semantics and the CF-05 partial-success recovery trace. A successor process
generation and request identity are not necessarily a new logical managed
scope. If the predecessor already created the scope but failed before terminal
readiness, deduplication by request ID alone cannot establish uniqueness across
attempts. Conversely, blindly reusing a scope by Project ID alone cannot
establish the compatibility of its binding or current lifecycle.

Source: [Platform ADR-0008](https://github.com/agent-teams-ai/agent-teams-platform/blob/d90d5875ed8d5139bf60d7f0dc534fb2e8ada182/docs/decisions/0008-composite-managed-project-scope-readiness.md)
and [CF-05](https://github.com/agent-teams-ai/agent-teams-platform/blob/d90d5875ed8d5139bf60d7f0dc534fb2e8ada182/docs/architecture/platform-orchestrator-review/concurrency-failure-traces.md#cf-05-partial-failure-and-reconciliation).
The existing
[Platform port](https://github.com/agent-teams-ai/agent-teams-platform/blob/d90d5875ed8d5139bf60d7f0dc534fb2e8ada182/packages/contexts/project-management/src/features/managed-project-scope-admission/application/ports/orchestration-scope-admission.ts)
already separates project incarnation, process generation and command identity.
It is a consumer-owned shape, not the receiving implementation or wire schema.

**Proposed acceptance refinement:** the Orchestration Scope owner should
distinguish the logical resource obligation from the request attempt. For a
resumable obligation, resolve an existing compatible scope through the receiving
owner before choosing whether to create. Incompatible binding, retirement or
unprovable continuity requires explicit reconciliation, not a second scope or
blind reuse. A different legitimate Project incarnation can proceed under its
own current preconditions. Keep the Platform operation identity and producer
identity separate. A compatible partial scope still requires the remaining
producer-owned readiness steps before any terminal readiness receipt.

The following bounded model was executed in Python 3.13.5 on 2026-12-01.
It assumes the receiver has already reconciled the predecessor and has a
continuous history, at most one existing scope record, and an independently
established current admission decision for the successor. It tests the selected
resource outcome only, not concurrent commits, authority transfer, cleanup or
terminal readiness. The independent expected outcome table includes an
unrelated old incarnation and a genuinely fresh one.

| Candidate | Duplicate scope records | Incompatible or retired reuse | Other outcome errors | Correct legitimate outcomes |
| --- | ---: | ---: | ---: | ---: |
| Create per attempt | 3/20 | 0/20 | 0/20 | 7/8 |
| Resolve by incarnation alone | 0/20 | 2/20 | 0/20 | 8/8 |
| Resolve with binding and lifecycle checks | 0/20 | 0/20 | 0/20 | 8/8 |

```python
from itertools import product

# Existing receiver-owned record: (project incarnation, binding, retired).
# Predecessor reconciliation and current admission are separate preconditions.
histories = (None, ('p1', 'a', False), ('p1', 'b', False),
             ('p1', 'a', True), ('p0', 'a', False))
# Independently specified expected results for p1 and p2 if authorized.
expected = (('created', 'created'), ('reused', 'created'),
            ('reconcile', 'created'), ('reconcile', 'created'),
            ('created', 'created'))

def apply(mode, records, key, allowed):
    if not allowed:
        return 'denied', records
    found = next((r for r in records if r[0] == key), None)
    if mode == 'attempt' or found is None:
        return 'created', records + [(key, 'a', False)]
    if mode == 'guarded' and (found[1] != 'a' or found[2]):
        return 'reconcile', records
    return 'reused', records

cases = list(product(range(5), range(2), (False, True)))
for mode in ('attempt', 'key-only', 'guarded'):
    duplicates = invalid = errors = valid = 0
    for i, j, allowed in cases:
        before = [] if histories[i] is None else [histories[i]]
        key = ('p1', 'p2')[j]
        want = expected[i][j] if allowed else 'denied'
        result, after = apply(mode, before, key, allowed)
        duplicate = sum(r[0] == key for r in after) > 1
        wrong_reuse = result == 'reused' and want == 'reconcile'
        duplicates += duplicate
        invalid += wrong_reuse
        errors += ((result != want and not (duplicate or wrong_reuse))
                   or (want == 'denied' and after != before))
        valid += result == want and want in ('created', 'reused')
    print(mode, len(cases), duplicates, invalid, errors, valid)
    if mode == 'guarded':
        assert (duplicates, invalid, errors, valid) == (0, 0, 0, 8)
```

Real owner conformance should cover concurrent successor delivery, a crash
after scope creation but before binding, a crash after binding but before
readiness, and delayed predecessor completion after the successor is admitted.
The producer must prove its own durable resolution and reject invalid reuse;
the consumer must validate only the current terminal composite receipt. Keep
the existing CF-01/05 unknown-outcome and cancellation requirements. Do not
infer that a fresh request proves predecessor non-acceptance. No new shared
database, coordinator, product schema or accepted identifier is introduced by
this model. This is synthetic research, not an implementation defect claim or
product E2E.

#### Concurrent allocation and interrupted binding

The previous model intentionally excluded concurrent commits. The existing
[Orchestration Scope aggregate matrix](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/48a51175fe4afba51fa9d5851bc90a41bbdde121/docs/domain/contexts/orchestration-scope/README.md#aggregate-decision-matrix)
assigns binding uniqueness and generation CAS to that owner. The proposed
[reverse-binding matrix](https://github.com/agent-teams-ai/agent-teams-platform/blob/d90d5875ed8d5139bf60d7f0dc534fb2e8ada182/docs/architecture/platform-orchestrator-review/02-resource-identity-binding-matrix.md#concurrency-and-recovery)
requires at most one write-authoritative binding. Neither requirement alone
proves that an interrupted allocation left no unresolved resource.

A small owner-local model assumes two eligible requests for one logical
obligation and a read that observes only bound scopes. It compares committing
from a prior observation, checking uniqueness only at binding, and resolving
the allocation against current owner state. Eligibility of two competing
generations is deliberately not established by the model. It does not simulate
authority, lifecycle races, external allocation, or terminal readiness.

| Candidate | Orders with extra allocation | Orders with one recorded binding |
| --- | ---: | ---: |
| Check then create | 4/6 | 6/6 |
| Enforce uniqueness only at binding | 4/6 | 6/6 |
| Atomic owner-local resolution | 0/6 | 6/6 |

The recorded binding count is not an authorization or readiness assertion.
In the separate interrupted-allocation case, late uniqueness creates a second
record; the atomic resolution candidate retains one unresolved record and
does not bind or create another. Distinct obligations remain independent.

Executed locally with Python 3.13.5 on 2026-12-01:

```python
from itertools import permutations

orders = [p for p in permutations(('AR', 'AC', 'BR', 'BC'))
          if p.index('AR') < p.index('AC')
          and p.index('BR') < p.index('BC')]

def run(order, mode, initial=None):
    records, bound = ([] if initial is None else [initial]), None
    seen = {}
    for event in order:
        attempt, stage = event
        if stage == 'R':
            seen[attempt] = bound
            continue
        if mode == 'atomic':
            if bound is None:
                if records:
                    continue  # Unresolved allocation; reconcile.
                records.append(attempt)
                bound = attempt
        elif seen[attempt] is None:
            records.append(attempt)
            if mode == 'late_unique' and bound is not None:
                continue
            bound = attempt
    return len(records), int(bound is not None), len(records) - int(bound is not None)

for mode in ('check_then_create', 'late_unique', 'atomic'):
    results = [run(p, mode) for p in orders]
    extra = sum(n > 1 for n, _, _ in results)
    bound = sum(b == 1 for _, b, _ in results)
    print(mode, len(orders), extra, bound)
    if mode == 'atomic':
        assert (extra, bound) == (0, 6)

for mode in ('late_unique', 'atomic'):
    result = run(('AR', 'AC'), mode, initial='prior')
    print('crash', mode, result)
    if mode == 'atomic':
        assert result == (1, 0, 1)

assert run(('AR', 'AC'), 'atomic') == (1, 1, 0)
assert run(('BR', 'BC'), 'atomic') == (1, 1, 0)
```

The contract-level acceptance question is allocation custody, not a new global
lock. The receiving owner can compare a single owner-local atomic resolution
with an existing durable reservation and reconciliation mechanism if allocation
cannot be atomic. Both need evidence that a loser or interrupted attempt
cannot publish readiness and that unresolved allocations remain discoverable
under their original obligation. An intentionally provisional resource is
not itself a defect if its lifecycle and reconciliation are explicitly owned.
Do not require a cross-context transaction, choose a storage schema, or treat
this synthetic model as product E2E.

#### Successor adoption versus predecessor disposition

The preceding allocation model excludes cleanup. Existing
[CF-05](https://github.com/agent-teams-ai/agent-teams-platform/blob/d90d5875ed8d5139bf60d7f0dc534fb2e8ada182/docs/architecture/platform-orchestrator-review/concurrency-failure-traces.md#cf-05-partial-failure-and-reconciliation)
already separates generation-scoped cancellation, forward repair, and an
explicitly authorized disposition. A retained partial allocation can be
resolved by a successor or be subject to a separate disposition obligation.
Those choices must not both commit against the same current resource.
Checking only the original request or immutable resource identity at cleanup
is insufficient if a compatible successor can reuse that same allocation.

Kubernetes [operation preconditions](https://kubernetes.io/docs/reference/kubernetes-api/definitions/preconditions-v1-meta/)
distinguish object identity from resource version; its
[deletion options](https://kubernetes.io/docs/reference/kubernetes-api/definitions/delete-options-v1-meta/)
require the receiver to reject unmet preconditions. This is a useful
conditional-mutation precedent, not a proposal to use Kubernetes, adopt its
object model, or assume its version values prove our restore continuity.
[AWS idempotent API guidance](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
also distinguishes retained original intent from the current resource state.

A proposed owner-local acceptance case: accepting irreversible cleanup must
exclude adoption of that allocation until its original outcome is resolved.
Conversely, successor adoption changes the current custody/preconditions so a
delayed predecessor cleanup cannot delete the adopted allocation. A rejected
stale cleanup is not evidence that every original obligation is settled.
A missing cleanup acknowledgment leaves the obligation in reconciliation,
not available for reuse. This concerns only explicitly authorized disposition;
ordinary setup cancellation never grants destructive authority.

The following bounded Python 3.13.5 model was executed on 2026-12-01.
It assumes one compatible partial resource, a separately eligible successor
and an initially eligible cleanup request. It enumerates all ten interleavings
of cleanup inspection, acceptance and completion with successor adoption
and a readiness observation. The second table compares static conditional
acceptance under replacement, adoption, restore and withdrawn permission.

| Candidate | Orders with conflicting adoption and cleanup | Orders with readiness observed and resource subsequently absent | Orders satisfying independently specified winner outcomes |
| --- | ---: | ---: | ---: |
| Inspect then accept by UID alone | 5/10 | 3/10 | 5/10 |
| Current owner-local mutually exclusive acceptance | 0/10 | 0/10 | 10/10 |

| Current-state condition | Correct accept/refuse outcomes |
| --- | ---: |
| UID only | 2/5 |
| UID and revision | 3/5 |
| UID, revision, continuity and current eligibility | 5/5 |

```python
from itertools import permutations

# C = inspect cleanup candidate, D = accept irreversible cleanup obligation,
# F = finish cleanup, A = accept successor adoption, R = observe readiness.
orders = [p for p in permutations('CDFAR')
          if p.index('C') < p.index('D') < p.index('F')
          and p.index('A') < p.index('R')]

def run(order, mode):
    alive, adopted, cleanup, ready = True, False, False, False
    observed = False
    for event in order:
        if event == 'C':
            observed = alive and not adopted
        elif event == 'D':
            cleanup = observed and alive and (mode != 'guarded' or not adopted)
        elif event == 'A':
            if alive and (mode != 'guarded' or not cleanup):
                adopted = True
        elif event == 'R':
            ready = adopted and alive
        elif event == 'F' and cleanup:
            alive = False
    return adopted, cleanup, ready, alive

for mode in ('uid-only', 'guarded'):
    results = [run(p, mode) for p in orders]
    conflicts = sum(a and c for a, c, _, _ in results)
    stale_ready = sum(r and not live for _, _, r, live in results)
    correct = sum((a, c, r, live) == (True, False, True, True)
                  if p.index('A') < p.index('D')
                  else (a, c, r, live) == (False, True, False, False)
                  for p, (a, c, r, live) in zip(orders, results))
    print(mode, len(orders), conflicts, stale_ready, correct)
    if mode == 'guarded':
        assert (conflicts, stale_ready, correct) == (0, 0, 10)

# Lost cleanup completion leaves the original obligation unresolved.
assert run('CDAR', 'guarded') == (False, True, False, True)
assert run('CADR', 'guarded') == (True, False, True, True)

# A previously authorized cleanup names UID u1 and the provisional revision r1.
# Check the receiver's current record and continuity at acceptance, not just UID.
cases = [('original', 'u1', 'r1', True, True, True),
         ('adopted', 'u1', 'r2', True, False, False),
         ('recreated', 'u2', 'r1', True, False, False),
         ('restored', 'u1', 'r1', False, False, False),
         ('withdrawn', 'u1', 'r1', True, False, False)]
for mode in ('uid-only', 'uid-version', 'guarded'):
    results = []
    for name, uid, rev, continuous, eligible, expected in cases:
        accepted = (uid == 'u1')
        if mode != 'uid-only':
            accepted = accepted and rev == 'r1'
        if mode == 'guarded':
            accepted = accepted and continuous and eligible
        results.append(accepted == expected)
    print(mode, 'current-state cases', sum(results), '/', len(results))
    if mode == 'guarded':
        assert all(results)
```

The model does not qualify a distributed effect, real readiness, restore
implementation, or cleanup permission. Its guarded transition assumes an
owner-local serialization point. The actual owner must also reconcile a
crash after acceptance but before dispatch, after dispatch but before
acknowledgment, and a late completion after a new incarnation is created.
Where an external provider cannot enforce the original resource identity and
conditional effect, retain the unresolved cleanup obligation and do not
authorize conflicting reuse merely because a local lease expired.
Use the existing Orchestration Scope owner and CF-05; a genuine product
retirement still follows the accepted retirement and participant rules.
No shared coordinator, new schema, universal fence or additional gate is
selected. This is a proposed acceptance refinement for the future composite
capability, not a new condition for merging these documentation-only PRs.

### Next decision sequence and constraints

| Candidate | Fit / expected reliability / complexity (1–10) | Decision boundary |
| --- | --- | --- |
| One configured authority, narrow feature decisions, static compatible adapter substitution first | 9 / 9 / 4 | OD-012/019 and its first managed/standalone conformance; migration only with a separate continuity contract |
| Generic runtime-selectable provider pool with automatic fallback | 3 / 3 / 7 | Reject for protected authority; multiple qualified replicas of one source are a different case |
| Distinct bounded preparation authority plus existing composite scope operation | 9 / 8 / 5 | Platform ADR-0008 consumer meaning; Orchestration Scope producer, exact auth/receipt contract still open |
| Open ordinary gate early, or make both owners wait for the other's gate | 2 / 2 / 3 | Reject: unauthorized access window or no progress |
| Stable command identity and separate current lookup/disclosure | 9 / 8 / 5 | Existing Operation/receipt owners; precise replay/retention and canonicalization follow-through |

These are comparative planning judgments, not reliability measurements.
No package names, timestamps, SLOs, TTLs, token format, transport, new service
or implementation have been authorized by the new strategic selection.
First close I1 authority semantics with the existing OD-012 candidate,
then the minimal composite scope contract and profile-specific recovery.
Independent owner-local design/fixtures may proceed within their assigned
scope. Before first production exposure, each exact owner contract needs
accepted decision, package/transport scope and independent accepting and
rejecting evidence through existing readiness gates. Keep unresolved
cross-system choices visible in the existing Platform review and Orchestrator
open-decision index; do not reopen immutable ADRs or add another global gate.

### Owner-plan publication checkpoint — 2026-11-30

The owner-selected strategic direction and the first-contract research are
published in Research
[`45887cc6`](https://github.com/agent-teams-ai/engineering-research/commit/45887cc6476955e8a1ca9990be4f4d214eaf3c5b).
That exact commit passed
[documentation](https://github.com/agent-teams-ai/engineering-research/actions/runs/46480060073),
[Effect diagnostics](https://github.com/agent-teams-ai/engineering-research/actions/runs/46480059644)
and [CodeQL](https://github.com/agent-teams-ai/engineering-research/actions/runs/46480058871).
A local re-execution reproduced the published causal-disclosure (20 orders),
authority-replacement (4 orders), preparation reachability and credential
rotation (8 combinations) results; the compaction enumeration reproduced
11/20 violations for receipt-only admission and 0/18 for the refined model
under its explicit exclusion of two invalid forgotten-identity states.
This is abstract model evidence, not product conformance.

At the follow-up checkpoint, the three owner PRs remained open. Their exact
diffs contain only four existing Markdown files (+352/-0); previous lines,
frontmatter, accepted ADRs, source, dependencies and workflows are preserved.
The existing owner decisions and routes remain authoritative. Applicable
native checks and owner identity checks passed on these exact heads:

| Owner PR and inspected head | Native verification | Separate incomplete results |
| --- | --- | --- |
| [Platform #70](https://github.com/agent-teams-ai/agent-teams-platform/pull/70), `8833ce8fffd2675f621d3eb86b651284f19c3b0f` | [Full Node 24/26 checks](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46480376960), [compatibility](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46480376933), [CodeQL](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46480365119) passed | [Managed Docs](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46480377585) failed; [review attempt 2](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46480452727/attempts/2) failed |
| [Orchestrator #117](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/117), `c4e05989d8090ad5b2ced3fbc36f0ea811a4bc11` | [Full architecture and Node 24 checks, macOS and Windows](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46480371242), [documentation](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46480371381), dependency review passed | [Managed Docs](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46480372475) failed; [review attempt 2](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46480420256/attempts/2) failed |
| [Runtime #269](https://github.com/agent-teams-ai/agent-runtime/pull/269), `739c39b4a9dad7e9b7d2c9bdb2037a4a1a39ca9b` | [Native CI](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46464677212), including PostgreSQL, docs and macOS; [Node compatibility](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46464676140) passed. The PR-specific foundation regression lane passed; the inapplicable full lane was skipped. | [Managed Docs](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46464677916) failed; [review attempt 2](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46465284286/attempts/2) failed |

All three retried ReviewRouter jobs terminated without dispatching a review
agent (`relay_saturated`, `not_dispatched`, `required_work_exhausted`).
The installed cubic checks report the monthly line limit exhausted, not
approval. The Orchestrator interaction recovery request was rejected with
`legacy_review_mutation_blocked`/403 and GitHub permission denial. No
independent approval is inferred from self-review, CI, absent findings,
neutral checks or an exhausted review. The separate managed Docs
compatibility incident remains under Central #477; no authorization,
reviewer configuration, protection or source workflow was changed here.

Recheck exact heads and obtain the required content review through a supported
review path before merging the documentation PRs. Then verify the actual
resulting default branches and their applicable checks. This checkpoint does
not claim product implementation, complete managed admission, or a merged
owner-plan delivery. The selected strategic direction does not resolve the
proposed exact contract, freshness, migration and retention choices.

### Historical delivery handoff — 2026-11-30

This checkpoint supersedes the earlier delivery-status snapshot only, not
the owner decisions or the evidence pinned above. The five published Python
blocks were independently re-executed in Python 3.13.5, including the
version-aware replay (4/6/0 mismatches) and delayed-delivery/restore
(21/18/0 duplicate admissions) comparisons. The retained Research commit
[`6f7669f0`](https://github.com/agent-teams-ai/engineering-research/commit/6f7669f070011e4751550b343471fb11e99ab31d)
passed all six checks, including the two [documentation](https://github.com/agent-teams-ai/engineering-research/actions/runs/46515372688)
and [diagnostics](https://github.com/agent-teams-ai/engineering-research/actions/runs/46515372761)
runs. This does not qualify an actual product contract.

| Owner delivery | Exact reviewed head | Remaining acceptance |
| --- | --- | --- |
| [Platform #70](https://github.com/agent-teams-ai/agent-teams-platform/pull/70) | `16f3b0626e00869d3b1da543e4e92c32a338e56c` | Native architecture and Node26 passed; trusted Docs failed before consumer validation; independent review requested. |
| [Orchestrator #117](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/117) | `eef503bfc4736c4f2044d54688cf32ee0d74c5d3` | Documentation, dependency review, architecture, Windows and Node24 passed; macOS attempt 2 was cancelled, targeted attempt 3 requested; trusted Docs failed; independent review requested. |
| [Runtime #269](https://github.com/agent-teams-ai/agent-runtime/pull/269) | `739c39b4a9dad7e9b7d2c9bdb2037a4a1a39ca9b` | Native CI and compatibility passed; trusted Docs failed before consumer validation; independent review requested. |

All three remain open, with no independent approval recorded. Their combined
diff is still documentation-only. The existing [Central incident #477](https://github.com/agent-teams-ai/.github/issues/477)
owns the immutable workflow/policy incompatibility. The separate [Platform
cohort draft #500](https://github.com/agent-teams-ai/.github/pull/500) has
successful trusted and native checks but is not a selected or merged cohort;
[Platform test preparation #72](https://github.com/agent-teams-ai/agent-teams-platform/pull/72)
has 29/29 adoption tests passing in each native lane. It does not qualify
the installed generation-3 consumer. Keep the finite protected transition
under Central #498/#486 and the existing Orchestrator #111 owner; do not
alter those frozen inputs or merge a competing registry append ahead of
the coordinated sequence. The Runtime host-specific preflight is recorded
in [Central #486](https://github.com/agent-teams-ai/.github/pull/486#issuecomment-7292116352).
No new research question or product implementation is required merely to
complete this documentation delivery. After actual authorized recovery,
obtain independent review, merge only through ordinary gates and verify
the resulting main revisions; do not treat this handoff as acceptance.

### Earlier delivery handoff — 2026-12-01

The preceding handoff is retained as historical evidence. Four
documentation-only owner deliveries now have distinct exact reviewed heads:

| Owner delivery | Exact head | Native result and remaining acceptance |
| --- | --- | --- |
| [Platform #70](https://github.com/agent-teams-ai/agent-teams-platform/pull/70) | `d90d5875ed8d5139bf60d7f0dc534fb2e8ada182` | [Architecture](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46530901425) and [Node compatibility](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46530901317) passed; managed Docs and independent approval remain incomplete. |
| [Extension Foundation #76](https://github.com/agent-teams-ai/extension-foundation/pull/76) | `7f8db00785affdec1633a62aa381e937bf890438` | [Native CI](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46480456879) and commit identity [46480450857](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46480450857) passed. Trusted Docs [46480457039](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46480457039) failed before consumer validation on the Central repository-4 generation/qualification mismatch. Self-review [6123462377](https://github.com/agent-teams-ai/extension-foundation/pull/76#pullrequestreview-6123462377) found no actionable in-scope defect; independent review remains pending and the PR is Draft. |
| [Orchestrator #117](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/117) | `48a51175fe4afba51fa9d5851bc90a41bbdde121` | [Architecture and host control](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46530960262), including macOS and Windows, and documentation/dependency review passed; managed Docs and independent approval remain incomplete. |
| [Runtime #269](https://github.com/agent-teams-ai/agent-runtime/pull/269) | `77502ada0236f2547dd96661dfff56c6a6024906` | [Native CI](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46531028648) and [compatibility](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46531028553) passed; managed Docs and independent approval remain incomplete. |

All four are still open. The previously cancelled macOS attempts are
historical, not a current test failure on Orchestrator #117. The current
consumer Docs failures (including Platform #72, Extension Foundation #76
and Orchestrator #111) have the same upstream policy rejection before
consumer validation. See [Central #477](https://github.com/agent-teams-ai/.github/issues/477).
Do not interpret native checks as managed admission.

The common contract-first authoring rule was delivered separately by
[Central #499](https://github.com/agent-teams-ai/.github/pull/499), ordinarily
merged at `6621fe57f25f4fbb44afb81733b6edaba2495832`. EF #76 retains the
product-specific composition/admission proposal; it does not amend an ADR,
publish a public SPI or authorize implementation.

The selected strategic boundary and proposed owner-local acceptance cases
are unchanged. The preceding Research revision
[`09a17fa8`](https://github.com/agent-teams-ai/engineering-research/commit/09a17fa8cb3c9c301f7ca61d6d1abea875115aff)
passed six CI jobs. Its successor-adoption/disposition model was reproduced
again in Python 3.13.5: five of ten conflicting orders for identity-only
acceptance and none for guarded acceptance. This remains an abstract model;
the new handoff edit requires its own hosted validation.

The [Platform cohort candidate #500](https://github.com/agent-teams-ai/.github/pull/500)
and [host test #72](https://github.com/agent-teams-ai/agent-teams-platform/pull/72)
are preparation only: native tests and a static coordinate comparison
passed, while protected-source qualification is not accepted. The finite
[Central #498](https://github.com/agent-teams-ai/.github/pull/498) prepared
target contains both review corrections, but the live PR does not yet
point to it. An independent approval of [Central #496](https://github.com/agent-teams-ai/.github/pull/496)
on its exact reviewed revision does not establish protected admission for
that separate change. Do not treat the finite V14 target as a general grant
for other PRs. Each protected transition retains its own acceptance.

The next delivery work is authorized Central recovery, applicable independent
review and ordinary merge, followed by actual resulting-main checks.
No additional research model or new implementation scope is a prerequisite
for delivering these documentation changes.

### E2E dependency ledger — 2026-12-01

This historical ledger records the exact delivery chain at its original checkpoint. Green native/package
checks do not substitute for the protected Central consumer gate, independent
review, managed admission or the resulting-main observation.

| Workstream | Exact head / evidence | Current result and next acceptance |
| --- | --- | --- |
| Extension Foundation [#70](https://github.com/agent-teams-ai/extension-foundation/pull/70) | `4a6abaf1e18fa7a6826c443d8e74528653070ddf` | Native CI [46491261883](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46491261883), package conformance/admission [46491261779](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46491261779) and current CodeQL check [142104515300](https://github.com/agent-teams-ai/extension-foundation/runs/142104515300) pass. Trusted Docs [46491262792](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46491262792) fails before consumer validation on Central's Cohort-generation policy. Published-controller H1 [46491250523/1](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46491250523/attempts/1) is terminal HTTP403 at `f-20-finalize` after 19 calls; it did not complete the required 47-call/seven-chain campaign. Three stale CodeQL inline comments against `5bcb6a1c` were corrected with the explicit `editFirstLineBreak` helper and resolved. No H1 acceptance. |
| Extension Foundation [#75](https://github.com/agent-teams-ai/extension-foundation/pull/75) | `9ae84346952d66ef60070f94598828530a2d005f` | Native CI [46306373698](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46306373698) and package conformance/admission [46306373671](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46306373671) pass. Trusted Docs [46306374384](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46306374384) fails on the Central policy mismatch. Commit identity [46552940247](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46552940247) fails because this dependent PR does not target live default branch. The captured-content API is a prepared successor, not accepted producer evidence; rebind and qualify after #70 is accepted. |
| Engineering Foundation [#507](https://github.com/agent-teams-ai/engineering-foundation/pull/507) | `61c410b2c9cb62c4a3f65420b633384b0de99704` | Full CI [46516902640/2](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46516902640/attempts/2) 30/30, PR Feedback [46526875876](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46526875876) and CodeQL [46526875804](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46526875804) pass. Independent APPROVED remains absent; no merge or published diagnostic controller. |
| Engineering Foundation [#508](https://github.com/agent-teams-ai/engineering-foundation/pull/508) | `cf6c42fe8efdc695b586aebadec29d62b7b91f74`, stacked on #507 | Full CI [46546576552/1](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46546576552/attempts/1) 30/30 and PR Feedback [46546366878](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46546366878) 2/2 pass. CodeQL [46546366886](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46546366886) is skipped and commit identity [46551385428](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46551385428) fails because the PR is stacked rather than targeting live default branch. Independent APPROVED is absent. After #507's ordinary merge, retarget, requalify and independently review this exact source before merge/release. |
| Live Module Updates [#24](https://github.com/agent-teams-ai/live-module-updates/pull/24) | `c7ee002a5d7d2e235992c85c57cba7f231a1f746` | Native library, packed headless fixture, repository admission, identity and aggregate PR workflows pass. The recorded 130/130 native and 46/46 packed qualification remains candidate evidence; the PR stays Draft pending accepted EF70/EF75 source and independent review. |
| Live Module Updates [#26](https://github.com/agent-teams-ai/live-module-updates/pull/26), [#27](https://github.com/agent-teams-ai/live-module-updates/pull/27), [#28](https://github.com/agent-teams-ai/live-module-updates/pull/28) | `d8eb5a71`, `1094febe`, `868f4bb5` | Native, packed headless, repository admission, commit identity and aggregate PR workflows all pass on each exact head. No unresolved inline review threads. Author self-reviews [#26](https://github.com/agent-teams-ai/live-module-updates/pull/26#pullrequestreview-6123595795), [#27](https://github.com/agent-teams-ai/live-module-updates/pull/27#pullrequestreview-6123596157) and [#28](https://github.com/agent-teams-ai/live-module-updates/pull/28#pullrequestreview-6123596559) found no actionable defect. Independent APPROVED remains pending; do not merge on self-review alone. |
| Extension Foundation [#76](https://github.com/agent-teams-ai/extension-foundation/pull/76) | `7f8db00785affdec1633a62aa381e937bf890438` | Native CI and identity pass; Trusted Docs [46480457039](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46480457039) fails before consumer validation on Central policy. Exact-head self-review [6123462377](https://github.com/agent-teams-ai/extension-foundation/pull/76#pullrequestreview-6123462377) found no actionable issue; PR is Draft and independent review remains pending. |
| Central [#499](https://github.com/agent-teams-ai/.github/pull/499) / [#498](https://github.com/agent-teams-ai/.github/pull/498) | Main `6621fe57`; live #498 `f114f5cd`; prepared target `f27d420a` | #499 is ordinarily merged and supplies the common contract-first authoring rule. #498 remains frozen: V14 is absent from active rulesets, its defining source ref is absent, and the prepared one-commit target/source/canaries do not match the live PR head. The owner must select the permitted promotion route; do not force-update the topic, replace PR identity or mutate protection without authorization. |
| Platform #70/#72, Orchestrator #111/#117, Runtime #269 | Exact heads recorded in the preceding delivery table | Their native/architecture/package checks pass as documented; trusted Docs fails before consumer validation on the same Central policy incident [#477](https://github.com/agent-teams-ai/.github/issues/477). The Platform candidate #500 is a separate Platform cohort, not EF admission. |

The finite V14 source grant for Central #498 is not a general grant for
Central #496 or any other PR. #496 has an independent approval on its reviewed
old base, but its required protected-source successor check is still refused;
it is not merged or admitted. No production H1/H2/H3 result may be inferred
from the source-preparation, isolated native, or synthetic model evidence above.

### Delivery delta — 2026-12-01, 12:52 UTC

This delta supersedes the status observations in the preceding handoff and
ledger, not their acceptance criteria or the selected architecture.

- Engineering Foundation [#507](https://github.com/agent-teams-ai/engineering-foundation/pull/507)
  includes #508 and received independent approval
  [6130734877](https://github.com/agent-teams-ai/engineering-foundation/pull/507#pullrequestreview-6130734877)
  on `d1f9b8127b21a759b21a7e44db4c4f4ec1582427`. It merged into main at
  `95f314df65f58a318c770283191809b8cfffbc58` at 11:58 UTC.
  Resulting-main [CI](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46641535538)
  passed all 30 jobs; its [release workflow](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46641535522)
  passed both jobs. Main subsequently advanced to
  `366105a55267a0bc0debec1192f4a70119200910`, consuming both changesets
  and bumping the Docs adapter to 0.10.1. The exact version-publication
  [workflow](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46649638496)
  was still in progress on observation; its published artifact/provenance,
  a qualified controller/cohort and fresh H1 remain to be established.
- Platform [#72](https://github.com/agent-teams-ai/agent-teams-platform/pull/72)
  is closed, not merged; its delivery route is now
  [#70](https://github.com/agent-teams-ai/agent-teams-platform/pull/70) at
  `a726e629bd3a9c60ab46ccb72e490143237ddc8b`.
  [Architecture](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46633965554),
  [Node 26](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46633965756)
  and identity passed; [Trusted Docs](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46633966347)
  failed. No managed adoption or independent approval is claimed.
- Orchestrator [#117](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/117)
  is closed, not merged; its documentation delivery route is
  [#111](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/111).
  At `022377f2884d7053637f2d670b0a9a5f9e06f27e`,
  [OD-035 native CI](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46649524925)
  failed all nine jobs at typed lint (unnecessary optional chains in
  the OpenWorkflow harness); architecture was running and Trusted Docs
  failed. The existing owning executor retains the native repair.
- Extension Foundation #70 advanced to
  `530296457659c471301e0bb889894811e7b97fd7` with reviewer-assignment
  policy documentation, not H1 recovery. Package conformance and identity
  pass; [native CI](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46646904487)
  was queued and Trusted Docs failed. LMU #24 now
  `318384c2dacfedbd2ca66792a5e0e7a2d83507fe` remains open.
- Central #498/#500, Runtime #269 and EF #76 remain open. Central still
  has 20 active rulesets ending at V13, with no V14. Central #496 is
  unmerged at `e90d41d9ad3c3e9a14400c5b88ab4f78bd4e79ed`;
  its older approval is not new protected admission. No reviewer
  assignment, protected mutation or independent approval is performed
  by this research update.

Next: verify actual published successor provenance, owner-authorized
Central recovery and fresh H1 before H2/H3; deliver the consolidated
owner PRs and verify their resulting-main evidence through ordinary
protected gates. No new research model or product contract is introduced.

### Delivery delta — 2026-12-01, 14:49 UTC

This updates delivery evidence only; the acceptance sequence above is unchanged.

- Foundation [release #509](https://github.com/agent-teams-ai/engineering-foundation/pull/509)
  is merged at `366105a55267a0bc0debec1192f4a70119200910`.
  The original [release job](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46649638496/job/142650044088)
  verifies registry visibility, signature and reconciliation for adapter
  0.10.1; [resulting-main CI](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46649638858)
  is terminal, 35/35 actual jobs successful (full paginated census).
  The [owner's provenance readback](https://github.com/agent-teams-ai/extension-foundation/pull/70#issuecomment-7312126415)
  records the exact tarball and signature/provenance evidence. This does
  not qualify an EF consumer cohort.
- Extension Foundation [#70](https://github.com/agent-teams-ai/extension-foundation/pull/70)
  now has head `18a0c866b020e30e6f8c0f0be4665fd94c60d986`.
  Compared its two managed metadata files to the actual Central stable37
  record and QUALIFIED event: 13 grouped identity, digest, workflow,
  closure and package-coordinate comparisons match. Stable37 remains
  adapter 0.8.0 / Docs 0.6.9 / Foundation 4.0.3, not the new release.
  The [protected policy](https://github.com/agent-teams-ai/.github/blob/6621fe57f25f4fbb44afb81733b6edaba2495832/governance/docs-protocol-policy-v2.json)
  still binds EF desired and observed stable31 (generation 2).
  Metadata agreement is not selection, physical migration or H1.
  New [native CI](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46671814999)
  and [package conformance](https://github.com/agent-teams-ai/extension-foundation/actions/runs/46671814973)
  are active; PR package admission passed. Fresh qualified successor
  and H1/H2/H3 evidence remain necessary.
- Orchestrator #111 at `031dcbc4fd52444f448d11b7d508c931e7ad1d55`
  clears stale native result files before bootstrap. The new regression
  passes on macOS OpenWorkflow in the original logs; native
  [9/9](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46666440730)
  and [Architecture 4/4](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46666440734)
  are successful, but [Trusted Docs](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46666441254)
  fails. Native research explicitly does not qualify a product release.
- Central [#501](https://github.com/agent-teams-ai/.github/pull/501)
  is an existing non-destructive replacement candidate, head
  `f27d420a5908b9f38d9fad1e42928be532baa588`; the old #498 remains
  frozen. #501 does not yet rebind or install V14. Central main remains
  `6621fe57`, 20 active rulesets and no V14. #496's
  [protected source job](https://github.com/agent-teams-ai/.github/actions/runs/46648869974/job/142649162297)
  rejects the changed policy script even though its qualification job
  passed. No current independent approval or protected transition is
  inferred. Leave those separate owner routes intact.

The remaining Platform, Runtime, EF and Central document/cohort deliveries
retain their exact-head review and trusted admission requirements. No new
research model, provider selection, product contract or protection change.


### Delivery delta — 2026-12-01, 20:46 UTC

- Central's immutable V14 defining ref now exists at
  `eaeac7c457c11460c0158f75e503116a0a4eb025`, protected by
  [active ruleset 28507945](https://github.com/agent-teams-ai/.github/rules/28507945)
  (exact ref, deletion/non-fast-forward/update restrictions, no bypass).
  The genuine defining [push run 46731211006](https://github.com/agent-teams-ai/.github/actions/runs/46731211006)
  completed qualify, source and publish successfully. Its hosted context
  `runtime-admission-source-successor-v14` is SUCCESS on the exact #501
  target `f27d420a5908b9f38d9fad1e42928be532baa588`.
- This is protected-source qualification, not completion of the main
  protection transition. Readback of [Protect main](https://github.com/agent-teams-ai/.github/rules/19979783)
  still requires V4, trusted admission authority evolution and admission
  evidence alongside check and trusted validation; V14 is not yet required.
  Central main remains `6621fe57`, #501 open with no independent approval.
  The positive [canary #504](https://github.com/agent-teams-ai/.github/pull/504)
  has the expected final tree `edc450bbe35caef0a7bb066e94df49e8e3c80726`;
  its [V14 run](https://github.com/agent-teams-ai/.github/actions/runs/46738302512)
  is executing. #505/#506 still have inert seed trees. Do not count the
  canaries as passed or merge these disposable PRs. The authorized owner
  retains the add-before-retire transition and remaining canary sequence.
- Platform #70 and Runtime #269 still have successful native workflows,
  failed Trusted Docs and no independent approval or open review threads.
  Orchestrator #111 at `853c4820` has successful native/Architecture
  workflows but failed Trusted Docs. EF #76 at `3d5f9e2a` has successful
  native CI and failed Trusted Docs on the current head.
- No consumer selection, managed migration, H1/H2/H3 or resulting-main
  CANARY follows from the new source status. Central #500 remains a
  Platform-only preparation; do not change its preimage or borrow V14
  authority outside the finite target. No new product contract or gate.


### Delivery delta — 2026-12-01, 21:09 UTC

- The original V14 positive canary [#504, exact run 46738302512](https://github.com/agent-teams-ai/.github/actions/runs/46738302512)
  is terminal FAILURE: qualify and publish failed, source skipped.
  The [actual qualification log](https://github.com/agent-teams-ai/.github/actions/runs/46738302512/job/142968157352)
  rejects main protection drift at `assertMainProtection`: the live rule
  list lacks the old expected `update` rule. The current main ruleset
  requires a fresh approval including Team 20957627 and preserves
  restricted dismissal. The immutable V14 lock and its earlier successful
  defining evidence remain intact, but are not a passing canary. Central
  main is still `6621fe57`. The [existing owner recovery](https://github.com/agent-teams-ai/.github/pull/501#issuecomment-7325600258)
  prepares an exact-profile successor; do not mutate V14 or retry the
  stale profile. Its [V15 preparation run](https://github.com/agent-teams-ai/.github/actions/runs/46743898108)
  is cancelled on both lanes, not qualification. #505/#506 are evidence-only.
- Central [#508](https://github.com/agent-teams-ai/.github/pull/508) now
  contains the distinct EF-only stable38 A1 candidate at
  `edc7c35737b9fbf22e1b6036fad7a81a6bbf324a`: adapter 0.10.1,
  Docs 0.7.1, Foundation 4.2.1, policy 3.2.0. The original
  [trusted validation run 46735314644/1](https://github.com/agent-teams-ai/.github/actions/runs/46735314644/job/142957488613)
  completed successfully on that head: trusted-base append-only validation
  and live evidence verification for one changed Cohort both executed and
  passed. Ordinary CI and Node24 passed as well. This is real A1 evidence,
  not B: the draft still records PUBLISHED_UNQUALIFIED. The EF owner must
  retain A1 evidence, append B, qualify and merge on the actual current
  base, then separately enroll EF and execute the full H1 before H2/H3.
  #500 remains a separate Platform-only candidate.
- The preceding Research publication `84f71fac` passed all six jobs.
  Platform #70 and Runtime #269 have no independent approval or unresolved
  review threads. No new product contract or competing owner mutation.


### Delivery delta — 2026-12-01, 22:41 UTC (2026-12-02 EET)

- Central main advanced to [`dbc8ff2d`](https://github.com/agent-teams-ai/.github/commit/dbc8ff2de49439efe2f63837df01ef7d1710c9d0),
  parent `6621fe57`: contributor identity guidance in three Markdown files,
  no registry or workflow change. Resulting-main CI and Node24 passed;
  [Fleet Audit 46762318367](https://github.com/agent-teams-ai/.github/actions/runs/46762318367/job/143053846294)
  failed because Runtime current main lacks successful decisive admitted checks.
- V16 exact preparation `98346ba1` and V15/B304 `eaf7f017` both passed
  their original dual-Node preparation jobs ([V16](https://github.com/agent-teams-ai/.github/actions/runs/46747145884),
  [V15](https://github.com/agent-teams-ai/.github/actions/runs/46749807605)).
  The V16 source imports the exact old finite target binding and checks the
  actual protected default-branch SHA twice. #501 remains at `f27d420a`;
  its comparison with current main is diverged, ahead 1 / behind 1.
  Therefore the previous preparation does not qualify the new base.
  [Owner dependency alert](https://github.com/agent-teams-ai/.github/pull/501#issuecomment-7328250977).
  The existing owner must reconcile and freshly qualify the finite target,
  protected source and canary preimages; no lock/ref or ruleset mutation here.
  V14 is still active; V16 is not installed. The actual five required contexts
  and main-maintainer team review remain in force.
- Central #508 stable38 has advanced to B `20f077ae`, carrying the genuine A1
  qualification evidence and proposed VERIFIED/QUALIFIED events. Its required
  runtime-admission-source-successor-v4 status remains FAILURE, and its base
  is also stale. This is not a merged cohort or EF enrollment. Central #500
  remains the separate Platform candidate on the old base; neither may be
  merged against a stale frozen preimage. Preserve both owning routes.
- Platform #70 at `a726e629` incorporates the #72 test file byte-for-byte
  (blob `98f887ee6f4dd195f139d960e882f2761bf6f598`); do not repeat or merge
  the duplicate preparation prematurely. Native Architecture/Node26 pass;
  Trusted Docs still fails and independent review remains required. Orchestrator
  #117 and Runtime #269 have no new review submissions or unresolved threads.
  Research `6554ec9b` passed its three main workflows. No new architecture
  contract, product implementation or H1/H2/H3 acceptance is asserted.



### Delivery delta — 2026-12-01, 23:34 UTC (2026-12-02 EET)

- Central main is now `5a6f97e4caac1bf16ef6360298ed0047be10ece5`.
  #501 has been reconciled without rewriting history at
  [77bdf8a3](https://github.com/agent-teams-ai/.github/commit/77bdf8a39a80c1b090e3f3bfaf82efc0fe58f4db).
  Independent read-only comparison of three complete Git tree censuses found
  all 35 changed path/blob/mode tuples identical to the previous reviewed
  candidate, and all five other changed documents identical to current main.
  The two ordered parents are the old reviewed head and current main.
- The owning executor published a new V16 preparation source
  [0a63558e](https://github.com/agent-teams-ai/.github/commit/0a63558eef72071e4c3497ea5134ee6cb1aac668).
  Its separate finite binding matches the new exact base/head and ordered
  parent census; it preserves the frozen V14 target. The current Protect main
  scope includes both the default branch and explicit main; the source checks
  that scope and retains the team approval requirement. Fresh
  [full preparation 46771106893](https://github.com/agent-teams-ai/.github/actions/runs/46771106893)
  is queued on read. No V16 immutable lock is active; retain defining-run and
  three-canary requirements. Do not reuse the prior preparation PASS.
- Central #508 B `20f077ae` has actual
  [trusted-validation 46747475263](https://github.com/agent-teams-ai/.github/actions/runs/46747475263/job/143001121786)
  SUCCESS: original log confirms trusted-base append-only/schema/lifecycle
  validation and live evidence for one changed cohort. Its separate
  [V4 qualification](https://github.com/agent-teams-ai/.github/actions/runs/46747476535/job/143001126143)
  fails closed on Required main scope drift (explicit main added). Neither
  old-base B nor Platform #500 may merge before the applicable protected
  transition and current-base review; no EF selection or H1 acceptance.
- Platform #72 and Orchestrator #117 are closed as superseded, not merged;
  their existing owner comments route delivery through #70 and #111.
  Platform #70 and Runtime #269 retain green native/compatibility workflows
  and failed managed Documentation Protocol. No new independent approvals
  or unresolved threads on the direct delivery routes. Research
  `99d50ceb` passed all three original main workflows.
  No contract expansion, competing mutation or duplicate qualification.


### Delivery delta — 2026-12-02 EET

- V16 preparation at `0a63558e` failed on both Node lanes in
  [46771106893](https://github.com/agent-teams-ai/.github/actions/runs/46771106893):
  the independent current-G lint census expected 68 rather than 69 paths.
  The owner corrected only that test, adding the V16 target path explicitly
  while retaining historical blob authentication and exact Oxlint equality.
  [3fd009bc](https://github.com/agent-teams-ai/.github/commit/3fd009bcff8378fa9529d3e8f7f1c2f58a4664d8)
  now passes [46773316944](https://github.com/agent-teams-ai/.github/actions/runs/46773316944)
  on both Node 24.21.0 and 26.11.1: each original log records 6,381 current
  plus 9 frozen tests, zero failures, skips or cancellations.
- Live main remains `5a6f97e4` and #501 remains `77bdf8a3`. The V16 prep
  branch points at the passing source; the defining ref returns 404 and
  the 21 active rulesets include V14 but not V16. No protected qualification,
  canary, transition or merge is inferred.
- Platform #70 exact-head consolidation self-review
  [6142536334](https://github.com/agent-teams-ai/agent-teams-platform/pull/70#pullrequestreview-6142536334)
  confirms the unchanged #72 test blob and 2/2 Architecture plus 2/2 Node26
  Compatibility jobs; trusted Docs still fails. This is COMMENT only, not
  independent approval. Research `be552d5b` passed all six main jobs.
  Preserve separate owners, frozen registry preimages and actual H1/H2/H3
  acceptance; no new contracts, source retries or protection edits.


### Delivery delta — 2026-12-02, LMU resulting-main evidence

- LMU [#28](https://github.com/agent-teams-ai/live-module-updates/pull/28),
  [#26](https://github.com/agent-teams-ai/live-module-updates/pull/26) and
  [#27](https://github.com/agent-teams-ai/live-module-updates/pull/27) merged
  in that order. Their actual resulting main is
  `8026557c135105115a8381fd50ed11f1d5b2f63f`.
  Original [native](https://github.com/agent-teams-ai/live-module-updates/actions/runs/46765144741/job/143063751102)
  and [packed](https://github.com/agent-teams-ai/live-module-updates/actions/runs/46765144786/job/143063751661)
  job logs bind that source and report 129/129 and 49/49 passing tests,
  with zero failures, skips, cancellations or todo. Repository admission
  and the dynamic main workflow also succeeded.
- LMU [#24](https://github.com/agent-teams-ai/live-module-updates/pull/24)
  is still Draft on that main, at
  `75a59d33d496b3214e759c78a90d795680d9f2d2`.
  Its original [native](https://github.com/agent-teams-ai/live-module-updates/actions/runs/46774335035/job/143095748790)
  and [packed](https://github.com/agent-teams-ai/live-module-updates/actions/runs/46774335185/job/143095749490)
  logs independently confirm exact-head 131/131 and 49/49 PASS with zero
  failures, cancellations, skips or todo. This is private TEST preparation,
  not accepted EF adoption or product H1/H2/H3. Keep the sequence:
  EF #70 acceptance, EF #75 acceptance, accepted-source archive rebind,
  and full consumer qualification. The separate maintainer exception
  recorded by the LMU owner does not waive those prerequisites.
- Engineering Foundation main `964366fc` retains the merged #507/#508
  predecessor; its release and CodeQL succeeded. Its distinct current-main
  [CI 46724456507](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46724456507)
  is not wholly green: original Windows integration
  [job](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/46724456507/job/142938998166)
  fails on installed TypeScript file containment, and two macOS jobs were
  cancelled. Do not transfer the earlier merged-head 30/30 PASS to this
  newer main or infer failed publication from that separate CI result.
- The preceding Research `2de60ac0` passed all six original main jobs.
  Central main and #501 exact head/base are unchanged; V16 defining ref
  still returns 404, and the 21 active rulesets contain V14 but not V16.
  No new independent approval or open review finding on Platform #70,
  Runtime #269 or Central #500. No protected mutation, duplicate run,
  new product contract or managed migration is claimed.


### Delivery delta — 2026-12-02, protected V16 and new main revisions

- The actual immutable V16 defining ref now points to
  `3fd009bcff8378fa9529d3e8f7f1c2f58a4664d8` with active no-bypass
  [source lock 28575056](https://github.com/agent-teams-ai/.github/rules/28575056).
  [Defining run 46905739740](https://github.com/agent-teams-ai/.github/actions/runs/46905739740)
  completed all three jobs (qualify, source and publish) successfully; V16
  SUCCESS is genuinely published on the bound PR501 head `77bdf8a3`.
  This supersedes the absent-ref observation, not consumer admission.
- Central [#511](https://github.com/agent-teams-ai/.github/pull/511) then
  advanced main to `8e7fa4dbd6d5c423a45c19f5d1f50e0f4159236d`.
  The immutable [V16 target](https://github.com/agent-teams-ai/.github/blob/3fd009bcff8378fa9529d3e8f7f1c2f58a4664d8/scripts/runtime-admission-source-successor-v16-target.ts)
  still binds exact base `5a6f97e4`. Preserve its historical successful
  qualification; it is not current-base qualification. The existing owner
  route is notified in [#501](https://github.com/agent-teams-ai/.github/pull/501#issuecomment-7350049213).
  The five required predecessor checks and team approval remain in force.
  No canary acceptance, protected-context transition or consumer activation
  is inferred. Central #500 and #508 remain separate cohort deliveries.
- Platform [#73](https://github.com/agent-teams-ai/agent-teams-platform/pull/73)
  advanced main to `862b0f81dc24c4806b8a04b6aeb6218c9b6eb626`.
  Existing [#70](https://github.com/agent-teams-ai/agent-teams-platform/pull/70)
  is reconciled through a normal two-parent merge commit
  `4dd08b6e1c0103e277067cc106c33822a0de31fd`, published by leased
  fast-forward. All three original scoped PR paths remain; AGENTS.md is
  byte-identical to main, and the new Management direction section is
  preserved verbatim alongside the independent-product strategic boundary.
  No accepted ADR, new ownership mapping, implementation or adoption
  authority is selected. GitHub reports mergeable content but blocked merge;
  fresh [PR CI 46912507664](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46912507664)
  was queued on read. Do not transfer old-head checks or treat skipped
  push-only Docs jobs as acceptance.
- Retain actual H1/H2/H3, accepted EF artifacts and managed LMU qualification
  as separately owned prerequisites. No ruleset, frozen source, other
  executor branch, or new product contract was changed by this follow-through.


### Delivery delta — 2026-12-02, protected V17 current-base qualification

- Central #501 is now `947de11d01601ed974f12312abbc49de89e734b7`
  on actual main `8e7fa4dbd6d5c423a45c19f5d1f50e0f4159236d`.
  The new [immutable V17 target](https://github.com/agent-teams-ai/.github/blob/4f647a2f4df6fe54628fc8b9241692e54d6695e2/scripts/runtime-admission-source-successor-v17-target.ts)
  retains the predecessor 35-image tuple and binds the exact new trees,
  three-commit census and ordered parents. The defining ref points to
  `4f647a2f4df6fe54628fc8b9241692e54d6695e2` under active
  [no-bypass source lock 28582091](https://github.com/agent-teams-ai/.github/rules/28582091).
  [Defining run 46923750493](https://github.com/agent-teams-ai/.github/actions/runs/46923750493)
  completed qualify/source/publish successfully; the original qualify log
  records 6,479 current and 9 frozen tests passing. V17 SUCCESS is published
  on the exact PR501 head. Required V4 remains FAILURE; this is not the
  protected-context transition or actual consumer authorization.
- [Positive canary #512](https://github.com/agent-teams-ai/.github/pull/512)
  at `55d0489e` has its original [V4 qualification 46925524464](https://github.com/agent-teams-ai/.github/actions/runs/46925524464)
  in progress on read. Do not duplicate it or merge the canary. Retain all
  negative-canary, protected-context and actual-main requirements with the
  existing owner; no independent approval of PR501 is inferred.
- Platform #70 exact `4dd08b6e`: [Architecture](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46912521105)
  2/2, [Node26](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46912521212)
  2/2, CodeQL and identity PASS; [trusted Docs](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46912521888)
  still FAILURE. No independent approval or unresolved thread on #70, #269,
  #76 or Central #500. The preceding Research `f76b00da` completed all
  six actual main CI jobs successfully. No old-head PASS transfer, new
  product contract, protected mutation or managed migration is claimed.



### Delivery delta — 2026-12-02, PR501 publication and owner-branch reconciliation

- Central [#501](https://github.com/agent-teams-ai/.github/pull/501) is actually
  merged at `ab5ad30ec32ff178b153170a052767ed67cc428c` (16:57 UTC).
  The positive canary [#512](https://github.com/agent-teams-ai/.github/pull/512)
  was closed unmerged. Its V17 [source run 46924877292](https://github.com/agent-teams-ai/.github/actions/runs/46924877292)
  passed all three jobs, but its [V4 run 46925524464](https://github.com/agent-teams-ai/.github/actions/runs/46925524464/job/143619037109)
  failed with `Required main scope drift`; do not count that as a full
  protected-canary acceptance. The merged PR501 head also retained V4 FAILURE.
  Actual Central main `d807964e546c04a54174b01cd274336fcbfca960` contains
  [the four-null transition record](https://github.com/agent-teams-ai/.github/blob/d807964e546c04a54174b01cd274336fcbfca960/governance/docs-b304-policy-transition.json)
  and two subsequent ecosystem-document commits; ordinary CI and Node24
  on this main passed. No consumer authorization is granted by that record.
  Protect main again requires V4 and its other four contexts and team approval.
  Keep the actual policy transition and EF #508 / Platform #500 separate;
  neither candidate is yet admitted.
- [Platform #70](https://github.com/agent-teams-ai/agent-teams-platform/pull/70)
  is reconciled on main `3fcfb91afdf6a66967f1130887fe2279af601576` at
  [`9f39e483`](https://github.com/agent-teams-ai/agent-teams-platform/commit/9f39e4830bfe9d7db2002779c7ff24fedf655ff1).
  Both the 29-line selected strategic boundary and main's frontend/
  Management/UI Foundation ownership section are preserved exactly.
  The other two scoped blobs are unchanged; three files, +416/-12 versus
  main. No new authority, contract or production implementation.
- [Runtime #269](https://github.com/agent-teams-ai/agent-runtime/pull/269)
  is reconciled on main `2e4d132ada51aaaf6a8e6c62e7b9f29408d88acb` at
  [`40d104d9`](https://github.com/agent-teams-ai/agent-runtime/commit/40d104d978ba57e19c38cbcb7a5e582c7dc088ce).
  The main README product-map change is preserved and the original
  architecture-plan blob is unchanged; one Markdown file, +40/-0.
  Both branch updates were leased fast-forwards with ordinary two-parent
  commits and exact-head self-review comments. Fresh PR checks and independent
  approval remain required; skipped push-only Docs jobs are not qualification.
- Research `930d0774` has five observed actual successful main jobs
  ([Portable Docs](https://github.com/agent-teams-ai/engineering-research/actions/runs/46926192995)
  and [four CodeQL jobs](https://github.com/agent-teams-ai/engineering-research/actions/runs/46926191116)).
  No additional model, protection mutation or new acceptance criterion.
  The original owner-local managed adoption, H1/H2/H3 and resulting-main
  verification remain open.



### Delivery delta — 2026-12-02, retained owner V15 installation route

- The existing Central recovery owner has opened
  [PR517](https://github.com/agent-teams-ai/.github/pull/517), exact head
  `a5c2c269c9eb67fb958423ee434593be4d104910`, on the current protected
  base `d807964e546c04a54174b01cd274336fcbfca960`. Its nine-path census
  includes the V15 caller, retained admission-evidence workflow, scoped
  transition code/tests, historical capture and installation records.
  The proposed permanent owner corrects the non-default skipped-run case
  and verified proof materialization. Hosted source/admission checks are
  not all green; no installed V15 ruleset was observed. Keep this route
  with its current owner; do not duplicate source or change protections.
- The actual Central transition record remains four-null. Platform #70
  [trusted authorization](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46938497364/job/143666355069)
  and Runtime #269
  [trusted authorization](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46938214547/job/143665352462)
  reject the same repository-4 generation and five qualification
  coordinates before consumer execution. This is not a local product defect.
  Central #500 and #508 remain on their older bases; do not rebind cohort
  evidence before the authorized compatible reader transition.
- Consolidation readback: the entire Platform #72 adoption-test blob
  `98f887ee6f4dd195f139d960e882f2761bf6f598` is identical in #70 at
  `9f39e483`. Orchestrator #117's decision index blob
  `a3283edbd6b14b305774b464c9c21912afa0edaf` is identical in #111 at
  `08a29746`; every nonblank line of its OD-012 is retained there except
  one heading whose level changed. The additional I0/I1 planning is
  separately owned, not an adopted public contract. Both predecessor PRs
  are closed unmerged; use their current owner routes, not duplicate PRs.
- Research `7ee73fd9` completed all six actual main checks:
  [Portable Docs](https://github.com/agent-teams-ai/engineering-research/actions/runs/46936401161),
  [Effect diagnostics](https://github.com/agent-teams-ai/engineering-research/actions/runs/46936401270)
  and [four CodeQL jobs](https://github.com/agent-teams-ai/engineering-research/actions/runs/46936391886).
  Neither this result nor retained owner preparation grants managed
  admission, H1/H2/H3, or product E2E acceptance.


**Later evidence — 2026-12-02:** The immutable V15 source now exists at
`7a9a6797f9dbb33a313e4e6b9d4558bf376655b3` under active
[no-bypass lock 28593616](https://github.com/agent-teams-ai/.github/rules/28593616).
The original [defining run 46947103298](https://github.com/agent-teams-ai/.github/actions/runs/46947103298)
passed qualify/source/publish (3/3), and V15 SUCCESS is published on the
exact PR517 head. PR517 is still open; V4 is FAILURE. This supersedes the
earlier absence of the source lock, not the outstanding positive/negative
canaries, protected installation, policy activation or cohort admission.
Platform #70 Architecture and Node26 passed on `9f39e483`; Runtime #269
on `40d104d9` passed its Linux/product and PostgreSQL durability lanes,
but [CI 46938213055](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46938213055)
failed the macOS aggregate because its helper was abandoned before any
steps. One isolated retry of that cancelled helper was accepted; no
test or gate was changed. Independent approvals and trusted Docs remain
outstanding. Research `d30a75bf` completed its three original workflows
successfully.


**Delivery evidence update — 2026-12-02:** Runtime #269's original
[CI 46938213055, attempt 2](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46938213055/attempts/2)
is now terminal SUCCESS on `40d104d978ba57e19c38cbcb7a5e582c7dc088ce`:
19 successful jobs, one intentionally skipped full-foundation lane,
including successful macOS helper `143740757369` and aggregate
`143717092932`. This closes the cancelled-run retry only; trusted Docs
still fails and independent approval is absent. Research `6b905c0b`
passed all six exact-head checks ([Docs](https://github.com/agent-teams-ai/engineering-research/actions/runs/46951446003),
[Effect](https://github.com/agent-teams-ai/engineering-research/actions/runs/46951446011),
[CodeQL](https://github.com/agent-teams-ai/engineering-research/actions/runs/46951441239)).
Central V15 positive control #518 is not qualified: [attempt 2](https://github.com/agent-teams-ai/.github/actions/runs/46950271306/attempts/2)
passed qualify, but source and publish failed on the provider's HTTP 403
with primary API quota remaining zero (reset 2026-12-02 20:27:54 UTC).
The [owning executor's record](https://github.com/agent-teams-ai/.github/pull/517#issuecomment-7355808267)
also records the earlier timestamp race and an untested preparation
commit. Do not infer a semantic negative result, duplicate the owner's
retry, or change immutable sources. The permanent V15 installation and
consumer admission remain outstanding.


**Delivery evidence update — 2026-12-02, 21:12 UTC:** Research `be2ae3ac`
completed all six exact-head jobs ([Docs](https://github.com/agent-teams-ai/engineering-research/actions/runs/46964847191),
[Effect](https://github.com/agent-teams-ai/engineering-research/actions/runs/46964847204),
[CodeQL](https://github.com/agent-teams-ai/engineering-research/actions/runs/46964846512)).
Central #518 [attempt 3](https://github.com/agent-teams-ai/.github/actions/runs/46950271306/attempts/3)
is terminal FAILURE on unchanged head `9a011e27` and base `d807964e`.
Qualify passed, but the [source job](https://github.com/agent-teams-ai/.github/actions/runs/46950271306/job/143767848685)
refused native evidence: run 46950253790/1 differed in `created` by one
second (19:18:37Z versus 19:18:36Z); direct run readback reports the latter.
The [publisher](https://github.com/agent-teams-ai/.github/actions/runs/46950271306/job/143768245398)
refused a missing actual semantic digest. Unlike attempt 2, this is an
actual native-evidence comparison failure, distinct from the earlier PR
`updated_at` race. Routed exact evidence to the [existing owner](https://github.com/agent-teams-ai/.github/pull/517#issuecomment-7358972700);
no retry, source rewrite or protection change. PR517 V15 status is SUCCESS,
V4 remains FAILURE, and main has not moved. Orchestrator #111 head
`0b0baa88` passed Architecture, Documentation, Dependency Review and
OD-035 native research; its managed Docs check still fails. No consumer
admission or independent approval is established by these observations.



**Delivery evidence update — 2026-12-02, 23:03 UTC (2026-12-03 EET):**
The existing Central owner delivered V15 recovery source `4b9b90cf`
under [active immutable lock 28609394](https://github.com/agent-teams-ai/.github/rules/28609394)
(no bypass). Its genuine [defining run 46984702830](https://github.com/agent-teams-ai/.github/actions/runs/46984702830)
passed Qualify, Source and Publish on the exact source. The source retains
separate run/attempt creation timestamps and rejects subsequent drift;
the installer history retains the original two commits plus a canonical
caller-pin change. The [positive control #518](https://github.com/agent-teams-ai/.github/pull/518)
at `9334cc30` passed all three jobs in [run 46986381439](https://github.com/agent-teams-ai/.github/actions/runs/46986381439)
and now has a genuine V15 SUCCESS status. This is a control, not installation.
[Installer #517](https://github.com/agent-teams-ai/.github/pull/517)
at `c253559d` remains open; Central main is `d807964e` and its active
Protect main still requires V4, which is FAILURE. Owner-specific negative
controls, protected exchange/restoration, installed-caller controls and
actual consumer authorization remain outstanding.

Runtime #269 (`40d104d9`), Platform #70 (`9f39e483`) and Extension
Foundation #76 (`3d5f9e2a`) remain Ready, unchanged, and on their live
default bases. Exact-head native and identity checks remain successful;
managed Docs still fails on all three. No open review threads. The narrow
owner review grant permits the verified `777genius` maintainer to merge
without a separate self-approval; it does not waive managed Docs or any
other acceptance condition. No consumer PR merge, duplicate retry,
additional research model, or competing Central mutation was made.

**Delivery evidence update — 2026-12-02, 23:34 UTC (2026-12-03 EET):**
The Central owner opened [finite V18 installer #519](https://github.com/agent-teams-ai/.github/pull/519),
Draft head `ad748337b64108975de082142e3be195ffa77f26` on `d807964e`.
It proposes the bounded pnpm runtime correction and carries the reviewed
V15 recovery behavior without rewriting frozen V15 source. Exact-head
[native CI 46992527113](https://github.com/agent-teams-ai/.github/actions/runs/46992527113)
and [Node24 46992527054](https://github.com/agent-teams-ai/.github/actions/runs/46992527054)
are terminal SUCCESS. V18 is not yet bound, protected or qualified; no
V18 immutable ruleset exists. V15 #517 remains open with V4 FAILURE and
Central main is unchanged. Do not treat #519 as a consumer authorization
or a completed exchange, nor start another competing source transition.
The three consumer heads/bases are unchanged; managed Docs remains FAILURE.
The Platform owner-review rule itself does not list a required Docs status,
but the explicit delivery acceptance still requires genuine managed Docs;
no owner bypass is authorized for that failure. Prior Research revision
`bfa4be29` passed all six jobs. No additional architecture decision is made.


**Delivery evidence update — 2026-12-03, 00:42 UTC:**
The V18 installer [#519](https://github.com/agent-teams-ai/.github/pull/519)
is Ready at `d05686bf9fa62324ee263b47e00d0f9892c7a77f`, on unchanged
Central main `d807964e`. The previous absence of V18 is superseded:
[immutable source lock 28615143](https://github.com/agent-teams-ai/.github/rules/28615143)
is active with no bypass, protecting the V18 source branch. Defining
[source run 46997124476](https://github.com/agent-teams-ai/.github/actions/runs/46997124476)
on `b572feadb29049e9619d5b83eed30254913da619` completed qualify/source/publish
3/3 SUCCESS and published V18 success on the exact installer head.

The three finite controls now have genuine original-run evidence:
[positive #521](https://github.com/agent-teams-ai/.github/actions/runs/46999215705)
3/3 SUCCESS; [runtime-negative #522](https://github.com/agent-teams-ai/.github/actions/runs/47003276955/job/143906277561)
refused only `runtime-v15` for changed protected `scripts/compiler-floor.ts`;
[admission-negative #523](https://github.com/agent-teams-ai/.github/actions/runs/47003111723/job/143903215814)
refused only `native-evidence`, with the original
[native job](https://github.com/agent-teams-ai/.github/actions/runs/47003116927/job/143900866932)
rejecting a protected Docs executable change. Both negative qualify jobs
succeeded; source/publish failed as expected, not a positive qualification.
None of these control PRs is to be merged. The Central owner still owns
the protected exchange and required-context evidence. The live
[Protect main rule](https://github.com/agent-teams-ai/.github/rules/19979783)
requires V18, V4 and trusted admission evidence; V4 still rejects the
installer with [Required main scope drift](https://github.com/agent-teams-ai/.github/actions/runs/46999694914/job/143888581959),
and trusted admission evidence is FAILURE. Do not infer installed caller,
consumer admission or an authorized merge from the canaries.

Runtime #269, Platform #70 and Extension Foundation #76 are unchanged,
Ready, with live bases, native/identity success and zero unresolved
threads. Their mandatory delivery condition, managed Docs, is still
FAILURE; no consumer mutation or retry was performed. Research
`f6d969df` completed all six original main jobs successfully.

**Delivery evidence update — 2026-12-03:**
Central [#519](https://github.com/agent-teams-ai/.github/pull/519) is now
merged; actual main is [`9d52bdf646d3c36d96c19b605928bf5f55154fff`](https://github.com/agent-teams-ai/.github/commit/9d52bdf646d3c36d96c19b605928bf5f55154fff),
parent `d807964e`, attributed to `777genius`. Exact main push
[CI 47014149879](https://github.com/agent-teams-ai/.github/actions/runs/47014149879)
and [Node24 47014150105](https://github.com/agent-teams-ai/.github/actions/runs/47014150105)
are terminal SUCCESS. The current Protect main rule requires V18 in place
of V4, and retains native admission evidence and review. This installation
did not change consumer cohort selection: live policy row 4 is still
Orchestrator desired generation 3 / observed generation 2 at b304.

The separate Central owner has opened [#524](https://github.com/agent-teams-ai/.github/pull/524)
for policy 3.3 and the patched executor. Its exact draft head
`1a31e620c4f6135c931c159193a6a4097bffc7ea` fails native CI on both lanes:
the existing install-order test does not recognize the new explicit
`DOCS_COHORT_PNPM_CURRENT_BIN` invocation. The source and actual failure
were routed to the existing owner in [comment 7365592142](https://github.com/agent-teams-ai/.github/pull/524#issuecomment-7365592142).
These are #524 PR runs, not failures of the installed #519 main push.
V18 does not qualify this further executable-source change.

The three consumer PR heads and live bases remain unchanged, and their
managed Docs checks still fail. No consumer merge, duplicate retry,
new product contract or competing Central branch/source mutation was made.
Research `229334c9` previously completed six jobs successfully.

## Implications and limits

### Delivery order and disputed alternatives

The immediate change is documentation: record concrete first acceptance cases
at existing owners, correct stale factual statements, and add a short agent
reading route. It creates **0 production LOC and 0 new test LOC**. The current
plans retain their stages; this research does not accept a new format, SPI,
storage scheme or global authority. Two bounded planning options are:

| Option | Conditional recommendation and failure mode | U / N / C | Incremental P / T; engineer-days |
| --- | --- | --- | --- |
| Owner-local follow-through with this central source record | **Recommended** for the observed gaps: preserve accepted semantics, identify the first contract and rejecting case; fails if a real shared mechanism is later copied into products | 9 / 8 / 2 | P=0, T=0; 0.5–2 days of documentation/source review, excluding implementation and protected delivery work |
| Research-only record, defer all owner navigation | Appropriate for an unassigned idea; here it leaves agents without the requested local acceptance route and risks repeated rediscovery | 5 / 6 / 1 | P=0, T=0; 0.25–1 day, excluding implementation |

No third technically credible bounded alternative was identified. An immediate
cross-product framework and uniform gate are excluded: there is no common
selected contract or demonstrated missing mechanism. That expansion risks
false coupling, premature APIs and duplicate policy; its P/T/days are unknown,
not zero or an approved implementation estimate.

U is confidence in fitness, N expected reliability **within the stated planning
scope**, and C implementation/maintenance complexity; all are ordinal judgments
out of 10, not measurements or SLAs. Estimate confidence is 4/10. Ranges assume
one experienced engineer and the inspected inputs; they are not additive. This
is not a comparison of implemented runtime designs. A real unresolved owner
format or rollout choice must receive its own bounded alternatives and estimates
before dependent implementation.

**Priority:** preserve the public/durable seams in DS-02–04 before first exposure;
DS-01 follows the already assigned central recovery and future compatibility
work, rather than blocking unrelated static slices; DS-05 joins the existing
first consumer acceptance; DS-06 activates only at an actual second algorithm
profile. S1–S5 is not expanded into C0–C3, and no offline synchronization design
is selected here.

The strongest counterargument is added process cost. It is addressed by keeping
each case in an existing owner plan, reusing existing gates and stopping once
that evidence is sufficient. Empty applicability records for every function,
general managers and repeated policy copies would undermine the goal of cheap
change. The strongest operational constraint is that historical state cannot
grant current authority: export, preview, retry and compatibility must preserve
that boundary even when it costs convenience.

No production deployment, clean-install project round trip, new provider failure
campaign or consumer build benchmark was executed by this audit. Those are
explicit next acceptance scenarios, not claimed E2E results. Source inspection,
the focused three-test execution above, documentation validation and publication
readback are different evidence classes. Future evidence should replace an
unknown with its exact scope and result, not with confidence alone.

## Sources

### Primary literature and project experience

| ID | Inspected primary source | Useful lesson and application limit |
| --- | --- | --- |
| S1 | Google, [Software Engineering at Google: Dependency Management](https://abseil.io/resources/swe-book/html/ch21.html) and [Build Systems](https://abseil.io/resources/swe-book/html/ch18.html), 2020 | Independently managed dependencies and correct fast feedback; does not select a repository topology or tool for us |
| S2 | Google, [Large-Scale Changes](https://abseil.io/resources/swe-book/html/ch22.html), 2020 | Evolve through compatible stages as atomic change becomes harder; preserve explicit migration ownership |
| S3 | Google, [SRE Workbook: Configuration Design and Best Practices](https://sre.google/workbook/configuration-design/), 2018 | Configuration is a human interface affecting reliability; narrow, understandable settings before a generic service |
| S4 | David Parnas, [On the Criteria To Be Used in Decomposing Systems into Modules](https://john.cs.olemiss.edu/~hcc/csci658/notes/localcopy/Parnas_Criteria_Decomposing.pdf), 1972 | Hide decisions likely to change; module count and lines of code are not sufficient measures of modularity |
| S5 | Hyrum Wright, [Hyrum's Law](https://www.hyrumslaw.com/) | Real consumers depend on observable behavior beyond declarations; a version number alone is insufficient compatibility evidence |
| S6 | Kleppmann, Wiggins, van Hardenberg and McGranaghan, [Local-first software](https://www.inkandswitch.com/essay/local-first/), Onward! 2019 | Long-term access and user control beyond temporary offline operation; CRDT suitability is data-specific |
| S7 | IETF, [RFC 9457: Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457.html), 2023 | Separate machine-readable problem identity from human explanation; HTTP-specific, not our mandatory transport |
| S8 | Microsoft Research, [Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/) and [Support efficient correction](https://www.microsoft.com/en-us/haxtoolkit/guideline/support-efficient-correction/), 2019 research | Make correction usable while respecting irreversible effects, provenance and current authorization |
| S9 | John Ousterhout, [Complexity lecture](https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=complexity), 2018; companion to *A Philosophy of Software Design* | Evaluate change amplification, cognitive load and hidden dependencies; no claim that a synthetic module count proves maintainability |
| S10 | Ford, Parsons and Kua, [Building Evolutionary Architectures](https://evolutionaryarchitecture.com/) and [Fitness Function Katas](https://evolutionaryarchitecture.com/ffkatas/) | Selected objective architecture properties can be checked continuously; not a universal scoring committee or one gate per pattern |
| S11 | IETF, [RFC 7696: Guidelines for Cryptographic Algorithm Agility](https://www.rfc-editor.org/rfc/rfc7696.html), 2015 | Algorithm transition differs from key rotation; negotiated fallback still requires explicit security policy |
| S12 | Michael Nygard, [Release It!, Second Edition](https://pragprog.com/titles/mnee2/release-it-second-edition/), 2018, official contents/excerpts | Integration failure, bulkheads, back pressure and control-plane operation are useful audit lenses; existing budgets and owners already cover much of this |
| S13 | Martin Kleppmann, [Designing Data-Intensive Applications](https://dataintensive.net/), author's overview and linked contents | Compare trade-offs and limits instead of adopting patterns by name; no claim here of a new storage decision or full-book experiment |
| S14 | Software Engineering Institute, [Quality Attribute Workshop collection](https://www.sei.cmu.edu/library/quality-attribute-workshop-collection/) | Concrete stimulus, environment and response make quality goals assessable; use a few relevant scenarios, not a generic checklist |

### Pinned repository evidence and current owner routes

[central-evolution]: https://github.com/agent-teams-ai/.github/blob/main/docs/architecture/evolution-readiness.md
[central-evolution-baseline]: https://github.com/agent-teams-ai/.github/blob/f18bc15cc5fc649e4a1ca32780de82ab907f7d70/docs/architecture/evolution-readiness.md
[central-plan]: https://github.com/agent-teams-ai/.github/blob/f18bc15cc5fc649e4a1ca32780de82ab907f7d70/docs/architecture/evolution-library-delivery-plan.md
[central-runtime-policy]: https://github.com/agent-teams-ai/.github/blob/f18bc15cc5fc649e4a1ca32780de82ab907f7d70/scripts/docs-managed-runtime-policy.ts
[central-recovery]: https://github.com/agent-teams-ai/.github/blob/f18bc15cc5fc649e4a1ca32780de82ab907f7d70/docs/engineering-quality.md#bounded-b304-registry-incident-preparation
[central-467]: https://github.com/agent-teams-ai/.github/pull/467
[platform-docs-run]: https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46183269689
[orchestrator-docs-run]: https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46183978343
[orchestrator-route]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/architecture/evolution-quality-attributes.md
[platform-route]: https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/architecture/shared-research-integration-plan.md
[runtime-route]: https://github.com/agent-teams-ai/agent-runtime/blob/main/docs/architecture/agent-runtime-greenfield-foundation-plan.md
[observation-adr]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2/docs/decisions/0085-protected-observation-payload-and-rebuildable-search.md
[scope-dossier]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2/docs/domain/contexts/orchestration-scope/README.md
[temporal-adr]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md
[settings-od]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2/docs/open-decisions/OD-027-configurable-work-lifecycle.md
[resilience-adr]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2/docs/decisions/0063-typed-run-resilience-policy-snapshot.md
[convergence-od]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md
[sdk-od]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2/docs/open-decisions/OD-016-public-error-model.md
[time-adr]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2/docs/decisions/0049-exact-persistence-and-instant-profile.md
[ui-od]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2/docs/open-decisions/OD-042-frontend-extension-contribution-model.md
[orchestrator-tooling]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2034493ec6d294e267b7bb3e7fa4d5d5d32ec4d2/docs/architecture/repository-tooling.md
[runtime-s3-s5]: https://github.com/agent-teams-ai/agent-runtime/blob/9655a4d5ccd97f1dee823fe7bc1660f72a58648c/docs/architecture/agent-runtime-architecture-program-s3-s5-features-host.md
[runtime-review]: https://github.com/agent-teams-ai/agent-runtime/blob/9655a4d5ccd97f1dee823fe7bc1660f72a58648c/docs/architecture/agent-runtime-foundation-decisions-and-review.md
[platform-contract]: https://github.com/agent-teams-ai/agent-teams-platform/blob/9e3526faf18a9a0ca9dab0e666c86d3107ebec4f/packages/contexts/project-management/src/features/managed-project-scope-admission/application/contracts.ts
[current-archive]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-029-data-retention-and-erasure-policy.md#project-archive-and-transfer-questions
[current-settings]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-027-configurable-work-lifecycle.md#effective-settings-and-upgrade-behavior
[current-recovery]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-016-public-error-model.md#first-recovery-contract-evidence
[current-feedback]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/architecture/repository-tooling.md#change-feedback-and-dependency-locality
[current-crypto]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/architecture/security-architecture.md#protected-payload-algorithm-evolution
[current-project-records]: https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/domain/contexts/project-management/README.md#proposed-portable-record-boundary
[current-project-outcomes]: https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/domain/contexts/project-management/README.md#proposed-client-facing-outcome-contract
[current-deployment-settings]: https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/domain/contexts/deployment-management/README.md#proposed-effective-setting-contract
[current-runtime-explanation]: https://github.com/agent-teams-ai/agent-runtime/blob/main/docs/architecture/agent-runtime-architecture-program-s3-s5-features-host.md#s5-caller-explanation-acceptance
[current-runtime-instructions]: https://github.com/agent-teams-ai/agent-runtime/blob/main/AGENTS.md
[current-platform-admission]: https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/architecture/shared-research-integration-plan.md#platform-managed-documentation-admission
[current-transition-subjects]: https://github.com/agent-teams-ai/.github/blob/9fe56c877016fa797c1979173d89c21ff4895fad/scripts/docs-b304-policy-types.ts
[current-transition-authority]: https://github.com/agent-teams-ai/.github/blob/9fe56c877016fa797c1979173d89c21ff4895fad/governance/docs-b304-policy-transition.json
[current-runtime-archive]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/architecture/agent-runtime-greenfield-foundation-plan.md#product-archive-boundary
