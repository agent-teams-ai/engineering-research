import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {execFileSync, spawnSync} from "node:child_process";
import {copyFile, mkdir, readFile, readdir, rm, writeFile} from "node:fs/promises";
import {dirname, join, relative, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const directory = dirname(fileURLToPath(import.meta.url));
const researchRoot = resolve(directory, "../../../..");
const runtimeRoot = process.env["CONTEXT_SPIKE_RUNTIME_ROOT"] ?? resolve(researchRoot, "../agent-runtime");
const orchestratorRoot = process.env["CONTEXT_SPIKE_ORCHESTRATOR_ROOT"] ?? resolve(researchRoot, "../agent-teams-orchestrator");
const compilerPackage = process.env["CONTEXT_SPIKE_TYPESCRIPT_PACKAGE"] ??
  join(runtimeRoot, "node_modules/.pnpm/typescript@7.0.2/node_modules/typescript");
const typeRoots = process.env["CONTEXT_SPIKE_TYPE_ROOTS"] ??
  join(runtimeRoot, "node_modules/.pnpm/@types+node@24.13.3/node_modules/@types");
const work = join(directory, ".work");
const hash = (bytes: Uint8Array | string): string => createHash("sha256").update(bytes).digest("hex");

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function packageIdentity(path: string): Promise<{readonly name: string; readonly version: string}> {
  const metadata: unknown = JSON.parse(await readFile(path, "utf8"));
  if (!record(metadata) || typeof metadata["name"] !== "string" || typeof metadata["version"] !== "string") {
    throw new Error(`unexpected package metadata: ${path}`);
  }
  return {name: metadata["name"], version: metadata["version"]};
}

const compilerIdentity = await packageIdentity(join(compilerPackage, "package.json"));
assert.ok(["typescript", "@typescript/typescript-linux-x64"].includes(compilerIdentity.name), "Only the declared TS7 compiler packages are admitted.");
const compilerVersion = compilerIdentity.version;
const nativeCompiler = compilerIdentity.name === "@typescript/typescript-linux-x64";
const compiler = join(compilerPackage, nativeCompiler ? "lib/tsc" : "bin/tsc");
const version = /^([0-9]+)\.([0-9]+)\.([0-9]+)$/u.exec(compilerVersion);
if (!version || Number(version[1]) < 7 ||
    Number(version[1]) === 7 && Number(version[2]) === 0 && Number(version[3]) < 2) {
  throw new Error(`refusing to initialize compiler below TypeScript 7.0.2: ${compilerVersion}`);
}

interface CommandRecord {
  readonly label: string;
  readonly executable: string;
  readonly arguments: readonly string[];
  readonly cwd: string;
  readonly status: number | null;
  readonly signal: string | null;
  readonly stdout: string;
  readonly stderr: string;
}
const commands: CommandRecord[] = [];
function run(label: string, executable: string, args: readonly string[], expected: number | "nonzero" = 0): CommandRecord {
  const outcome = spawnSync(executable, args, {cwd: directory, encoding: "utf8", timeout: 60_000, maxBuffer: 4 * 1024 * 1024});
  const command: CommandRecord = {label, executable, arguments: args, cwd: directory,
    status: outcome.status, signal: outcome.signal, stdout: outcome.stdout, stderr: outcome.stderr};
  commands.push(command);
  if (outcome.error || outcome.signal || (expected === "nonzero" ? outcome.status === 0 : outcome.status !== expected)) {
    throw new Error(`${label} failed (exit ${outcome.status}, signal ${outcome.signal}): ${outcome.error?.message ?? ""}\n${outcome.stdout}\n${outcome.stderr}`);
  }
  return command;
}

function runCompiler(label: string, args: readonly string[], expected: number | "nonzero" = 0): CommandRecord {
  return run(label, nativeCompiler ? compiler : process.execPath, nativeCompiler ? args : [compiler, ...args], expected);
}

interface SourceRecord {
  readonly repository: string;
  readonly commit: string;
  readonly path: string;
  readonly sha256: string;
  readonly workingCopyMatchesPinned: boolean;
  readonly stagedCopy?: string;
}
const sources: SourceRecord[] = [];
function revision(root: string, expectedPrefix: string): string {
  const value = execFileSync("git", ["rev-parse", "HEAD"], {cwd: root, encoding: "utf8"}).trim();
  assert.ok(value.startsWith(expectedPrefix), `unexpected source HEAD at ${root}: ${value}`);
  return value;
}
const runtimeCommit = revision(runtimeRoot, "be8a55df");
const orchestratorCommit = revision(orchestratorRoot, "88e3d608");
const researchCommit = "6554ec9b05074365388fd4afb50df81c32473d2f";
const researchCheckoutHead = execFileSync("git", ["rev-parse", "HEAD"], {cwd: researchRoot, encoding: "utf8"}).trim();

async function retainSource(root: string, commit: string, path: string, stagedCopy?: string): Promise<void> {
  const current = await readFile(join(root, path));
  const tracked = execFileSync("git", ["show", `${commit}:${path}`], {cwd: root, maxBuffer: 4 * 1024 * 1024});
  const workingCopyMatchesPinned = current.equals(tracked);
  // Accepted owner documents may evolve in the working tree. Their evidence here
  // remains the pinned Git bytes; executed source and export routes cannot drift.
  if (!path.endsWith(".md")) {assert.ok(workingCopyMatchesPinned, `source differs from pinned Git bytes: ${path}`);}
  if (stagedCopy !== undefined) {
    const destination = join(work, stagedCopy);
    await mkdir(dirname(destination), {recursive: true});
    await copyFile(join(root, path), destination);
    assert.equal(hash(await readFile(destination)), hash(tracked));
  }
  sources.push({repository: root === runtimeRoot ? "agent-runtime" : "agent-teams-orchestrator",
    commit, path, sha256: hash(tracked), workingCopyMatchesPinned, ...(stagedCopy === undefined ? {} : {stagedCopy})});
}

await rm(work, {recursive: true, force: true});
await rm(join(directory, "results.json"), {force: true});
await mkdir(work, {recursive: true});
const runtimeFeature = "packages/contexts/agent-execution/src/features/interactive-agent-session/";
for (const path of ["index.ts", "contracts/interactive-session.ts", "contracts/interactive-provider-driver.ts",
  "application/ports/outbound/interactive-provider-driver.ts", "domain/session.ts"]) {
  await retainSource(runtimeRoot, runtimeCommit, runtimeFeature + path, `runtime/${path}`);
}
const contextFeature = "packages/contexts/agent-context/src/features/sandbox-manifest/";
for (const path of ["api.ts", "application/api.ts", "application/manifest-validation.ts",
  "application/create-manifest-api.ts", "application/ports/manifest-store.ts", "domain/manifest.ts"]) {
  await retainSource(orchestratorRoot, orchestratorCommit, contextFeature + path, `orchestrator/${path}`);
}
for (const path of ["packages/contexts/agent-execution/src/index.ts",
  "packages/contexts/agent-execution/src/interactive-contracts.ts", "packages/contexts/agent-execution/package.json",
  "docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md"]) {
  await retainSource(runtimeRoot, runtimeCommit, path);
}
for (const path of ["packages/contexts/agent-context/src/index.ts", "packages/contexts/agent-context/package.json",
  contextFeature + "README.md", "docs/open-decisions/OD-004-runtime-capability-ports.md",
  "docs/architecture/runtime-boundary.md", "docs/domain/contexts/agent-context/README.md",
  "scripts/orchestration-specs/desktop-first-slice-v1.test.ts"]) {
  await retainSource(orchestratorRoot, orchestratorCommit, path);
}

const runtimeRootApi = await readFile(join(runtimeRoot, "packages/contexts/agent-execution/src/index.ts"), "utf8");
assert.match(runtimeRootApi, /export type \{InteractiveSessionApi[^\n]+from "\.\/features\/interactive-agent-session\/index\.js"/u);
const manifestRootApi = await readFile(join(orchestratorRoot, "packages/contexts/agent-context/src/index.ts"), "utf8");
assert.ok(manifestRootApi.includes('export * from "./features/sandbox-manifest/api.js";'));

const configuration = {extends: "../tsconfig.json", compilerOptions: {noEmit: false, rootDir: "..", outDir: "out"},
  files: ["../suite.ts"], include: []};
await writeFile(join(work, "emit.json"), `${JSON.stringify(configuration, null, 2)}\n`);
await writeFile(join(work, "negative.json"), `${JSON.stringify({extends: "../tsconfig.json",
  files: ["../fixtures/public-contract-negative.ts"], include: []}, null, 2)}\n`);
runCompiler("compiler-version", ["--version"]);
runCompiler("strict-typecheck-all-maintained-positive-source",
  ["--project", "tsconfig.json", "--typeRoots", typeRoots, "--pretty", "false"]);
runCompiler("compile-exact-source-and-synthetic-fixtures",
  ["--project", ".work/emit.json", "--typeRoots", typeRoots, "--pretty", "false"]);
const negative = runCompiler("reject-unsupported-context-application-and-false-acceptance",
  ["--project", ".work/negative.json", "--typeRoots", typeRoots, "--pretty", "false"], "nonzero");
const diagnostics = [...negative.stdout.matchAll(/error TS([0-9]+):/gu)].map((match) => match[1]);
assert.deepEqual(diagnostics, ["2339", "2339", "2339", "2322"]);
for (const surface of ["InteractiveSessionApi", "Session", "SandboxManifestApi"]) {
  assert.ok(negative.stdout.includes(`Property 'applyContext' does not exist on type '${surface}'`));
}
const execution = run("execute-exact-validator-and-proposed-counterexamples", process.execPath, [".work/out/suite.js"]);
const suite: unknown = JSON.parse(execution.stdout);

const fixturePaths = (await readdir(directory)).filter((name) => name.endsWith(".ts") || name === "tsconfig.json" || name === "package.json");
fixturePaths.push(...(await readdir(join(directory, "fixtures"))).map((name) => `fixtures/${name}`));
const fixtures = await Promise.all(fixturePaths.toSorted().map(async (path) => ({path, sha256: hash(await readFile(join(directory, path)))})));
const nodeTypesIdentity = await packageIdentity(join(typeRoots, "node/package.json"));
assert.equal(nodeTypesIdentity.name, "@types/node");
const toolchain = {node: process.version, nodeExecutable: process.execPath,
  typescript: compilerVersion, compilerPackageName: compilerIdentity.name, compiler, compilerSha256: hash(await readFile(compiler)),
  compilerPackageSha256: hash(await readFile(join(compilerPackage, "package.json"))),
  nodeTypes: nodeTypesIdentity.version, typeRoots};
await writeFile(join(directory, "sources.json"), `${JSON.stringify({researchCommit, researchCheckoutHead, runtimeCommit, orchestratorCommit,
  sources, fixtures, toolchain}, null, 2)}\n`);
await writeFile(join(directory, "commands.json"), `${JSON.stringify({invocation: process.argv, commands}, null, 2)}\n`);
await writeFile(join(directory, "results.json"), `${JSON.stringify({observedAt: new Date().toISOString(),
  claim: "Bounded source/compiler and proposed adapter evidence; no no-turn capability or product qualification",
  toolchain, contractProbe: {positiveSurfaceStrictTypecheck: "passed", negativeExpectedCodes: diagnostics,
    noTurnApplicationOnInspectedApi: "absent", publicExportRoutesChecked: true,
    limit: "Exact exported type-source closure was compiled; installed-package resolution and production admission were not qualified."},
  suite}, null, 2)}\n`);
process.stdout.write(`Context contract/source probe passed: ${relative(researchRoot, directory)}/results.json\n`);
