---
id: research.studies.agent-teams-live-platform-roadmap-2026-12-04
type: study
status: active
owner: research/maintainers
summary: Integrated, scope-controlled execution roadmap for modularity, live module updates, distributable plugins, headless UI and AI-assisted customization, routed to existing product owners and evidence gates.
---

# Agent Teams Live Platform: integrated roadmap for modularity, LMU, plugins and customization

**Planning snapshot: 2026-12-04, Europe/Kyiv.** This is a detailed cross-repository coordination plan and advisory proposal. It is not an accepted ADR, a new product authority, a package-admission decision, or permission to implement every future capability. Existing owner decisions and plans remain authoritative. A stage becomes implementation work only when its owning repository selects the bounded task and its prerequisites are met.

**Agent start:** use [§26](#26-foundation-first-execution-contract--2026-12-05) for current priorities, dependency corrections and the bounded implementation packet, then read the named owner's live sources. Earlier checkpoints retain dated observations, including superseded dependency interpretations; they are not current merge or admission instructions. Keep future updates in this execution contract rather than adding another status chronology.

## 1. Executive direction

The intended platform has three mutually reinforcing capabilities:

1. **Modularity:** product behavior is composed from independently understandable and replaceable modules with explicit contracts and dependencies.
2. **Live evolution (LMU):** an eligible running application can adopt a new implementation while preserving the correctness of state, commands, authority, resources and recovery.
3. **Universal customization (Plugin System):** users and agents can create, install, configure, update, share, disable and remove reusable functionality, including eligible UI and behavior contributions.

The target user experience is simple: describe a desired change; the product discovers what the current Host supports; an authoring flow creates a bounded candidate; checks and effect review explain what will change; preview shows a useful result; the Host applies the exact reviewed candidate; the user observes the real outcome and can repair or disable it. A successful TEST fixture is evidence for its named profile, not a shipped editor or a production Host.

**Keep the current architecture split.** Do not create a second plugin manager, module graph, update engine, permission database, UI framework or recovery subsystem. Extend existing owners only when an executable scenario demonstrates a missing capability.

## 2. Authority, scope and evidence rules

### 2.1 Existing owners

| Concern | Owner | Must remain outside that owner |
|---|---|---|
| Neutral module identities, declarations, dependency bindings, deterministic composition, immutable plans and diagnostics | [Get Modular](https://github.com/agent-teams-ai/get-modular) | Artifact trust, product grants, canonical product state, universal plugin runtime |
| Artifact identity, provenance, trust/admission, distribution and plugin-specific delivery | [Extension Foundation](https://github.com/agent-teams-ai/extension-foundation) | Product domain, duplicate module composition, product authorization and runtime lifecycle |
| Complete live-update operation, generations, publication/reconciliation, retained work, retirement and cleanup coordination | [Live Module Updates](https://github.com/agent-teams-ai/live-module-updates) | A second canonical authority, product data store, product-specific business semantics |
| Product capabilities, actual grants, canonical state/transactions, loading, execution profile, command custody, migrations and Host recovery | Each consuming product Host (Frontend, Orchestrator, Runtime, Platform, etc.) | Neutral foundation algorithms and artifact trust policy duplicated locally |
| Product client shell, navigation, client state and renderer integration | [Agent Teams Frontend](https://github.com/agent-teams-ai/agent-teams-frontend) | Universal UI framework, artifact admission, product backend authority |
| Neutral accessible interaction primitives, tokens and optional presentation adapters | [UI Foundation](https://github.com/agent-teams-ai/ui-foundation) | Product screens, application navigation/state, plugin loader or renderer mandate |
| Cross-product evidence and competitor research | [Engineering Research](https://github.com/agent-teams-ai/engineering-research) | Accepted product decisions, implementation ownership and release authority |

A portable headless feature may be an ordinary library. It does not automatically become an installed plugin. A plugin artifact adds distribution, provenance, admission and applicable lifecycle. One artifact may provide several narrow contributions; that does not merge their permissions or owners into a universal context.

### 2.2 Evidence labels

Every plan, PR and report must distinguish:

- **Source inspected:** code or documentation read at an exact revision.
- **Test inspected:** a test exists, but this task did not execute it.
- **Executed fixture evidence:** a named scenario ran in a named runtime/Host.
- **Packed-consumer evidence:** the actual packed artifact was consumed through its public entrypoints.
- **Product integration evidence:** the selected real product Host exercised the feature.
- **Production evidence:** the deployed product and supported operational profile were observed.

Never promote one evidence class into another. A green CI job does not prove a capability that the job does not exercise. A merged architecture document does not select a renderer or admit a public SPI.

### 2.3 Scope rules

- Preserve Clean Architecture, SOLID, DDD and DRY in the concrete owner boundary; do not create domain machinery for a script or fixture.
- Reuse accepted contracts and existing plans. A missing capability must be named with its owner and a falsifiable scenario before adding an abstraction.
- Do not change accepted ADRs or adoption pins from this roadmap. A material contract change goes through its existing owner decision.
- Do not weaken branch protection, required checks, provenance, authorization, resource limits or negative tests to obtain a green result.
- A profile may explicitly refuse, defer or require restart. Do not promise uninterrupted execution for a profile that has not proved it.
- No production secrets, live tenant data or privileged credentials in fixtures.
- No automatic reviewer assignment.
- One coherent PR per repository for the selected bounded change; separate repositories retain separate PRs.
- Keep unrelated independent work moving when one prerequisite is waiting.

## 3. Current verified baseline and honest gaps

Snapshot references are the repository sources linked below; re-read current main before executing any stage.

### 3.1 What already exists

- GM is a product-neutral TypeScript composition toolkit: inert declarations plus an explicit profile produce a deterministic immutable plan and digest. Product Hosts retain authorization, executable loading, lifecycle, readiness, publication, routing and recovery.
- EF has product-neutral artifact/trust/distribution direction and extensive fixture-first qualification. Its README explicitly says no public runtime SPI or production package has yet been materialized.
- LMU has substantial operation design and executed qualification, including the bounded Configure TEST author journey in Node and Chromium.
- The Configure witness allows a trusted author to edit bounded JSON formatting data, validate it, preview a sample, apply the exact candidate through the existing LMU operation, and repair invalid input. It does not install arbitrary executable source.
- Frontend and UI Foundation have explicit owner plans and early renderer/interaction requirements, but no selected universal renderer or shipped general-purpose customization editor.
- OD-042 remains an open decision: it proposes framework-neutral, feature-owned contributions and requires proof before public SPI or rendering-profile acceptance.

### 3.2 What must not be overstated

The completed Configure TEST result does not prove:
- a production plugin editor or end-user installation workflow;
- arbitrary third-party code execution or hostile-code containment;
- public Frontend SPI, general renderer, or universal widget engine;
- durable authoring across restart or semantic migration of arbitrary customizations;
- product-level UI continuity for focus, IME, undo and all renderer state;
- 24/7 uninterrupted admission or every stream/worker/native profile;
- cross-product portability without independently qualified Hosts.

The next programme is therefore not “finish all of the architecture”. It is to connect already qualified mechanisms through one representative product-owned journey, then expand only where the next evidence demonstrates a real need.

## 4. Target architecture to preserve from the start

The following are stable design constraints for new work. They are not a mandate to implement every mechanism in the first release.

### 4.1 Contract and composition

1. Feature behavior remains portable and depends on narrow semantic ports.
2. GM owns neutral composition grammar and deterministic graph compilation.
3. Consumer adapters map product-owned capabilities to GM declarations; no second graph or service locator.
4. Contracts are namespaced, versioned and owner-defined. Unknown required contributions fail closed; unsupported optional contributions are explicitly omitted. Exact compatibility policy remains with its owning decision.
5. Configure/Add is the initial contribution profile. Observe/Decorate/Replace are not universal defaults; each needs a real feature use case, owner contract and falsifying test.
6. Dependency ordering, cardinality, exclusive slots and conflicts are explicit. Discovery order or “last registration wins” must not silently decide behavior.

### 4.2 Artifact, trust and authority

1. EF owns artifact identity, provenance, distribution and admission facts.
2. Signature/provenance, catalog visibility, commercial entitlement, product grant and runtime effect authorization are different facts.
3. A manifest permission is a request, never a grant.
4. The Host checks current authority at the effect boundary. A preview or old approval cannot preserve a revoked grant.
5. Executed bytes must be bound to the admitted immutable artifact identity.
6. Arbitrary user/AI code is not trusted because it was generated locally. A cooperative TypeScript profile is not a hostile-code sandbox.
7. Never execute extension code inside a product database transaction.
8. No extension may replace authorization, fencing, canonical state, tenant isolation or security invariants.

### 4.3 Live update, state and operations

1. LMU owns one complete update operation: prepare, publish conditionally through the real authority, reconcile uncertain outcomes using the original attempt, serve eligible new work, retain admitted old work according to the selected profile, retire and clean up.
2. Product Hosts own canonical data, commands, grants, migrations and business transactions.
3. An operation has stable identity and outcome. A lost response is unknown until reconciled, not a failure to retry with a new identity.
4. A held operation retains its original generation/configuration. This does not grant old permissions to perform a later effect.
5. Code rollback does not reverse already committed effects or automatically downgrade canonical data.
6. Cleanup is owned by the resource owner; retirement bookkeeping is not proof that native handles, subscriptions, workers or processes have stopped.
7. Each profile declares whether it drains, cancels, hands over, defers or requires restart. Do not claim continuous admission without proving it.

### 4.4 UI and recovery

1. UI contributions are optional presentations of product-owned capabilities; headless behavior remains useful without UI Foundation.
2. Host owns layout, routing, theme, localization, product navigation and interaction boundaries.
3. Web and Desktop may share logical contracts but use distinct capability profiles where filesystem/process/native APIs differ.
4. A renderer must qualify mount/unmount, focus, selection, IME, undo, overlays/portals, subscriptions and native-resource cleanup for the behavior it claims.
5. A broken customization must not hide the only disable/recovery route. Keep one Host-owned recovery path outside the replaceable surface; do not build a second recovery framework.
6. Preserve authored source, intent, origin/base and compatibility facts where the product promises durable customization. If an update cannot be reconciled, preserve the user's work and request repair rather than silently dropping it.

## 5. Ten review passes applied to this roadmap

The following are ten distinct critique lenses, not ten ceremonial approvals. Each pass changed or constrained the plan.

| Pass | Question challenged | Resulting correction |
|---|---|---|
| 1. Vision fit | Does this still deliver 24/7 autonomous agents, phone observability and broad product reuse? | Keep the shared foundation and live evolution target; do not reduce the vision to UI themes or widgets. |
| 2. Ownership | Are two repositories being asked to own the same lifecycle, graph, authority or UI state? | Reaffirm one owner per mechanism; use thin consumer adapters only. |
| 3. Evidence honesty | Are fixture, packed artifact, product and production claims being mixed? | Add explicit evidence levels and prohibit cross-profile evidence promotion. |
| 4. Minimum useful slice | Can a user get value before arbitrary code, public renderer and every platform are ready? | Deliver one useful trusted plugin/feature journey first; stronger profiles proceed independently. |
| 5. Security | Does local/AI authorship accidentally imply trust or permission? | Separate origin, trust, admission, grants and runtime enforcement; no privileged fallback. |
| 6. Continuity | Does “hot update” imply preserving every promise, stream and side effect? | Make continuity profile-specific; preserve operation identity, current receiver checks and explicit unsupported behavior. |
| 7. Portability | Does “headless” mean framework-independent but still secretly depend on product services? | Keep domain ports neutral; renderer and product adapters stay at edges; prove same packed behavior in independent Hosts. |
| 8. UX | Does authoring become a pipeline of internal jargon and manual CI steps? | Keep happy path short, show actionable field errors and useful preview, expose deep diagnostics only on impact/failure. |
| 9. Operability | Can a bad plugin disable the controls needed to recover? | Host-owned inspect/disable/restart path, truthful unknown outcomes, bounded resource budgets and observable cleanup. |
| 10. Scope/cost | Are we creating a DSL, registry, manager, service locator or new update engine prematurely? | Explicitly defer them; every new package/abstraction requires independent use, release, trust or dependency evidence. |

### Rejected over-engineering

Do not implement now:
- a new Loom-like language/compiler/renderer;
- a universal PluginContext/service locator;
- a second module graph or update coordinator;
- a global permission database duplicating product authority;
- automatic semantic rebase/merge of arbitrary user source;
- a universal state-migration framework before a concrete migration exists;
- mandatory sandbox/runtime for every ordinary trusted headless library;
- a generic orchestration layer solely to coordinate existing owner APIs;
- package-per-abstraction or new repository-per-phase;
- support-window machinery before independent plugin versions actually exist.

Architectural constraints are considered now; expensive mechanisms are implemented only on their trigger.

## 6. Integrated delivery sequence

The sequence is dependency-aware, not a single waterfall. Research and fixture work can proceed in parallel; dependent product claims wait for the relevant owner evidence.

### Phase 0 — Reconcile current contracts and acceptance inventory

**Owners:** each repository maintainer; cross-owner coordination through existing plans.

**Goal:** ensure every upcoming change builds on current main, not a stale historical checkpoint.

Steps:
1. Read the current AGENTS instructions and accepted ADRs in GM, EF, LMU, Frontend and UI Foundation.
2. Re-read the current owner plans linked in §11; record exact commit, plan section and current status for each selected task.
3. Build a small claim-to-evidence matrix: composition, artifact admission, update operation, Host integration, renderer behavior, author UX and product recovery.
4. For every claimed capability, label source-inspected, fixture-executed, packed-consumer, product or production evidence.
5. Identify already-qualified scenarios and reuse them; do not rerun or rewrite them without a new discriminator.
6. Identify the next missing useful behavior and its actual owner.
7. Record cross-repository dependencies and independent parallel work.
8. Confirm that no existing PR or active owner branch already implements the task.

**Acceptance:** one reviewed matrix with exact owners, source revisions, evidence classes, missing behavior and next bounded action. No new runtime, package, PR or policy change in this phase.

**Out of scope:** re-audit every repository, reopen accepted ADRs, blanket migration or create a new central authority ledger.

### Phase 1 — Get Modular: prove reusable composition in real independent consumers

**Owner:** Get Modular.

**Goal:** show that independently authored modules can be composed deterministically through public mechanisms without importing consumer internals.

Steps:
1. Select one representative feature contract with meaningful behavior and at least two independent implementations/contributions.
2. Keep feature behavior behind narrow ports. Put consumer-specific service mapping in the outer adapter.
3. Declare module identities, capabilities, implementations, slots and dependency bindings using the accepted GM contract.
4. Exercise deterministic graph compilation, immutable plan/digest, missing dependency, duplicate identity, unsupported capability, invalid required/optional contribution and incompatible revision.
5. Add one conflict/cardinality scenario where two authors compete for a deliberately exclusive slot; require a deterministic refusal or explicitly owned ordering.
6. Build the actual packed artifacts and consume them from two independently wired applications. At least one consumer must have no Agent Teams product dependency.
7. Verify public export closure and that neutral packages do not import product domain, UI framework, EF artifact trust or LMU lifecycle.
8. Run the existing package/compiler/quality gates and preserve exact artifacts and reports.
9. Compare author glue and dependency closure against direct library composition. Add a thin convenience integration only if it materially reduces repeated work without creating a second mechanism.

**Acceptance:** same packed neutral artifacts compose in both consumers; independently specified output agrees; negative controls refuse correctly; dependency direction is proven. A plan-only graph or a fixture importing private internals does not pass.

**Non-goals:** plugin registry, artifact trust, activation, product permissions, runtime loading, live update or a compatibility window. Those belong to EF/Host/LMU.

**Stop condition:** if the proposed second consumer requires a product-private dependency, move that mapping to its consumer adapter; do not weaken the neutral boundary.

### Phase 2 — LMU: complete the supported update operation for the selected profile

**Owner:** Live Module Updates.

**Goal:** prove the entire operation, not only a version swap.

Steps:
1. Choose the smallest useful module whose behavior has an independent observable oracle. Reuse the current Document/Format/Export family unless a stronger existing owner fixture is demonstrably better.
2. State the selected profile precisely: trusted/cooperative, runtime and OS, request lifetime, whether work may outlive an invocation, and unsupported streams/process-loss cases.
3. Identify the actual public invocation, state, authority, resource and Host mechanisms. Do not import private GM kernel or copy lifecycle rules into the consumer.
4. Plan and prepare candidate B with immutable identity and exact expected base/head.
5. Prove stale candidate, changed payload, changed authority and incompatible dependency reject before protected effects.
6. Publish conditionally through the real authority. Simulate a lost acknowledgement; reconcile the original attempt without creating a second effect.
7. Route new eligible work to B. Retain already admitted A work under the declared policy; verify old work uses its original generation/configuration.
8. Test late effects against current receiver grants/fences. Retained code must not retain revoked authority.
9. Retire A only after the real owner reports completion and cleanup. Verify exact-instance cleanup, borrowed-resource safety and bounded cleanup debt.
10. Exercise rollback before and after useful work; prove that code rollback does not claim to reverse committed data/effects.
11. Exercise Host crash/restart and renewal only for the profile that claims it. Preserve durable state and receipts with the actual owner.
12. Run independent Node and Chromium Hosts for the common contract. Add Desktop/native only through their own actual Host/OS boundary.
13. Re-run the complete original gate on the exact final commit and separately verify the resulting main.

**Acceptance:** one real packed candidate changes useful behavior; old and new operations obey the selected policy; lost response, stale inputs, revocation, cleanup, rollback and recovery have independent expected outcomes. All results bind to exact source/artifact/runtime identities.

**Non-goals:** arbitrary hostile-code execution, all streaming profiles, zero-pause 24/7 admission, universal state migration or product-specific business policy.

### Phase 3 — Extension Foundation: complete the plugin artifact and admission path

**Owner:** Extension Foundation.

**Goal:** turn reusable behavior into a distributable, verifiable plugin without taking over product authority.

Steps:
1. Confirm the selected plugin profile and the exact accepted admission basis. Keep provisional packages, public SPI, production Host and stable release admission separate.
2. Define the minimal manifest/artifact identity required by the existing owner decisions: publisher/origin, immutable digest, contract contributions, target profile and requested capabilities.
3. Verify actual bytes and provenance through the accepted OCI/ORAS/Cosign/GHCR path; keep Harbor conformance as its own target.
4. Validate typed contributions against owner contracts. Unknown required contract/revision fails closed; unsupported optional contribution is reported as omitted.
5. Keep artifact trust, catalog visibility, subscription/entitlement, product grant and runtime effect authorization separate.
6. Install/admit by immutable digest. Mutable tags are discovery labels, never execution identity.
7. Test tampered bytes, wrong repository identity, missing/expired evidence, wrong target, incompatible contract and unavailable authority.
8. Exercise uninstall/disable semantics without silently deleting product-owned canonical data.
9. Prove the exact packed artifact reaches the actual selected Host adapter; a mock verifier or local source import is not sufficient.
10. Preserve registry/catalog authority boundaries: one canonical PostgreSQL writer per writable source; indexes and signed snapshots are derived outputs; federation selects one explicit authority and fails closed.
11. Complete package admission and public SPI decisions only for the exact changed profile and applicable evidence floor.

**Acceptance:** a real immutable artifact is verified, admitted and selected; invalid/tampered/incompatible artifacts refuse; no effect occurs without the Host's current grant; removal preserves data unless explicitly requested. The package and evidence are bound to the exact accepted source.

**Non-goals:** product business grants, module composition, universal plugin execution, global permission store, mandatory public catalog for local authoring.

### Phase 4 — Join EF + GM + LMU through one consumer-owned Host adapter

**Owners:** LMU for update operation; EF for artifact facts; GM for composition; product Host for integration and authority.

**Goal:** prove one coherent end-to-end lifecycle without duplicated algorithms.

Steps:
1. Select one consumer Host and one useful plugin/feature. Do not onboard every product at once.
2. The Host obtains the immutable artifact/admission facts from EF.
3. The consumer adapter maps admitted typed contributions into GM declarations and compiles the exact composition plan.
4. The Host verifies current product grants and creates the selected execution/update request.
5. LMU performs the complete update operation using the actual authority, state, resource and custody owners.
6. The Host routes authorized commands to the selected implementation; extension code never receives unrestricted Host services.
7. Verify the same identity chain from artifact digest → contribution contract → GM plan digest → LMU candidate/operation → Host observed behavior.
8. Change one input between preview and apply; require refusal/replan. A preview is not a durable grant.
9. Inject failure at preparation, publication acknowledgement, adoption, health, retirement and cleanup; observe each actual owner result.
10. Verify one unrelated feature continues to work and canonical product data remains owned by the product.
11. Verify disable/uninstall, recovery and restart using the Host's actual controls.
12. Keep one source of truth for each identity and result; do not introduce a second orchestration database or lifecycle journal.

**Acceptance:** one real packed plugin is admitted, composed, activated, updated and removed through existing mechanisms; all identity/digest joins are verified; negative controls prove no unadmitted effect; no duplicated graph or update engine exists.

**Non-goals:** broad catalog marketplace, all product consumers, multi-tenant rollout policy, cross-region federation or universal plugin manager.

### Phase 5 — Frontend and UI Foundation: qualify one real customizable surface

**Owners:** Frontend owns product UI integration and renderer decision; UI Foundation owns neutral primitives; Host owns actual commands/data/recovery.

**Goal:** allow a plugin to contribute a useful UI without coupling the shared foundation to React, Electron or a universal renderer.

Steps:
1. Frontend completes its P0 renderer/UX comparison using current source versions, licenses, accessibility, startup/bundle size, platform APIs, localization and native behavior.
2. Select one actual Host-owned eligible surface (for example, a document/artifact preview or a narrow workspace panel) as the renderer discriminator.
3. Define one narrow feature-owned contribution contract. Start with a semantic command/view/panel or host-rendered declarative contribution; do not start with arbitrary custom UI unless the scenario requires it.
4. UI Foundation supplies only the neutral interaction primitive/token or adapter actually needed. Reuse a qualified library rather than building a new renderer.
5. The Host controls layout, navigation, theme, localization, accessibility, capability grants and command dispatch.
6. Prove two independent contributions, deterministic conflict/cardinality behavior and removal.
7. Exercise repeated mount/unmount, keyboard navigation, focus, selection, IME, undo, overlays/portals, subscriptions and resource cleanup in the actual renderer.
8. Exercise a view update while a command is pending; remount must not duplicate or reinterpret the command. The command owner keeps original identity/outcome.
9. Change target or grants before apply; the Host rechecks and refuses stale authority.
10. Break the customization deliberately. The Host-owned inspect/disable/restart route must remain reachable outside it.
11. Test responsive behavior and actual Web/Desktop differences. Do not claim Mobile support from a browser test.
12. Only after the semantic contribution works, evaluate richer sandboxed web content or trusted in-process UI as separate profiles with separate threat and lifecycle evidence.

**Acceptance:** one useful feature UI is contributed, rendered, updated and removed in the selected real renderer; accessibility, cleanup, conflict, command continuity and recovery match the declared guarantee.

**Non-goals:** universal renderer, UI DSL, global app state manager, custom component runtime, arbitrary DOM access, or mandatory UI for headless plugins.

### Phase 6 — AI-assisted authoring and durable customization

**Owners:** EF authoring/admission for artifact workflow; LMU for exact candidate/apply operation; Frontend/Host for UX, data and recovery.

**Goal:** make a technically sound extension system usable by ordinary users and agents.

Steps:
1. Host exposes a current capability description derived from actual feature contracts, target profile and permissions. Do not create a second global registry.
2. Agent starts from one working template/example for the selected Host and contribution type.
3. Editing state is a draft, partitioned by target/principal/scope. It is not installed state, a grant or canonical product data.
4. Validate syntax, schema, supported contract revision and resource limits before any execution.
5. Show a meaningful preview with clearly labelled sample/live data and a separate impact/effects review.
6. Bind review and apply to exact candidate digest, target, base, contract and current owner basis.
7. Before apply, revalidate current permissions and all mutable preconditions.
8. Display progress and outcomes from the actual operation owner: prepared, published, adopted, refused, unknown, cleanup pending. Never infer success from an optimistic UI state.
9. On failure, preserve the user's draft and explain the field/contract/owner and safe next action.
10. Provide disable/repair/restart outside the customizable surface.
11. Persist source, intent, origin/base and compatibility facts only when the selected product owner defines durable storage and deletion policy. Do not add a second canonical store.
12. On Host upgrade, attempt compatibility using explicit base/contract facts; if incompatible, preserve the customization and ask for repair/fallback. Automatic AI rebase is a later candidate, not a silent default.
13. Observe an independent author completing a real task and repairing a deliberately broken candidate. Measure manual steps, time to useful result, false-success rate and recovery effort; machine E2E alone does not prove usability.

**Acceptance:** an independent author/agent can discover a supported feature, create and repair a valid contribution, understand its effects, apply the exact checked candidate and recover from failure. Human usability is observed on a real Host.

**Non-goals:** automatic semantic merge, unrestricted code generation, AI approval of its own permissions, chat-only authorization, or a new editor platform before the first real journey.

### Phase 7 — Additional execution profiles and product adoption

**Owners:** EF, LMU, Runtime/native, and each adopting product.

This phase expands only after the selected profile has a useful accepted result.

1. Browser/Worker: prove actual realm placement, denied capabilities, message validation, resource bounds, cancellation and physical termination where claimed.
2. Desktop: prove actual Electron/native IPC boundary, renderer/main separation, process permissions, native-resource cleanup and crash recovery.
3. Untrusted third party: choose and qualify a real isolation mechanism; demonstrate denied filesystem/network/process/IPC effects and observed stop. A Worker or subprocess label alone is not proof of hostile-code containment.
4. Long-running streams/workers: decide drain, handover, pause, defer or restart. Prove held work, reconnect, resource budgets, renewal and physical cleanup.
5. Offline/self-hosted: use the actual local authority and distribution profile; do not bypass backend grants or substitute copied signatures.
6. Cross-product: use the same artifact/contract only where each consumer's capability profile and independent Host evidence support it. Record unsupported features explicitly.
7. Product rollout: select one product at a time, pin exact accepted artifacts and run product E2E. Do not make every product wait for unrelated stronger profiles.

**Acceptance:** each claimed runtime/consumer has its own source/artifact/profile-bound evidence. No stronger profile borrows evidence from a weaker one.

## 7. One joined reference journey and acceptance matrix

Use one end-to-end journey as the integration spine. Keep separate owner fixtures for discriminating tests, but do not claim a joined result until the actual consumer executes it.

| Scenario | Required result | Owner evidence |
|---|---|---|
| Compose two independent modules | Deterministic plan and useful behavior; explicit conflict refusal | GM packed consumers |
| Verify and install plugin artifact | Exact bytes/digest/provenance; tampering and wrong target refuse | EF admission |
| Map contribution into product | Narrow typed feature contract; no global service bag | Product adapter |
| Preview candidate | Exact artifact, plan, base and owner basis; no grant implied | Host + LMU |
| Apply while Host runs | New eligible work uses B; old work follows selected policy | LMU + actual Host |
| Lose acknowledgement | Original operation reconciles; no duplicate effect | Authority + LMU |
| Revoke permission | Later effect is refused despite retained generation | Product receiver |
| UI remount | No duplicate command; declared interaction state and resource cleanup | Frontend + UI Foundation |
| Bad update | Useful prior behavior or declared fallback; inspect/disable remains reachable | Host + LMU |
| Restart/upgrade | Durable customization survives only where promised; incompatibility preserves draft for repair | Product owner |
| Remove plugin | Invocation stops; data deletion follows explicit product policy; cleanup is observed | EF + Host + Resources |
| Second independent consumer | Same supported artifact/contract works or refuses with explicit incompatibility | GM/EF and consumer evidence |

A row is not passed by a mock when the claim concerns a real owner. Each result records source SHA, artifact digest, runtime/OS/Host profile, test command/run, raw report and limitations.

## 8. Prioritization and sequencing

### P0 — next evidence, not blanket implementation

1. **Finish one joined consumer lifecycle** using existing GM, EF and LMU mechanisms. Select the Host with the narrowest real capability and available owner evidence.
2. **Resolve only the public contracts required by that journey:** exact contribution schema/revision, artifact identity, Host capability mapping, operation/command identity and recovery.
3. **Qualify one real renderer surface early** in Frontend, so public UI assumptions do not become expensive later.
4. **Prove current receiver authorization and failure recovery** in the joined Host, including lost response and stale preview.

### P1 — after the first joined result

- Durable user-authored customization and Host-upgrade reconciliation.
- Second independent consumer and cross-product artifact reuse.
- Rich UI contributions and selected sandbox profile.
- Desktop/native and untrusted third-party execution profiles.
- Long-running streams/workers and stronger continuity guarantees.

### Later / trigger-based

- Automatic AI semantic rebase/merge.
- General compatibility windows for independently released plugins, until independent versions exist and the deferred GM decision's trigger is met.
- Marketplace ranking, social discovery, paid entitlements and federation expansion beyond a concrete product need.
- New renderer/DSL/runtime or separate lifecycle kernel.
- Broad rollout across every product before one product journey is proven.

## 9. Explicit stop conditions and change control

Stop only the affected profile when:
- a required owner contract or accepted decision is unresolved;
- the selected Host cannot supply the claimed authority/state/cleanup primitive;
- the runtime cannot demonstrate the claimed isolation or termination;
- the artifact or evidence identity is ambiguous;
- a test would require production credentials or an unapproved live effect;
- a stronger claim is being inferred from a weaker fixture.

Continue independent work: contract examples, source review, negative fixtures, documentation, other runtime profiles and already-authorized implementation that does not depend on the unresolved choice.

A plan change is required when a new abstraction, package, runtime, persistence owner, public API, permission model or migration is proposed. Before adopting it, state the demonstrated missing behavior, existing owner that cannot supply it, smallest alternative, falsifying test, handwritten production LOC estimate, complexity/reliability/confidence and rollback boundary. High confidence or ten review passes do not grant decision authority.

## 10. Definition of done for each bounded stage

Every implementation task must carry:
- exact base commit and owner plan/decision;
- one named owner and concrete files/packages;
- one useful behavior and explicit non-goals;
- exact public contracts and dependency direction;
- positive, negative, race, failure and recovery scenarios;
- independent expected outcome/oracle;
- actual runtime/Host/artifact profile;
- exact commands and original CI/E2E evidence;
- no dropped required check, changed security policy or invented exception;
- final source review and independent review disposition;
- resulting-main verification after merge;
- updated owner plan with evidence and remaining limitations.

Do not merge a plan as though its future implementation is complete. Do not keep a plan marked “pending” after its exact bounded result has been merged; update only the current status and preserve dated historical checkpoints.

## 11. Canonical owner plans and reading order

This roadmap coordinates but does not replace these sources:

1. [Organization ecosystem vision](https://github.com/agent-teams-ai/.github/blob/main/docs/architecture/ecosystem-vision.md) and [Engineering Quality Standard](https://github.com/agent-teams-ai/.github/blob/main/docs/engineering-quality-standard.md).
2. [Get Modular consumer quickstart](https://github.com/agent-teams-ai/get-modular/blob/main/docs/guides/consumer-quickstart.md), [module authoring](https://github.com/agent-teams-ai/get-modular/blob/main/docs/guides/module-authoring.md), [current contract](https://github.com/agent-teams-ai/get-modular/blob/main/docs/architecture/current-contract.md) and [MVP implementation roadmap](https://github.com/agent-teams-ai/get-modular/blob/main/docs/architecture/mvp-implementation-roadmap.md).
3. [EF Plugin Delivery Plan](https://github.com/agent-teams-ai/extension-foundation/blob/main/docs/architecture/plugin-delivery-plan.md), [live extension system map](https://github.com/agent-teams-ai/extension-foundation/blob/main/docs/architecture/live-extension-system-map.md) and [OD-003](https://github.com/agent-teams-ai/extension-foundation/blob/main/docs/open-decisions/OD-003-module-runtime-and-public-spi-choices.md).
4. [LMU foundation delivery plan](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/plans/foundation-delivery-plan.md), [complete-operation plan](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/plans/first-operation-implementation-plan.md), [competitive extension implementation plan](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/plans/competitive-extension-implementation-plan.md), [open decisions](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/decisions/open-decisions.md) and [headless plugins/UI](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/architecture/headless-plugins-and-ui.md).
5. [Frontend research and qualification](https://github.com/agent-teams-ai/agent-teams-frontend/blob/main/docs/research/frontend-plan.md) and [OD-042](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-042-frontend-extension-contribution-model.md).
6. [UI Foundation research and qualification](https://github.com/agent-teams-ai/ui-foundation/blob/main/docs/research/ui-foundation-plan.md) and [UI Foundation vision](https://github.com/agent-teams-ai/ui-foundation/blob/main/docs/architecture/vision.md).
7. [Loom/Dictator source dossier](../competitors/loom-dictator-live-customization-2026-12-04.md) and [headless/plugin architecture study](headless-plugin-and-module-architecture-2026-11-30.md).

Before each implementation task, re-read the current version of the owner plan and current main; links are navigation, not pinned evidence. If a detailed owner plan conflicts with this coordination proposal, the owner plan and accepted decisions win until the owner resolves the discrepancy.

## 12. Final recommendation

The architecture should be broad enough from the start to support independent modules, live replacement, plugins, headless behavior, optional UI, multiple Hosts and AI-authored changes. The implementation should remain narrow: qualify one real consumer journey, then add only the next missing mechanism.

**The success criterion is not “we have LMU, GM and EF repositories.” It is: a real product can install one independently built plugin, compose it, authorize it, update it while useful work continues under an explicit policy, recover safely, and reuse the same supported contract in another Host.**

That is the shortest credible path toward the owner's long-term vision without over-engineering the foundation.


## 13. Ten-pass review by workstream

The ten common critique lenses in §5 are the cross-platform review. This section applies ten additional, domain-specific checks to each major workstream. Each row records the resulting constraint or simplification; it is not a claim that ten independent human reviewers approved the plan.

### 13.1 Get Modular — ten checks

| Pass | Critique question | Plan correction / acceptance constraint |
|---|---|---|
| GM-1 Contract neutrality | Can the neutral core accidentally learn a product domain? | Keep product types and service mappings in consumer adapters; test exported dependency closure. |
| GM-2 Determinism | Can discovery or object iteration change the plan? | Canonical ordering/digest and permutation tests; meaningful order must be explicitly declared. |
| GM-3 Dependency semantics | Are optional, required, duplicate and missing dependencies distinguishable? | Use existing accepted diagnostics; unknown required fails, optional omission is explicit. |
| GM-4 Composition versus execution | Does a valid plan imply permission to execute? | No. Host admission and current grants remain separate and are checked at execution/effect boundaries. |
| GM-5 Independent authors | Does the contract work when producer and consumer are built separately? | Use two independently built implementations/consumers; do not rely only on monorepo source imports. |
| GM-6 Compatibility | Are version labels being mistaken for behavioral compatibility? | Keep exact revision behavior until the deferred owner trigger is met; prove old/new behavior before a window. |
| GM-7 Conflict handling | Can slot conflicts be silently resolved by registration order? | Explicit cardinality/conflict policy and negative test; no last-writer-wins default. |
| GM-8 Build portability | Does one source build prove all target artifacts work? | Record each actual packed artifact/runtime; prove shared contract separately from binary portability. |
| GM-9 DX and abstraction cost | Does a helper reduce repeated author work? | Compare direct library composition and thin facade; add facade only after measured repeated glue. |
| GM-10 Adoption and rollback | Can a consumer adopt incrementally and revert its pin? | Preserve accepted pins, consumer migration instructions and exact rollback boundary; no blanket migration. |

### 13.2 LMU — ten checks

| Pass | Critique question | Plan correction / acceptance constraint |
|---|---|---|
| LMU-1 Update unit | Is the replaceable unit a whole graph, arbitrary object or explicit cohort? | Select a coherent supported cohort and state its dependency boundary; do not promise arbitrary graph mutation. |
| LMU-2 Admission | Can a candidate be published from stale inputs? | Bind candidate to exact artifact/plan/base/authority revision and revalidate mutable preconditions. |
| LMU-3 Uncertain outcome | Can a lost acknowledgement trigger duplicate publication/effects? | Preserve original attempt identity and reconcile before retry; unknown remains unknown. |
| LMU-4 Held work | Does old work accidentally jump to new code midway? | Retain the admitted generation/configuration for the original operation under the selected profile. |
| LMU-5 Revocation | Does retaining old code retain old permissions? | No. Current receiver grant/fence is checked at every protected effect. |
| LMU-6 State migration | Is code rollback assumed to reverse data migration? | Separate code rollback from data/effect compensation; unsupported downgrade refuses and preserves data. |
| LMU-7 Retirement | Is a bookkeeping receipt mistaken for actual resource cleanup? | Require the real resource owner outcome; distinguish pending cleanup debt from completion. |
| LMU-8 Crash/restart | Does an in-memory test imply durable recovery? | Qualify persistence and restart only in the profile that owns durable receipts/state. |
| LMU-9 Availability claim | Does a passing finite request prove continuous 24/7 updates? | No. State pause/drain/defer/restart guarantees; stronger stream/worker profiles need separate tests. |
| LMU-10 Operational diagnosis | Can operators distinguish rejected, published-unhealthy and unknown? | Report actual owner phase, identity, safe next action and unresolved cleanup; no optimistic success. |

### 13.3 Extension Foundation / Plugin System — ten checks

| Pass | Critique question | Plan correction / acceptance constraint |
|---|---|---|
| EF-1 Artifact identity | Can mutable tags identify executed code? | Pin immutable OCI digest for installation and execution; tags are discovery only. |
| EF-2 Provenance | Is signature confused with permission? | Keep provenance/admission, catalog, entitlement, product grant and runtime enforcement separate. |
| EF-3 Manifest semantics | Can a manifest grant itself capabilities? | Manifest requests are declarations only; Host owner makes grants. |
| EF-4 Byte binding | Can loader execute bytes different from the admitted artifact? | Bind actual loaded bytes to admitted digest and reject mismatch before execution. |
| EF-5 Contract compatibility | Can unknown required contributions silently disappear? | Required unknown/incompatible fails closed; optional unsupported is explicitly reported as omitted. |
| EF-6 Distribution authority | Can a mirror/federated catalog become a second writer? | One canonical writer per catalog source; federation selects one explicit authority and fails closed. |
| EF-7 Install versus activation | Does downloading or installing imply active execution? | Separate fetch, verify, admit, install, activate and grant; each state has an observable owner. |
| EF-8 Disable/uninstall/data | Does removing code silently delete user data? | Stop invocation and clean owned resources; data deletion is explicit product policy. |
| EF-9 Isolation claims | Is Worker/process/Wasm merely assumed to be a sandbox? | Prove denied effects, resource bounds and physical stop for the exact hostile-code profile. |
| EF-10 Package/API release | Is a fixture or provisional package treated as stable public SPI? | Preserve separate package, production Host and public SPI admission gates; no implied release. |

### 13.4 Frontend / UI Foundation — ten checks

| Pass | Critique question | Plan correction / acceptance constraint |
|---|---|---|
| UI-1 Headless semantics | Is headless being confused with a UI DSL? | Portable behavior is independent of presentation; no universal widget language. |
| UI-2 Renderer choice | Is a framework selected by popularity or preference alone? | Compare maintained candidates on real target constraints and run a discriminating surface before pinning. |
| UI-3 Host ownership | Can an extension mutate global navigation/layout/state? | Feature-owned contribution ports; Host owns layout, routing, theme and application state. |
| UI-4 Capability boundary | Does UI installation imply filesystem/process/tenant access? | No. Web/Desktop capabilities are explicit and separately granted. |
| UI-5 Accessibility | Is accessibility left to each plugin author? | Host enforces keyboard, focus, semantics, localization and responsive policies for supported contributions. |
| UI-6 Interaction continuity | Is focus/IME/undo migration promised generically? | Declare preserve/reset behavior and qualify in the actual renderer; unsupported state is explicit. |
| UI-7 Command identity | Can remount/reconnect repeat an uncertain command? | Command owner retains original identity/outcome; UI remount cannot create a new mutation. |
| UI-8 Resource cleanup | Are portals/subscriptions/native handles actually disposed? | Test repeated mount/unmount and owner-observed cleanup; retirement metadata alone is insufficient. |
| UI-9 Failure recovery | Can broken UI hide disable/restart? | One Host-owned recovery surface outside the replaceable UI remains usable. |
| UI-10 Cross-client claim | Does Web proof imply Desktop/Mobile support? | No. Share logical contracts where possible; qualify each actual renderer/platform profile. |

### 13.5 AI authoring and user experience — ten checks

| Pass | Critique question | Plan correction / acceptance constraint |
|---|---|---|
| AI-1 Discovery | Does the agent guess available APIs? | Host supplies current supported capabilities from existing contracts; no duplicate registry. |
| AI-2 Draft isolation | Can an edit mutate active behavior before review? | Draft is separate from installed/applied state and canonical product data. |
| AI-3 Validation | Does validation execute arbitrary untrusted code? | Parse/schema/compatibility/resource checks precede execution; author identity grants no trust. |
| AI-4 Preview honesty | Can sample output be mistaken for live-account testing? | Label sample/live data; separate behavior preview from impact/effect preview. |
| AI-5 Candidate freshness | Can Apply use a different candidate than the one reviewed? | Bind review to exact digest, target, base, contract and current owner basis. |
| AI-6 Authorization | Does user consent once authorize future changed effects? | Revalidate current grants and effect scope at apply/receiver; changed effects require fresh review. |
| AI-7 Outcome truth | Can a timeout or optimistic UI show success? | Show committed/refused/unknown/cleanup-pending from the operation owner; reconcile original attempt. |
| AI-8 Repairability | Does failure discard user work? | Preserve source/intent and provide field-specific repair plus safe fallback. |
| AI-9 Durability | Is session state silently called persistent? | Persist only through the actual product owner with explicit deletion/upgrade policy. |
| AI-10 Human usability | Is machine E2E treated as UX proof? | Observe an independent author completing and repairing a real task; measure steps, friction and false-success, not only latency. |

### 13.6 Per-stage effort and risk envelope

These are deliberately broad planning ranges for one experienced engineer with existing prerequisites. They exclude generated/vendor code, infrastructure provisioning and unrelated migrations. Overlapping owner work must not be summed as if it were sequential calendar time. They are not delivery promises and must be recalculated after the selected contract is known.

| Stage | Indicative handwritten production LOC | Complexity /10 | Expected reliability after stated acceptance /10 | Confidence in estimate /10 | Main uncertainty |
|---|---:|---:|---:|---:|---|
| Phase 0 evidence/owner reconciliation | 0 | 2 | 9 | 8 | Current PR/branch overlap |
| Phase 1 GM consumer proof | 0–250 adapter only; tests separate | 4 | 8 | 6 | Independent consumer contract and package closure |
| Phase 2 selected LMU operation gaps | 0–500 incremental; reuse existing operation | 7 | 8 | 5 | Actual Host authority, state and resource custody |
| Phase 3 EF selected artifact/admission gap | 0–600 incremental; no second catalog | 7 | 8 | 5 | Exact admission basis and provider evidence |
| Phase 4 one Host integration adapter | 150–500 | 6 | 8 | 5 | Which Host has the smallest real integration seam |
| Phase 5 one UI contribution profile | 100–450 adapter/primitives | 6 | 8 | 5 | Renderer and interaction-state guarantees |
| Phase 6 bounded durable authoring UX | 150–600 product integration | 6 | 8 | 4 | Existing durable state owner and compatibility policy |
| Phase 7 each additional runtime profile | 100–700 per profile | 8 | 7 | 3 | Native isolation, termination, process-loss and OS behavior |

The reliability scores are qualitative targets after the stated evidence, not availability SLAs or measured production metrics. A low confidence score means re-estimate after the discriminator; it does not authorize a larger initial implementation.

## 14. Review outcome and next execution handoff

The ten cross-cutting lenses (§5) and fifty workstream-specific checks (§13) were applied to the plan. Their practical corrections are reflected in the phase boundaries, acceptance criteria and explicit deferrals. This is a documented model review, not ten independent human approvals.

**Next actionable handoff:** do not open eight implementation PRs. First re-read current main and active branches in GM, EF and LMU. Select the smallest real Host and plugin candidate for Phase 4. In parallel, Frontend may perform the P0 renderer discriminator without selecting a public SPI. Keep the exact owner-level tasks and decisions in their existing canonical plans; this coordination document remains the cross-workstream route.

Before marking any phase started, its owner must publish the bounded task with exact base SHA, files, contract, non-goals, positive/negative tests, evidence profile, commands, reviewer route and rollback point. Only then is implementation authorized within that scope.


## 15. Executable owner crosswalk: where work actually lands

This section prevents the coordination roadmap from becoming a second implementation plan. Paths are navigation into current owner plans/source inspected during this review; before a task starts, fetch the current main, verify the exact path and read the full relevant section. This is not a blanket change list.

### 15.1 Get Modular

| Work item | Canonical source / likely seam | Bounded output |
|---|---|---|
| Contract preflight | docs/architecture/mvp-implementation-roadmap.md phases 0–8; docs/architecture/current-contract.md; docs/decisions/README.md; docs/open-decisions/README.md; docs/traceability/module-system-v1.yaml | Exact accepted ADR precedence, phase status and exclusions; no code if preflight is complete |
| Declarations and slots | packages/core/src/features/authoring/wire-types.ts and authoring tests; architecture/contracts composition schema | Only missing accepted declaration behavior and vectors; no duplicate manifest/plugin schema |
| Deterministic compilation | packages/core/src/features composition, canonicalization, diagnostics and composition-semantics suites | One missing semantic behavior with positive, negative, permutation and resource-boundary cases |
| Plan output / package boundary | packages/core/src/features/plan-output/factory.ts; packages/assembly/src/features/construction/run.ts; packages/core/tests/package | Public export closure, generated declarations and actual packed artifact; no empty package |
| Independent consumers | tests/qualification and packages/core/tests/package | Same packed artifact in two independently wired consumers; one outside Agent Teams product code |
| Plugin boundary | roadmap reserved Phase 7 and current accepted ADRs | Reopen existing owner decision only when separately built plugin/version trigger is demonstrated |

GM stop conditions: if behavior and its exact qualification already exist, do not duplicate them. If a proposal conflicts with accepted authority, do not code it; provide the smallest counterexample and owner decision route.

### 15.2 Extension Foundation

| Work item | Canonical source / likely seam | Bounded output |
|---|---|---|
| Profile/admission | docs/architecture/plugin-delivery-plan.md#e0-profile-and-admission-decisions; OD-003 (verify current path) | Decision/evidence packet for exact profile; no implied public release |
| Package evidence | plugin-delivery-plan.md#e1-package-admission-and-evidence-verification and existing verifier/tests | Missing verifier behavior only; immutable origin/digest and tamper controls |
| Contribution admission | #e2-contribution-and-admission-core; tests/qualification/contribution-compatibility.ts; tests/qualification/contribution-admission-candidate.ts | Owner-approved compatibility gap; no second graph compiler |
| Artifact loading | #e3-artifact-identity-and-authorized-loading; packages/node-artifact/src/features/verified-artifact/ | Bind loaded bytes to admitted digest and current Host authorization |
| Durable installation | #e4-durable-installation-and-owner-state | Use existing canonical store/migration owner; no duplicate plugin database |
| Invocation/removal | #e5-invocation-disable-and-removal | Prove disable stops invocation and uninstall preserves canonical data unless deletion was explicitly requested |
| Stronger profiles | #e6-release-stronger-profiles-and-adoption | Separate Browser/Desktop/untrusted evidence; no profile promotion from Node fixtures |

EF stop conditions: no public SPI or production package merely because a fixture passes. EF does not grant product permissions. Local/AI authorship does not establish trust.

### 15.3 LMU

| Work item | Canonical source / likely seam | Bounded output |
|---|---|---|
| Profile/operation | docs/plans/first-operation-implementation-plan.md#2-first-profile-packet-before-dependent-code; docs/architecture/execution-generation-model.md | Exact finite/stream/worker semantics, owners and unsupported behavior |
| Prepare/publish/reconcile | L0–L4 in first-operation-implementation-plan.md; competitive-extension-implementation-plan.md#5-foundation-baseline-complete-the-trusted-installed-journey-a-f | Same-attempt identity, conditional publication, unknown outcome and real authority |
| Retained work/retirement | L5 and docs/architecture/operation.md; existing Resources/Observation APIs | Old/new useful work, current receiver grants, exact cleanup and debt |
| Renewal/stronger profiles | L6–L7 and first-operation-implementation-plan.md#11-next-profile-implementation-readiness-2026-11-27 | One selected profile, not a blanket 24/7 promise |
| EF joined artifact | first-operation-implementation-plan.md#b7-one-signed-ef-artifact-through-the-existing-node-operation | Same operation with an actually admitted EF artifact |
| Product integration | competitive-extension-implementation-plan.md#4-delivery-graph-and-owners and selected Host plan | Thin Host adapter and product E2E, one Host at a time |

LMU stop conditions: TEST Host proves only its named profile; retained generation does not preserve revoked authority; code rollback is not data rollback; quiescent renewal does not prove continuous admission.

### 15.4 Frontend and UI Foundation

| Work item | Canonical source / likely seam | Bounded output |
|---|---|---|
| Renderer decision | Frontend docs/research/frontend-plan.md P0 renderer strategy and live customization section | Evidence-based choice or explicit open decision; no universal renderer by assumption |
| Product UI ownership | Frontend P0 UI/SDK ownership and target/session isolation | Existing SDK/session ownership map; no duplicate client-state authority |
| Neutral interaction | UI Foundation docs/research/ui-foundation-plan.md P0 headless widgets and neutral interaction/tokens | One neutral primitive/adapter only if independently reusable |
| Live UI contribution | LMU docs/architecture/headless-plugins-and-ui.md section 8; Frontend author journey | One feature-owned semantic contribution in one real renderer |
| Cross-client profile | Frontend P1 Desktop/Mobile/offline and distribution | Per-client compatibility statement; no Web-to-Mobile extrapolation |

UI stop conditions: no custom renderer, UI DSL or universal Replace API before a real surface demonstrates that a semantic Host-rendered contribution is insufficient. Headless modules do not all need UI lifecycle hooks.

### 15.5 AI authoring

| Concern | Existing owner seam | Minimum bounded implementation |
|---|---|---|
| Capability discovery | Host feature contracts and Frontend author journey | Read-only current capability projection; no global registry |
| Draft and intent | Product-owned authoring state | Draft separate from installed state and canonical data; scoped to target/principal |
| Validation/preview | EF typed contribution checks + LMU exact candidate | No unadmitted execution; label sample data; bind preview to digest/base/target |
| Effect review | Product Host permission owner | Revalidate current grants; authoring never grants itself permission |
| Apply/observe | LMU operation and Host receipt | Show actual committed/refused/unknown/cleanup-pending outcome |
| Repair/disable | Host-owned recovery | Preserve source/intent; recovery outside custom UI |
| Durable upgrade | Product canonical store and migration owner | Preserve origin/base/contract; manual repair first, AI rebase later |

## 16. Dependency graph and parallel execution lanes

Parallelism follows independent owner boundaries, not speculative PR count.

| Lane | Can proceed independently | Waits only for |
|---|---|---|
| GM | Existing Phase 0–5 work and independent packed consumer | New public contract waits for its owner ADR |
| EF | E0/E1 verifier and current package-evidence work | Public install/activation claim waits for accepted profile and real Host |
| LMU | Existing L0–L7 work not requiring a new EF artifact | EF joined B7 waits for actually admitted artifact; product claim waits for Host |
| Frontend | P0 renderer research and one bounded real-surface discriminator | Renderer adoption/public UI SPI waits for owner decision and Host evidence |
| UI Foundation | Independent accessible/headless primitive and consumer test | Product contribution waits for selected renderer/Host |
| Joined Host | Thin adapter design and test oracle | Integrated E2E waits for actual GM, EF and LMU artifacts/profile |
| AI authoring | Draft/validation/preview UX design against current TEST APIs | Arbitrary code authoring waits for qualified execution/trust profile |

A Browser isolation question does not block trusted Node authoring; renderer selection does not block headless composition; production package admission does not block ordinary-library LMU qualification.

### 16.1 Required handoff for each task

1. Exact owner repository and base SHA.
2. Accepted decision and precise owner-plan section.
3. Exact files/packages in scope.
4. User-visible behavior or foundation guarantee.
5. Explicit non-goals and unsupported profile behavior.
6. Positive, negative, race, failure and recovery cases with independent expected outcomes.
7. Actual runtime/Host/artifact identity and commands.
8. Dependencies and parallel tasks.
9. Review route, rollback point and post-merge main checks.
10. Evidence update in the canonical owner plan.

A task missing its owner decision, real package seam or independent expected outcome is not ready to implement.

### 16.2 Evidence-based progress accounting

Track each capability separately:

- 0 — not inspected;
- 1 — source/plan inspected;
- 2 — bounded task selected by owner;
- 3 — implementation exists;
- 4 — focused and negative tests pass;
- 5 — packed/independent Host evidence passes where required;
- 6 — selected product E2E passes;
- 7 — merged and resulting-main checks pass;
- 8 — operational/production evidence passes where the claim requires it.

Count only the highest evidenced level for each applicable criterion. Do not average incomparable workstreams into one inflated platform percentage. Excluded profiles are N/A with a reason, not passed. This is a reporting aid, not a new CI gate.

## 17. Implementation handoff and authority

The roadmap coordinates; it does not replace canonical owner plans. The user's execution request authorizes work within existing owner plans, but does not accept proposed ADRs, change security policy, choose an unresolved runtime/renderer, publish an unqualified package or bypass a required owner decision.

Next actions:
1. Reconcile current owner checkpoints in GM, EF and LMU; do not replay completed phases.
2. Select the first incomplete, independently actionable task in each owner plan and record its exact files and acceptance in that owner's plan/PR.
3. Continue independent owner tasks in parallel where prerequisites are met.
4. Prepare the joined Host integration as a dependent lane; do not claim it complete before actual artifacts and Host exist.
5. Run relevant full E2E/negative controls, review and fix findings, then verify each resulting main.
6. Update this coordination roadmap with links and truthful evidence summaries; technical decisions stay in canonical owner repositories.


## 18. Live owner-state snapshot and execution reality — 2026-12-04

This snapshot was added after checking current default branches and the exact open owner PRs. It supersedes no owner checkpoint. PR descriptions often contain older dated checkpoints; the exact head/base and latest workflow runs listed here take precedence for this snapshot. Re-fetch before acting.

| Owner | Current main / open work | Verified current interpretation | What can proceed next |
|---|---|---|---|
| Get Modular | main f1d30069; current MVP roadmap says full M3 proof remains pending; Phase 6 product dogfooding is optional; Phase 7 plugin boundary is explicitly reserved, not an implementation phase | GM is a static composition foundation. Do not turn it into a plugin runtime or dynamic lifecycle. The roadmap's M3 proof and release/qualification claims remain distinct. | Inspect the exact current phase ledger and missing M3 acceptance rows; continue only the next authorized Core/conformance task. Do not implement product lifecycle in GM. |
| Extension Foundation | main 78ac788a; #70 open on old base 65233d07; #75 Draft/open based on #70; #76 docs proposal open | #70 CI and package conformance succeeded on its head, but Docs Protocol failed before consumer qualification. Its log binds old Central snapshot 6621fe57 and rejects generation-3 cohort coordinates. #75 CI/package conformance succeeded but its Docs Protocol also failed; it depends on #70 acceptance. #76 is advisory documentation, not production SPI admission. | Compare current Central main 32647c31 with the failed snapshot and current validator schema. If the current policy genuinely supports the exact cohort, use the normal new PR synchronization/authorized workflow path and re-run the complete required gate. If not, continue only the existing authorized Central policy transition; do not edit local gates, waive admission or claim EF release. |
| Live Module Updates | main 916a8236; #24 remains Draft/open on base aabc9a80 | #24 current described head is c6fa82b4; native 131/131 and packed 49/49 passed for the private TEST preparation; repository admission reports configured_not_qualified, not accepted production admission. Its producer dependency remains EF #70 → #75; do not merge against an unaccepted/pre-adoption artifact. | Preserve the completed TEST evidence. After EF #70/#75 are accepted, rebind to the exact accepted producer artifact, reconcile to current LMU main, rerun native/packed/admission/cleanup checks, then perform review, ordinary merge and resulting-main verification. |
| Frontend | main plan still selects no renderer or production implementation | P0 renderer/UX comparison and one bounded live-customization surface are the next discriminator. | Research and qualify one real Host-owned surface; do not select a universal renderer or public SPI from a docs proposal. |
| UI Foundation | main plan selects no UI framework/package implementation | Neutral interaction and first independent accessible fixture remain planned. | Qualify one reusable interaction in two independent Hosts; reuse a mature library if it fits. Do not create a renderer or generic plugin lifecycle. |
| Coordination roadmap | PR #55 on branch docs/live-platform-integrated-roadmap-2026-12-04 | Documentation/Docs Protocol, Effect diagnostics, CodeQL and four language analyses passed on the current exact head; PR is open, not merged, and awaits its normal review/protection requirements. | Complete the required review path and merge only through normal protection; then verify resulting main. This merge does not itself implement GM/EF/LMU phases. |

### 18.1 Confirmed blocker boundaries and parallel work

- The EF Docs failure is an authorization-policy mismatch in the pinned Central snapshot, not a local Markdown error. The latest failed authorization log names the exact schema fields rejected. Do not weaken the consumer gate. First compare the current Central main to the snapshot used by the failed run; then re-run only through the repository's supported event/refresh mechanism.
- EF #75 is dependent on the accepted producer from #70. Its source-level producer/consumer tests do not replace accepted-main artifact provenance or package admission.
- LMU #24's native and packed TEST evidence is useful and should be retained; configured_not_qualified is not production admission. Rebase/rebind only after the exact EF producer is accepted.
- GM M3 work is independent of EF's Docs authorization. Continue the next existing authorized M3/conformance task without importing plugin runtime or LMU lifecycle into Core.
- Frontend renderer research and UI Foundation's neutral accessibility fixture can proceed independently of EF production admission. Their result does not imply a public plugin renderer.
- The joined EF→GM→LMU→Host product E2E remains dependent on an actually accepted EF artifact and a selected Host; do not simulate those prerequisites and call the joined journey complete.

### 18.2 No duplicate implementation streams

There is already substantive open work in EF #70/#75, LMU #24 and EF #76. New work must extend or close these exact owner streams, not create parallel replacement PRs. GM has its own accepted M3 roadmap and authority record. Frontend/UI work must use their existing research plans. This coordination snapshot does not authorize rewriting another active branch or changing protected Central policy.

### 18.3 Immediate next actions

1. Refresh EF #70's required Docs Protocol authorization against the current Central main, preserving the exact cohort and security boundary. If current policy supports it, re-run the existing failed job using the normal supported trigger; otherwise identify the exact owner-controlled policy change and continue independent work.
2. Once EF #70 is accepted and merged, reconcile EF #75 onto its resulting main, preserve its existing exact producer evidence, run package conformance, Docs Protocol, full CI and post-merge verification.
3. Reconcile LMU #24 against the accepted EF75 artifact and current LMU main; preserve 131/131 and 49/49 historical TEST results and add fresh exact-head runs. Do not claim production admission from the current configured_not_qualified result.
4. In parallel, inspect GM's exact M3 ledger and select its next authorized missing proof; keep the task inside Core's accepted scope.
5. Frontend/UI owners independently complete their P0 discriminators and record the selected surface/interaction only after source and runtime evidence.
6. After the owner prerequisites pass, run one joined Host journey and update this roadmap with actual evidence, not planned status.

No independent subagent approval is claimed in this snapshot. The ten review lenses and workstream checks above are author-side critique; any required independent approval remains governed by the target repository's normal review rules.


## 19. Snapshot errata after exact workflow/commit inspection — 2026-12-04

This section corrects interpretation without deleting the earlier historical snapshot.

1. **LMU #24 exact head:** the live PR head is 518caf0669d4cece8100ca3ad829acfad1084e26, not the older c6fa82b4 checkpoint quoted in its PR description. The 518caf commit changes the pnpm pin to 11.28.10 and carries current documentation; it explicitly retains Repository Admission as configured_not_qualified until the producer/cohort chain is accepted. The 131/131 native and 49/49 packed results belong to the named c6fa82b4 TEST checkpoint unless fresh runs explicitly bind to 518caf. Do not transfer those counts to 518caf without exact-head run evidence.

2. **EF #70/#75/#76 Docs failures are historical exact-run failures:** the inspected failed EF authorization log used Central controller snapshot 6621fe57 and rejected generation-3 cohort coordinate constants before consumer qualification. The current Central main is 32647c31339dce1132dd6615e7f27cb66d90c61e; its current docs-protocol-check workflow blob is e28bc70124a83f279275d827d3a11e7bc14d2388 and its authoring workflow currently uses a separate portable-authority path. Therefore the old failure alone does not prove the current main still rejects the consumer. It also does not prove the current main accepts it: a fresh supported consumer run is required.

3. **EF caller pin and branch ancestry matter:** current EF main's .github/workflows/docs-protocol.yml calls docs-protocol-authoring.yml at immutable revision 3f83ff6bed739c35aa730416f31af9031bc81ecb. The historical failing PR runs invoked the older docs-protocol-check path at b30455e32cf5d54ade6d8301637701347e4ce57c. EF #70 is still based on old main 65233d072c7010938b1d641ff70b1341769d76fb while current EF main is 78ac788a3bc6fa04a89a92b60557dfc0f6c2b2288, and GitHub reports the PR branch as not mergeable/dirty. Do not simply rerun the old workflow and claim the current caller was exercised. First reconcile the branch through the repository's supported update path, preserve the original exact artifact evidence, and then require fresh CI, package conformance, current Docs Protocol authorization/qualification and identity on the new head.

4. **EF #75 remains dependent on #70:** its current head is 04f44f822944d35f2f42cc3479bab0eaa4606c85, based on the #70 head 8e267427c96013a29f66521f7b2e0ddc565a8969. Its producer/consumer source qualification and package conformance are useful evidence, but they do not replace the accepted EF main producer and fresh resulting-main verification.

5. **EF #76 is planning, not adoption:** current head 3d5f9e2a7a7cd1b3545cf5e33ed2536b56aa6cfa updates the EF delivery plan and OD-003 handoff. It is not a production package/SPI decision. Its Docs Protocol run also predates the current caller transition and needs a fresh exact-head result after the appropriate branch/workflow reconciliation.

The safe next step is therefore **reconcile exact branches and invoke the current trusted controller**, not weaken a schema, manually manufacture an authorization receipt, or infer success from the old run. If the current trusted workflow still rejects the exact EF cohort, route the precise mismatch to the existing Central policy owner and continue GM/LMU/Frontend independent work.


## 20. Follow-up to owner-state snapshot — current EF/LMU runs

Exact workflow inspection changed the next-step diagnosis:

- EF PR #77 is already merged in current EF main 78ac788a. It changes the current EF caller from the old docs-protocol-check reusable workflow pin to the qualified docs-protocol-authoring workflow pin. This is why the historical EF #70/#75/#76 Docs failures must not be treated as proof that the current main controller still rejects them.
- EF #70 is still on head 8e267427, based on 65233d07, while current main is 78ac788a. GitHub compare reports diverged (43 commits ahead, 1 behind) and the PR is not mergeable/dirty. The one intervening main commit #77 changes nine overlapping files, including the Docs caller, AGENTS/README/docs index and the managed-history qualification test/fixtures. It needs a careful ordinary merge/conflict resolution preserving both the EF #70 package/admission implementation and #77's ordinary Docs route. Do not force-push, discard either side or hand-edit the required gate merely to make the PR green.
- EF #75 remains stacked on #70 and therefore cannot be treated as accepted production producer evidence until #70 is reconciled and merged. Its exact source-bound package conformance is still useful historical evidence.
- LMU #24 current exact head 518caf0669d4cece8100ca3ad829acfad1084e26 has fresh PR workflow runs: Native library checks 46981790479, Packed headless fixture qualification 46981790366 and Repository admission 46981790852 all completed successfully. The repository-admission workflow's success means the inert configuration check ran successfully; the PR's own current handoff explicitly records the state as configured_not_qualified. Keep that distinction. The earlier 131/131 native and 49/49 packed receipts on c6fa82b4 are still historical named-head evidence; inspect the new 518caf artifacts before transferring exact counts.
- Get Modular's current M3 workflow is workflow_dispatch-only. Its six-row collector is explicitly a partial diagnostic collector and cannot itself establish the full M3 construction, cold-recovery, retained-archive or runtime-conformance claim. The GitHub connector available in this session exposes workflow/run reads and failed-job reruns but no workflow-dispatch action; the connected Browser exposes tab reading, not UI control. Do not pretend a dispatch occurred or add a fake push trigger. Continue independent Core review and test-source inspection; the full M3 workflow must be invoked through its existing supported dispatch path when available.
- The coordination PR #55's latest exact head c3b373509c7c81e17dcf0ce4440489de3381069a passed Portable Docs Protocol, Effect diagnostics, CodeQL and all four language analyses. It remains open with no review submitted; repository protection reports mergeable_state blocked. Do not claim it is merged or bypass review.

The resulting parallel state is now: GM M3 implementation/evidence can be researched independently; EF #70 requires conflict reconciliation onto the current #77-updated main; EF #75 follows accepted #70; LMU #24's private TEST checks are fresh on its current head but admission is not accepted; Frontend/UI P0 discriminators remain independent. The joined production Host journey still waits for accepted EF producer and selected Host profile.


## 21. EF #70 reconciliation checkpoint after current main moved again

The EF #70 branch was carefully reconciled with the accepted #77 Docs transition:
- merged the exact #77 main commit 78ac788a as the second parent of a normal merge commit;
- switched the caller to the accepted ordinary docs-protocol-authoring workflow pin;
- preserved the stable31 managed records as byte-pinned historical fixtures;
- removed the two obsolete active managed-state files;
- restored the ordinary caller qualification test;
- preserved EF #70's package/admission implementation and its package-policy behavior;
- retained #77's AGENTS, README, index and spelling updates.

The resulting merge commit is dcd180545f345a3d7f8641f7b4f9c554cb5e321d. This resolved the #77 ancestry and old Docs workflow conflict without force-push or gate weakening.

**A new main commit then landed:** EF #78 at d0594cc50f2165fb8cb3c6a510159ce9e0191b41 updates five existing dependency edges and the pnpm lockfile. The current main is now d0594cc5, while the reconciled #70 branch still has 78ac788a as its latest base parent. The new main changes pnpm-workspace.yaml and pnpm-lock.yaml, which overlap EF #70's own dependency/package graph. GitHub again reports the PR as dirty/not mergeable.

This is a real dependency-graph reconciliation task, not merely a Docs Protocol refresh. Do not copy the #78 lockfile over the EF #70 lockfile: that could drop EF's new package dependency graph. Do not keep the old lock and claim current-main compatibility. The next safe action requires a clean checkout of current main plus EF #70's package manifests, a real pnpm 11 frozen/lockfile reconciliation under the repository's Node 26 policy, and full native CI/package conformance/ordinary Docs/identity on the resulting exact head. Preserve #78's five security updates and EF #70's package additions; verify both are represented in the final lock and that no temporary override or resolution hint is introduced. This environment has GitHub file/commit APIs but no local repository checkout/package-manager execution or workflow-dispatch control, so it cannot honestly complete that lockfile merge or claim the dependent checks.

Current EF #70 delivery state:
- branch ancestry with #77: reconciled;
- current Docs caller and historical fixture migration: committed on branch;
- package conformance run after the merge reconciliation: in progress at the last inspection;
- Documentation Protocol on the push event: skipped, not passed; a fresh pull-request event on the reconciled/current-base head is still required;
- current-main dependency #78: not yet integrated into EF #70;
- merge: not ready.

Do not continue EF #75 or LMU #24 to a production claim until #70 is reconciled with current main, all exact-head gates pass and the accepted producer artifact is identified. Independent GM M3 analysis and Frontend/UI P0 research remain separate lanes.


## 22. Latest EF main #78 dependency refresh — 2026-12-04

The current Extension Foundation main advanced to d0594cc50f2165fb8cb3c6a510159ce9e0191b41 through PR #78 after the #77 Docs reconciliation. #78 refreshed five existing dependency edges and their native pnpm lock resolutions, preserving direct declarations and the rest of the tracked graph.

The EF #70 branch's reconciliation merge commit dcd180545f345a3d7f8641f7b4f9c554cb5e321d includes #77 (78ac788a) but not #78 (d0594cc5). The remaining conflict is specifically the dependency graph: pnpm-workspace.yaml overrides and pnpm-lock.yaml. The #70 branch also adds the EF package/workspace graph. Copying either lockfile wholesale would discard one side's required resolutions.

Required next action:
1. Start from current EF main d0594cc5 and integrate the EF #70 package manifests/workspace declarations and code, preserving the exact #78 overrides.
2. Run the repository's pinned Node 26 and pnpm 11 toolchain to regenerate/reconcile the lockfile; no temporary resolution hints or weaker install modes.
3. Verify every direct dependency and all five #78 transitive security refreshes remain represented, while the EF package importers and package graph are present.
4. Run frozen install, complete native CI on Linux/macOS/Windows, package conformance, ordinary Docs Protocol, identity, CodeQL and any required source/admission checks on the exact new head.
5. Re-inspect the diff and independent review, then update the existing #70 branch/PR through the normal workflow. Do not merge or advance #75 until this result passes.

This session has no local checkout/network/package-manager execution path for the repository and the available GitHub API tools cannot run pnpm or dispatch a custom lockfile-generation job. The lockfile merge is therefore not claimed complete. Independent LMU, GM and UI research/qualification lanes remain available and must continue separately.


## 23. Frontend/UI P0 research progress — 2026-12-04

Two bounded documentation PRs now advance the independent P0 renderer/interaction research without selecting a framework or adding a dependency:

- [Frontend #5](https://github.com/agent-teams-ai/agent-teams-frontend/pull/5) adds a source-pinned comparison of Zag 1.49.0, Ark UI 5.40.1/5.25.2, React Aria Components 1.23.0, Radix React Dialog 1.3.1 and Headless UI React 2.2.10/Vue 1.7.22. It distinguishes framework-neutral behavior machines from framework-specific adapters, retains a bounded Zag-versus-one-adapter spike as the next discriminator, and explicitly does not select a renderer or public package.
- [UI Foundation #5](https://github.com/agent-teams-ai/ui-foundation/pull/5) links that comparison rather than copying it, and narrows the neutral foundation's next test to one actual accessible interaction in two independent Hosts with focus/portal/resource cleanup and Host-owned recovery.

Both exact heads passed their available Portable Docs Protocol checks; UI Foundation also passed CodeQL and Actions analysis. Both PRs remain Draft for review. No package was installed, no benchmark was executed and no framework was selected. This is P0 research progress, not UI implementation or production renderer qualification.

Next bounded result: Frontend chooses one real Host-owned surface; UI Foundation qualifies one useful interaction in two independent Hosts. Only then decide whether the behavior is better supplied by a neutral machine plus adapter, an existing framework-specific library, or the Host's native controls. No dependency adoption follows automatically from these research PRs.


## 24. P0 research delivery checkpoint and remaining execution prerequisites — 2026-12-04

| Workstream | Exact current PR/head | Checks | Honest state |
|---|---|---|---|
| Integrated coordination roadmap | Engineering Research #55, head 1f03396fdc86e452eee75994cf60b6aec581167a | Portable Docs Protocol, Effect diagnostics, CodeQL and four language analyses all SUCCESS | Open; no independent APPROVED review; merge protection remains in force |
| Frontend renderer candidate audit | Frontend #5, head 5328b0d3a9523f4fc7e053073649c223a96b5683 | Portable Docs Protocol SUCCESS | Draft; source research only, no package install, renderer choice or benchmark |
| UI Foundation cross-reference | UI Foundation #5, head a1464875d54c2a144fb950f098a3b3c4620ef2f7 | Portable Docs Protocol, CodeQL and Actions analysis SUCCESS | Draft; documentation only, no framework/dependency adoption |
| EF package foundation | EF #70 branch reconciled with #77 at dcd180545f345a3d7f8641f7b4f9c554cb5e321d | Identity and package conformance on that intermediate head succeeded; Docs jobs were skipped on push, not passed | Current main advanced again via #78; lockfile/workspace dependency reconciliation remains unverified and branch is not merge-ready |
| LMU package consumer | LMU #24 head 518caf0669d4cece8100ca3ad829acfad1084e26 | Native, packed and inert admission-configuration workflows succeeded on that head | TEST evidence only; admission state remains configured_not_qualified until accepted EF producer and cohort |
| GM M3 | Current main f1d30069e52af5ab832a8d84137615e3ad254e2f | M3 full matrix workflow is manual-dispatch-only; available GitHub tools cannot dispatch it | Source review/diagnostic fixtures exist; full M3 runtime/cold-recovery/retained-archive proof is not complete |

### 24.1 What has actually advanced in this execution

- The integrated roadmap is now 85 KB and contains eight phases, ten cross-cutting review lenses, fifty workstream-specific checks, owner/package crosswalks, explicit parallel lanes, exact active PR dependencies and current evidence limits.
- The roadmap's exact current head 1f03396fdc86e452eee75994cf60b6aec581167a passed all eight GitHub checks. Cubic's reviewer result was neutral; it is not an independent approval. The PR is not merged.
- Frontend's P0 research now has a source-pinned, version/license-aware shortlist. Zag is the best candidate for a bounded shared-behavior discriminator; Ark is an optional adapter, and React Aria/Radix are React-specific alternatives. No dependency or renderer was selected.
- UI Foundation's plan now points to that evidence without copying it or importing framework-specific packages into the neutral core.
- EF #70's stale Docs path was reconciled to accepted #77 history without force-push. The subsequent #78 dependency refresh introduced a new package-lock merge that requires the pinned Node/pnpm toolchain; no lockfile was fabricated.
- LMU #24's latest TEST workflows were checked on its exact head; configured_not_qualified is preserved as a non-production state.

### 24.2 Remaining concrete prerequisites for implementation continuation

1. **EF #70:** a repository checkout with the pinned Node 26 / pnpm 11 toolchain is needed to reconcile current main #78's five dependency updates with EF #70's new package graph, regenerate the lockfile, and run frozen install plus full native CI. The current session's GitHub connector can read/write files and commits but has no repository checkout or package-manager execution; the container has no GitHub network access. Do not replace either lockfile wholesale.
2. **GM M3:** the current M3 full qualification is workflow_dispatch-only. The available GitHub connector exposes workflow/run reads and rerun-failed-job actions, but not workflow dispatch; the connected Browser tools expose tab reading, not UI control. The workflow must be started through its existing supported dispatch path before its full proof can be claimed.
3. **Independent review:** the integrated Research PR #55 and the Frontend/UI research PRs are authored by the current owner. No independent APPROVED review is present. No reviewer has been assigned automatically. Repository protection remains unchanged.
4. **Dependent chain:** EF #75 and LMU #24 cannot be promoted to production integration until EF #70 is accepted, merged and its exact resulting-main artifact is admitted. Do not bypass this order.
5. **Product Host:** after EF/GM/LMU owner evidence is accepted, the selected product Host and its owner-authorized surface are still needed for the joined product E2E. The TEST formatter does not substitute for that product Host.

Continue any work that does not require these prerequisites. Do not label the overall platform complete while any of these claims remain unproven.


## 25. Seven-round adversarial review and current execution checkpoint — 2026-12-04

This section is a fresh review of the roadmap against the current owner-main sources and active PRs. It supersedes the older point-in-time status tables in §§18–24 where they disagree. Earlier snapshots remain historical evidence and are not silently rewritten. The seven rounds below are author-side critique passes; they are not represented as seven independent human or subagent approvals.

### 25.1 Seven review rounds

| Round | Adversarial angle | Challenge applied | Resulting correction / constraint |
|---|---|---|---|
| 1. Product vision and outcome | Are we optimizing for a library collection rather than the intended platform? | Trace the path from independent modules to live evolution, user-authored capabilities, phone observability and long-running agents. | Keep Modularity, Live Evolution and Universal Customization as one outcome. Do not let UI widgets become the definition of the Plugin System; keep the full user journey and operational profile in scope. |
| 2. Ownership and authority | Does any layer acquire a second owner or become a hidden global manager? | Recheck EF, GM, LMU, Host, Frontend, UI Foundation and Research responsibilities against their current owner documents. | Preserve one owner per mechanism. EF does not grant product rights; GM does not execute; LMU does not own product state; UI Foundation does not own product screens; Research does not accept decisions. |
| 3. Source fidelity and freshness | Are old snapshots or a successful fixture being presented as current production truth? | Compare the roadmap's exact-head claims with current main commits, active PR heads, current workflow runs and owner-plan statements. | Add this current-state checkpoint. Treat §24's SHAs and claims as historical where superseded. Bind every new claim to the exact current head and named runtime; do not transfer old test counts to a new commit. |
| 4. Scope and sequence | Are eight phases being interpreted as permission to implement every future capability now? | Challenge each phase for prerequisites, smallest useful user value, duplicate abstractions and cross-repository coupling. | Keep the eight-phase sequence as a roadmap, not a blanket implementation authorization. Select one real Host-owned contribution and one joined lifecycle first; keep unrelated owner work parallel. |
| 5. Trust and security | Can AI authorship, a signature, a manifest or a preview accidentally become a permission grant? | Trace identity, provenance, immutable bytes, admission, entitlement, product grants and effect-time enforcement separately. | Preserve the separation in §4.2. No manifest self-grants, no trust-by-local-authorship, no preview-as-approval, and no cooperative Node fixture presented as a hostile-code sandbox. |
| 6. Lifecycle, state and recovery | Does hot update imply arbitrary uninterrupted replacement or rollback of committed data? | Challenge uncertain publication, retained work, revocation, state migration, process loss, cleanup and recovery ownership. | Keep stable operation identity and reconciliation; retain the original generation for admitted work but re-check current authority at each protected effect; make cleanup owner-observed; never equate code rollback with data/effect rollback. |
| 7. Acceptance and operability | Could green CI, a Draft PR or a percentage conceal missing product behavior? | Require positive and negative E2E, actual packed artifacts, independent consumers, real Host behavior, post-merge main checks and a usable recovery route. | Keep the evidence ladder and levels 0–8. No aggregate platform percentage, no claim from queued/skipped jobs, no production claim from TEST, and no merge without the repository's required independent approval. |

### 25.2 Current source and PR checkpoint

The following state was read from GitHub on 2026-12-04. Commit identities are exact; status can change after this snapshot.

| Workstream | Current main / active PR | Verified state | Next bounded action |
|---|---|---|---|
| Coordination roadmap | Engineering Research main `1c1533987dea141b19dcda665a75434a9280457c`; PR #55 HEAD `6d0a20116de4b299432a0eaae65d5b4cc38d670c` | The roadmap content is already on main; PR #55 now contains only the one-line Studies index addition. The branch was reconciled with current main by a non-forced two-parent merge; it is 18 commits ahead and 0 behind, mergeable and non-Draft. Exact-head Research Documentation #370 and Effect Diagnostics #310 are SUCCESS. No independent APPROVED or review thread exists. | Keep the index-only PR open for the required independent review; do not merge without APPROVED. The substantive roadmap itself is already published on main. |
| Get Modular | Main `f1d30069e52af5ab832a8d84137615e3ad254e2f` | Current main CI and release-version workflows are SUCCESS. The M3 production generator and integration tests exist. The owner roadmap still says full M3 cold recovery, retained-archive qualification and runtime proof are pending; generated publication is not claimed qualified. | Continue source/test review independently. The existing `.github/workflows/m3-runtime-matrix.yml` is a manually dispatched **partial same-generated-archive diagnostic**: it records six Node/Chromium/Electron rows, explicitly emits `claim: not-claimed`, and disclaims custody, conformance and publication. Run it when dispatch is available, but do not treat it as the complete M3 proof. Separately close the owner-plan requirements for P0/P1 and W0/W1 parity, direct/generated vectors and witnesses, generated-only closure, cold recovery, retained-archive identity and the full required runtime proof before any qualification or publication claim. |
| Extension Foundation | Main `d0594cc50f2165fb8cb3c6a510159ce9e0191b41`; PR #70 HEAD `18b283adad0faa89b2ecb63b26989284c7b68acc` | PR #70 is open, non-Draft and mergeable. Reconciled lockfile is committed; frozen install and exact-head Package conformance PR run #173 pass, including `package-admission`. CI #531 is still in progress. Docs Protocol #1103 FAILED with `DOCS_GATE_POLICY_REJECTED`: the consumer's tuple/profile does not match one complete currently reviewed central cohort. Current EF packages are Docs 0.6.9 / adapter 0.8.0 / Foundation 4.0.3; central main still observes stable31 (Docs 0.6.2 / Foundation 1.7.2), while the stable37 selection PR #434 and stable38 candidate PR #508 remain Draft. This is a governance/contract-selection gate, not a reason to downgrade the consumer or weaken the validator. | Preserve the current EF checks and wait for the central owner-controlled cohort/selection work to finish. Only then update the EF consumer as one complete reviewed contract (package tuple, profile schema, caller workflow, qualification evidence and managed state) and rerun Docs Protocol. Do not modify the central `.github` PRs while their owner-controlled Docs automation is the sole writer; do not merge EF #70 without independent APPROVED. Keep #75 behind accepted producer evidence. |
| Extension Foundation follow-ups | PR #75 HEAD `04f44f822944d35f2f42cc3479bab0eaa4606c85`; PR #76 HEAD `3d5f9e2a7a7cd1b3545cf5e33ed2536b56aa6cfa`; PR #78 merged at `d0594cc50f2165fb8cb3c6a510159ce9e0191b41` | #75 remains Draft and stacked on #70. #76 remains open and is planning/decision material, not package admission. #78 is already merged and is part of current main. | Preserve the dependency order. Reconcile #75 only after #70's accepted resulting-main producer evidence; keep #76 advisory until its owner decisions are accepted. |
| Live Module Updates | Main `08e3f668c6ab3200f545bf67a306b22a757c3355`; PR #24 HEAD `971a2b4f5c80a0914b07e9118511b6dbc9bccffb` | PR #32 and #33 are merged; resulting-main Native run #47354812899 passed Node and real Chromium (60 positive cases, 11 rejecting controls, eight Configure cases per Host). This is trusted TEST-reference evidence only. PR #24 was reconciled with current main by a non-forced two-parent merge; it is now 35 commits ahead, 0 behind, still Draft and mergeable. Exact-head Native #129 and Packed #121 are SUCCESS (131/131 and 49/49, zero skips); Repository admission #129 is a successful checker but its actual result remains `configured_not_qualified`. The retained EF producer still binds to old source `592344ee15f4483f0f27ba8ed81f1dfb2f19d2f9` / artifact `15538369108`, not current EF #70. The producer is provisional pending accepted EF #70/#75 and exact archive rebind. | Wait for the three exact-head runs, inspect original logs/artifacts, preserve `configured_not_qualified`, and keep Draft. After the EF producer/cohort gates pass, rebind the actual accepted producer and rerun the full joined LMU gates. Do not claim production admission from TEST evidence. |
| Frontend | Main `94317a69f37aa034987cc68a36544db3353b1f66`; PR #5 HEAD `b8baec0182039b8cbab55ac743d429ea7d28b80e` | PR #5 consolidates five research documents and remains Draft; its exact-head Documentation workflow #17 is SUCCESS. The repository currently contains research/configuration and a package manifest, but no product UI implementation or real Frontend-owned screen. No renderer, framework, public SPI or plugin execution model is selected. | Select the actual first product surface and host owner before implementation. Do not treat the legacy Electron app as the new Frontend architecture by default; if it is chosen as a temporary consumer, state that boundary and qualify it separately. |
| UI Foundation | Main `5052fd1695c1597b352055f70ca476fa3e534c15`; PR #3 HEAD `ee61153148b7e47fc4e2bced6a57a9fa1dfc4a19` | PR #3 was reconciled with current main by a non-forced two-parent merge; it is 5 commits ahead, 0 behind, open, non-Draft and mergeable. Fresh Documentation workflow #17 is SUCCESS on the merged head. No independent review is present. The previous PR #5 is closed unmerged and superseded. UI Foundation still has no production package/component implementation; Zag is only a bounded Web behavior-spike candidate, not a dependency decision or native renderer. | Keep the research PR open for independent review. Select one real Dialog or Combobox use case only after a consuming Host is identified. Qualify the same packed artifact in two independent Hosts, including keyboard/screen-reader behavior, focus/portal lifecycle, localization, repeated mount/unmount, cleanup and Host recovery. |
| Joined product Host and AI authoring | No joined production Host E2E is evidenced by the above PRs. | The TEST Configure journey is bounded authoring evidence, not production plugin installation, durable user customization, arbitrary code execution or a cross-client production journey. | Once owner prerequisites pass, select one Host-owned surface and complete the joined install/admit/compose/execute/update/retain/disable/recover journey. Keep AI draft, validation, preview and apply bound to the exact reviewed candidate and current authority. |

### 25.3 Corrections to earlier status language

1. The current EF #70 branch package manager is pinned in its own manifest; do not repeat the older generic “pnpm 11.28.10” note as if it described this branch. The actual PR branch and its CI workflow must be treated as the source of truth for its toolchain.
2. The lockfile-reconciliation artifact is evidence that a runner generated a candidate lockfile, not evidence that the lockfile was committed or that package conformance passed. The later frozen install failure is still a real failure until a resulting exact head passes.
3. LMU #24's Repository admission workflow SUCCESS is the success of its configured TEST check, not the semantic state “production admitted”. Preserve `configured_not_qualified`.
4. Frontend/UI research PRs are not implementation or renderer adoption. Their successful documentation checks qualify their documentation only.
5. The Research PR's two current-head successful workflows are the only checks confirmed here for HEAD `f0f602b`; historical checks from earlier SHAs are not inherited.
6. No independent approval is claimed for this roadmap. Review absence is not approval, and neutral reviewer output is not approval.

### 25.4 Execution order after this review

1. Finish the EF #70 exact-head lockfile reconciliation and all required checks; keep #75 and the joined EF→LMU product claim behind that accepted producer.
2. Continue Get Modular's M3 source and qualification work independently. The existing six-row same-archive workflow is diagnostics-only and explicitly `not-claimed`; preserve the separation between implemented generator code, partial cross-runtime observations and the still-pending complete M3 cold-recovery/retained-archive/runtime proof.
3. Reconcile LMU #24 against current LMU main and qualify the exact current head without promoting `configured_not_qualified`.
4. Continue Frontend and UI Foundation's bounded real-surface/interaction discriminators without selecting a universal renderer prematurely.
5. Select one actual product Host only when its owner contracts and the necessary EF/GM/LMU artifacts are available; run the joined positive, negative, crash/restart, revocation, cleanup and recovery cases.
6. Update the canonical owner plans with their own exact evidence. Update this roadmap only with links and a truthful cross-workstream status; it must not become a second source of implementation truth.



### 25.5 M3 workflow semantics — exact source correction

The current `.github/workflows/m3-runtime-matrix.yml` is **not** a full M3 acceptance workflow. It has only a `workflow_dispatch` trigger and is named “M3 same generated archive diagnostics”. Its companion `tests/qualification/m3-runtime-matrix.mjs` declares six rows: Node 24 on Linux/macOS/Windows, Chromium window, Chromium dedicated worker and Electron desktop smoke. Its finite collector requires the same source SHA, runner SHA, archive artifact ID, SHA-256 and SHA-512 identity across rows, but its records and final result explicitly carry `claim: not-claimed` and `scope: partial-same-generated-archive-diagnostics`. The script explicitly says that cooperative records do not authenticate hostile code or establish custody, conformance, publication or release eligibility.

Therefore:
- A successful run would prove only that the bounded diagnostic rows observed the same generated archive under those runtimes.
- It would not close M3 cold recovery, retained archive custody, full P0/P1 and W0/W1 parity, generated-only closure, or release qualification.
- The full owner-plan M3 gate remains separate and must be evidenced before a `self-composed-qualified` or `release-eligible` claim.
- No dispatch was performed or claimed in this review.


### 25.6 LMU Configure status correction — resulting-main evidence

The current LMU main contains a bounded Configure authoring reference that must
not be conflated with the separate LMU #24 producer/cohort Draft.

- [PR #32 — bounded Configure authoring](https://github.com/agent-teams-ai/live-module-updates/pull/32) merged at `5f874baa01610015a4882700531a87ce6297b206`.
- [PR #33 — refuse spent-generation change previews](https://github.com/agent-teams-ai/live-module-updates/pull/33) merged at `916a8236e802565feeb192c51f13b0f13d84641e`.
- The canonical [Configure authoring implementation packet](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/plans/configure-authoring-reference-plan-2026-12-04.md) now records the H1 hosted follow-up evidence.
- [Native library checks run 47354812899](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47354812899) passed on exact source `916a8236e802565feeb192c51f13b0f13d84641e`. The retained artifact `15851339337` has ZIP SHA-256 `58cb976f88e3a01bf15863ff4953ae4e4ef71cf5756e415147f04315f03f0a69`. Its Node and real Chromium reports both bind the same installed-input inventory `702d8665ce9419117cbc1fd17ed573ed02657d877fb7c2c2a3bf9c292605d8b0`; each has 60 passed positive cases, 11 rejected negative controls and all eight Configure cases. Report SHA-256: Node `75050ad750d348ab226eca19125c008b0975555000658481dd7d0727e3ba162e`; Chromium `25453362ee0d4b3f7973680937c6c48a4b19c4031406e9bc7e172a9a04595b61`.
- [Packed headless fixture run 47354812982](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47354812982) passed. [Repository admission run 47354813518](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47354813518) passed only its bounded inert configuration check; it is not product or managed admission.

This proves a bounded, cooperative, data-only Configure authoring cycle in the
trusted TEST reference, including explicit repair after a spent generation.
It does not prove production Host integration, durable user changes across
restart, arbitrary submitted code, public Plugin SPI or cross-client product
customization. PR #24 remains a separate Draft lane and its
`configured_not_qualified` state must not be overwritten by PR #32/#33 evidence.


### 25.7 Docs Protocol gate — central authority dependency

The EF #70 Documentation Protocol failure is not a Markdown-quality failure and must not be fixed by downgrading packages, changing the validator, deleting the check, or copying a future cohort's files into the consumer.

The exact current mismatch is source-backed:

- EF #70 uses @agent-teams/docs-protocol 0.6.9, @agent-teams/docs-protocol-agent-teams 0.8.0 and @agent-teams/engineering-foundation 4.0.3; its consumer profile remains schemaVersion 3.
- Central .github main's currently selected EF policy remains bound to docs-2026-10-03-stable31, with Docs 0.6.2 / Foundation 1.7.2 and profile/cohort/managed-state coordinates from that older contract.
- [Central PR #434](https://github.com/agent-teams-ai/.github/pull/434) is the Draft desired-selection change for the stable37 Node 26 cohort, matching EF's current package tuple. It is not yet an accepted main policy selection.
- [Central PR #508](https://github.com/agent-teams-ai/.github/pull/508) is a separate stable38 candidate using Docs 0.7.1 / adapter 0.10.1 / Foundation 4.2.1. Its candidate/A1 evidence is not an accepted consumer contract or policy selection; its A1-to-B and EF enrollment steps remain separate.

The trusted validator correctly refuses a mixed contract. The consumer must move only when one complete reviewed central contract is selected and qualified. That transition must include the matching package tuple, profile schema, reusable caller revision, qualification evidence, managed state and cohort receipt. The central .github policy/cohort work is under its owner-controlled Docs automation; this roadmap review is read-only with respect to those PRs. No central policy or required check was changed here.


### 25.8 Follow-up checkpoint — exact workstream state after the seven-pass update

This follow-up supersedes the earlier point-in-time rows in §25.2 where newer
heads or results are listed below.

| Workstream | Latest verified state | Remaining action |
|---|---|---|
| Engineering Research roadmap | Main contains the complete integrated roadmap and follow-up checkpoints; Research Documentation and Effect Diagnostics Qualification passed on the prior main checkpoint. PR #55 remains open, non-Draft and mergeable; it adds the Studies index entry. No independent review is present. | Keep PR #55 open for normal independent review; do not merge without APPROVED. The full roadmap text itself is already on main. |
| Extension Foundation #70 | Exact PR HEAD `18b283adad0faa89b2ecb63b26989284c7b68acc`: CI #531 PASS; Package conformance PR run #173 PASS, including package admission; push conformance #172 PASS. Docs Protocol #1103 FAILS with the central complete-contract rejection described in §25.7. PR is open, non-Draft and mergeable, but no independent approval is present. | Do not bypass or downgrade Docs Protocol. Wait for the owner-controlled central cohort selection/qualification, then make the consumer transition as one complete contract and rerun. Keep PR #70 unmerged while the required gate fails. |
| LMU Configure reference | PR #32 and PR #33 are merged. Resulting source `916a8236e802565feeb192c51f13b0f13d84641e` passed the hosted Native library run #47354812899: Node and real Chromium each passed 60 positive cases and rejected 11 controls, including all eight Configure cases. Packed headless fixture run #47354812982 PASS. The canonical plan was updated on main with retained evidence at commit `08e3f668c6ab3200f545bf67a306b22a757c3355`; its Native and Repository Admission workflows PASS. | Treat this as qualified bounded TEST-reference Configure authoring, not product Host admission. The Repository Admission result is only the bounded inert-config check. |
| LMU #24 separate producer/cohort lane | PR #24 remains Draft at HEAD `518caf0669d4cece8100ca3ad829acfad1084e26` and is behind current main. Its exact-head Native, Packed headless fixture and Repository Admission workflows passed, but its own state remains `configured_not_qualified`. | Keep separate from Configure PRs #32/#33. Reconcile its two missing main commits if required by its own scope, then rerun its exact-head producer/cohort evidence. |
| Get Modular M3 | Main `f1d30069e52af5ab832a8d84137615e3ad254e2f` has successful ordinary CI and release-version workflows. The manually dispatched `m3-runtime-matrix.yml` is only six-row same-archive diagnostics and explicitly returns `claim: not-claimed`; no dispatch was performed. | Full M3 proof remains pending: P0/P1 and W0/W1 parity, direct/generated vectors and witnesses, generated-only closure, cold recovery, retained archive custody/identity and complete required runtime proof. Do not promote the diagnostic workflow to release qualification. |
| Frontend | Consolidated to one PR: Frontend PR #3 is closed as superseded; PR #5 on branch `research/headless-ui-candidate-audit-2026-12-04` is the sole open PR, Draft and mergeable. It contains the product plan, source-pinned candidate audit, cross-platform headless architecture, agent-UI protocol research and the research index. No exact-head check is confirmed after consolidation. | Keep the advisory scope; run Documentation/Docs Protocol on the consolidated head and obtain owner review before marking ready. No renderer or framework is selected. |
| UI Foundation | Consolidated to one PR: UI Foundation PR #5 is closed as superseded; PR #3 on branch `docs/headless-cross-platform-seams-20261203` is the sole open PR, non-Draft and mergeable. Its Documentation workflow passed on the preceding head; the final Frontend cross-link update needs a fresh exact-head check. | Re-run Documentation on the final head and obtain independent review. Keep component behavior/headless seams separate from product renderer ownership. |

#### Consolidation rationale

The two Frontend PRs contained a broad research package and a later source-pinned
candidate audit; the audit and all three supporting studies are now in the
single Frontend PR #5. The two UI Foundation PRs contained the seam study and a
later product-plan cross-link; the product plan is now in the single UI
Foundation PR #3. The superseded PRs were closed only after their contents were
copied into the surviving PRs. This follows the one-active-PR-per-repository
rule and avoids losing any research material.

#### Current integrated product acceptance

The bounded Configure TEST scenario is now real and hosted-qualified, and the
EF package conformance/admission lane is materially further along. That still
does not establish the joined product journey. No evidence yet proves a
user-authored plugin installed from an accepted EF artifact, composed through
GM, executed in the actual Agent Teams production Host, live-replaced through
LMU while preserving in-flight work, retained across product restart/update,
and recovered after a deliberately faulty customization. That remains the
next integrated acceptance target; do not substitute the isolated TEST Host,
diagnostic matrix, or green package workflows for it.


### 25.8 Implementation readiness and owner decision boundaries

The latest source review distinguishes **available implementation work** from
decisions that must remain with the product owners.

| Area | Current implementation substrate | Work that can proceed now | Work not yet authorized or evidenced |
|---|---|---|---|
| Get Modular M3 | Generator, direct/generated integration vectors and a six-row same-archive diagnostic workflow exist. | Continue source review, exact artifact identity checks and owner-plan closure; use existing diagnostics when the authorized workflow dispatcher is available. | Full cold recovery, retained-archive custody, generated-only closure and full M3 qualification. The diagnostic workflow explicitly says `claim: not-claimed`. |
| EF producer | EF package and admission code are implemented; #70 package conformance and CI passed. | Preserve exact package evidence and prepare the consumer transition against one selected central cohort. | Docs Protocol acceptance while the central controller still rejects a mixed package/profile/cohort contract. Do not downgrade packages or weaken the trusted validator. |
| LMU | The cooperative operation and private TEST Configure Host are implemented and qualified. PR #24 contains the separate trusted-process/EF/PG continuation. | Continue exact-head native/packed checks and original-evidence inspection; preserve source lineage and recovery evidence. | Production admission, accepted EF producer, product Run/ResumeGate authority, hostile-code isolation and production receiver adoption. |
| Frontend | New Frontend repository is currently a research/configuration shell; its consolidated PR #5 is advisory research. | Identify a real product surface and define the smallest renderer discriminator without choosing a universal framework. | Production UI implementation in the new Frontend repository until a product surface/owner is selected. |
| UI Foundation | Current repository is research/configuration only; PR #3 proposes a narrow neutral Web/native/plugin seam. | Prepare one neutral interaction contract and two-host test plan, using the shared Frontend source inventory. | Public package/dependency or production component before two independent Hosts prove the same packed artifact and its lifecycle. |
| Orchestrator Host | Main contains product-owned ADRs and open decisions OD-042 and OD-043. | Continue bounded critique and route the exact decision questions to the Orchestrator owner. | Public Frontend contribution SPI, arbitrary plugin UI execution, lifecycle/catalog semantics or new isolation tiers while OD-042/OD-043 remain Open. |

#### Product Host selection

The new `agent-teams-frontend` repository currently contains no product UI
screen or renderer implementation; the new `ui-foundation` repository also
contains no production package. The existing legacy Electron application is
available separately under `777genius/agent-teams-ai`, but it is not silently
promoted to the new canonical Frontend or universal product Host.

Before starting the first production UI discriminator, the product owner must
select whether that legacy application is an acceptable **temporary consuming
Host**, or name the intended new Web/Desktop Host and its repository. This
choice affects the correct UI surface, supported renderer, test environment
and whether the result can count toward the new Frontend roadmap. It does not
block the independent EF, GM, LMU or documentation work above.

#### Orchestrator decision boundary

The current Orchestrator main is `b3fdfd62492e8b0256dcdbc2a110dffbaf2281fb`.
OD-042 (`18db9bd4b5dd89877a4e8d209fb9b5a03c414d4c`) and OD-043
(`600d2e7cbbc1e2c0378bd0740a0a3835fbd4def1`) both remain Open. The merged
Orchestrator #111 is a TypeScript/tooling handoff, not a Frontend contribution
or plugin lifecycle implementation. Do not interpret its merge as resolution
of OD-042/OD-043.

The first useful product path should therefore reuse the current private
Configure and cooperative LMU mechanisms, but the next product-level
installation/custom-UI step must wait for the actual Host selection and
owner-approved OD-042/OD-043 contracts. Meanwhile, keep the five implementation
lanes moving independently; no one repository may absorb the others' authority.


### 25.9 LMU #24 exact-head evidence after current-main reconciliation

The non-forced two-parent reconciliation produced LMU #24 HEAD
`971a2b4f5c80a0914b07e9118511b6dbc9bccffb` on current main
`08e3f668c6ab3200f545bf67a306b22a757c3355`. The branch is 35 commits ahead,
0 behind, mergeable and remains Draft.

The original exact-head workflows completed:

- [Native library checks #129](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47390947060): SUCCESS; original job log reports 131/131, zero failures, cancellations, skips or TODO. It includes Node and real Chromium composed Hosts (60 positive cases and 11 entered rejecting controls per Host), complete-operation Node/Chromium (30 positive rows and six rejecting controls per Host), EF signed-artifact operation (15 positive rows plus two intended loader rejections), PostgreSQL authority (58 rows: 48 passed and 10 expected rejected; eight public authority laws), native Electron/Desktop management and successful display stop/cleanup.
- Native artifact `15871595405` ZIP SHA-256 verified as `866420a0507c61f24f1bc3159c34f7448253c86f43e36b2f96dda7a6891203ed`. Both composed reports bind exact source `971a2b4f...` and installed-input inventory `3f52bc6832b89c70d395cd3949dd409b8d77187be3402a980db9795b5f650413`. Node report SHA-256 `88adf806a0da9dfc27feb34d4a254d569711ebecaa47df4796327c1e00e87462`; Chromium `17d152dfde98b24c553149d16866c0dba7a2db209261e203af950b844d69f473`.
- [Packed headless fixture #121](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47390947044): SUCCESS; original log reports 49/49, zero failures, cancellations, skips or TODO. Packed artifact `15869701651` ZIP SHA-256 verified as `82b04133dfe6f503998611999490089685c13dbe90e4f8a702c47a85706a1c35`.
- [Repository admission #129](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47390947865): workflow SUCCESS, but actual JSON is still `configured_not_qualified` with no issues. This is inert configuration validation, not accepted admission.

The EF producer evidence retained by the native report still binds to EF source
`592344ee15f4483f0f27ba8ed81f1dfb2f19d2f9`, original producer run
`46743433913` and artifact `15538369108`. It is not the current EF #70 source
and is not an accepted current producer. Therefore this exact-head 131/131 and
49/49 checkpoint qualifies the bounded LMU TEST/reference and its retained
producer fixture only. It does not close EF #70/#75, change
`configured_not_qualified`, or authorize production admission.

Keep #24 Draft. Rebind only after the central cohort and EF producer/consumer
delivery are accepted, then run the final joined qualification against the
actual accepted EF archive and resulting main.

### 25.10 Execution checkpoint — 2026-12-04 20:10 Europe/Chisinau

This section supersedes earlier "current" labels in this document where the
same PR or branch has since advanced. It is a point-in-time coordination
snapshot, not a replacement for the live owner repository or its checks.

| Lane | Exact source and live state | Evidence observed in this checkpoint | Next bounded action / gate |
|---|---|---|---|
| Coordination / Research | PR [#55](https://github.com/agent-teams-ai/engineering-research/pull/55), head `4f432054b5b9c821465831ec4ce77df8160d1065`, open, non-Draft; main already contains the substantive roadmap. | Research Documentation run [47393152633](https://github.com/agent-teams-ai/engineering-research/actions/runs/47393152633) SUCCESS; Effect Diagnostics Qualification [47393152861](https://github.com/agent-teams-ai/engineering-research/actions/runs/47393152861) SUCCESS. No review submissions or inline review threads were returned. | Keep the Studies index PR reviewable; do not self-approve or merge without the required independent APPROVED and ordinary branch protection. |
| Get Modular | Main `f1d30069e52af5ab832a8d84137615e3ad254e2f`; no open implementation PR was returned by the repository-scoped PR search. | Main README identifies `@get-modular/core`, `@get-modular/assembly`, optional `@get-modular/effect` and `@get-modular/lifecycle-kernel`; GM remains product-neutral. | Continue against the owner task map and existing package tests. Do not invent an M3 completion claim from the presence of a diagnostic workflow. Any new implementation must target a concrete consumer-neutral contract gap and retain two independent packed consumers. |
| Extension Foundation | Main `d0594cc50f2165fb8cb3c6a510159ce9e0191b41`; PR [#70](https://github.com/agent-teams-ai/extension-foundation/pull/70) open/non-Draft, API head `18b283adad0faa89b2ecb63b26989284c7b68acc`. PR [#75](https://github.com/agent-teams-ai/extension-foundation/pull/75) remains Draft and dependent. | Exact PR-head runs for #70: Package conformance [47385302459](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47385302459) SUCCESS; CI [47385302547](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47385302547) SUCCESS; Documentation Protocol [47385303520](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47385303520) FAILURE. The #70 body still names a different "current head" (`972f7ded...`); API metadata/status URL identifies `18b283ad...`. | Inspect the original Docs Protocol failure and central cohort selection. Preserve the validator and package tuple; only reconcile after the central owner publishes one complete accepted cohort. #75 remains behind #70 and must be requalified on accepted resulting main. |
| LMU | Main `08e3f668c6ab3200f545bf67a306b22a757c3355`; PR [#24](https://github.com/agent-teams-ai/live-module-updates/pull/24) open/Draft at `15bb7b48fe0b2eb4a1707cba984c885d38404d53`. | Native [47395985175](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47395985175) SUCCESS (131/131); packed [47395985165](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47395985165) SUCCESS (49/49); repository admission [47395985698](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47395985698) workflow SUCCESS but emitted state is `configured_not_qualified`, `acceptedProducer=false`, `missing_accepted_producer`, `runtimeQualified=false`. | Keep #24 Draft. Preserve exact TEST evidence; after EF #70/#75 acceptance, rebind to the accepted immutable EF archive and rerun native, packed, authority, custody and cleanup gates on the resulting source. |
| Frontend | PR [#5](https://github.com/agent-teams-ai/agent-teams-frontend/pull/5) open/Draft at `b8baec0182039b8cbab55ac743d429ea7d28b80e`; research-only. | Documentation [47388710323](https://github.com/agent-teams-ai/agent-teams-frontend/actions/runs/47388710323) SUCCESS. No product-owned screen or selected renderer is evidenced. | Keep research advisory. Do not add a renderer/dependency or claim product parity before the consuming Host and first real surface are selected. |
| UI Foundation | PR [#3](https://github.com/agent-teams-ai/ui-foundation/pull/3) open/non-Draft at `ee61153148b7e47fc4e2bced6a57a9fa1dfc4a19`; research-only. | Documentation [47392888801](https://github.com/agent-teams-ai/ui-foundation/actions/runs/47392888801) SUCCESS. No production component package or accepted dependency decision is evidenced. | Keep Zag + Ark as a Web behavior-spike candidate only. A neutral primitive needs one actual consumer and the same packed artifact qualified in two independently wired Hosts. |
| Product Host / AI authoring | The new `agent-teams-frontend` repository is the owner-selected product UI and Host-composition boundary, but remains architecture/research-only; no production Host or renderer is implemented. The legacy `777genius/agent-teams-ai` Desktop is a behavior reference, not a source baseline or migration target. OD-042/OD-043 remain Orchestrator owner decisions. | Existing Configure proof is a bounded trusted TEST authoring reference, not a production plugin install/editor, arbitrary-code sandbox, durable cross-restart customization or public UI SPI. | Continue independent foundation work. Once the first Frontend Host slice is admitted, use the Frontend plan's common member/role administration + Workspace candidate and one bounded built-in formatter/preview contribution; no renderer or broad plugin SPI is implied. |

#### Seven additional execution-focused critique passes

These are applied corrections to the execution plan, not claims of independent
human or subagent approval:

1. **Repository-entry pass:** each action starts from the owner repository's
   current main and task map; a cross-repo roadmap cannot supersede that plan.
2. **Contract pass:** name the actual public package/API before proposing a
   change; where the exact contract is not source-verified, mark it unknown
   rather than inventing an API.
3. **Evidence pass:** bind every acceptance claim to exact commit, workflow,
   artifact and runtime; keep TEST, packed, product and production evidence
   separate.
4. **Dependency pass:** enforce EF #70 → EF #75 → LMU #24 for the captured
   content producer; unrelated GM and documentation work remains independent.
5. **Authority pass:** distinguish artifact trust, product grants, effect-time
   authorization and update publication; no manifest or AI preview grants
   authority.
6. **Recovery pass:** require original operation identity, truthful uncertain
   outcomes, retained work and observed cleanup; code rollback is not a
   business-data rollback.
7. **Cost/UX pass:** implement only the smallest user-visible scenario that
   proves the next missing behavior; defer universal renderer, DSL, registry,
   arbitrary code execution and generic migration machinery until a real
   product use case falsifies the simpler design.

#### Traceable implementation packet for the first integrated slice

| Step | Owner / existing seam | Bounded change to pursue when prerequisite is met | Required proof |
|---|---|---|---|
| 1. Neutral composition | GM: public `@get-modular/core@0.8.0` (`defineModule`, `compileComposition`, `compileCompositionJson`) and `@get-modular/assembly@0.8.0` (`declareModule`, `implement`, `input`, `group`, `entriesOf`); optional `@get-modular/resources@0.2.3` and `@get-modular/lifecycle-kernel@0.1.0` stay separate. | Use Core for deterministic declaration/profile plan + digest; Assembly for Host-owned sequential construction. Core does not execute factories or manage lifecycle. The optional lifecycle kernel does not load code, grant permission, supervise async work or dispose resources. Do not add it as a duplicate LMU runtime. | Deterministic plan/digest, missing/duplicate/incompatible dependency refusals, same packed artifact in two independent Hosts, no consumer-private import in neutral packages. M3 same-generated-archive qualification is a separate manual gate and remains unrun on current main. |
| 2. Artifact delivery | EF PR #70 branch proposes private `@extension-foundation/core@0.0.0` (`matchContributions`) and `@extension-foundation/node-artifact@0.0.0` (`createNodeArtifactVerifier`); ADR-0016 is accepted in that branch, but the package catalog on main remains empty and the Docs Protocol gate fails. | Finish #70's exact Docs Protocol/cohort gate without downgrading packages or weakening admission; then reconcile #75's detached `copyContent()` delivery contract onto accepted main. The Node artifact profile is Linux x64, trusted cooperative finite ESM, not a sandbox or arbitrary-code isolation boundary. | Exact source and artifact digests, provenance/admission receipts, corruption and alias negatives, frozen install, ordinary Docs Protocol and resulting-main consumer proof. Do not claim Windows/macOS or untrusted third-party execution from this adapter. |
| 3. Live replacement | LMU: `createUpdateRuntime` from the root entry, with explicit `authority`, `compatibility`, `preparation`, `initial`, `limits` and optional `adoption` ports; runtime exposes `invoke`, `startUpdate`, `inspect`, `close`, `retryCleanup`. | Rebind #24 to the accepted EF producer only after #70/#75; preserve the TEST/production distinction. LMU owns asynchronous update/generation coordination; Host retains physical cleanup and effect-time authority. | Native and packed evidence, actual authority/reconciliation, original operation custody, held-work behavior, retirement and physical cleanup; admission state must be explicitly accepted before production claims. |
| 4. Host integration | Named product Host owns grants, canonical state, execution profile and recovery. | Select one actual Host and one useful headless feature; do not infer the new Frontend repository is already that Host. | Real product install → authorize → compose → execute → update while work is in flight → restart/retain → disable/recover, with effect-time revocation negatives. |
| 5. UI contribution | Frontend owns client shell; UI Foundation owns neutral interaction primitives. | Only after Host/surface selection, qualify one Dialog or Combobox behavior; keep business logic headless and UI optional. | Same packed primitive in two independent Hosts; keyboard/screen-reader, focus/portal, localization, repeated mount/unmount, cleanup and Host-owned recovery. |
| 6. AI authoring | Product Host and its existing authoring authority; EF/GM/LMU retain their roles. | Connect discovery, candidate creation, validation, preview and apply to the exact immutable candidate; no new authoring authority. | Candidate digest is unchanged from preview to apply; stale preview and revoked grant fail closed; user can inspect, repair and disable. |

**Current critical path:** complete EF #70's central Docs Protocol/cohort
acceptance, then EF #75 accepted-producer delivery, then LMU #24 producer
rebind. GM package/consumer qualification and the roadmap's documentation
maintenance can proceed independently. Product Host/UI/AI production work is
not a global blocker: only those product-level claims wait for the owner to
name the Host and resolve the relevant Host decisions.

**Host selection is no longer an open repository-name question:** the owner
selected `agent-teams-frontend` as the product UI/Host-composition repository on
2026-12-02. Its own README and architecture plan explicitly keep it in
architecture/research initialization: no renderer, production Host, package,
or supported runtime is yet admitted. The legacy Electron app is a behavioral
reference only, not a migration baseline. The next Host gate is therefore an
implementation/admission decision inside the selected Frontend owner plan, not
another repository selection. EF, GM and LMU work must continue independently.

### 25.11 Exact-head follow-up — 2026-12-04 20:18 Europe/Chisinau

The roadmap update itself is now qualified on its exact current PR head
`98e44d284a2640b14ffb00ac59045a3a07790b3d`:

- Research Documentation [47395487046](https://github.com/agent-teams-ai/engineering-research/actions/runs/47395487046): SUCCESS.
- Effect Diagnostics Qualification [47395487020](https://github.com/agent-teams-ai/engineering-research/actions/runs/47395487020): SUCCESS.
- PR aggregate [47395474089](https://github.com/agent-teams-ai/engineering-research/actions/runs/47395474089): SUCCESS.

The separate GM open issue [#266](https://github.com/agent-teams-ai/get-modular/issues/266)
is now included in the implementation inventory. It records a historical
Windows Node 26 failure in the retained legacy-provenance refusal control.
The original job log confirms the test's outer Foundation CLI ran and
returned a structured `UNEXPECTED_PROCESS_FAILURE` for
`public-api-compatibility-execution`, instead of the expected
`UNEXPECTED_FAILURE`; the qualification's normal 161 preceding tests passed.
A later Windows Node 26 rollback run on a nearby commit passed, so this is an
intermittent defect, not an established platform-wide failure. The missing
failure artifact means the underlying nested process-start cause is not yet
identified. Do not weaken the expected refusal or mark this historical exact
main unqualified result as repaired without a new exact-main receipt.

The EF #70 Docs Protocol log has also been narrowed: trusted authorization and
trusted structural validation succeeded; portable package resolution/install
succeeded; the qualification then failed at **“Verify portable native lock and
producer qualification”** with
`DOCS_GATE_POLICY_REJECTED: Producer invocation/eligibility must match one
complete reviewed contract` (`0 !== 1`). This confirms a producer-policy
contract mismatch, not a Markdown authoring error, package install failure or
reason to bypass central governance. The Central #434/#508 cohort work remains
separate owner-controlled work and must be accepted through its normal gates.

No implementation completion is inferred from these diagnostic findings.

### 25.12 Latest cross-owner checkpoint — 2026-12-04 20:24 Europe/Chisinau

- Research PR #55's latest source is
  `0c6a8d70b8af2c8dc25773b8a19cacb7bf17e151`; its Research Documentation,
  Effect Diagnostics Qualification and aggregate PR workflows all completed
  SUCCESS (runs 47396119557, 47396119448 and 47396107359 respectively).
  The PR description has been refreshed to this exact head. Independent
  APPROVED remains absent, so no merge is claimed.
- The GM follow-up is now [PR #269](https://github.com/agent-teams-ai/get-modular/pull/269),
  current head `8cad3e743637e584fa022acdf9e4f24b34f672d5`, Draft. It reuses
  the existing bounded retention helper only when one of the legacy refusal
  assertions fails, and rethrows the original assertion. Existing retention
  tests prove sanitization, size bounds, exclusive creation, symlink refusal
  and metadata handling. New exact-head CI is queued/in progress; no pass is
  claimed yet. The change does not identify the nested process-start cause.
- EF #70's description now records its API-observed head
  `18b283adad0faa89b2ecb63b26989284c7b68acc` and the exact failed Docs
  Protocol qualification step. Its package conformance and CI successes are
  separate from the failed central producer-contract gate.
- The central cohort work remains owner-controlled and Draft. It is not safe
  to merge #70/#75 or rebind LMU #24 until one full accepted producer contract
  is available and the downstream consumers qualify against that exact
  immutable artifact.

### 25.13 Product Host ownership clarification — 2026-12-04

A fresh source read of the selected owner repositories resolves the ambiguity
in earlier checkpoints:

- [Agent Teams Frontend](https://github.com/agent-teams-ai/agent-teams-frontend)
  was selected by the owner as the open product frontend repository. Its README
  and architecture vision assign it Workspace, team/task/run/chat views,
  navigation, target selection, client state/preferences, Web/Desktop/Mobile
  entrypoints and Host composition.
- The same owner documents explicitly state that this repository is still in
  architecture/research initialization: no production frontend, renderer,
  published package, supported native profile or production Host is admitted.
  Its research plan names the first qualification candidate as a common
  member/role administration flow plus one Workspace view using owner SDK
  contracts, then a bounded built-in formatter/preview surface for live
  customization feasibility.
- The legacy [777genius/agent-teams-ai Desktop](https://github.com/777genius/agent-teams-ai)
  has real extension/plugin code, but the new Frontend README explicitly
  classifies it as a behavior/UX reference, not a source baseline or instruction
  to migrate it. Therefore it must not be used to claim the new product Host
  integration is complete or to bypass the new owner boundary.
- Orchestrator remains headless and owns Teams/Tasks/Runs/policies/API/SDK;
  Runtime owns execution/custody/technical permissions; Management owns the
  candidate reusable product authority. The UI never becomes an authority.

This supersedes the earlier suggestion to choose the legacy Electron app as a
temporary Host. No additional repository-name decision is required. The
remaining product Host gate is implementation/admission under the already
selected Frontend plan. This gate does not block GM, EF, LMU or documentation
work that can qualify independently.

### 25.14 First extension adoption scenario — align to OD-043

The Orchestrator owner has already reserved a more concrete first extension
candidate in [OD-043](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-043-extension-lifecycle-catalog-and-hot-update.md#first-orchestrator-adoption-journey).
Use that candidate instead of inventing a second sample plugin:

- **Contribution:** read-only sandbox-manifest inspection summary.
- **Semantic owner:** existing Agent Context feature
  `packages/contexts/agent-context/src/features/sandbox-manifest`,
  package `@agent-teams/agent-context`; `SandboxManifestApi.getManifest`
  remains the authorized source and Agent Context retains its schema/canonical
  data.
- **Placement:** Orchestrator's catalogued Control Host interactive composition
  in a selected server/local application. Control Host is a composition and
  lifecycle owner inside its process, not a physical machine or a new service
  requirement.
- **Adapter contract:** the feature-owned use case first performs current scope
  checks and reduces the immutable metadata; the contribution receives only
  that reduced projection and returns bounded plain data. The use case validates
  the returned projection and current disclosure authority before exposing it.
  No SQL, migrations, source resolver, credentials, grant authority, private
  aggregate access or provider-prompt compilation crosses the contribution.
- **Lifecycle:** verify/install A; activate and produce one useful authorized
  summary; keep an admitted A operation coherent while qualified B serves new
  requests; disable/remove; restart and reconcile without resurrecting the
  disabled contribution or deleting the source manifest. The Host fences stale
  publication and revoked disclosure at the actual receiver.

This is an implementation reservation, not an accepted port, installed plugin
or production feature. OD-043 remains OPEN and requires a narrow owning decision
admitting the summary use case, contribution contract and lifecycle profile
before production code. Architecture/composition must also identify the actual
Host installation/head/attempt store, durable repository/schema owner, scope
and CAS transaction (O3/O4). An absent store is substantive prerequisite work,
not an adapter detail. Reuse the configured Access Control authority through
its existing port; do not add a second grant ledger. Recovery/drain work belongs
to the role gate, not an interactive handler.

This joins existing EF artifact delivery, GM composition, LMU update operation
and Orchestrator O2-O5/O9 adoption using actual shared artifacts. It does not
pass by the LMU Document fixture or two configurations of one test Host.
OD-041's GHCR/Harbor and independent-product floor, plus applicable
Browser/Desktop/isolation exits, remain required for their respective
production claims. Eligible built-ins use the same supported operation and
retirement rules without fabricated OCI artifacts. A package is not an
installed plugin.

Keep this distinct from the Frontend's first UI qualification candidate (common
member/role administration plus one Workspace view) and its renderer
discriminator (one bounded built-in formatter/preview surface). The former is
product UI/SDK qualification; this OD-043 journey is the first proposed
extension contribution in the Orchestrator Control Host. Neither authorizes a
public extension SPI, arbitrary third-party code, or a new renderer.

### 25.15 Measurable product E2E progress — 2026-12-04

Do not average subjective component maturity percentages into a platform
readiness claim. Measure the target first full product journey with nine
equal-weight gates. A gate counts as complete only when the exact accepted
artifact and resulting source are exercised in the real product Host; a green
unit test, TEST Host, documentation statement or workflow wrapper alone is
not a product pass.

| # | Product acceptance gate | Current evidence | Score |
|---|---|---|---:|
| 1 | EF admits one exact immutable plugin artifact under the accepted central Docs Protocol contract. | EF #70 package conformance and signed artifact proof pass, but exact-head Docs Protocol fails on producer eligibility/cohort contract. | 0/1 |
| 2 | GM composes that exact artifact and its dependencies into the selected product Host. | GM core/assembly implementation and main CI pass; no accepted EF artifact is consumed by a product Host. The dedicated M3 same-generated-archive workflow is manual-only (`workflow_dispatch`) and no run was found. | 0/1 |
| 3 | The product Host owns durable installation, identity, authority and operation state. | Orchestrator Control Host adoption remains a reserved proposal in open OD-043; no Control Host app or admitted O3/O4 installation/head/attempt store exists. | 0/1 |
| 4 | A user-visible or supported headless contribution executes through that Host with only Host-granted capabilities. | Configure and Agent Context evidence remain TEST/reference-level; no admitted product contribution exists. | 0/1 |
| 5 | LMU changes A → B for new work while already admitted A work remains coherent. | LMU native 131/131 and packed 49/49 are TEST-level; PR #24 admission remains `configured_not_qualified` and is not bound to the accepted EF artifact. | 0/1 |
| 6 | Disable/remove, restart and recovery reconcile without resurrecting the contribution or losing valid work. | Lifecycle/recovery tests exist in bounded test consumers; no durable product Host lifecycle is admitted. | 0/1 |
| 7 | AI can discover, create, validate, preview, apply and repair the same immutable candidate under current Host authority. | Configure demonstrates only a bounded TEST authoring reference; durable product authoring and the full lifecycle are absent. | 0/1 |
| 8 | Product/Host updates preserve permitted user customization without overwriting user-owned state. | Architecture and migration rules are documented; no real product upgrade/persistence E2E. | 0/1 |
| 9 | A second independently wired supported client consumes the same artifact/contract without private imports. | Frontend and UI Foundation remain research-only; no two-product Host acceptance. | 0/1 |

**Measured first-product-E2E completion: 0/9 = 0%.** This is not a claim that
the foundations are empty: GM, EF and LMU contain substantial implemented
mechanisms and successful test evidence. It means none of the nine gates has
yet passed as the complete, joined product journey. Report foundation
qualification separately from product integration; never convert TEST evidence
into a fractional product pass.

#### Foundation evidence (not included in the 0/9 product score)

- **GM:** main commit `f1d30069e52af5ab832a8d84137615e3ad254e2f`; main CI
  [47101438207](https://github.com/agent-teams-ai/get-modular/actions/runs/47101438207)
  and release-version [47101437873](https://github.com/agent-teams-ai/get-modular/actions/runs/47101437873)
  succeeded. The dedicated M3 generated-archive matrix is a separate manual
  workflow, not covered by that CI result; no run was found in the repository's
  Actions history. GM #269 is an independent test-only diagnostic PR, not an
  M3 product integration.
- **EF:** #70 exact head `18b283adad0faa89b2ecb63b26989284c7b68acc`;
  package conformance and CI succeeded, Docs Protocol failed as recorded above.
  One accepted central cohort and exact artifact remain outstanding.
- **LMU:** #24 exact head `971a2b4f5c80a0914b07e9118511b6dbc9bccffb`;
  native and packed TEST suites pass, admission is still
  `configured_not_qualified`.
- **Host / Frontend / UI / AI:** the owner-selected Frontend repository is
  research-only; Orchestrator OD-043 is still OPEN. The legacy Desktop is a
  behavioral reference, not the new product source baseline. No production
  authoring or UI contribution claim is admitted.

Recalculate only when an exact gate changes state and cite the exact commit,
artifact, run and Host evidence. Keep the 0/9 score even when isolated component
checks improve; it changes only after a real product gate passes.

### 25.16 Exact package and API ownership map — source-verified

The following distinctions prevent package and lifecycle duplication:

**Get Modular (current main)**

- `@get-modular/core@0.8.0` exports `defineModule`,
  `compileComposition`, `compileCompositionJson` and the accepted wire
  types. It validates declarations and profiles, returns a deterministic plan
  and digest, and snapshots/freeze-protects admitted data. Its README marks
  this checkpoint `not-claimed`: no self-composed qualification, runtime
  conformance or release eligibility is inferred from generated assembly.
- `@get-modular/assembly@0.8.0` depends on Core and provides Host-owned
  sequential construction through `declareModule`, `implement`, `input`,
  `group` and `entriesOf`. Factories receive typed dependencies and
  `{ signal, scope }`; Assembly does not own the scope's disposal.
- `@get-modular/resources@0.2.3` is an optional ordered cleanup adapter.
  `@get-modular/lifecycle-kernel@0.1.0` is optional synchronous generation/
  lease bookkeeping only; it does not load executables, grant permissions,
  run callbacks, supervise async work or dispose resources. It must not become
  a second update engine alongside LMU.
- Core/Assembly declare Node `>=24.18 <25` or `>=26.10 <27`, with Node 25
  unsupported and TypeScript consumer floor 7.0.2. Browser secure-context
  requirements and official browser runtime qualification remain separate.
  The manual `m3-runtime-matrix.yml` workflow is `workflow_dispatch` only;
  no run was found for current main. Main CI success does not replace its
  same-generated-archive cold recovery evidence.

**Extension Foundation (PR #70 branch, not yet main-admitted)**

- ADR-0016 in the PR branch admits exactly two private pre-1.0 ordinary
  libraries, `@extension-foundation/core@0.0.0` and
  `@extension-foundation/node-artifact@0.0.0`; it does not admit a stable
  public SPI, production Host or npm publication. The main package catalog is
  still closed/empty until the reviewed source and qualification are merged.
- Core `matchContributions` selects bounded inert descriptors
  (`id`, `contract`, exact positive integer `revision`, `required`,
  `payload`). The Host supplies trusted typed payload validators.
  Unsupported optional contracts are explicit omissions; unsupported required
  contracts, malformed carriers, duplicates and invalid supported payloads
  reject. Selection grants no permission and performs no installation.
- Node adapter `createNodeArtifactVerifier` obtains a digest-addressed OCI
  artifact and verifies the captured manifest bytes against the Host's
  explicitly selected trusted publisher key. Its first profile is one
  self-contained ESM bundle with no imports, no native addons/general module
  loader and no sandbox. It is Linux x64 only and assumes trusted cooperative
  finite code. A signature is provenance, not authority. The Host must check
  current authority before evaluation and again at every protected effect
  receiver. Do not market this profile as safe execution of untrusted
  third-party code or as a Windows/macOS adapter.

**Live Module Updates (current main and PR #24)**

- The root package's public `createUpdateRuntime` takes explicit owner ports:
  `UpdateAuthority`, `CompatibilityPort`, `PreparationPort`, an initial
  generation, bounded limits and optional useful-result adoption probe.
  It exposes `invoke`, `startUpdate`, `inspect`, `close` and
  `retryCleanup`. It coordinates update attempts, authority switching,
  generation-bound invocation, retained work and cleanup debt.
- The package README records prior qualified private Node/Chromium packed
  operations and a signed EF artifact join in Linux x64 Node. These are
  component qualification, not product adoption or an npm release. Current
  PR #24 is a separate Draft extension; its native/packed tests pass but its
  exact producer admission is still `configured_not_qualified`. It must
  consume the exact accepted EF archive after #70/#75, not a convenient fixture
  or stale tarball.

**Orchestrator / Host boundary**

- The existing `@agent-teams/agent-context` feature
  `packages/contexts/agent-context/src/features/sandbox-manifest` exports
  `SandboxManifestApi.getManifest` and owns immutable manifest data,
  authorized read/seed behavior, PostgreSQL schema and outbox. It is not a
  global plugin installation store and exposes no public mutation RPC.
- OD-043's Control Host must separately own installation/head/attempt state,
  lifecycle admission and publication, with the actual O3/O4 repository/schema,
  scope and CAS transaction selected. Access Control remains the authority
  provider; no second grant ledger is permitted. The Control Host application
  itself is not present on Orchestrator main.

**Cross-package rule:** EF verifies and selects artifacts; GM composes module
declarations and constructs instances; LMU coordinates replacement and
generation continuity; the product Host owns grants, routing, protected effects,
durable installation state and physical cleanup. No package gets to absorb a
neighbor's responsibility merely because it can technically call that API.

### 25.17 LMU exact-head status — 2026-12-04

The current LMU #24 head is `15bb7b48fe0b2eb4a1707cba984c885d38404d53`.
The PR description has been corrected to the exact current state:

- Native 131/131 and packed headless 49/49 pass on that exact head.
- The repository-admission workflow itself is green, but its signed
  qualification output explicitly says `configured_not_qualified`,
  `acceptedProducer=false`, `acceptedProducerReason=missing_accepted_producer`
  and `runtimeQualified=false`.
- EF #70's current API head is `18b283adad0faa89b2ecb63b26989284c7b68acc`;
  its package-conformance and CI checks pass, but its Docs Protocol producer
  cohort gate fails. Historical EF #70 head `3d8a0f7...` is not current.
- No independent APPROVED review or inline review thread is present on LMU #24.
  It remains Draft. Historical review/evidence notes are not current approval.

Do not convert the successful admission workflow wrapper into a qualification
claim. The exact accepted EF producer must exist first; then LMU must rebind,
rerun and produce a new accepted admission receipt on the resulting source.

### 25.18 Current coordination state — 2026-12-04 20:40 Europe/Chisinau

This is the newest point-in-time coordination snapshot. Earlier dated
checkpoints remain historical and must not be read as current state.

| Lane | Exact current source | Verified state | Next action / gate |
|---|---|---|---|
| Engineering Research #55 | PR head `a9d6f6eba1b6219e04fb516f85c4247b92325518`, base `505c49828dab172e5e4b2719b8d5d00eec3f8f9a`, open/non-Draft/mergeable. | Research Documentation [47401792535](https://github.com/agent-teams-ai/engineering-research/actions/runs/47401792535), Effect Diagnostics Qualification [47401792664](https://github.com/agent-teams-ai/engineering-research/actions/runs/47401792664) and PR aggregate [47401781681](https://github.com/agent-teams-ai/engineering-research/actions/runs/47401781681) all SUCCESS on this exact head. No independent APPROVED review or inline thread exists. The `main-maintainer` team review is requested; that team has only the owner as its member. | Keep the PR ready and do not self-approve or merge. The remaining gate is the owner's independent review/approval under the configured governance policy. |
| Get Modular #269 | PR head `e12e7fef206a21423c79ba15bd0ca457950ab055`, base main `f1d30069e52af5ab832a8d84137615e3ad254e2f`, open/Draft. | The change is test-only: the existing legacy provenance refusal now retains sanitized bounded evidence on assertion failure and rethrows the original assertion; a dedicated regression proves the evidence is retained before rethrow. Commit identity and PR-specific qualification pass. Full CI [47399564168](https://github.com/agent-teams-ai/get-modular/actions/runs/47399564168) is still queued with multiple jobs running/queued; no full CI result is claimed. | Wait for exact-head CI. Inspect any terminal failures; retry only a failed job when the log establishes a transient runner/process-start failure. Keep Draft until all exact-head checks pass and independent review is obtained. This PR does not implement M3 cold recovery or product integration. |
| Get Modular M3 | Main `f1d30069e52af5ab832a8d84137615e3ad254e2f`. | Main CI and release-version workflows pass. The dedicated `.github/workflows/m3-runtime-matrix.yml` is manual-only and explicitly disclaims a complete qualification claim; no run for current main was found in the inspected Actions history. | Continue the owner roadmap's cold recovery, retained-archive custody, generated-only closure and full same-archive runtime proof. Do not treat ordinary CI or #269 as M3 acceptance. The connected GitHub action surface here exposes read-only workflow inspection and rerun operations, not workflow dispatch. |
| Extension Foundation #70/#75 | #70 head `18b283adad0faa89b2ecb63b26989284c7b68acc`; #75 head `04f44f822944d35f2f42cc3479bab0eaa4606c85`. | #70 Package conformance and CI pass; Docs Protocol fails with `DOCS_GATE_POLICY_REJECTED` because producer invocation/eligibility does not match one complete reviewed central contract. #75 remains Draft and stacked behind #70. Central #434 and #508 remain Draft on main `07b28fdc6e799094a95e5c8312fcde05a67f3afe`. | Preserve the exact package tuple and trusted validator. The Central cohort/controller transitions are owner-controlled; do not edit or bypass those PRs. After one accepted full cohort exists, reconcile #70, rerun Docs Protocol, then qualify #75 on resulting main. |
| LMU #24 | Head `15bb7b48fe0b2eb4a1707cba984c885d38404d53`, open/Draft. | Native 131/131 and packed 49/49 pass. The successful repository-admission workflow emits `configured_not_qualified`, `acceptedProducer=false`, `missing_accepted_producer`, `runtimeQualified=false`. No independent APPROVED review is present. | Do not promote TEST evidence. Rebind to the exact accepted EF #70/#75 artifact only after the upstream producer is accepted; rerun authority, custody, cleanup and resulting-main evidence. |
| Frontend #5 / UI Foundation #3 | Frontend #5 head `b8baec0182039b8cbab55ac743d429ea7d28b80e`; UI Foundation #3 head `ee61153148b7e47fc4e2bced6a57a9fa1dfc4a19`. | Both are research-only. Frontend has no product screen/renderer; UI Foundation has no production component package. | Keep framework and public SPI choices open. First product Host contribution remains gated by the owner decisions in Orchestrator OD-042/OD-043. |
| Orchestrator OD-043 | Orchestrator main `b3fdfd62492e8b0256dcdbc2a110dffbaf2281fb`; OD-043 remains OPEN. | The reserved first extension scenario is the read-only sandbox-manifest inspection summary, owned semantically by Agent Context and hosted in the catalogued Control Host. Orchestrator main has the feature-owned manifest API/storage, but not the durable Host installation/head/attempt store or admitted contribution contract. | Do not implement a guessed public SPI. The Orchestrator owner must admit the bounded contribution and select the actual O3/O4 Host persistence/CAS scope before production implementation. Independent GM/EF/LMU and documentation work continues. |

#### Progress measurement

The first joined product journey remains **0/9 gates (0%)**. This is a
strict end-to-end measure, not an estimate of codebase maturity. Component
evidence remains separately recorded: GM's existing package/consumer tests,
EF's package conformance, LMU's native/packed TEST suites and Configure's
bounded TEST Host proof are meaningful, but none substitutes for a joined
product Host install → authorize → compose → execute → update while work is
in flight → restart/retain → disable/recover journey.

Do not raise the score for documentation, a green package workflow, a test
fixture, a successful wrapper around an unqualified admission result, or a
Draft PR. Change a gate only when the same exact product-owned Host evidence
proves its complete acceptance condition. Record the source SHA, immutable
artifact identity, run, runtime/Host, positive result and negative controls.

### 25.19 Central cohort reference correction — 2026-12-04

The central governance repository is `agent-teams-ai/.github`, not a separate
`agent-teams-central` repository. The EF #70 description has been corrected
to remove stale references:

- [Central #508](https://github.com/agent-teams-ai/.github/pull/508) is the
  current EF-specific stable38 cohort candidate. It remains Draft and
  `PUBLISHED_UNQUALIFIED` pending its own original full hosted trusted
  validation; it cannot yet authorize EF #70.
- [Central #434](https://github.com/agent-teams-ai/.github/pull/434) is an
  older stable33 desired-selection proposal. It is not the stable38
  qualification and does not admit the current EF producer.
- Engineering Foundation #508 is a different PR, closed as superseded by
  Engineering Foundation #507; neither should be confused with Central #508.
- The old reference `agent-teams-central#498` is stale. The similarly
  numbered [Central #498](https://github.com/agent-teams-ai/.github/pull/498)
  is closed and concerns finite recovery binding, not current EF producer
  qualification.

Therefore EF #70 remains gated by the accepted stable38 central cohort,
then exact consumer tuple/profile/caller reconciliation and a fresh Docs
Protocol run. Preserve the central owner-controlled writer boundary.

### 25.20 GM diagnostic PR exact-head completion — 2026-12-04

Get Modular [#269](https://github.com/agent-teams-ai/get-modular/pull/269)
is now **Ready for review**, not Draft, at exact head
`e12e7fef206a21423c79ba15bd0ca457950ab055`.

- Full CI [47399564168](https://github.com/agent-teams-ai/get-modular/actions/runs/47399564168),
  attempt 3: SUCCESS; all 30 jobs in the final attempt passed across Windows
  Node 24/26 rollback, macOS, Linux, static, governance, core, assembly,
  packaging and observation.
- Commit-author identity and PR-specific qualification checks passed.
- Scope remains test-only: preserve sanitized failure evidence for the legacy
  provenance refusal before rethrowing the original assertion.
- The PR does not identify or fix the underlying intermittent nested
  process-start cause. Issue #266 remains open for that separate root-cause
  investigation. No raw stderr or untrusted process message is retained.
- No independent APPROVED review is present; the PR is unmerged and must
  follow normal branch protection.

The central EF cohort remains a separate dependency. The authoritative
repository is `agent-teams-ai/.github`; its current EF-specific stable38
candidate [#508](https://github.com/agent-teams-ai/.github/pull/508) remains
Draft and `PUBLISHED_UNQUALIFIED`. Central #434 is the older stable33
selection proposal, not the current stable38 qualification. EF #70's Docs
Protocol failure and LMU #24's `configured_not_qualified` state are therefore
unchanged.

### 25.21 EF #70 package admission after input-boundary fix — 2026-12-04

Extension Foundation #70 now carries a bounded runtime input-validation
improvement in the Node artifact verifier: malformed request/options records
and non-byte signature bundles return typed `artifact.input` failures rather
than incidental JavaScript `TypeError`. The new negative controls are part of
the package conformance suite.

Current EF #70 head:
`e3b66fe0bfc07a037c5912f1670ca1e87f8dcdd7`.

Exact evidence:
- Push Package conformance [47417433597](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47417433597): SUCCESS, including independent installed core consumers, signed OCI artifact qualification and same-artifact Node 24 consumer.
- PR Package conformance [47417885389](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47417885389): SUCCESS.
- PR package-admission [145338349726](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47417885389/job/145338349726): SUCCESS. Both package receipts now match the exact collected push proof and source-input binding.
- PR CI [47417885450](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47417885450): still running at this checkpoint.
- Docs Protocol [47417887319](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47417887319): FAILURE. Trusted authorization, structural validation, caller checkout identity and portable frozen install passed; the final producer eligibility check still rejects the tuple because it does not match one complete reviewed central contract.

The current central EF-specific stable38 candidate remains
[agent-teams-ai/.github #508](https://github.com/agent-teams-ai/.github/pull/508),
Draft and `PUBLISHED_UNQUALIFIED`. The package admission pass does not
supersede the separate Docs Protocol cohort gate or admit the producer for
downstream production use. Keep EF #75 Draft and LMU #24
`configured_not_qualified` until the central cohort is accepted and the
downstream exact artifact is rebound.

Get Modular #269 is now Ready for review at
`e12e7fef206a21423c79ba15bd0ca457950ab055`; full CI
[47399564168](https://github.com/agent-teams-ai/get-modular/actions/runs/47399564168)
passed on attempt 3 (30/30 final-attempt jobs). Its scope is only sanitized
diagnostic retention for the legacy provenance refusal; the underlying
intermittent Windows process-start cause remains open in GM #266.

### 25.22 Current execution checkpoint — 2026-12-04 23:55 Europe/Chisinau

This section supersedes the earlier "current" labels in 25.18–25.21. Those
sections remain historical evidence and must not be read as the live state.

| Lane | Exact current source | Verified state | Next bounded gate |
|---|---|---|---|
| Get Modular | Main `0a1adaa92ea504b5f1586bec7c93c49424ffff69`; PR [#269](https://github.com/agent-teams-ai/get-modular/pull/269) merged at that main SHA. | #269 full CI [47399564168](https://github.com/agent-teams-ai/get-modular/actions/runs/47399564168), final attempt 3: all 30 jobs PASS. Scope was test-only sanitized failure retention for the legacy provenance refusal. It does not complete M3 or prove cold recovery/retained archive. | Continue M3 cold recovery, retained-archive custody, generated-only closure and same-archive runtime qualification. The manual-only M3 workflow has no current-main run in the inspected Actions history; its dispatch is not exposed by the connected GitHub action surface here. |
| Get Modular / Foundation process diagnostics | Engineering Foundation PR [#518](https://github.com/agent-teams-ai/engineering-foundation/pull/518), head `2e62ecde60d04a0c9ed829ac1a9443a455e83262`, Draft. | Adds bounded Windows wrapper-stderr draining and finite launch-code/phase projection; Windows regression asserts safe `ENOENT/managed-command` facts without exposing paths. Exact-head commit identity PASS; full CI [47434148647](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/47434148647) is queued/running. Local tests were unavailable in this environment (Node 22 only, no Bun/pnpm); no local PASS is claimed. | Wait for hosted strict typecheck, focused tests and Node 24/26 Windows lanes. This is diagnostic evidence capture, not a fix for the intermittent OS process-start cause. |
| Extension Foundation #70 | PR head `e3b66fe0bfc07a037c5912f1670ca1e87f8dcdd7`. | Push Package conformance [47417433597](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47417433597), PR Package conformance [47417885389](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47417885389), package-admission job [145338349726](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47417885389/job/145338349726), and CI [47417885450](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47417885450): SUCCESS. Docs Protocol [47417887319](https://github.com/agent-teams-ai/extension-foundation/actions/runs/47417887319): FAILURE because producer invocation/eligibility does not match one complete reviewed central contract. | Preserve the trusted validator and exact package tuple. Do not weaken admission. Reconcile only after the stable38 reader/producer contract is admitted on protected central main, then rerun Docs Protocol on the resulting source. |
| Central stable38 candidate | [agent-teams-ai/.github #508](https://github.com/agent-teams-ai/.github/pull/508), head `ea10715083ae099c7c2b7f58a986a10d0741c939`; central main `0a6fe97888879398f227dc92bff5938b86c62342`. | Candidate branch now has Qualified Docs Cohort Trusted Validation [47423994995](https://github.com/agent-teams-ai/.github/actions/runs/47423994995), V22 source successor [47423994970](https://github.com/agent-teams-ai/.github/actions/runs/47423994970), admission evidence [47423994804](https://github.com/agent-teams-ai/.github/actions/runs/47423994804), authority evolution [47423994951](https://github.com/agent-teams-ai/.github/actions/runs/47423994951), CI [47421525795](https://github.com/agent-teams-ai/.github/actions/runs/47421525795) and Node 24 [47421525621](https://github.com/agent-teams-ai/.github/actions/runs/47421525621): SUCCESS. It remains Draft and is not on protected main. | Do not call a branch-qualified candidate a main-admitted producer. The observed B304 Runtime/Token reader `1abb3d62e359b93920360b664bbcc43975954ca1` rejects policy 3.2. A compatible reader must be qualified and observed before stable38 is selected/published. |
| Central reader installation / guard | Central [#517](https://github.com/agent-teams-ai/.github/pull/517) head `c253559db59f5a69cdda1e56c77c4d79cf175760`; Central [#510](https://github.com/agent-teams-ai/.github/pull/510) head `bb1df93f27c95c2accad9ee8148616918d681fc5`. | V15 source run [46984702830](https://github.com/agent-teams-ai/.github/actions/runs/46984702830) completed qualify/source/publish SUCCESS, but #517 is not merged and has no independent review. #517 base `d807964...` is stale versus current main `0a6fe978...`; its delta overlaps current-main changes in the B304 source, tests, admission workflow and retained fixture, so a blind update/rebase is unsafe. #510 is Draft; its exact-head Node 26 [46887973516](https://github.com/agent-teams-ai/.github/actions/runs/46887973516) and Node 24 [46887973496](https://github.com/agent-teams-ai/.github/actions/runs/46887973496) full checks passed, but it is based on the older #501 merge base and is not activated. | Reconcile V15 against current main with exact source-image review and fresh qualification; preserve the no-bypass reader guard. Do not merge the positive-control canary [#518](https://github.com/agent-teams-ai/.github/pull/518), which is explicitly evidence-only. |
| EF #75 | PR head `04f44f822944d35f2f42cc3479bab0eaa4606c85`, Draft, stacked on older producer base. | Package conformance and CI were green on its historical exact head; Docs Protocol was not accepted and no independent APPROVED exists. | Rebase/reconcile only after #70 is accepted on protected main; then rebind and qualify the same immutable producer artifact. |
| LMU #24 | PR head `d59cf54c0fba6b996bdd1ab14b545cfad5e14f47`, Draft. | Native [47423582504](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47423582504) and packed [47423582306](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47423582306): SUCCESS. Repository admission [47423582708](https://github.com/agent-teams-ai/live-module-updates/actions/runs/47423582708) workflow: SUCCESS, but emitted state remains `configured_not_qualified`, `acceptedProducer=false`, `missing_accepted_producer`, `runtimeQualified=false`. | Keep TEST-only. Bind the exact accepted EF archive only after #70/#75 main admission; rerun native, packed, authority, custody, drain and physical cleanup gates. |
| Frontend / UI Foundation / Orchestrator | Frontend #5 and UI Foundation #3 remain research-only; OD-042/OD-043 remain OPEN. | No production renderer, neutral component package, durable Control Host installation/head/attempt store, or admitted first extension contribution is evidenced. | Continue independent foundation work. Do not create a public SPI or product Host implementation by guessing the still-open owner decisions. |

#### Product integration score

The joined product journey remains **0/9 gates (0%)**. This is deliberately
separate from substantial component implementation and TEST evidence. No full
product-owned Host has yet proven install → authorize → compose → execute →
update during in-flight work → restart/retain → disable/recover on the same
immutable artifact and durable installation state.

The next actual critical path is central reader compatibility/adoption → central
stable38 main admission → EF #70 Docs Protocol → EF #75 accepted artifact →
LMU #24 exact producer rebind → first admitted Orchestrator Control Host
contribution. GM M3 and the Windows launch diagnostic PR remain independent
workstreams and must continue without waiting for that central chain.


## 26. Foundation-first execution contract — 2026-12-05

This section supersedes the earlier stage ordering wherever it appears to
prioritize broad user-facing Plugin Platform features ahead of reusable
architecture and library readiness. Its source-backed portable Docs correction
also supersedes the earlier stable38/V15 dependency assigned to EF #70.
It does **not** supersede any owner ADR, package contract, security gate, or
owner implementation plan.

### 26.1 Priority rule

The first priority is the reusable foundation on which multiple applications
will depend: stable ownership boundaries, minimal public contracts, package
dependency closure, independent consumption, lifecycle/authority seams and
recovery obligations. Implement a user-visible feature only when it is the
smallest executable proof of a foundation contract or an unavoidable
prerequisite for another foundation layer.

Do not delay a sound, independently useful library because a full product
application is not ready. Conversely, do not publish a library/API merely
because its tests pass in a private fixture. The required sequence is:

1. **Boundary correctness:** owners, allowed dependencies, forbidden imports,
   data/authority ownership, and exact responsibility for failures.
2. **Contract correctness:** smallest public contracts, compatibility and
   refusal semantics, immutable identity, versioning and error behavior.
3. **Independent package correctness:** build, exports, declaration closure,
   install, runtime closure, platform profile and consumer conformance from
   the packed artifact.
4. **Composition correctness:** real adapters join existing owners without
   copying their algorithms or moving authority.
5. **Lifecycle correctness:** only the selected supported profile proves
   operation identity, generations, in-flight work, cleanup, restart and
   recovery.
6. **Product proof:** one small useful Host-owned scenario exercises the
   already-qualified foundations end-to-end.
7. **Expansion:** catalog UX, authoring UX, richer contributions and additional
   platforms proceed only when the prior evidence identifies a real need.

### 26.2 Non-negotiable layer boundaries

| Layer | Owns | Must not own |
|---|---|---|
| Portable feature/library | Domain/application behavior, typed semantic ports, reusable data contracts | Product credentials, host framework, global plugin registry, another product's private domain |
| Get Modular | Inert declarations, complete profiles, dependency graph, deterministic immutable composition plan/digest, diagnostics, optional bounded construction helper | Artifact trust, install/admission, product grants/state, generations, routing, recovery |
| Extension Foundation | Artifact identity, provenance/signature verification, compatibility/admission facts, OCI distribution and extension-neutral delivery contracts | Product grants, business data, duplicate module graph, product installation authority, arbitrary-code sandbox claims |
| LMU | One reusable update operation, stable attempt identity, orchestration of publication through the Host-provided authority, reconciliation, generation continuity, retention/retirement coordination and cleanup debt | Canonical product state, grant decisions, the Host's authoritative active-head/CAS store, a second authority database, product business migrations |
| Product Host / Orchestrator | Durable desired installation state, target/principal scope, configured-authority binding and current grant checks, effect-time authorization, loader selection, canonical state/transactions, command custody, migrations and recovery | Reimplementing GM/EF/LMU algorithms, creating a second grant writer or trusting a manifest as a grant |
| Frontend | Product shell, feature-owned screens/contribution contracts, client state and renderer adapters | Artifact admission, backend authority, universal renderer, global plugin manager |
| UI Foundation | Neutral accessible interaction behavior, tokens and optional renderer adapters | Product navigation/screens, product state, plugin loader, authorization or mandatory framework |
| Engineering Research | Evidence, cross-owner dependency map, falsifiable options and critiques | Accepting ADRs, changing product scope or claiming implementation ownership |

GM and EF neutral cores remain independent. The product-owned adapter is the
only join between their declarations/artifact facts and the Host. A reusable
library, a GM module, an npm package and an installed plugin are different
things; do not collapse them into one universal abstraction. A signature,
admission receipt, entitlement, permission request and current effect-time
authorization are distinct facts.

### 26.3 Work priority and exit gates

| Priority | Work | Proceed now? | Exit evidence |
|---|---|---|---|
| P0-A | GM M3: finite cold construction/recovery and parity joined to one retained archive; separately qualify generated runtime and release claims | Yes; independent of EF/LMU | Apply accepted ADR 0018 gate by gate: complete construction/parity and the packed Node, four-TypeScript and type-scale baseline permit only the bounded generated `not-claimed` state; the full runtime matrix gates stronger runtime claims. Do not promote a diagnostic automatically or make a proposed release-custody protocol a prerequisite for the accepted construction gate. |
| P0-B | EF package/producer delivery: preserve accepted #70 → #75 portable-consumer evidence; qualify each later producer artifact independently | Completed for the exact #75 artifact; later source/artifact changes need fresh evidence | Exact portable artifact, producer execution contract, caller, native lock and package closure verified; Docs Protocol and package conformance pass on the final consumer head, followed by accepted resulting-main evidence |
| P0-C | LMU reusable operation and public package boundary: retain current native/packed/authority evidence; rebind only to the accepted EF artifact | Yes; ordinary library work is independent, producer join is gated | Same packed LMU artifact passes independent Hosts; accepted producer identity is exact; publication/reconciliation, in-flight retention, cleanup and recovery are proven for the selected profile |
| P0-D | Product Host minimum authority seam: identify durable owner for install/head/attempt state and explicit OD-042/043 decisions | Design and narrow prerequisite only; no guessed SPI | Owner-approved contract, schema/transaction/CAS owner, current grant/effect checks and independent recovery route |
| P0-E | UI Foundation neutral interaction package and independent-consumer fixture | Yes; no framework selection by assumption | Neutral package/export closure; same packed artifact consumed by two independently wired Hosts; actual keyboard/a11y/focus/portal/cleanup behavior |
| P0-F | Frontend product-app foundation: feature/SDK ownership, target/session isolation, shell and renderer boundary | Yes, as architecture and small consuming fixtures; production renderer selection remains gated | Same feature contract in independently wired managed/standalone Web Hosts; explicit target/principal isolation, no private imports, and a separately qualified Desktop/native profile |
| P1 | One bounded read-only Agent Context/sandbox-manifest projection through an existing Host-owned use case | Only after P0-D contract is accepted | Authorized useful result, revocation at receiver, no SQL/credentials/grant authority in contribution, and real install/disable/restart proof |
| P2 | Catalog/marketplace, arbitrary custom code, general editor, broad public UI SPI, cross-product transfer UX | No, defer | Separate owner decisions, threat model, isolation proof, durable migration and product demand |

**Portable Docs correction, source inspected 2026-12-05:** EF #70's
[caller](https://github.com/agent-teams-ai/extension-foundation/blob/e3b66fe0bfc07a037c5912f1670ca1e87f8dcdd7/.github/workflows/docs-protocol.yml)
already selects `docs-protocol-authoring.yml` at
`3f83ff6bed739c35aa730416f31af9031bc81ecb`; its
[profile](https://github.com/agent-teams-ai/extension-foundation/blob/e3b66fe0bfc07a037c5912f1670ca1e87f8dcdd7/architecture/foundation/docs-protocol.yaml)
is `portable-v1`. That pinned source's
[producer verifier](https://github.com/agent-teams-ai/.github/blob/3f83ff6bed739c35aa730416f31af9031bc81ecb/scripts/docs-portable-consumer.ts)
already accepts a complete reviewed profile-producer contract at
`3b9567633362e31834536c43a430389151481e5b`, whose
[Docs manifest](https://github.com/agent-teams-ai/engineering-foundation/blob/3b9567633362e31834536c43a430389151481e5b/packages/docs-protocol/package.json)
is version `0.7.1`. That bounded portable-consumer correction is now delivered:
[#70](https://github.com/agent-teams-ai/extension-foundation/pull/70) merged
before [#75](https://github.com/agent-teams-ai/extension-foundation/pull/75),
whose resulting main is `d1a711d8772c2c7498c1710d7837552ef3fc0975`.
The native lock, frozen installation, Docs Protocol and package checks passed
on the accepted artifact; all four resulting-main workflows passed. LMU then
qualified its exact producer join in
[#34](https://github.com/agent-teams-ai/live-module-updates/pull/34).
Retain the earlier failed run as historical evidence, not as an active gate.
This work did not require or alter the separate managed stable38/V15 reader
transition.

EF #70's package conformance does not replace its portable Docs gate. Central
stable38 branch qualification remains distinct from protected-main managed
reader compatibility. LMU's green native/packed workflows are not accepted
EF producer admission, and GM's M3 diagnostic workflow is not full M3
qualification. Keep these evidence boundaries visible.

### 26.4 Seven adversarial review passes

Before a new shared abstraction, public API, package split or product adapter
is merged, review it through all seven lenses below. Each pass must record:
the claim, concrete source/contract, strongest counterexample, smallest
corrective action, and whether the result is accepted, proposed or unresolved.

1. **Ownership / DDD:** Can two components mutate or authorize the same fact?
   Does a neutral library import product policy? Can the owning product enforce
   the rule without calling a second authority? Reject duplicated ledgers,
   global service locators and product models in foundations.
2. **Dependency direction / Clean Architecture:** Can a lower-level package
   import UI, Electron, provider SDKs, EF/GM/LMU peers or Engineering
   Foundation tooling accidentally? Inspect emitted declarations, package
   exports and packed dependency closure, not just source imports.
3. **Security / trust:** Is immutable artifact identity preserved from
   provenance through the exact executed bytes? Are signature, admission,
   grants and effect-time authorization separate? What happens on revoked
   authority, stale artifact, malformed metadata, compromised publisher and
   unsupported isolation? Never call cooperative in-process code sandboxed.
4. **Runtime / failure semantics:** What happens on crash, timeout, lost
   acknowledgement, duplicate delivery, partial publication, held work,
   stale completion and cleanup failure? Preserve original operation identity;
   unknown is reconciled, not silently retried as a new operation.
5. **Package / application consumers:** Can a clean independent consumer
   install the packed artifact without repository aliases, private paths,
   monorepo hoisting or test-only dependencies? Are Web, Node, Desktop and
   native support claims separately evidenced? Does the app consume rather
   than fork the foundation?
6. **Frontend / usability / accessibility:** Does the headless behavior work
   without a renderer? Does the Host retain layout, navigation, theme,
   localization and a11y? Test actual keyboard/touch, focus, portal disposal,
   mount/unmount, target switching and recovery; do not infer UX from unit
   tests or select one renderer for all platforms.
7. **Operations / governance / evolution:** Is there one PR per repository,
   explicit owner and versioned contract, reproducible provenance, bounded
   rollback, offline/refusal behavior, no secret leakage, exact-head evidence
   and an ordinary protected merge? Can the next release be qualified without
   redoing the entire historical audit?

A pass is not an agent approval. Record independent reviewer findings
separately; do not claim subagent review unless actual delegated reviews were
performed and their outputs are attached.

### 26.5 Explicit exclusions for the foundation phase

Until its owner decision and acceptance criteria exist, do not add:
- a second module graph, loader, lifecycle engine, scheduler, catalog writer,
  permissions database, installation store or recovery framework;
- a universal `PluginContext`, arbitrary service locator or cross-product
  domain model;
- automatic state migration, transparent rollback of committed effects,
  guaranteed 24/7 replacement, or universal hot-update support;
- arbitrary AI-generated JavaScript execution through the current trusted
  Node adapter;
- a mandatory React/Zag/Ark/Radix/native renderer dependency in neutral UI
  packages;
- a public contribution SPI based only on a proposed OD-042/OD-043 document;
- a marketplace, publisher economy or generalized plugin editor as a
  prerequisite for reusable foundation packages.

### 26.6 Required implementation packet for each bounded task

Every implementation PR must identify: (a) owning repository and exact owner
plan/ADR; (b) exact base and head; (c) included and excluded paths/behaviors;
(d) public API and dependency changes, or explicit "none"; (e) predecessor
and successor gates; (f) positive, negative, failure, recovery and packed
consumer tests; (g) platform/trust profile and unsupported cases; (h) LOC
estimate and complexity/reliability/confidence ratings with assumptions;
(i) evidence IDs bound to the exact head; and (j) the next independently
executable task.

Keep one coherent PR per repository. Do not wait on unrelated CI to continue
independent work, but do not call queued, skipped or in-progress checks PASS.
No independent review may be invented; preserve the repository's required
approval and branch protection.

### 26.7 Current checkpoint and next owner proofs — 2026-12-06

The following are delivered bounded proofs. Their exact source identities
prevent a green private fixture from being mistaken for a completed product
journey or transferred silently to a later implementation.

| Owner / accepted change | Immutable resulting main | Executed proof and claim boundary |
|---|---|---|
| EF [#75](https://github.com/agent-teams-ai/extension-foundation/pull/75), after #70 | `d1a711d8772c2c7498c1710d7837552ef3fc0975` | All four resulting-main workflows passed. The Node adapter remains a finite trusted cooperative Linux x64 profile; it does not isolate arbitrary AI-generated code. |
| LMU [#34](https://github.com/agent-teams-ai/live-module-updates/pull/34) and [#36](https://github.com/agent-teams-ai/live-module-updates/pull/36) | `ff06a530902338e3f90806e37df600aee57b3cd9` → `00c016643237934f529f48fa6131a474c155c569` | The accepted producer join and real Page/BrowserWindow close path pass 132 native and 49 packed tests; all three #36 resulting-main workflows passed. Retain the earlier Desktop reopen timeout without inferring its precise cause. The integration remains private TEST evidence. |
| UI Foundation [#7](https://github.com/agent-teams-ai/ui-foundation/pull/7) and SDK navigation [#6](https://github.com/agent-teams-ai/ui-foundation/pull/6) | `1df1b900c6ec8599a1e44e34554b0699df20fce5` → `de92fa0b1570dc43024de2188f5949fe377ed0c4` | The same packed neutral Combobox candidate is consumed by two independently wired Web Hosts: 11 real-browser cases and 12 remounts per Host. All three #6 resulting-main workflows passed. No public SDK or production renderer is admitted. |
| Frontend [#6](https://github.com/agent-teams-ai/agent-teams-frontend/pull/6) | `307040fa7ee57c4256e39e04687cd1607dff5732` | Both resulting-main workflows and the retained browser artifact passed: 17 cases, two independent Web Hosts, target/session isolation, held stale completion, revocation, recovery and a physical fence-removal counterfactual. This is a private client boundary, not an authority provider. |
| Orchestrator [#146](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/146) and [#147](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/147) | `0f59e235c18456cf999cb4232f4b1cd11191eba2` → `054929950b92fa4b97f6762660b6a8a349c8787a` | Fourteen private summary-contract cases exercise the real manifest API. ADR 0121 accepts the three product choices below; all three #147 resulting-main workflows passed. It does not accept ADR 0118/0120, a provider wire contract or a durable activation schema. |

**Accepted product choices:**

1. The read-only summary may consume only `name`, `workspace`,
   `agentProfileVersion`, `runPolicySnapshot`, optional `roleKey`, and
   `createdAt`; input is bounded to 4096 UTF-8 bytes and output to 2048 bytes
   of plain text.
2. The first product profile has one authoritative active Host on Linux x64,
   PostgreSQL reconciliation and no automatic failover. Authorized calls in
   generation A may finish after B is published. An unknown publication
   result closes new ingress until reconciliation against the original
   durable receipt.
3. A human confirms activation, each new executable version and any widening
   of requested effects. Each protected action still checks current authority;
   ordinary sign-in or session assurance alone is not action-bound approval.

These choices are already accepted by the product owner. Do not ask for them
again, infer permission for arbitrary generated code, or treat them as
acceptance of still-proposed implementation contracts.

**Next independently executable work:**

1. Finish GM's accepted construction/parity census and exact retained-archive
   join. Apply the [accepted ADR 0018](https://github.com/agent-teams-ai/get-modular/blob/2b81678c6652dd57d8a1052d9142dd9d74e69ad9/docs/decisions/0018-close-implementation-readiness-rules.md)
   separately to construction, generated `not-claimed`, full runtime and
   release claims; record an actual missing row rather than one blanket M3
   label. Proposed release-custody work must not block an already-satisfied
   construction gate.
2. Complete Orchestrator's real nested-feature source checks (F2), then prove
   the existing manifest use case through two independent installed GM Hosts
   (F3). Continue Resources, Observation and Effect integration (F4–F6), then
   the hard nested 100/500 scale gate (F7). GM's flat 500-feature fixture is
   useful package evidence but does not satisfy Orchestrator F7.
3. Deliver the exact shared-tooling releases and consumer adoption required
   by those gates. An accepted producer release does not silently update
   Orchestrator's pins or accept the proposed production profile in ADR 0118.
4. Qualify the private current-authority binding against the real manifest
   API, including revocation after the read and stale/wrong invocation
   refusal. Close the owning OD-012 provider, action-bound presence and
   freshness contracts, and OD-043 O3/O4 durable schema/CAS/receipt,
   single-owner exclusion and restart/reconciliation contracts before their
   production implementation. Keep one existing authority owner; do not add
   a second grant ledger or infer grants from project membership.
5. Implement the first useful server journey after its applicable common
   foundation, role-materialization (F8) and admission gates are accepted. Join
   actual EF/LMU artifacts (F9) to the Host-owned transaction and test held A/live
   B, revocation, disable, restart and uncertain-publication recovery.
6. Connect the qualified Web target/session boundary to those real Host
   contracts, then prove AI draft → preview → human review/authorization →
   apply. Expand product UI only when that journey identifies a concrete
   missing capability.

Product completion remains open until the joined journey executes against
the actual selected Host and durable state. The delivered fixtures above
remove specific uncertainties; they do not substitute for that evidence.


### 26.8 Seven-pass critique record — 2026-12-05

Seven adversarial passes were applied to this foundation-first change. These
are the author's architecture reviews, not independent GitHub approvals or
delegated subagent reports.

| Pass | Strongest counterexample found | Correction / disposition |
|---|---|---|
| Ownership and DDD | Saying LMU owns publication could accidentally transfer the Host's active-head authority into the shared update library. | Clarified: LMU orchestrates through Host-provided authority; Host owns canonical active-head/CAS state and current grants. |
| Dependency direction | Treating Frontend and UI Foundation as one "library" would let product shell concerns leak into neutral UI packages. | Split P0-E neutral UI package proof from P0-F Frontend product-app/SDK/target-isolation proof. |
| Security and trust | A passing signed-artifact fixture could be misread as a hostile-code sandbox or product grant. | Retained separate provenance, admission, grant and effect-time authorization facts; explicitly deferred arbitrary AI code. |
| Runtime and failure semantics | A green update workflow could hide lost acknowledgement, duplicate attempts, stale completion or unfinished physical cleanup. | Require original operation identity, explicit unknown/reconcile state, retained in-flight work and owner-proven cleanup/recovery. |
| Package and consumer reality | Source-level imports and monorepo tests can pass while packed artifacts leak private paths or dev-only dependencies. | Require exact packed artifact consumption, emitted declaration/export closure and independently wired Hosts. |
| Frontend and accessibility | A headless package can be technically portable yet unusable or unsafe after renderer unmount, focus/portal disposal or target switching. | Keep renderer-specific behavior separately qualified; require actual keyboard/touch, a11y, focus, lifecycle and Host recovery evidence. |
| Operations and governance | The roadmap could mutate Central's active writer or accidentally transfer old CI evidence to a new HEAD. | Preserve Central as owner-controlled; require exact-head evidence, one PR per repo, ordinary protection and explicit independent review. |

**Review record boundary:** the seven passes above record the author's
architecture critiques, not delegated subagent execution or independent human
approval. Record any actual independent technical review separately with its
exact head and findings. The applicable approval route follows the live
repository rules and the organization's
[GitHub plugin merge route](https://github.com/agent-teams-ai/.github/blob/main/GOVERNANCE.md#github-plugin-merge-route);
an existing owner approval bypass is not an independent approval and does not
waive source identity, required checks or unresolved findings.
