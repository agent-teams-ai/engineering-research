---
id: research.studies.headless-plugin-module-architecture-2026-11-30
type: study
status: active
owner: research/maintainers
summary: Thirty source-led research passes on headless modules, multi-framework UI, plugin contracts, trust, lifecycle, supply chain, and team-scale architecture; preserves trade-offs and owner boundaries.
---

# Headless Modules, Plugin Systems and Extension Architecture — 30 Research Passes (2026-11-30)

## Scope, status and evidence discipline

**Status:** source-led research and architecture synthesis, observed 2026-11-30. This is shared research, not an accepted product ADR, released SDK, security certification, competitor benchmark or implementation qualification. Product owners retain decisions and executable evidence.

**Purpose:** design a modular/plugin foundation that can serve a very large, long-lived, multi-team TypeScript system with many independently authored first-party and third-party extensions. The target is not maximum abstraction or the largest plugin feature list. It is high capability with low mandatory complexity: simple modules stay simple; independently installed, isolated, composable and live-updatable plugins gain those properties through explicit profiles.

**Owner-confirmed direction carried forward:**
- Headless architecture is a foundational requirement.
- Business/domain behavior must be independent of UI and framework.
- UI behavior/controllers may be headless and reusable, but must remain optional when a direct view is simpler.
- Plugin UI must be composable into Host-owned extension points.
- Arbitrary custom third-party UI is an architectural target from the beginning, but it must not run with ambient access to the Host.
- A simple authoring path must coexist with advanced profiles.
- Existing decisions for Get Modular (GM), Extension Foundation (EF), Live Module Updates (LMU), product Hosts and Runtime remain with their current owners.

**Evidence classes used below:**
- **Pinned source:** inspected repository source at an exact commit; claims are scoped to that revision.
- **Official documentation/specification:** documents a supported design or contract, but is not independent runtime evidence.
- **Internal research:** previously recorded source inspection or bounded experiments in this repository/product repositories.
- **Inference:** our architectural interpretation, explicitly not an upstream claim.
- **Not established:** behavior requiring a native test, product adoption or matched comparison.

The 30 rounds below are 30 distinct research lenses. They do not mean 30 independent product experiments or 30 completed competitor benchmarks. No competitor was installed or run as part of this study. No new product code, dependency pin, public API, sandbox or release was changed.

## Executive synthesis

The strongest target is a **progressive-complexity extension platform** with separate, composable concerns:

1. A portable capability/domain core, with explicit ports and no mandatory UI, plugin runtime, registry, framework or product dependency.
2. An optional headless interaction controller when the interaction behavior itself is reusable or independently testable.
3. Thin framework adapters and product-owned presentation; React, Vue, Svelte, Solid or another renderer can present the same semantic capability without sharing component instances.
4. Typed, named Host extension points for common contributions such as settings, commands, navigation, panels, dashboard cards, detail tabs, editor surfaces and chat results.
5. A small declarative UI vocabulary for standard and AI-generated surfaces, plus an explicitly separate arbitrary custom-UI profile.
6. Separate trust and execution profiles: trusted in-process, trusted worker process, and genuinely untrusted isolated execution. A worker process, iframe, signature or manifest alone is not a complete sandbox.
7. Artifact identity, provenance, compatibility, installation, grants, activation, generation, effect identity and physical cleanup remain distinct facts.
8. GM owns portable composition facts; EF owns artifact and admission mechanisms; LMU owns the replacement operation; the product Host owns grants, canonical state and routing; Runtime/native owners own actual execution and physical custody.
9. Architecture fitness functions enforce dependency direction and compatibility at the smallest useful boundary. They must not become global serialization or a new central approval bottleneck.
10. Team/repository boundaries follow domain ownership, release/security boundaries and cognitive load. Monorepo and multi-repo are both tools, not ideologies.

**Most important conclusion:** do not build one universal plugin framework that owns business logic, dependency injection, UI rendering, persistence, permissions, process supervision, update coordination and marketplace policy. That creates a second application platform and makes every simple module pay the cost. Build interoperable contracts and adapters at the real seams.

## Existing research to reuse — avoid duplicate audits

This study deliberately extends, rather than recopies, the substantial existing corpus:

