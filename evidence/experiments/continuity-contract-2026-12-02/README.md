# Agent Continuity contract spike

This is bounded research for the first manual, after-turn portable A→B
continuation within one admitted product Conversation, Work and participant.
Product owners retain decisions, admission and qualification. The
[maintained collaboration](../../../docs/studies/agent-runtime-industry-architecture-research.md#agent-start-here)
owns interpretation and follow-through.

## Source and execution boundary

| Input | Exact revision |
| --- | --- |
| [Runtime](https://github.com/agent-teams-ai/agent-runtime/tree/be8a55df3f5cf177a08fe7e2c5492c957872cbaf) | `be8a55df3f5cf177a08fe7e2c5492c957872cbaf` |
| [Orchestrator](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/88e3d6081055b3d16b0369197729adab2fa2867d) | `88e3d6081055b3d16b0369197729adab2fa2867d` |
| Research baseline | `6554ec9b05074365388fd4afb50df81c32473d2f`; executions additionally hash their maintained harness inputs |

The runners copy bounded source closures into disposable staging and retain
exact Git revisions, file hashes, commands, diagnostics and actual timestamps.
They do not install either product workspace, invoke providers, use provider credentials
or test user projects. Source copies and generated JavaScript are disposable;
maintained runner and fixture logic is TypeScript.

| Lane | Evidence and limits |
| --- | --- |
| `runtime/run-spike.ts` | Executes retained interactive owner/store/composition code with its existing memory-store and deterministic provider fixture. It distinguishes admission, claimed handoff, unknown delivery, stale generation, revocation and cleanup. This is not a packed public consumer or a real provider session. |
| `context/qualify.ts` | Compiles the actual exported type-source closure and executes scoped manifest validation and authorized reads. Separate, explicitly hypothetical adapter and payload cases exercise binding, uncertainty, no-turn anomalies, occurrence identity and mandatory-content fit. They do not supply a missing context-application capability. |
| `postgres/qualify.ts` | Executes the pinned Runtime store against owned PostgreSQL 18.4 and a separate private SQL intent/wake prototype. Lost COMMIT acknowledgement is injected after successful SQL; restart is graceful and a separate fixture worker is killed after commit. This is not database crash, power-loss, Temporal, provider or product E2E evidence. |

The inspected Runtime API and provider SPI have no declared no-turn context
application operation. `Handoff.providerAcceptance` remains `"unknown"`.
Expected compiler rejections and the synthetic receiver are contract evidence,
not product readiness or model-understanding claims. The synthetic context-fit
budget measures representation bytes, not provider tokens or a qualified model
context window.

## Reproduce on Linux x64

Use Node `>=24.22.1 <25` and pnpm `11.25.0`. CI uses this repository's
`.node-version`; each receipt records the exact Node version actually used.
Prepare separate checkouts at the two exact source revisions above, then run
from this directory:

```sh
export CONTINUITY_RUNTIME_ROOT=/absolute/path/to/pinned-agent-runtime
export CONTEXT_SPIKE_ORCHESTRATOR_ROOT=/absolute/path/to/pinned-agent-teams-orchestrator
PNPM_MAX_WORKERS=1 pnpm install --frozen-lockfile --ignore-scripts --network-concurrency=1 --child-concurrency=1
pnpm preflight
pnpm check
```

`preflight` verifies the package identities, source HEADs and the top-level
runner's strict typecheck. It explicitly reports all three lanes as unexecuted
and does not replace a test run. `check` executes Runtime, Context and PostgreSQL
in that order and fails on the first unsuccessful lane. It has no skip flags or
provider fallback. Existing sibling product checkouts are convenient local
defaults; the environment variables make the source locations explicit.

The private development cohort pins native TypeScript `7.0.2`, Node types
`24.13.3`, `pg` `8.23.0`, its types `8.23.1`, and `embedded-postgres`
`18.4.0-beta.17`. The existing native compiler satisfies the runners; there is no
second TypeScript implementation or product dependency change. Package lifecycle
scripts remain disabled. The PostgreSQL runner owns reviewed native-link
hydration and its isolated loopback database lifecycle; installation itself is
not database execution evidence.

The top-level runner resolves and passes exact compiler, typings, PostgreSQL
package and source paths to the lane runners, with native Go concurrency bounded
by `GOMAXPROCS=2`. Every new positive TypeScript
source receives an effective strict TS7 check through its owning lane. The
intentional type-negative context fixture is compiled separately and must
produce precisely its expected failures. Wrong behavior controls must also be
rejected by the same independent scenario oracles.

## Receipts and current claims

Retained local receipts are [Runtime execution](runtime/results/execution.json),
[Context results](context/results.json) with [source hashes](context/sources.json)
and [commands](context/commands.json), and [PostgreSQL results](postgres/results.json)
with its [execution record](postgres/execution.json). They preserve actual
observation timestamps; the directory date is a work label. A future workflow
or an unexecuted command does not refresh existing evidence.

The [combined local receipt](execution.json) records an actually executed
three-lane pass; it does not claim hosted execution. Each combined receipt records its actual status,
source/tool identities, environment paths and each executed command. A failed
invocation remains failed even when earlier lanes succeeded. Keep this combined
receipt with the lane outputs when reviewing results. Full product workspace
checks, provider behavior, production authority adapters, real context
application and deployment remain outside this experiment.

A full invocation first invalidates the prior combined receipt. Failure during
source/package preflight cannot leave an earlier `passed` receipt current;
standalone `preflight` preserves previous executed evidence while explicitly
reporting that it ran no lane.

[One failed local attempt](execution-failed-native-compiler.json) is retained:
the context compiler subprocess stopped without diagnostic text. The immediate
direct command passed; the earlier runner did not expose the termination signal,
so its cause is unknown. The runner now records exit/signal failures and uses the
same bounded native Go concurrency as the existing package-boundary experiment.
This failure is not a source-contract or provider result.

The [scoped workflow](../../../.github/workflows/continuity-contract-spike.yml)
checks out the public source repositories at their exact pins into disposable
workspace paths, installs only this frozen cohort without scripts and runs the
same entrypoint on Ubuntu x64. It removes previously retained output files in
its ephemeral checkout before execution, so uploaded results originate from that
run. Its existence is not a hosted pass. It creates no required branch check,
release gate, adoption or product qualification.
