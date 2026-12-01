import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {createHash} from "node:crypto";
import {access, readFile, realpath, rm, writeFile} from "node:fs/promises";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const directory = dirname(fileURLToPath(import.meta.url));
const researchRoot = resolve(directory, "../../..");
const runtimeRevision = "be8a55df3f5cf177a08fe7e2c5492c957872cbaf";
const orchestratorRevision = "88e3d6081055b3d16b0369197729adab2fa2867d";
const argumentsGiven = process.argv.slice(2);
assert.ok(argumentsGiven.length === 0 || argumentsGiven.length === 1 && argumentsGiven[0] === "--preflight", "Usage: node qualify.ts [--preflight]");
const preflightOnly = argumentsGiven[0] === "--preflight";
// A failed full invocation must never leave a previous combined pass current.
// Read-only preflight preserves existing executed evidence and reports no lane run.
if (!preflightOnly) {await rm(join(directory, "execution.json"), {force: true});}
const runtimeRoot = resolve(process.env["CONTINUITY_RUNTIME_ROOT"] ?? process.env["CONTEXT_SPIKE_RUNTIME_ROOT"] ?? join(researchRoot, "../agent-runtime"));
const orchestratorRoot = resolve(process.env["CONTEXT_SPIKE_ORCHESTRATOR_ROOT"] ?? join(researchRoot, "../agent-teams-orchestrator"));
if (process.env["CONTEXT_SPIKE_RUNTIME_ROOT"] !== undefined) {
  assert.equal(resolve(process.env["CONTEXT_SPIKE_RUNTIME_ROOT"]), runtimeRoot, "Both Runtime source environment variables must identify the same checkout.");
}
assert.equal(process.platform, "linux", "This cohort qualifies only Linux x64.");
assert.equal(process.arch, "x64", "This cohort qualifies only Linux x64.");
const nodeVersion = /^v24\.([0-9]+)\.([0-9]+)$/u.exec(process.version);
assert.ok(nodeVersion && (Number(nodeVersion[1]) > 22 || Number(nodeVersion[1]) === 22 && Number(nodeVersion[2]) >= 1), "Use the declared Node >=24.22.1 <25 cohort.");

const sha256 = (bytes: Uint8Array): string => createHash("sha256").update(bytes).digest("hex");
interface PackageEvidence {readonly name: string; readonly version: string; readonly path: string; readonly packageSha256: string}
async function admittedPackage(name: string, version: string): Promise<PackageEvidence> {
  const path = await realpath(join(directory, "node_modules", name));
  const bytes = await readFile(join(path, "package.json"));
  const metadata: unknown = JSON.parse(bytes.toString("utf8"));
  assert.ok(typeof metadata === "object" && metadata !== null && "name" in metadata && "version" in metadata);
  assert.equal(metadata.name, name);
  assert.equal(metadata.version, version, `Unexpected ${name} version; do not initialize an unreviewed compiler/dependency.`);
  return {name, version, path, packageSha256: sha256(bytes)};
}

interface CommandEvidence {
  readonly name: string;
  readonly executable: string;
  readonly arguments: readonly string[];
  readonly cwd: string;
  readonly exitCode: number | null;
  readonly signal: string | null;
  readonly stdout: string;
  readonly stderr: string;
}
const commands: CommandEvidence[] = [];
function execute(name: string, executable: string, args: readonly string[], overrides: Readonly<Record<string, string>> = {}): string {
  const result = spawnSync(executable, args, {cwd: directory, env: {...process.env, GOMAXPROCS: "2", ...overrides}, encoding: "utf8",
    timeout: 180_000, maxBuffer: 8 * 1024 * 1024});
  commands.push({name, executable, arguments: args, cwd: directory, exitCode: result.status,
    signal: result.signal, stdout: result.stdout, stderr: result.stderr});
  if (result.error) {throw result.error;}
  assert.equal(result.signal, null, `${name} terminated`);
  assert.equal(result.status, 0, `${name} failed\n${result.stdout}\n${result.stderr}`);
  return result.stdout.trim();
}