- [Composition and Scale Evidence](composition-and-scale-evidence.md) already contains the earlier static-composition, cleanup, OpenClaw, OSGi, LMU custody, scale and bounded-model work, including passes A1–A8 and prior adversarial models. Reuse its exact evidence and limitations.
- [Decade-Scale Architecture Follow Through](decade-scale-architecture-follow-through-2026-11-28.md) already covers costly-to-change contracts, team/repository scale, user data survival, settings and recovery.
- [Modularity and Extension Contracts](../technologies/modularity-and-extension-contracts.md) owns the technology-category record and the existing GM/AutoGPT comparison.
- [Plugin System Research Index](plugin-system-research-index.md) retains the historical EF research corpus and its pinned/unmerged provenance.
- [Headless Plugins and UI — LMU owner document](https://github.com/agent-teams-ai/live-module-updates/blob/cb69b32c26e8fe50b0cd9ac7696cb9e51fe8488c/docs/architecture/headless-plugins-and-ui.md) records the current proposed UI/headless split. [LMU #25](https://github.com/agent-teams-ai/live-module-updates/pull/25) is still a Draft planning/research PR, not an adopted SDK or product qualification.
- The [competitive extension implementation plan](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/plans/competitive-extension-implementation-plan.md) remains the existing cross-owner execution plan. Its A–J work and existing estimates must not be counted again as new work from this study.

This document adds a new, cross-industry synthesis around headless UI, multi-framework composition, arbitrary UI trust boundaries, large-scale API governance and plugin ecosystem operations.

## Target architecture and ownership map

```
                  Product / Application Host
       grants · canonical state · routing · UX · policy
                           |
          typed capability and extension contracts
                           |
        +------------------+--------------------+
        |                  |                    |
   Get Modular       Extension Foundation   Product adapters
   composition       artifact / trust       framework / UI
   facts / plans     / admission             / transport
        |                  |                    |
        +------------------+--------------------+
                           |
                   Live Module Updates
            prepare · switch · reconcile · drain
                           |
           Runtime / native execution owners
        process · browser · desktop · sandbox · cleanup
```

| Owner | Owns | Must not absorb |
|---|---|---|
| Get Modular | Inert module declarations, typed bindings, deterministic composition plans, graph diagnostics and reusable construction/resource mechanisms | Artifact trust, plugin catalog, Host grants, process supervision, UI rendering or a second live-update coordinator |
| Extension Foundation | Artifact format/distribution, verification, provenance, compatibility/admission contracts and installed-package conformance | Product business data, canonical permission decisions, generic process custody or the LMU operation |
| Live Module Updates | One logical replacement operation, affected cohort, prepare/publication/reconciliation, generation and lifetime rules | A second compiler, database, marketplace, global scheduler, Host authority or native process supervisor |
| Product Host | Installation intent, canonical data, current grants, feature placement, active routing, readiness and useful behavior | Duplicate graph compilation, direct registry/file manipulation or plugin-defined privilege |
| Runtime/native executor | Actual process/realm/worker execution, receiver enforcement, resource disposition, stop/reclaim and provider-specific continuation | Product Run/Task ownership or generic plugin marketplace policy |
| UI/framework adapter | Native accessible rendering, styling, framework state binding, mount/unmount and view-owned resources | Business authority, canonical plugin state, artifact trust or direct privileged Host access |

The diagram is a responsibility map, not a new runtime dependency graph. Reuse existing owner contracts; do not introduce a package just because a box appears here.

## Thirty research rounds

### Round 01 — Module, capability, extension and plugin are different things

**Evidence:** GM's public Core compiles inert declarations into deterministic plans; it does not execute factories or own lifecycle. OpenClaw's manifest-first registry and Paperclip's plugin specification distinguish extension contributions, runtime and installable artifacts.

**Useful pattern:** keep an ordinary module as a static library unless it needs independent identity, versioning, admission, installation, permissions or lifecycle. A plugin is a distribution/ownership/deployment choice, not a synonym for every class or package.

**Trade-off:** more boundaries improve independent evolution but introduce contract/version/support cost. A plugin boundary that has no independent release, trust, lifecycle or reuse requirement adds ceremony without a guarantee.

**Anti-pattern:** turn every helper, feature or UI component into an independently installed plugin; this creates a registry and lifecycle problem for ordinary code.

**Transfer:** preserve progressive complexity. One behavior implementation may be consumed as a static module, composed feature or admitted plugin through thin adapters; do not copy business logic between forms.

**Confidence:** 9/10. **Not established:** the optimal plugin granularity for every future product; that is determined by ownership and release needs.

Sources: [Get Modular current contract](https://github.com/agent-teams-ai/get-modular/blob/main/docs/architecture/current-contract.md); [OpenClaw architecture, pinned](https://github.com/openclaw/openclaw/blob/f3d7932f1eb18a64e1614d66d556ab4f7ad73d67/docs/plugins/architecture.md); [Paperclip plugin spec, pinned](https://github.com/paperclipai/paperclip/blob/629281b1e8a4bae014d682a99aa6cd790508414d/doc/plugins/PLUGIN_SPEC.md).

### Round 02 — Headless domain behavior is the primary reuse boundary

**Evidence:** TanStack Table keeps state, processing and API logic in framework-agnostic TypeScript and connects it to multiple renderers through adapters. Our existing portable-document studies already distinguish behavior core, product adapter and UI contribution.

**Useful pattern:** define semantic operations, domain outcomes and narrow ports without React/Vue/DOM/Electron imports. A CLI, agent tool, test Host, server endpoint and UI can consume the same behavior.

**Pros:** portability, deterministic testing, simpler security review, reduced framework churn and reuse without UI. **Cons:** adapters still need work; framework-neutral code can become an abstract lowest-common-denominator if it models UI widgets rather than actual domain concepts.

**Anti-pattern:** put hooks, React context, JSX types, DOM events, browser storage or component-library types in the shared capability contract.

**Transfer:** headless business behavior is mandatory; a separate presentation controller is optional. Keep the API shaped around domain capabilities, not a generic UI framework.

**Confidence:** 9/10. **Not established:** same binary support across browser, Node, Desktop and non-JS hosts; each artifact/runtime needs its own proof.

Sources: [TanStack overview, pinned](https://github.com/TanStack/table/blob/6d48b56fa6391526b9e38214e13b46e90d5e9501/docs/overview.md); [LMU headless architecture](https://github.com/agent-teams-ai/live-module-updates/blob/cb69b32c26e8fe50b0cd9ac7696cb9e51fe8488c/docs/architecture/headless-plugins-and-ui.md).

### Round 03 — Separate reusable interaction logic from business logic

**Evidence:** Zag models complex widget behavior as framework-neutral finite-state machines; Ark UI builds framework-specific bindings on top of Zag. This is useful for comboboxes, dialogs, menus, date pickers and multi-step interactions.

**Useful pattern:** extract a presentation controller when the interaction is shared across multiple renderers, has non-trivial transitions or must be tested without rendering. Keep domain invariants in the capability core and transient interaction state in the controller/view owner.

**Pros:** one interaction model can serve multiple renderers; state transitions can be tested without DOM. **Cons:** a machine adds state vocabulary, events, adapters and lifecycle; some UI is simpler as local framework state.

**Anti-pattern:** create a state machine, global store or controller package for every button and input. That makes the architecture harder than the feature.

**Transfer:** optional controller, not mandatory. Reuse Zag when its semantics fit; do not make Zag a core dependency or a universal plugin protocol.

**Confidence:** 8/10. **Next evidence:** one shared complex interaction implemented in two actual Hosts, comparing controller reuse against duplicated local state.

Sources: [Zag](https://zagjs.com/); [Ark UI architecture](https://ark-ui.com/docs/overview/about); [TanStack headless model](https://tanstack.com/table/latest/docs/overview).

### Round 04 — Headless does not mean accessible automatically

**Evidence:** Radix composition supports composing primitive behavior onto caller-owned elements; React Aria provides accessibility-focused interaction hooks. Both still require correct semantic markup, focus handling and supported composition.

**Useful pattern:** accessibility semantics, keyboard behavior, focus restoration, labels, validation and assistive-technology state belong to the reusable interaction contract where appropriate. The Host owns visual presentation and localization.

**Pros:** fewer repeated accessibility defects and consistent keyboard behavior. **Cons:** custom renderers can discard required props, roles or refs; a headless API cannot force a consumer to render correctly.

**Anti-pattern:** assume a headless controller or ARIA attributes make any custom UI accessible; allow arbitrary markup to silently remove a required confirmation or focus boundary.

**Transfer:** accessibility is a conformance dimension for each renderer. Required controls must fail compatibility checks or have a semantically adequate Host fallback.

**Confidence:** 9/10. **Not established:** accessibility of any future plugin renderer until tested with keyboard, screen readers, zoom, IME and focus transitions.

Sources: [Radix composition](https://www.radix-ui.com/primitives/docs/guides/composition); [React Aria](https://react-aria.adobe.com/); [W3C WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/).

### Round 05 — Framework neutrality is achieved with adapters, not by pretending frameworks are interchangeable

**Evidence:** TanStack provides distinct React, Vue, Solid, Svelte, Angular, Lit and other adapters over one core. Ark UI provides multiple framework bindings on top of Zag. These are explicit adapters, not a magical ability to mount a React component inside Vue.

**Useful pattern:** one semantic contract, one behavior implementation, and thin renderer-specific adapters. A product may start with React and qualify a Vue adapter later without changing domain behavior.

**Pros:** broad consumer choice and less business-logic duplication. **Cons:** every adapter has maintenance, lifecycle and version-compatibility cost; a large adapter matrix can become its own product.

**Anti-pattern:** put React component objects into a public plugin contract or promise arbitrary cross-framework component mounting.

**Transfer:** maintain framework-neutral package contracts; initially qualify only the Host frameworks we actually use plus one independent second renderer. Add adapters only with a real consumer.

**Confidence:** 9/10. **Not established:** parity of every adapter for SSR, hydration, focus, portals and concurrency.

Sources: [TanStack adapters](https://tanstack.com/table/latest/docs/framework); [Ark UI](https://ark-ui.com/docs/overview/about); [Zag](https://zagjs.com/).

### Round 06 — Typed extension points are safer than arbitrary application internals

**Evidence:** Backstage frontend extensions expose named extension points, inputs/outputs and constraints. Paperclip describes slots such as pages, detail tabs, dashboard widgets and sidebars. Both show how the Host can control where contributions attach.

**Useful pattern:** declare semantic slots with stable identity, cardinality, ordering, optional/required status, supported contract revision and capability requirements. The Host decides placement and may refuse a contribution.

**Pros:** predictable composition and discoverable authoring. **Cons:** too many slot types can freeze product UX or force unnatural abstractions; generic slot bags lose meaning and safety.

**Anti-pattern:** let plugins mutate the Host component tree, import arbitrary Host internals or register global hooks without an owned contract.

**Transfer:** product-owned typed extension points; reuse GM for dependency composition where applicable, not as a second UI renderer or per-component graph compiler.

**Confidence:** 8/10. **Next evidence:** a real plugin contributing one setting, one navigation item and one detail panel to independently owned Hosts.

Sources: [Backstage frontend extensions](https://backstage.io/docs/frontend-system/architecture/extensions/); [Paperclip UI model, pinned spec](https://github.com/paperclipai/paperclip/blob/629281b1e8a4bae014d682a99aa6cd790508414d/doc/plugins/PLUGIN_SPEC.md).

### Round 07 — Declarative UI is valuable for AI-generated surfaces, but the vocabulary must be constrained

**Evidence:** A2UI uses a component/function catalog and host-side rendering; MCP Apps uses predeclared UI resources linked to tools. These address the mismatch between model-generated UI and each Host's own renderer.

**Useful pattern:** for standard surfaces, describe intent—form fields, tables, actions, status, progress, chart data, selection—not arbitrary executable expressions. The Host maps approved semantics to native controls and owns permissions.

**Pros:** renderer portability, validation before rendering and safer AI generation. **Cons:** a universal schema can become a second frontend language; unsupported controls and evolving schema versions need explicit negotiation.

**Anti-pattern:** create an organization-wide DSL, expression language and renderer before proving two real consumers. JSON validation is not command authorization.

**Transfer:** start with existing semantic contracts or a small versioned catalog. Evaluate A2UI and json-render as candidates; do not fork a protocol without a missing capability demonstrated by a fixture.

**Confidence:** 8/10. **Not established:** that one catalog covers arbitrary advanced plugin UX.

Sources: [A2UI component catalogs](https://a2ui.org/concepts/components/); [A2UI overview](https://a2ui.org/concepts/overview/); [MCP Apps specification, pinned](https://github.com/modelcontextprotocol/ext-apps/blob/87bcdc8cb626d214917f7485595169d1540db61d/specification/2026-01-26/apps.mdx); [json-render](https://json-render.dev/docs/renderers).

### Round 08 — Arbitrary custom UI is a separate trust profile

**Evidence:** MCP Apps defines sandboxed iframes, predeclared UI resources, a JSON-RPC bridge and restrictive CSP. Paperclip's current plugin specification explicitly says its V1 UI runs as same-origin JavaScript and is trusted; its future isolation discussion is not a current security guarantee.

**Useful pattern:** support arbitrary custom UI from the architecture's beginning, but render untrusted UI in a distinct sandbox/origin or native WebView with no ambient Host DOM, cookies, storage, credentials, Node/Electron APIs or direct privileged IPC. Every message is schema-validated and authorized by the real receiver.

**Pros:** advanced UX without giving the plugin the Host process. **Cons:** IPC, focus, accessibility, clipboard, file access, navigation, asset loading and lifecycle become explicit integration work.

**Anti-pattern:** same-origin plugin scripts with a manifest permission list; assume iframe alone is a complete sandbox; trust the UI to authorize its own action.

**Transfer:** four presentation paths: headless only; Host-rendered semantic UI; trusted native custom UI; isolated arbitrary custom UI. UI trust and backend execution trust are independent axes.

**Confidence:** 9/10 on the boundary, 6/10 on the eventual browser/Desktop enforcement design. **Next evidence:** adversarial iframe/WebView tests for forged messages, revoked grants, CSP escape attempts, navigation, origin confusion and teardown.

Sources: [MCP Apps security model](https://github.com/modelcontextprotocol/ext-apps/blob/87bcdc8cb626d214917f7485595169d1540db61d/specification/2026-01-26/apps.mdx); [Paperclip trust and UI notes, pinned](https://github.com/paperclipai/paperclip/blob/629281b1e8a4bae014d682a99aa6cd790508414d/doc/plugins/PLUGIN_SPEC.md).

### Round 09 — Web Components and Shadow DOM are interoperability tools, not plugin security

**Evidence:** Custom Elements, Shadow DOM and slots are platform primitives for reusable web components and style/DOM encapsulation.

**Useful pattern:** a Web Component can be a useful adapter for embedding a trusted, self-contained widget across React/Vue/Svelte or non-framework pages. Shadow DOM can reduce CSS collisions; custom events and attributes can form a small DOM-level contract.

**Pros:** browser-native interop and fewer framework-specific mount adapters for a bounded widget. **Cons:** custom-element registry is realm-scoped, lifecycle differs from framework lifecycles, SSR/hydration and form/accessibility behavior require care, and cross-shadow ARIA references have limits.

**Anti-pattern:** treat Shadow DOM as isolation from malicious JavaScript or use custom elements as the universal plugin ABI.

**Transfer:** optional adapter for trusted UI or embedded controls. For untrusted custom UI, use an actual security boundary and mediated bridge.

**Confidence:** 9/10. **Not established:** Desktop/WebView portability and secure custom-element execution without native containment.

Sources: [MDN Web Components](https://developer.mozilla.org/en-US/docs/Web/API/Web_components); [Chrome Web Components guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/html/web-components).

### Round 10 — Microfrontends and Module Federation solve deployment/runtime composition, not semantic plugin architecture

**Evidence:** Module Federation supports runtime remotes and dependency sharing, including singleton and required-version strategies. single-spa parcels allow framework-agnostic manually mounted components, while its documentation recommends native framework components when an application uses one framework.

**Useful pattern:** use remote bundles where independent frontend deployment and versioned runtime sharing are real requirements. Explicitly define shared dependency scopes and compatible versions.

**Pros:** independently deployed frontend contributions and lazy remote loading. **Cons:** shared singleton mismatches, duplicate framework copies, runtime network failures, remote code trust and difficult debugging. Sharing a package does not share authority.

**Anti-pattern:** use Module Federation as the public plugin contract, default every module to remote loading, or assume singleton configuration guarantees compatible React contexts.

**Transfer:** keep the plugin/capability contract separate from asset delivery. Module Federation remains an optional trusted UI delivery adapter after compatibility and security qualification.

**Confidence:** 8/10. **Not established:** whether remote UI deployment is needed by our first products.

Sources: [Module Federation shared dependencies](https://module-federation.io/configure/shared); [Module Federation runtime API](https://module-federation.io/guide/runtime/runtime-api); [single-spa parcels](https://single-spa.js.org/docs/parcels-overview/).

### Round 11 — Manifest-first discovery and lazy activation reduce startup cost and side effects

**Evidence:** OpenClaw's current architecture separates metadata/manifest discovery from plugin runtime registration, caches immutable metadata snapshots, keeps execution modules lazy and publishes a complete registry generation. It can preserve unchanged plugin instances when another plugin changes.

**Useful pattern:** discover inert metadata first; validate identity, schema, compatibility and requested capabilities without importing candidate code. Build one immutable Host registry snapshot, then activate only selected plugins on demand.

**Pros:** fast startup, predictable diagnostics and no accidental plugin execution during inspection. **Cons:** metadata can be stale; native trusted capability discovery may still need code; a cache needs precise invalidation and provenance.

**Anti-pattern:** scan folders and execute every plugin at startup; rebuild discovery independently in every consumer; let workspace path precedence silently shadow a trusted install.

**Transfer:** one manifest/index owner per Host snapshot, explicit source precedence, diagnostics and lazy activation. Preserve OpenClaw's strengths without copying its product-specific global registry.

**Confidence:** 9/10 for the documented design; no OpenClaw runtime execution was performed in this study.

Sources: [OpenClaw architecture, pinned](https://github.com/openclaw/openclaw/blob/f3d7932f1eb18a64e1614d66d556ab4f7ad73d67/docs/plugins/architecture.md); [OpenClaw plugin architecture](https://docs.openclaw.ai/plugins/architecture).

### Round 12 — Lifecycle must be explicit and unloading must be allowed to refuse

**Evidence:** VS Code has local, web and remote Extension Hosts. IntelliJ documents restrictions for dynamic plugins, cleanup via disposers and restart fallback when a plugin cannot unload safely.

**Useful pattern:** separate discovered, verified, installed, enabled, admitted, starting, ready, active, draining, retired, failed and disabled states. Cleanup owners must be explicit. Restart is a legitimate compatibility fallback for native libraries or retained platform objects.

**Pros:** truthful operator UX and safer retirement. **Cons:** more states and transition tests; dynamic update is not universally possible.

**Anti-pattern:** a single boolean “loaded”; report uninstall complete when native resources or admitted calls still exist; force unload an object graph that cannot be safely reclaimed.

**Transfer:** keep logical retirement distinct from physical release; surface blockers and a supported restart path. No universal promise that every plugin hot reloads.

**Confidence:** 9/10.

Sources: [VS Code Extension Host](https://code.visualstudio.com/api/advanced-topics/extension-host); [JetBrains dynamic plugins](https://plugins.jetbrains.com/docs/intellij/dynamic-plugins.html).

### Round 13 — Trust tiers and capability grants are separate from installation

**Evidence:** Paperclip separates plugin installation/readiness from the grants that expose tools to agents. Its spec requires host-side capability enforcement; OpenClaw distinguishes bundled/native trust and source warnings. Deno demonstrates scoped permissions and warns that broad subprocess/FFI permissions undermine its sandbox.

**Useful pattern:** define trust tier, requested capabilities, approved grants, installation identity, current grant revision and receiver enforcement separately. Installing or enabling must not silently grant access. Revocation is checked where the effect is actually performed.

**Pros:** least authority and auditable decisions. **Cons:** grant UX and compatibility negotiation need work; capability lists can become too broad or stale.

**Anti-pattern:** a manifest grants its own permissions; UI visibility is treated as authority; one global “trusted plugin” flag bypasses per-capability checks.

**Transfer:** Host owns grants and policy; EF verifies identity/provenance; Runtime/native receivers enforce current authority. UI, worker and backend may have different grants.

**Confidence:** 9/10.

Sources: [Paperclip runtime model](https://github.com/paperclipai/paperclip/blob/629281b1e8a4bae014d682a99aa6cd790508414d/doc/plugins/PLUGIN_SPEC.md); [Deno permissions](https://docs.deno.com/runtime/reference/permissions/); [Deno security](https://docs.deno.com/runtime/fundamentals/security/).

### Round 14 — Worker processes improve fault isolation but are not automatically hostile-code sandboxes

**Evidence:** Paperclip specifies one Node worker per installed third-party plugin, with JSON-RPC over stdio, host-side process supervision and bounded activation retries/shutdown. This is a useful isolation and operational boundary.

**Pros:** process crashes are contained, logs/resources are easier to attribute, language/runtime can differ. **Cons:** IPC latency, serialization, process count, memory overhead, startup cost and deployment complexity.

**Critical limit:** a child process running under the same OS identity with the same filesystem, network, environment and credentials can still be highly privileged. Deno also documents that subprocess permission can invalidate a permission sandbox.

**Anti-pattern:** claim “sandboxed” because a plugin has a PID or uses RPC.

**Transfer:** process workers are a trusted/fault-isolation profile. Untrusted execution needs OS/container/microVM/WASI enforcement, resource budgets and receiver-side capability mediation.

**Confidence:** 9/10.

Sources: [Paperclip worker model](https://github.com/paperclipai/paperclip/blob/629281b1e8a4bae014d682a99aa6cd790508414d/doc/plugins/PLUGIN_SPEC.md); [Deno subprocess permission warning](https://docs.deno.com/runtime/reference/permissions/).

### Round 15 — WebAssembly/WASI is a strong restricted plugin profile, not a universal Node replacement

**Evidence:** Wasmtime's security model describes WASI filesystem access through capabilities so a component receives only explicitly supplied directories. The Component Model/WIT provides language-neutral interface definitions.

**Useful pattern:** consider WASM for portable pure computation, deterministic transforms, constrained parsers and plugins that can live behind a narrow capability ABI.

**Pros:** explicit imports, memory isolation model, language diversity and portability. **Cons:** host function design is security-critical; ABI and runtime limits matter; arbitrary Node packages, native addons, subprocesses and broad filesystem/network behavior do not translate automatically.

**Anti-pattern:** claim arbitrary TypeScript/Node compatibility because the plugin can be compiled to WASM; give broad host imports that recreate ambient authority.

**Transfer:** keep WASM optional and profile-specific. It complements isolated process execution; it does not replace it for every plugin.

**Confidence:** 8/10. **Next evidence:** one real plugin with the required ABI, resource limits, host-call authorization and cross-runtime conformance.

Sources: [Wasmtime security](https://docs.wasmtime.dev/security.html); [WIT component model](https://component-model.bytecodealliance.org/design/wit.html); [Extism concepts](https://extism.org/docs/concepts/).

### Round 16 — Supply-chain trust needs more than a signature

**Evidence:** SLSA describes provenance guarantees about how an artifact was built; Sigstore binds signing to an identity and transparency log; TUF addresses arbitrary software installation, rollback, freeze and metadata attacks.

**Useful pattern:** verify immutable artifact digest, publisher identity, build provenance, package dependency closure, policy, supported runtime and revocation state before execution. Keep artifact signature, publisher trust, package compatibility and runtime permission separate.

**Pros:** reproducible identity and auditable distribution. **Cons:** provenance collection and key/identity policy are operationally expensive; a signed malicious artifact remains malicious.

**Anti-pattern:** trust any valid signature; use mutable latest tags; allow downgrade or stale metadata indefinitely; confuse npm provenance with Host authorization.

**Transfer:** reuse EF's OCI/Cosign/GHCR direction and existing source-bound admission. Consider TUF-style freshness/rollback protection at the actual update metadata boundary; do not build another registry or signer.

**Confidence:** 9/10.

Sources: [SLSA v1.2](https://slsa.dev/spec/v1.2/); [SLSA provenance](https://slsa.dev/spec/v1.2/build-provenance); [Sigstore Cosign](https://docs.sigstore.dev/cosign/signing/overview/); [TUF security](https://theupdateframework.io/docs/security/).

### Round 17 — Dependency closure and runtime sharing must be explicit

**Evidence:** Module Federation supports dependency sharing and singleton scopes but warns that subpath imports can accidentally load duplicate React/React DOM instances. Peer dependencies and build closure are separate from the package's source API.

**Useful pattern:** record the exact artifact and dependency closure; specify which dependencies are Host-provided peers, plugin-bundled private dependencies or shared runtime contracts. A framework singleton is a renderer integration choice, not a global policy for every library.

**Pros:** smaller downloads and fewer duplicate runtime contexts where sharing is safe. **Cons:** shared dependencies couple upgrade schedules and can cause runtime incompatibility; private bundles increase memory.

**Anti-pattern:** singleton every package, bundle a second React copy into the same renderer, or let plugins import Host internals through undeclared transitive paths.

**Transfer:** define a small Host shared-runtime contract with exact compatibility rules. Keep domain cores independent; isolate incompatible plugin dependencies in a separate realm/process.

**Confidence:** 8/10. **Next evidence:** inspect actual packed bundles and runtime dependency graphs for the chosen Host, not just package.json.

Sources: [Module Federation shared dependencies](https://module-federation.io/configure/shared); [TanStack framework adapters](https://tanstack.com/table/latest/docs/framework).

### Round 18 — API version alone is not enough; combine semantic versioning and capability negotiation

**Evidence:** Buf checks schema breaking changes against an explicit baseline. Pact supports consumer-driven compatibility verification and expand/contract rollout. Plugin capability negotiation proposals address optional behaviors that do not warrant a single all-or-nothing API version.

**Useful pattern:** each contribution declares a stable semantic contract and revision, required/optional capabilities, and compatibility constraints. A Host advertises supported features; a plugin must fail closed before effects when a required capability is absent.

**Pros:** incremental evolution and mixed-version support. **Cons:** too many feature flags can produce an untestable matrix; capability names can drift or become undocumented permanent obligations.

**Anti-pattern:** rely only on SemVer major; infer behavior from method existence; silently ignore unknown required fields; negotiate permissions as if they were mere compatibility features.

**Transfer:** use contract revisions plus explicit capability sets, with Pact-like consumer/provider tests and pinned artifact metadata. Keep authorization negotiation separate.

**Confidence:** 9/10.

Sources: [Buf breaking changes](https://buf.build/docs/breaking/); [Pact specification](https://docs.pact.io/getting_started/specification); [Pact plugin capability negotiation](https://docs.pact.io/implementation_guides/pact_plugins/docs/proposals/proposal_005_plugin_capability_negotiation_and_versioning).

### Round 19 — DDD boundaries should follow ownership and change, not technical layers alone

**Evidence:** DDD bounded-context guidance warns against letting organizational charts or technology choices define domain boundaries. Team boundaries and software boundaries influence one another.

**Useful pattern:** a plugin owns a cohesive capability and its semantic contract; a product Host owns product policy and canonical data. Cross-plugin collaboration happens through explicit capabilities/events, not shared internal classes or database tables.

**Pros:** clear ownership and independent evolution. **Cons:** too-small contexts create chatty dependencies; too-large contexts create a team that owns unrelated concerns.

**Anti-pattern:** split every table/service into a plugin; make all plugins write a shared database schema; create a generic “common” domain that becomes everyone's dependency.

**Transfer:** choose boundaries from business cohesion, data ownership, release independence and team ownership. Static modules can remain within one bounded context.

**Confidence:** 9/10.

Sources: [Microsoft DDD domain analysis](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis); [Team Topologies key concepts](https://teamtopologies.com/key-concepts).

### Round 20 — Plugin data ownership and uninstall semantics must be explicit

**Evidence:** Paperclip scopes plugin migrations to plugin namespaces and distinguishes disable, uninstall, archived connections, grant revocation and credential deletion. This is a useful operational distinction, not a universal storage design.

**Useful pattern:** define plugin-owned state namespace, schema revision, export/backup, retention, migration and deletion authority. A plugin's data must not silently own or delete product-canonical records.

**Pros:** safer upgrades, uninstall and recovery. **Cons:** plugin data migration and backup can outlive plugin code; version skew between stored data and plugin implementation must be managed.

**Anti-pattern:** drop plugin tables on uninstall by default; let plugin SQL mutate another bounded context; use an arbitrary migration callback with unrestricted Host credentials.

**Transfer:** Host controls storage namespaces and migration admission; plugin declares migration needs; incompatible state uses explicit expand/contract or controlled restart. Data deletion is a separate user-authorized operation.

**Confidence:** 8/10. **Not established:** a universal migration engine is needed; prefer existing product-owned storage contracts.

Sources: [Paperclip plugin spec](https://github.com/paperclipai/paperclip/blob/629281b1e8a4bae014d682a99aa6cd790508414d/doc/plugins/PLUGIN_SPEC.md); [Pact expand/contract](https://docs.pact.io/faq).

### Round 21 — Live updates require generation-aware binding, not just module replacement

**Evidence:** OSGi retains old bundle revisions while they remain in use; OpenClaw preserves unchanged plugin instances and their original registrations across unrelated reloads; IntelliJ documents that some plugins must restart rather than unload dynamically.

**Useful pattern:** pin every admitted call to exact plugin artifact, capability revision, dependency binding, generation and original owner. New calls use the newly published generation; admitted work retains its compatible generation until safe retirement.

**Pros:** reduces blast radius and prevents old callbacks from executing against new contracts. **Cons:** old generations retain memory and native resources; a long-lived call may delay cleanup.

**Anti-pattern:** mutate one global plugin object in place; unload an old generation based on a timer; assume ESM cache deletion proves physical release.

**Transfer:** continue LMU's generation/receipt/cleanup ownership. Bound overlap and refuse/defer an update when resource budgets are exhausted; do not globally block unrelated updates.

**Confidence:** 9/10. **Reuse:** prior composition-and-scale study and LMU evidence; no new reload experiment in this study.

Sources: [OSGi Core R8 Wiring](https://docs.osgi.org/specification/osgi.core/8.0.0/framework.wiring.html); [OpenClaw architecture, pinned](https://github.com/openclaw/openclaw/blob/f3d7932f1eb18a64e1614d66d556ab4f7ad73d67/docs/plugins/architecture.md); [JetBrains dynamic plugins](https://plugins.jetbrains.com/docs/intellij/dynamic-plugins.html).

### Round 22 — Async calls, streams and cancellation have separate lifetimes

**Evidence:** OpenClaw and Paperclip both document bounded worker/lifecycle behavior; Deno/Wasmtime demonstrate that runtime permissions and process lifetime are explicit. Our existing LMU research already covers stream custody, backpressure, borrowed resources and cleanup.

**Useful pattern:** distinguish the view lifetime, plugin generation lifetime, admitted invocation, stream, external effect and physical worker. Cancellation is a request; only the owning executor can confirm actual stop. Backpressure and finite budgets are part of the contract.

**Pros:** prevents resource leaks and false “cancelled” status. **Cons:** more explicit receipts and lifecycle states; not every provider can interrupt a call.

**Anti-pattern:** equate UI unmount with operation cancellation; close a borrowed shared resource; retry an unknown external effect under a new ID.

**Transfer:** reuse LMU and Runtime owners' current invocation/receipt contracts. The UI adapter only releases view-owned subscriptions; the Host retains canonical operation identity.

**Confidence:** 9/10. Existing internal studies carry the deeper executed evidence; this pass does not claim new execution.

Sources: [LMU composition and scale evidence](composition-and-scale-evidence.md); [Wasmtime async embedding](https://docs.wasmtime.dev/api/wasmtime/trait.Linker.html); [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/).

### Round 23 — Update publication needs a visibility barrier and honest recovery

**Evidence:** OpenClaw documents preparing a candidate registry, publishing it only when the generation is ready, preserving unchanged instances and recovering from failed replacement. TUF separately highlights rollback/freeze threats for update metadata.

**Useful pattern:** validate candidate, prepare resources, check current grants/compatibility, establish the authoritative expected revision, publish one new generation, then drain/retire old resources. Recovery records the original attempt and distinguishes pre-publication failure from committed publication and cleanup debt.

**Pros:** clear linearization and honest rollback. **Cons:** a prepare phase can hold resources; rollback after external effects is not a mathematical inverse.

**Anti-pattern:** overwrite current registry incrementally; claim rollback before verifying effects; repeat an unknown side effect; treat a successful file restore as proof the old process is safe.

**Transfer:** use existing LMU operation and Host-owned state; preserve old content only while it remains authorized and supported. Separate content rollback from authority rollback.

**Confidence:** 9/10. Existing internal evidence is stronger than this source-only summary.

Sources: [OpenClaw architecture](https://github.com/openclaw/openclaw/blob/f3d7932f1eb18a64e1614d66d556ab4f7ad73d67/docs/plugins/architecture.md); [TUF security](https://theupdateframework.io/docs/security/); [LMU first-operation plan](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/plans/first-operation-implementation-plan.md).

### Round 24 — Affected-set composition should be smaller than the whole application

**Evidence:** GM already compiles deterministic dependency graphs and immutable plans. Existing LMU research identifies the smallest coherent replacement cohort and distinguishes dependency closure from shared mutable/resource ownership.

**Useful pattern:** compute the affected dependency/contract/resource cohort for the proposed change. Preserve unrelated plugin instances and work. Expand the cohort only where shared state, exclusive resources or atomic invariants require it.

**Pros:** lower disruption and faster updates. **Cons:** incorrect graph facts can under-select affected consumers; hidden dynamic dependencies and shared resources need explicit declaration or refusal.

**Anti-pattern:** build a second dependency compiler inside EF/LMU/UI; use global reload as the easy fallback; recompile the entire app graph on every UI render.

**Transfer:** GM remains the composition fact owner; LMU asks for the affected cohort through accepted contracts; EF verifies artifacts and compatibility. Product Host retains authorization and actual routing.

**Confidence:** 9/10. **Next evidence:** reuse current composed reference and add one adversarial undeclared/ambiguous binding refusal, only if uncovered by existing tests.

Sources: [Get Modular current contract](https://github.com/agent-teams-ai/get-modular/blob/main/docs/architecture/current-contract.md); [composition and scale evidence](composition-and-scale-evidence.md); [LMU headless architecture](https://github.com/agent-teams-ai/live-module-updates/blob/cb69b32c26e8fe50b0cd9ac7696cb9e51fe8488c/docs/architecture/headless-plugins-and-ui.md).

### Round 25 — Observability must follow ownership and avoid cardinality explosions

**Evidence:** OpenTelemetry provides standard traces, metrics and context propagation across process boundaries. Plugin systems need per-plugin health, activation, update, RPC and cleanup visibility.

**Useful pattern:** emit bounded lifecycle spans for discovery, verification, admission, activation, useful calls, update preparation, publication, drain and physical cleanup. Use stable low-cardinality dimensions for plugin type/profile and put exact installation/generation/attempt IDs in traces/logs where permitted.

**Pros:** faster diagnosis and comparison of lifecycle cost. **Cons:** telemetry itself consumes CPU/storage and can leak secrets or high-cardinality data.

**Anti-pattern:** put user IDs, resource paths, prompt text or arbitrary plugin labels into metric dimensions; let a plugin forge Host audit events.

**Transfer:** use existing OpenTelemetry owners and schemas; Host/native receiver emits authoritative events, plugin output is untrusted input. Sampling must not erase security/audit receipts.

**Confidence:** 8/10. **Not established:** overhead or useful cardinality limits until measured on the selected Host.

Sources: [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/); [OpenTelemetry semantic conventions](https://opentelemetry.io/docs/specs/semconv/).

### Round 26 — Team topology and software boundaries must evolve together

**Evidence:** Team Topologies identifies stream-aligned, platform, enabling and complicated-subsystem teams, with collaboration, X-as-a-Service and facilitation as interaction modes. DDD warns that passive Conway's Law can make system boundaries mirror org charts unintentionally.

**Useful pattern:** each module/plugin contract has one long-term owning team, support route, compatibility policy and operational responsibility. Platform teams provide a self-service golden path; enabling teams help product teams adopt it without owning every feature forever.

**Pros:** independent delivery and clear support. **Cons:** a shared platform can become a central bottleneck; permanent collaboration between teams often indicates an unclear boundary.

**Anti-pattern:** every plugin PR requires a central architecture team; one team owns all runtime and all UI contributions; ownership is assigned by folder without runtime/support accountability.

**Transfer:** use team boundaries as evidence for API boundaries, not as the only determinant. Make platform support X-as-a-Service by default, with time-bounded collaboration for discovery.

**Confidence:** 8/10; this is an organizational model, not a measured prediction for our team structure.

Sources: [Team Topologies key concepts](https://teamtopologies.com/key-concepts); [Team interaction modelling](https://teamtopologies.com/key-concepts-content/team-interaction-modeling-with-team-topologies); [DDD domain analysis](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis).

### Round 27 — Tens of millions of lines do not imply one mandatory monorepo

**Evidence:** Google's monorepo research reports strong discoverability and easier coordinated API migration; its multi-repo case study also reports toolchain flexibility, access-control and stability benefits. Nx and Bazel provide project graphs, boundaries, affected execution and caching, but those tools do not choose domain boundaries.

**Useful pattern:** use a hybrid topology. Keep repositories where teams need independent security, release cadence or ownership; use monorepos within domains where atomic refactoring and shared toolchains materially help. Provide a reliable cross-repo artifact/contract catalog and reproducible consumer qualification.

**Pros:** monorepo improves discoverability and mass refactors; multi-repo improves autonomy and access isolation. **Cons:** monorepo requires strong build/test tooling and code ownership; multi-repo adds version skew and integration cost.

**Anti-pattern:** migrate everything to one repo because the codebase is large; or split every package into a repo and rely on humans to coordinate versions.

**Transfer:** retain the current domain-oriented repositories. Improve graph visibility, CODEOWNERS, API compatibility and pinned packages before any topology migration.

**Confidence:** 9/10 on the trade-off; 7/10 on our eventual optimal repo topology pending team/toolchain measurements.

Sources: [Google monorepo paper](https://research.google/pubs/why-google-stores-billions-of-lines-of-code-in-a-single-repository/); [Google monorepo vs multi-repo case study](https://storage.googleapis.com/gweb-research2023-media/pubtools/4479.pdf); [Nx TypeScript](https://nx.dev/docs/technologies/typescript/introduction); [Nx module boundaries](https://nx.dev/docs/features/enforce-module-boundaries); [Bazel remote caching](https://bazel.build/remote/caching).

### Round 28 — Architecture rules should be executable, scoped fitness functions

**Evidence:** Nx uses tags and dependency constraints to prevent forbidden project imports; ArchUnit describes deriving dependency graphs from source and evaluating explicit architecture rules. This is more useful than diagrams alone.

**Useful pattern:** automate only rules with a clear invariant and a failing counterexample: forbidden dependency direction, cycles, package export leaks, unapproved framework imports, owner boundaries, API compatibility and artifact-size budgets.

**Pros:** architecture does not silently decay; AI agents receive actionable violations. **Cons:** rules can be stale, noisy or too broad; allowlists can become permanent bypasses.

**Anti-pattern:** a giant global policy that blocks independent changes; one exception process for every local difference; line-count limits as a substitute for cohesion.

**Transfer:** use existing engineering-foundation/Nx/TypeScript checks at package boundaries. Every guard needs an owner, a specific invariant, a clear error and an escape/review path for legitimate evolution.

**Confidence:** 9/10.

Sources: [Nx enforce module boundaries](https://nx.dev/docs/features/enforce-module-boundaries); [ArchUnit model](https://www.archunit.net/how-archunit-works/); [Bazel](https://bazel.build/).

### Round 29 — A plugin ecosystem is a maintained supply chain and support promise

**Evidence:** OpenClaw surfaces plugin diagnostics, compatibility warnings and inspection commands; Paperclip describes a plugin catalog, capabilities and UI slots; SLSA/TUF/Sigstore establish provenance and update integrity mechanisms.

**Useful pattern:** every distributed plugin should expose publisher identity, immutable artifact, supported Host/contract versions, requested capabilities, data ownership, permissions, dependency closure, license, support/maintenance status, security contact, release channel and deprecation policy.

**Pros:** discoverability, safe upgrades and clear accountability. **Cons:** curation and vulnerability response cost; catalog metadata can become stale.

**Anti-pattern:** use stars/downloads as trust; allow self-declared permissions to become grants; treat unmaintained plugins as supported; create a new marketplace backend before there is a product need.

**Transfer:** use the existing catalog/identity/EF owners and a minimal signed manifest. The Host can install private/local plugins without requiring public marketplace availability.

**Confidence:** 8/10. **Not established:** the exact marketplace workflow or support SLA; this remains a product/platform decision.

Sources: [OpenClaw plugin architecture](https://github.com/openclaw/openclaw/blob/f3d7932f1eb18a64e1614d66d556ab4f7ad73d67/docs/plugins/architecture.md); [Paperclip plugin spec](https://github.com/paperclipai/paperclip/blob/629281b1e8a4bae014d682a99aa6cd790508414d/doc/plugins/PLUGIN_SPEC.md); [SLSA](https://slsa.dev/spec/v1.2/); [TUF](https://theupdateframework.io/docs/security/).

### Round 30 — Developer experience and conformance are the competitive multiplier

**Evidence:** TanStack provides framework-specific adapters and agent-facing skills; OpenClaw provides manifest diagnostics/doctor; Paperclip provides plugin init/install workflows and schema-generated configuration; Backstage provides explicit extension composition. Our research methodology already requires independent consumer Hosts and evidence separation.

**Useful pattern:** one minimal author journey: initialize plugin, declare identity/capabilities/compatibility, implement a headless operation, optionally add standard UI, run local contract/manifest checks, package, inspect provenance, install into a disposable Host, exercise a negative case and produce an actionable report. Advanced profiles are opt-in.

**Pros:** AI and human developers can contribute without memorizing internal architecture; conformance catches drift before publication. **Cons:** scaffolding can hide too much; tests may only test the SDK against itself; a huge compatibility matrix can slow all contributors.

**Anti-pattern:** mandatory inheritance framework, 20-file plugin template, hidden code generation, plugin code used as its own oracle, or every contributor waiting on a full organization-wide CI workflow.

**Transfer:** ship a tiny authoring path and a stable conformance kit. Independent Host fixtures, real packed artifacts and receiver-side negative tests remain mandatory for the claims they qualify. Use targeted checks on changed dependency closure, then scheduled broad integration/soak work.

**Confidence:** 9/10. **Next evidence:** measure a human and AI agent authoring the same useful plugin from a clean checkout; record steps, LOC, errors, tokens/context and time.

Sources: [TanStack agent skills and adapters](https://tanstack.com/table/latest/docs/overview); [OpenClaw diagnostics](https://docs.openclaw.ai/plugins/architecture); [Paperclip authoring guide](https://github.com/paperclipai/paperclip/blob/629281b1e8a4bae014d682a99aa6cd790508414d/doc/plugins/PLUGIN_AUTHORING_GUIDE.md); [Backstage extensions](https://backstage.io/docs/frontend-system/architecture/extensions/).

## Consolidated anti-pattern register

These are design risks, not claims that every named competitor currently has every defect. Reuse the specific source and scope in the relevant round.

| Anti-pattern | Why it fails at large scale | Safer alternative |
|---|---|---|
| Plugin means every module | Every helper pays discovery, compatibility and lifecycle costs | Static module by default; plugin only for independent install/trust/release/lifecycle |
| Business logic imports a UI framework | Framework migration becomes domain migration | Headless capability core and optional adapters |
| Mandatory controller/state machine for all UI | Adds abstractions to simple features | Extract controllers only for shared/complex interaction |
| One universal UI DSL | Becomes a second frontend language and renderer to maintain | Small versioned semantic catalog plus custom UI profile |
| Arbitrary same-origin plugin JavaScript | UI can reach Host APIs outside declared bridge | Isolated origin/WebView, restrictive CSP and mediated receiver |
| Shadow DOM is treated as sandbox | It scopes DOM/styles, not process or authority | Use actual security isolation |
| Worker PID is treated as hostile-code containment | Same OS credentials and network can remain accessible | Native sandbox, capability policy and adversarial tests |
| WASM is treated as general Node compatibility | Host ABI and missing APIs create hidden restrictions | Explicit WASI/WIT profile with clear unsupported features |
| Discovery executes plugin code | Side effects, startup cost and unsafe inspection | Inert manifest discovery and lazy activation |
| Manifest grants its own permissions | Untrusted metadata becomes authority | Host-owned grants and receiver checks |
| Plugin uses global service locator | Hidden dependencies and unbounded privilege | Typed narrow capability contracts |
| One global plugin event bus | Implicit coupling, event storms and unclear ownership | Explicit typed events scoped to owner/domain |
| Plugins share direct database tables | Schema and lifecycle changes cross ownership boundaries | Owned APIs, namespaced plugin data and explicit migration |
| Install/uninstall conflates data deletion | Recovery/history can be destroyed unexpectedly | Separate disable, stop, uninstall, archive and delete-data operations |
| Global reload for one plugin | Unrelated work and instances are disrupted | Smallest coherent affected cohort |
| Unbounded old generations | Memory, native handles and stale authority accumulate | Bounded overlap, drain, refusal/defer at budget |
| Rollback blindly replays effects | Duplicate external actions | Original effect receipts and reconciliation |
| API version only | Optional capabilities and real incompatibilities are hidden | Contract revision + capability negotiation + conformance |
| Every dependency is a singleton | Version coupling and runtime conflicts | Explicit share scopes and private dependency closure |
| Module Federation is the plugin security model | Remote loading does not grant trust or isolate execution | Separate delivery, compatibility and enforcement contracts |
| All code must be one monorepo | Access control/toolchain autonomy can suffer | Hybrid topology based on ownership and change locality |
| Every package must be its own repository | Cross-package versioning and refactoring become expensive | Domain monorepos plus independent release boundaries |
| Microservice per module | Network, deployment and observability tax exceeds benefit | Modular monolith/process boundary only when failure/security/scale demands it |
| Global policy serializes independent work | Long unrelated migrations block teams and agents | Conflict-scoped validation and conditional writes |
| Central platform owns every exception | Review queues become an architecture bottleneck | Self-service conformance and clear owner-local policy |
| Huge generated scaffolds | AI and humans must understand ceremony before value | Minimal default; progressive advanced profiles |
| Test SDK against itself only | Shared implementation and oracle can share the same defect | Independent consumer Host and oracle |
| File-length rule as architecture | Splits coherent logic or rewards moving code | Enforce dependency direction, cohesion and ownership; use size only as a review signal |

## Recommended target profiles

UI presentation and backend execution are separate axes. A plugin may have headless behavior plus isolated UI while its backend runs in a trusted process; do not collapse these into one trust label.

### Presentation profiles

| Profile | Contract | Intended use | Default |
|---|---|---|---|
| P0 — Headless only | Capability operations, typed inputs/outputs and events | CLI, agents, automation, server-side and background features | Always available |
| P1 — Host-rendered semantic UI | Versioned declarative contribution from an approved catalog | Settings, forms, actions, lists, status, dashboards and standard widgets | Preferred UI path |
| P2 — Trusted native custom UI | Host-framework adapter and named slot export | First-party or explicitly trusted advanced UI | Allowed, optional |
| P3 — Isolated arbitrary custom UI | Sandboxed HTML/JS resource, CSP and versioned message bridge | Third-party UI requiring its own framework/markup | Required architectural target; native qualification required before production trust claim |

### Execution profiles

| Profile | Boundary | Guarantee and limit |
|---|---|---|
| E0 — Static module | Normal package import | No independent plugin lifecycle or sandbox claim |
| E1 — Trusted in-process plugin | Host process, explicit API and admission | Fast and simple; a bug or malicious trusted plugin can affect the process |
| E2 — Trusted worker | Separate process/realm and typed RPC | Fault/resource boundary; not automatically hostile-code containment |
| E3 — Untrusted isolated worker | OS/container/microVM/WASI boundary with mediated capabilities | Stronger containment for the exact qualified profile; unsupported APIs must be explicit |

### Required lifecycle vocabulary

Use separate facts for: discovered, verified, installed, enabled, admitted, starting, ready, active, draining, retired, disabled, failed, cleanup-pending and physically-released. Not every UI needs to show every state, but the internal contracts must not collapse them into one “loaded” flag.

## Proposed architecture decisions and estimates

Scores: **R** = achievable reliability within the selected profile; **U** = confidence in the estimate/recommendation; **C** = engineering complexity (10 is highest). LOC are rough incremental handwritten production / test lines, not a promise or additive budget. Existing GM/EF/LMU work and the current A–J plan may already cover parts; count only demonstrated gaps.

| Decision | Recommended direction | R/U/C | Indicative P/T LOC | Main trade-off |
|---|---|---:|---:|---|
| Domain core | Framework-neutral capability contracts and ports | 9/9/3 | 100–250 / 150–400 | Slight adapter work for strong reuse |
| UI controller | Optional; use Zag when interaction semantics fit | 9/8/4 | 100–300 / 200–500 | Avoids duplicate logic without forcing machines everywhere |
| Framework strategy | Thin adapters; qualify primary Host + one second renderer | 9/8/5 | 250–700 / 400–900 | Multi-framework maintenance limited to actual consumers |
| Standard UI | Small typed Host-rendered contribution catalog | 9/8/5 | 250–600 / 400–900 | Less expressive than arbitrary custom UI |
| Custom UI | Isolated iframe/WebView + narrow versioned bridge for untrusted UI | 8/6/8 | 500–1,200 / 800–1,600 | Stronger boundary, significant native security work |
| Runtime trust | E1/E2/E3 profiles, not one universal runtime | 9/8/7 | 400–1,000 / 700–1,500 | More explicit profile qualification |
| Compatibility | Contract revisions + capability negotiation + consumer tests | 9/8/5 | 250–650 / 500–1,000 | Version matrix and conformance upkeep |
| Lifecycle | Existing LMU with bounded generations and owner-specific receipts | 9/8/6 | Only uncovered owner gaps | Reuse current operation; no second coordinator |
| Ecosystem | Signed manifest, publisher/support metadata and capability review | 9/7/5 | 250–700 / 400–900 | Governance cost grows with ecosystem size |
| Architecture enforcement | Dependency graph rules and targeted fitness functions | 9/8/4 | 100–300 / 200–500 | Avoids a global policy engine |

These estimates exclude native sandbox engineering, operating-system packaging, code-signing operations, marketplace support staffing, full cross-platform qualification and any missing product-owned authorization/Run loop. A small TypeScript adapter cannot buy those guarantees.

## Material choices and current recommendation

No new owner decision is required to record the direction already confirmed. The following technical choices should remain open until one representative experiment resolves them:

| Question | Options | Recommended experiment / default |
|---|---|---|
| Standard UI protocol | A2UI catalog; a small existing product-owned schema; MCP Apps resources | First test whether existing product contracts suffice. Use a catalog for common controls; do not fork a universal DSL. |
| Arbitrary custom UI bridge | MCP Apps-compatible protocol; narrower local typed bridge; Remote DOM | Test one isolated custom panel with forged/revoked/stale messages. Prefer reuse of a maintained protocol if it fits the local Host boundary. |
| Interaction controller | Zag; small local controller; direct framework state | Implement one complex shared interaction. Choose the smallest mechanism with two real consumers. |
| Trusted custom UI interop | Native framework adapter; Web Component; Module Federation | Native adapters first; Web Components for a real embedding need; Module Federation only when independent remote deployment is justified. |
| Untrusted execution | OS-isolated Node worker; microVM/container; WASI/Wasm | Start from the already selected bounded Linux/no-network worker profile; qualify the actual native enforcement. WASM is an optional restricted ABI, not a silent fallback. |
| Plugin communication | Direct typed capability; owner-scoped events; generic event bus | Direct capability first; add typed events only for genuine asynchronous cross-owner facts. Reject an unbounded global bus. |
| Repository topology | One monorepo; many repos; hybrid | Keep current domain repositories. Improve package/contract visibility, CODEOWNERS, pinned consumer tests and affected builds before any repository migration. |

## Five smallest discriminating experiments

Reuse existing owner fixtures and avoid a second benchmark framework.

1. **Headless reuse:** the same useful document/format capability in two independently wired Hosts, one CLI/agent consumer and one UI consumer. Verify no UI dependencies in the core package and identical semantic outcomes.
2. **Framework adapter:** render the same capability in the primary React Host and one independent Vue or other existing framework Host. Measure adapter glue, cold bytes, first useful action, accessibility and error mapping. This is a portability discriminator, not a framework popularity contest.
3. **Isolated custom UI:** a third-party custom panel attempts host DOM access, credential access, undeclared network, forged command, stale generation and revoked permission. The receiver must reject each attempt; CSP and origin handling are inspected, not assumed.
4. **Live replacement with a mounted view:** a view has dirty input, focus, selection and an in-flight command while its plugin generation changes. Verify the semantic result/receipt survives, stale view updates are rejected, unrelated UI continues and old view-owned resources are released.
5. **Supply-chain and compatibility:** install a real packed artifact; test altered bytes, wrong publisher, unsupported capability, stale/rollback metadata, revoked publisher, dependency conflict and clean uninstall/recovery.

Report executed results separately from plans. Competitor comparisons require same scenario, version/edition, trust boundary, workload and resource budget. If a competitor does not support the scenario, record “unsupported” rather than treating it as a zero-latency failure.

## Competitive comparison: what to match and where we may differentiate

| Reference | Existing strength to respect | Our possible differentiator | What would prove it |
|---|---|---|---|
| OpenClaw | Manifest-first discovery, capability registry, lazy execution, diagnostics, retained unchanged instances and sophisticated reload ownership | More portable contracts across products, explicit trust profiles, framework-neutral UI and product-owned update authority | Same artifact and held-work tests in independent Hosts; matched startup/update/cleanup measurements |
| Paperclip | Worker RPC, capability-gated Host APIs, plugin UI slots, generated settings and useful authoring route | Stronger isolation for untrusted custom UI, renderer-neutral semantic contributions and no forced React in portable core | Adversarial custom UI tests plus same capability in multiple renderers |
| VS Code / IntelliJ | Mature local/web/remote placement, extension SDK, marketplace, compatibility verification and explicit restart constraints | Unified headless behavior and controlled state-preserving update across our product Hosts | Native Browser/Desktop/Node proof, not a generic module diagram |
| Backstage | Typed extension points and product composition | Separate UI contributions from capability/domain behavior and support non-React consumers | Two independent Hosts and versioned contribution compatibility |
| OSGi | Mature revision wiring and unload eligibility | Smaller TypeScript/agent-oriented profile with explicit receipts and host-owned state | Same failure scenarios, with measured resource and operational cost |
| Temporal / Kubernetes | Durable versioning, reconciliation and controlled admission | Tight integration of plugin generations with actual agent work and UI lifecycle | Original effect identity, current authority and physical cleanup under crash/retry |

No overall superiority score is published here. The research supports specific target choices; current implementation readiness and competitive performance require matched evidence.

## Source register and pinned observations

Pinned repository sources were inspected at the following commits on 2026-11-30. Official documentation URLs are rolling unless the document itself is versioned. A pinned repository revision identifies the reviewed source; it does not mean every claim was executed.

| Subject | Pinned source / official specification | Research use |
|---|---|---|
| OpenClaw | [f3d7932](https://github.com/openclaw/openclaw/tree/f3d7932f1eb18a64e1614d66d556ab4f7ad73d67) | Manifest-first discovery, registry snapshots, lazy activation, generation and recovery custody |
| Paperclip | [629281b](https://github.com/paperclipai/paperclip/tree/629281b1e8a4bae014d682a99aa6cd790508414d) | Worker RPC, capabilities, UI slots, trust limits and plugin authoring |
| TanStack Table | [6d48b56](https://github.com/TanStack/table/tree/6d48b56fa6391526b9e38214e13b46e90d5e9501) | Framework-neutral core and adapters |
| Ark UI | [d34bb07](https://github.com/chakra-ui/ark/tree/d34bb07b764f1af2c86a8cd1963c664058838012) | Cross-framework headless components |
| Zag | [cb967cd](https://github.com/chakra-ui/zag/tree/cb967cd6678242c7455d3a35d4e2b6209306eb03) | Interaction state machines |
| Radix | [eb3a2b7](https://github.com/radix-ui/primitives/tree/eb3a2b7091293e27df8f9ba906632d8daa3d81a3) | Composable accessible primitives |
| React Spectrum | [aadf9e2](https://github.com/adobe/react-spectrum/tree/aadf9e27c03df966bc8caa4ae1d8f06d894b2aa2) | Accessibility and interaction hooks |
| Backstage | [3e7b88d](https://github.com/backstage/backstage/tree/3e7b88dd5439be33672b146831f49c8d5a98b3da) | Typed frontend extension points |
| Module Federation | [7ed1f3f](https://github.com/module-federation/core/tree/7ed1f3fd51518727575700ccac8addca0f8e7630) | Remote UI delivery and shared dependency negotiation |
| MCP Apps | [87bcdc8](https://github.com/modelcontextprotocol/ext-apps/tree/87bcdc8cb626d214917f7485595169d1540db61d) | Sandboxed UI resources, CSP and JSON-RPC bridge |
| Shopify Remote DOM | [8d65049](https://github.com/Shopify/remote-dom/tree/8d6504993e60433e1366624852cd5b62d20d8bfd) | Restricted remote rendering concepts |
| Wasmtime | [88b8d15](https://github.com/bytecodealliance/wasmtime/tree/88b8d15bf0b2ff02fe31848da1376fa3d0c927fe) | WASI capability security and sandbox profile |
| Deno | [7d6595b](https://github.com/denoland/deno/tree/7d6595b7160af4a673723b3f960cfc3ac1600b51) | Permission model and sandbox escape caveats |
| Nx | [5daf311](https://github.com/nrwl/nx/tree/5daf3110aa17d5e0b9ae74b57adcbc4d7429bcbe) | Project graph and dependency-boundary enforcement |
| Bazel | [24c5dcf](https://github.com/bazelbuild/bazel/tree/24c5dcfbbad098703e26dfb75085ed852e007b7d) | Hermetic build and remote cache concepts |
| TUF | [e2bc7d8](https://github.com/theupdateframework/specification/tree/e2bc7d83d0740aaae8dd7133dd4f237ce3d86b16) | Rollback/freeze-resistant update metadata |
| Sigstore Cosign | [fd42a8c](https://github.com/sigstore/cosign/tree/fd42a8ca2855fe1fa50034133ecb10bdb88efdfd) | Artifact signing and identity verification |
| SLSA | [b2d82a4](https://github.com/slsa-framework/slsa/tree/b2d82a4ee232f7a85d7311bcfe54cfa3ccdd500c) | Build provenance |
| Pact | [2746817](https://github.com/pact-foundation/pact-specification/tree/2746817263962c3c470e2f16157153eb78c299bd) | Consumer/provider contract compatibility |

Additional official references inspected on 2026-11-30:

- [React Aria hooks](https://react-aria.adobe.com/hooks.html)
- [Radix composition](https://www.radix-ui.com/primitives/docs/guides/composition)
- [A2UI concepts](https://a2ui.org/concepts/overview/)
- [json-render renderer model](https://json-render.dev/docs/renderers)
- [MCP Apps specification, 2026-01-26](https://github.com/modelcontextprotocol/ext-apps/blob/87bcdc8cb626d214917f7485595169d1540db61d/specification/2026-01-26/apps.mdx)
- [MDN Web Components](https://developer.mozilla.org/en-US/docs/Web/API/Web_components)
- [single-spa parcels](https://single-spa.js.org/docs/parcels-overview/)
- [VS Code Extension Host](https://code.visualstudio.com/api/advanced-topics/extension-host)
- [JetBrains dynamic plugins](https://plugins.jetbrains.com/docs/intellij/dynamic-plugins.html)
- [OSGi Core R8](https://docs.osgi.org/specification/osgi.core/8.0.0/framework.wiring.html)
- [Deno permissions](https://docs.deno.com/runtime/reference/permissions/)
- [Wasmtime security](https://docs.wasmtime.dev/security.html)
- [WIT Component Model](https://component-model.bytecodealliance.org/design/wit.html)
- [SLSA v1.2](https://slsa.dev/spec/v1.2/)
- [Sigstore Cosign](https://docs.sigstore.dev/cosign/signing/overview/)
- [TUF security](https://theupdateframework.io/docs/security/)
- [Buf breaking changes](https://buf.build/docs/breaking/)
- [Pact specification](https://docs.pact.io/getting_started/specification)
- [Nx module boundaries](https://nx.dev/docs/features/enforce-module-boundaries)
- [Bazel remote caching](https://bazel.build/remote/caching)
- [Google monorepo research](https://research.google/pubs/why-google-stores-billions-of-lines-of-code-in-a-single-repository/)
- [Google monorepo versus multi-repo case study](https://storage.googleapis.com/gweb-research2023-media/pubtools/4479.pdf)
- [Team Topologies key concepts](https://teamtopologies.com/key-concepts)
- [Microsoft DDD domain analysis](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis)
- [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)

## Maintenance and next research waves

Keep this as the canonical 30-pass synthesis. New owner messages should add new source-led findings to the appropriate round or a dated follow-up, not create one document per chat message. For each new pass record:
1. question and scope;
2. exact source/version/commit and access date;
3. useful mechanism and its intended context;
4. costs, failure modes, counterevidence and unsupported claims;
5. transfer decision and existing owner;
6. confidence, smallest falsifying experiment and current evidence class.

The next highest-value follow-up is not another broad library catalogue. It is the small executable discriminator in experiments 1–4: same headless capability across two Hosts, one standard semantic UI contribution, one isolated arbitrary UI and one live replacement with an in-flight operation. Only after those results should we decide whether any new shared UI SDK or protocol adapter deserves extraction.

**Boundary:** this research does not modify Get Modular, Extension Foundation, LMU, Runtime, Orchestrator, Platform or Central product policy. Product owners must adopt any resulting contract through their existing ADR, implementation, review and qualification paths.
