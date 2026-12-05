---
id: research.competitors.open-decision-readiness-2026-12-04
type: research
status: active
owner: research/maintainers
summary: "Advisory readiness review of the seventeen orchestrator open decisions that received competitor-routed sections: verdicts, blocking scope choices, proposed splits, draft resolutions and verified inconsistencies."
related:
  - research.competitors.gap-synthesis-2026-12-04
---

# Open-decision readiness after competitor routing — 2026-12-04

**Automated AI-assisted research — advisory proposal for critical human/owner
review; not an accepted ADR, proven product defect, implementation authorization
or qualification claim. Draft resolution text below is not adopted.**

## Scope and status

Between 2026-12-03 and 2026-12-04 the competitor audits added dated sections
to seventeen orchestrator open decisions. This page asks, for each of them,
whether the record can now be decided. It adds no new source evidence.

Records were read at orchestrator `c9ef64d` and runtime `bb17ed69`. Only ADRs
with `status: accepted` count as answers; proposed runtime ADR-0092 to
ADR-0103 and proposed orchestrator ADR-0120 do not.

Each record gets one verdict:

- **Ready**: every "Decision required" item has one consistent answer in the
  record and accepted ADRs.
- **Partial**: some items can be answered now; the rest are blocked.
- **Blocked**: a product-scope choice or missing evidence prevents a decision.
- **Split**: the record now covers separable questions that should be decided
  separately.

The companion [gap prioritization](competitor-gap-prioritization-2026-12-04.md)
ranks the owner questions these records hold.

## Evidence and counterevidence

### Verdicts

No record is ready. None of the dated sections selects one option; each adds
an acceptance scenario, a sub-question, or both.