const packages = await Promise.all([
  admittedPackage("@typescript/typescript-linux-x64", "7.0.2"), admittedPackage("@types/node", "24.13.3"),
  admittedPackage("pg", "8.23.0"), admittedPackage("@types/pg", "8.23.1"),
  admittedPackage("embedded-postgres", "18.4.0-beta.17"),
]);
function packagePath(name: string): string {
  const found = packages.find((value) => value.name === name);
  assert.ok(found, `Missing admitted package ${name}`);
  return found.path;
}
const compilerPackage = packagePath("@typescript/typescript-linux-x64");
const compiler = join(compilerPackage, "lib/tsc");
assert.equal(execute("pinned-runtime-source", "git", ["-C", runtimeRoot, "rev-parse", "HEAD"]), runtimeRevision);
assert.equal(execute("pinned-orchestrator-source", "git", ["-C", orchestratorRoot, "rev-parse", "HEAD"]), orchestratorRevision);
assert.equal(execute("native-typescript-version", compiler, ["--version"]), "Version 7.0.2");
execute("strict-top-level-runner", compiler, ["--project", "tsconfig.json", "--pretty", "false"]);

const environment = {
  GOMAXPROCS: "2",
  CONTINUITY_RUNTIME_ROOT: runtimeRoot,
  CONTEXT_SPIKE_RUNTIME_ROOT: runtimeRoot,
  CONTEXT_SPIKE_ORCHESTRATOR_ROOT: orchestratorRoot,
  CONTINUITY_TYPESCRIPT_PACKAGE: compilerPackage,
  CONTEXT_SPIKE_TYPESCRIPT_PACKAGE: compilerPackage,
  CONTINUITY_NODE_TYPES_PACKAGE: packagePath("@types/node"),
  CONTEXT_SPIKE_TYPE_ROOTS: dirname(packagePath("@types/node")),
  CONTINUITY_PG_PACKAGE: packagePath("pg"),
  CONTINUITY_PG_TYPES_PACKAGE: packagePath("@types/pg"),
  CONTINUITY_EMBEDDED_POSTGRES_PACKAGE: packagePath("embedded-postgres"),
};
const lanes = ["runtime/run-spike.ts", "context/qualify.ts", "postgres/qualify.ts"] as const;
if (preflightOnly) {
  process.stdout.write(`${JSON.stringify({status: "preflight-only", node: process.version,
    sources: {runtimeRevision, orchestratorRevision}, packages, strictTopLevelTypecheck: "passed",
    unexecutedLanes: lanes}, null, 2)}\n`);
} else {
  for (const path of lanes) {await access(join(directory, path));}
  const startedAt = new Date().toISOString();
  let status: "passed" | "failed" = "failed";
  try {
    for (const lane of lanes) {
      process.stdout.write(`Running ${lane}\n`);
      process.stdout.write(`${execute(lane, process.execPath, [lane], environment)}\n`);
    }
    status = "passed";
  } finally {
    const inputs = await Promise.all(["qualify.ts", "tsconfig.json", "package.json", "pnpm-lock.yaml"].map(async (path) =>
      ({path, sha256: sha256(await readFile(join(directory, path)))})));
    await writeFile(join(directory, "execution.json"), `${JSON.stringify({schema: "continuity-bounded-spike-run/v1",
      startedAt, completedAt: new Date().toISOString(), status, node: process.version, nodeExecutable: process.execPath,
      platform: process.platform, arch: process.arch, sources: {runtimeRevision, orchestratorRevision},
      compilerSha256: sha256(await readFile(compiler)), packages, inputs, environment, commands,
      scope: "Pinned source, deterministic counterexamples and owned disposable PostgreSQL only; no provider or product qualification.",
      hostedStatus: process.env["GITHUB_ACTIONS"] === "true" ? "executed-on-GitHub-Actions" : "not-hosted-evidence"}, null, 2)}\n`);
  }
  process.stdout.write("All three bounded lanes passed; see execution.json and each lane's evidence.\n");
}
