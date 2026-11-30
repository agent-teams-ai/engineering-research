# Plugin package boundary experiment

Bounded research, not production dependency selection or public SPI admission.
The [maintained study](../../../docs/studies/headless-plugin-and-module-architecture-2026-11-30.md#maintained-evidence-and-priority-register-2026-11-30)
owns interpretation and open questions.

Run on Linux x64 with Node 24.22.1 and pnpm 11.25.0:

```sh
PNPM_MAX_WORKERS=1 pnpm install --frozen-lockfile --ignore-scripts --network-concurrency=1
pnpm check
```

Run the commands from this directory. The native TS7 7.0.2 and Node typings
entries reuse the exact existing Effect experiment lock identities. The
esbuild Linux x64 0.28.1 binary lock entry reuses the existing Agent Teams
pnpm lock entry (source blob 24635a48d2d83ee4e1c2bab97d7aa124fb050d12);
it is an illustrative bundler, not a new EF or product dependency. All
consumer package fixtures are generated locally, packed with npm, then
installed by pnpm offline without scripts in independent disposable
directories. The strict TS7 harness checks its own source and consumer
declaration closures. Actual bundles use the selected esbuild platform.
Browser-target console-only outputs run under Node, not a browser.

The workflow is isolated and path-filtered; no existing required check,
product lockfile or runtime code changes. A result is accepted only from an
executed current experiment with all expected controls, version and input
hashes. The [first hosted run](https://github.com/agent-teams-ai/engineering-research/actions/runs/46464634539/job/142009844950)
passed all ten observations on head `8b7e5428` (PR merge checkout `3d140b1`).
The [retained receipt](hosted-46464634539.json) contains the observed tool
and input hashes, raw outputs and bundle sizes. Pure combined root and
separate contracts produced identical 31-byte bundles; only the split
contract excluded the implementation-only dependency from the installation
lock. The correctly declared side effect survived bundling (71 bytes).
The deliberate inaccurate sideEffects annotation dropped that behavior;
the externalized Node bundle retained it. The browser-target root with
a Node-only import failed with the expected diagnostic; the contract
subpath succeeded. These are synthetic fixture observations, not a product
size estimate. No broad throughput or security claim follows.