| Record | Verdict | Main blocker |
| --- | --- | --- |
| [OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-004-runtime-capability-ports.md) | Partial | No capability matrix, port methods or conformance suite; failure classes wait on proposed runtime ADR-0094 |
| [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md) | Split | Provider slice needs passing acceptance cases ([OD-012:405–411](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L405-L411)); human-only governance has three unselected alternatives ([OD-012:533–537](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L533-L537)) |
| [OD-014](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-014-observability-and-opentelemetry.md) | Partial | V1 baseline waits on proposed [ADR-0120](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0120-baseline-opentelemetry-profile.md); hosted production topology is open ([OD-014:78–81](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-014-observability-and-opentelemetry.md#L78-L81)) |
| [OD-021](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-021-local-supervisor-lifecycle-and-distribution.md) | Split | Its acceptance needs installed-package evidence, which [ADR-0115:157–162](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0115-canonical-fully-local-v1-adoption.md#L157-L162) places after package admission |
| [OD-024](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md) | Partial | Codec and workload spikes and provider fixtures are missing; breach policy needs OD-012 and OD-026 |
| [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-026-communication-notification-and-attention.md) | Partial | Ownership is fixed ([OD-026:49–56](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-026-communication-notification-and-attention.md#L49-L56)); behaviour waits on first-slice event storming and OD-048 |
| [OD-029](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-029-data-retention-and-erasure-policy.md) | Blocked | Product and legal choice of policy source and jurisdiction input |
| [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) | Split | Core needs an adapter slice and failure-injection matrix ([OD-032:563–566](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L563-L566)); approval semantics are partial |
| [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md) | Partial | Option 1 is fixed by [ADR-0073:61–62](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0073-separate-agent-context-bounded-context.md#L61-L62); open items wait on seven `blocked_by` records |
| [OD-034](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-034-external-integration-management.md) | Deferral holds | No connector is in V1 under [ADR-0074](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0074-defer-external-connector-platform.md); its dated sections should wait |
| [OD-038](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-038-runtime-worker-connectivity-and-enrollment.md) | Blocked | Whether a V1 server profile must offer local-device execution |
| [OD-042](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-042-frontend-extension-contribution-model.md) | Blocked | Frontend framework and module-loading choice; [ADR-0074](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0074-defer-external-connector-platform.md) excludes a public plugin SPI from V1 |
| [OD-043](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-043-extension-lifecycle-catalog-and-hot-update.md) | Split | First catalog profile and trust tier; unmerged live-update evidence; whether dynamic skill or MCP admission is in V1 |
| [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-049-trigger-originated-work.md) | Blocked | Whether V1 ships unattended triggers at all (option 3 defers them) |
| [OD-052](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-052-source-trust-containment.md) | Split | Its own rule asks for a concrete uncovered failure case first ([OD-052:44–46](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-052-source-trust-containment.md#L44-L46)) |
| [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-053-agent-working-memory.md) | Blocked | Whether V1 has durable Agent working memory; [ADR-0073:66–68](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0073-separate-agent-context-bounded-context.md#L66-L68) keeps it outside the minimum slice |
| [OD-054](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md) | Partial | Decidable if the owner adopts option 3 as the V1 baseline |

The other open decisions were checked only at frontmatter, "Decision required"
and Resolution depth. None is fully answered by an accepted ADR. Several
already record a partial answer (OD-005, OD-006, OD-019, OD-048), and in
others an accepted ADR explicitly leaves the remainder open (OD-001, OD-008,
OD-011, OD-015, OD-025, OD-039).

### Scope choices that unblock most

Five owner choices would move several records at once. Each option already
exists in its record.

1. **Human-only governance actions.** Pick one of the three alternatives in
   [OD-012:533–537](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L533-L537). Sections in OD-012, OD-014 and OD-043 defer to this
   classification, so they cannot be accepted before it exists. The choice
   also has to cover Fully Local: OD-012 notes that runtime ADR-0090 promises
   no hostile same-user containment ([OD-012:509–514](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L509-L514)), so a proof a
   same-user process can produce does not separate a person from an agent
   there.
2. **Unattended triggers in V1** (OD-049 option 3).
3. **Durable Agent working memory in V1** (OD-053 first item).
4. **Active rendering in V1** (OD-054 option 3).
5. **Dynamic skill and MCP tool-set admission in V1** (deferral alternative
   in OD-043).

### Proposed splits

| Record | Proposed parts |
| --- | --- |
| OD-012 | Identity, authorization and tenant isolation (retained); human-only governance actions and human-presence proof; permission presets and delegation ceilings (or into OD-004); external sender identity parked in OD-034 |
| OD-032 | Core last-mile execution; approval decision semantics; request identity for Agent-issued commands; connector replies and intake, deferred with OD-034 |
| OD-043 | Generation lifecycle and live update (retained); catalog, trust and install governance (check overlap with OD-041 first); skill and MCP tool-set admission; provider-webhook relay parked in OD-034 |
| OD-052 | Core containment; host-tool egress; forwarded-content attribution; provider bindings for derived model calls |
| OD-021 | Local Supervisor implementation-start contract; native local release qualification |
| OD-004 and OD-024 | One record for Agent- and Team-scope holds (eligibility, budget, manual), shared by both |

OD-043 also carries a 360-line implementation handoff (lines 107–466). It
tracks work rather than deciding anything and could move to the readiness
or plan record with a link.

### Verified inconsistencies

Each item below was checked against the cited lines.

1. [OD-032:534–535](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L534-L535) says runtime ADR-0102 "already refuses" an authority
   source; ADR-0102 is proposed, as [OD-032:473](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L473) itself says.
2. [OD-012:692–693](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L692-L693) cites runtime ADR-0101 as enforcing a binding's
   destination; it is proposed. OD-043 and OD-034 cite it the same way. The
   number also collides with accepted orchestrator ADR-0101, cited in
   [OD-026:350](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-026-communication-notification-and-attention.md#L350); prefix the repository each time.
3. [OD-032:521–529](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L521-L529) says a reply "records a grant", where the outcome is an
   approval decision; elsewhere in OD-032 "grant" means an authority grant.
   Its first line refers to "Items 2 and 5"; only research item 5 names
   outcome kinds.
4. The "explicitly authorized new attempt" row in [OD-032:334](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L334) needs to say
   it is a different business effect: [ADR-0079:311–312](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0079-runtime-authority-binding-cutoff-and-disposition.md#L311-L312) forbids minting a
   new effect identity merely to bypass an unknown predecessor.
5. [OD-049:249–255](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-049-trigger-originated-work.md#L249-L255) records a Team version per occurrence, while
   [OD-049:82–83](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-049-trigger-originated-work.md#L82-L83) says new Work waits for normal assignment. An occurrence
   creates Work, not a Run, so no Team is bound yet.
6. [OD-012:149](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L149) routes connection and secret custody to OD-034, which is
   deferred, while [OD-012:682–699](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L682-L699) needs governance of Project model
   credentials in V1. No active record owns that custody.
7. The export-consent rule appears in both [OD-012:661–680](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L661-L680) and
   [OD-014:103–110](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-014-observability-and-opentelemetry.md#L103-L110). Proposed [ADR-0120](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0120-baseline-opentelemetry-profile.md) lets a user or operator enable
   export by configuration, which those sections make a governance action.
   The two need reconciling before ADR-0120 is accepted.
8. [OD-004:77–80](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-004-runtime-capability-ports.md#L77-L80) and [OD-024:153](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md#L153) refer to a manual hold that no record
   defines; [ADR-0080:86–90](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0080-orchestration-scope-project-authority-and-disposition.md#L86-L90) names a gate owner for Project scope only.
9. [OD-026:369–372](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-026-communication-notification-and-attention.md#L369-L372) places machine completion callbacks with a notification
   owner. ADR-0068 scopes Human Notification Management to people; OD-032 or
   OD-049 is a closer home.
10. [OD-054:55–60](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md#L55-L60) attributes per-target format qualification to
    ADR-0088 and artifact protection to ADR-0085. ADR-0088 selects client
    profiles; ADR-0085's rendering rule covers runtime text
    ([ADR-0085:215–217](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0085-protected-observation-payload-and-rebuildable-search.md#L215-L217)). Covering produced artifacts is an inference.

## Implications and limits

### Draft resolutions

The texts below are drafts for owner review, written only from the cited
lines. They add no mechanism.

**OD-054, if option 3 becomes the V1 baseline.**

> V1 renders no active content in product. Runtime text keeps the strict
> Markdown profile without raw HTML (ADR-0085). HTML, SVG, PDF, notebook
> output and other produced artifacts are offered as authorized source
> display or download, with format and provenance retained. Inert display
> may be automatic and needs no approval per artifact.
>
> Viewing and download use current viewer authorization and the artifact's
> classification, separately from source trust. A click, a guest identity or
> a producer label grants neither disclosure nor isolation. Where disclosure
> policy forbids source or download, nothing is offered. A download promises
> nothing about later execution in an external application. Artifact content
> cannot answer approvals, send messages or change Work.
>
> Remains open: any active profile per format and client target; any
> converter's execution boundary; audience policy for artifacts from a
> contained Run (OD-052); extension previews (OD-042).

Sources: [OD-054:28–31](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md#L28-L31), [OD-054:42–43](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md#L42-L43), [OD-054:63–64](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md#L63-L64),
[OD-054:72](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md#L72), [OD-054:86–88](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md#L86-L88), [OD-054:110–111](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md#L110-L111), [OD-054:115–116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md#L115-L116).

**OD-032, approval decision semantics, if split out.**

> An approval covers the exact canonical input, tool, target and effect
> scope it was shown. A later change to that input needs a new request
> identity and current checks; a representation change that preserves it
> does not.
>
> The approval requirement and policy basis are recorded when the request is
> created. A recorded rejection or expiry is terminal for that action
> identity. Later policy may tighten a pending request or an implicit
> allowance but never turns either into a dispatch. A new attempt uses a new
> request identity.
>
> Only an explicit, enumerated choice by an eligible decider, bound to the
> request, records an approval decision. An empty reply, a timeout, a default
> option or non-matching text records none.
>
> The eligible approver set comes from the request's policy and current
> grants. Content may narrow or select within it, never add to it. An
> unresolvable required approver holds or refuses the request visibly. Every
> settling outcome owes durable delivery to its owner; at most one eligible
> continuation follows, and a closed target is never reactivated.
>
> Remains open: whether reviewer-edited approval is offered; requester
> self-approval and decision count per request kind; approver grants
> (OD-012); the dispatch enforcement boundary (OD-032 core); provider
> permission mapping (proposed runtime ADR-0102).

Sources: [OD-032:244–250](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L244-L250), [OD-032:398–401](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L398-L401), [OD-032:451–456](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L451-L456),
[OD-032:466–467](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L466-L467), [OD-032:482–487](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L482-L487), [OD-032:498–502](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L498-L502),
[OD-032:521–529](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L521-L529), [OD-032:544–551](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L544-L551).

**OD-014, if ADR-0120 is accepted first.**

> Partially resolved by ADR-0120 for the V1 baseline. Telemetry retention
> and deletion belong to OD-029. The dated redaction, export-policy and
> durable-buffer sections are acceptance cases for this profile. Enabling or
> widening an export destination is an export-policy change and follows
> OD-012's governance classification; configuration alone does not supply
> missing disclosure authority.
>
> Remains open: production Collector availability and persistent queues,
> backend retention and tail sampling, tenant-aware exporter authorization,
> long-outage memory pressure, browser trust boundaries, Temporal
> interceptors, TLS rotation and legal deletion.

Sources: [OD-014:78–81](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-014-observability-and-opentelemetry.md#L78-L81), [OD-014:103–110](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-014-observability-and-opentelemetry.md#L103-L110), [ADR-0120](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0120-baseline-opentelemetry-profile.md).

**OD-026, ownership only.**

> Partially resolved. ADR-0068 and the fixed constraints settle ownership:
> Product Conversation belongs to the Orchestrator; task comments stay with
> Work Coordination and never create Conversation messages; Human
> Notification Management owns recipient-facing notification; Agent
> Attention owns relevance and disruption intent; AR owns technical runtime
> input under runtime ADR-0091.
>
> Remains open: aggregates, precedence, orientation profiles and budgets;
> first-slice producer facts and mappings; delivery of a teammate's result
> into a running turn; multi-agent conversation policy (OD-048); and whether
> outbound completion callbacks are in scope.

Sources: [OD-026:49–56](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-026-communication-notification-and-attention.md#L49-L56), [OD-026:286–292](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-026-communication-notification-and-attention.md#L286-L292), [ADR-0068](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0068-separate-human-notification-and-agent-attention-contexts.md).

### What not to conclude

- A blocked verdict is not a defect. Most blockers are scope choices the
  records already offer.
- A draft is a convenience for the owner. It may be wrong where it
  summarizes, and the cited lines remain authoritative.
- Split proposals are editorial; owners may prefer one long record.

### Limits

- Three reviewers each read a subset of records; their verdicts were
  spot-checked against the source, not re-derived. Two of their claims that
  failed the check (duplicate frontmatter entries and a circular block
  between OD-031 and OD-033) are excluded.
- Records outside the seventeen were read only superficially.
- Owners may change any record after `c9ef64d`.

## Sources

- [Orchestrator open decisions at `c9ef64d`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions)
- [Orchestrator decisions at `c9ef64d`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions)
- [Runtime decisions at `bb17ed69`](https://github.com/agent-teams-ai/agent-runtime/tree/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions)
- [Competitor gap synthesis](competitor-gap-synthesis-2026-12-04.md)
- [Competitor gap prioritization](competitor-gap-prioritization-2026-12-04.md)
