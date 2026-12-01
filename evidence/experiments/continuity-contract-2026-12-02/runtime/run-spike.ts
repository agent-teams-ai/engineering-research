import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {copyFile, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";

const revision = "be8a55df3f5cf177a08fe7e2c5492c957872cbaf";
const sourceDirectory = dirname(fileURLToPath(import.meta.url));
const runtimeRoot = requiredDirectory("CONTINUITY_RUNTIME_ROOT");
const compilerPackage = requiredDirectory("CONTINUITY_TYPESCRIPT_PACKAGE");
const nodeTypesPackage = requiredDirectory("CONTINUITY_NODE_TYPES_PACKAGE");
const pgPackage = requiredDirectory("CONTINUITY_PG_PACKAGE");
const outputDirectory = resolve(process.env["CONTINUITY_RUNTIME_EVIDENCE"] ?? join(sourceDirectory, "results"));

function requiredDirectory(name: string): string {
  const value = process.env[name];
  if (!value) {throw new Error(`Set ${name} to the required local package or checkout directory.`);}
  return resolve(value);
}

async function packageIdentity(directory: string): Promise<{readonly name: string; readonly version: string}> {
  const value: unknown = JSON.parse(await readFile(join(directory, "package.json"), "utf8"));
  if (typeof value !== "object" || value === null || !("version" in value) || typeof value.version !== "string" ||
    !("name" in value) || typeof value.name !== "string") {
    throw new TypeError("Package manifest lacks a string name or version.");
  }
  return {name: value.name, version: value.version};
}
async function packageVersion(directory: string): Promise<string> {return (await packageIdentity(directory)).version;}

function git(...args: readonly string[]): string {
  const result = spawnSync("git", ["-C", runtimeRoot, ...args], {encoding: "utf8"});
  if (result.status !== 0) {throw new Error(`Runtime git check failed: ${result.stderr}`);}
  return result.stdout.trim();
}

interface Execution {
  readonly command: readonly string[];
  readonly environmentOverrides: Readonly<Record<string, string | null>>;
  readonly exitCode: number | null;
  readonly stdout: string;
  readonly stderr: string;
}

function execute(directory: string, args: readonly string[], environment: Readonly<Record<string, string | undefined>> = {}, executable = process.execPath): Execution {
  const result = spawnSync(executable, [...args], {
    cwd: directory, encoding: "utf8", env: {...process.env, ...environment},
    timeout: 60_000, maxBuffer: 4 * 1024 * 1024,
  });
  if (result.error) {throw result.error;}
  return {command: [executable, ...args],
    environmentOverrides: Object.fromEntries(Object.entries(environment).map(([name, value]) => [name, value ?? null])),
    exitCode: result.status, stdout: result.stdout, stderr: result.stderr};
}

async function sourceFiles(directory: string): Promise<string[]> {
  const files: string[] = [];
  for (const entry of await readdir(join(runtimeRoot, directory), {withFileTypes: true})) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {files.push(...await sourceFiles(path));}
    else if (entry.name.endsWith(".ts")) {files.push(path);}
  }
  return files.sort();
}

assert.equal(git("rev-parse", "HEAD"), revision, "Only the pinned source revision is qualified.");
const compilerIdentity = await packageIdentity(compilerPackage);
const compilerVersion = compilerIdentity.version;
assert.ok(compilerIdentity.name === "typescript" || compilerIdentity.name === "@typescript/typescript-linux-x64", "Use one of the explicitly supported compiler packages.");
const nativeCompiler = compilerIdentity.name === "@typescript/typescript-linux-x64";
if (nativeCompiler) {assert.equal(process.platform, "linux"); assert.equal(process.arch, "x64");}
const parsedVersion = /^(\d+)\.(\d+)\.(\d+)(?:\+[A-Za-z0-9.-]+)?$/u.exec(compilerVersion);
assert.ok(parsedVersion, "The compiler package must declare an approved stable semantic version.");
const major = Number(parsedVersion[1]);
const minor = Number(parsedVersion[2]);
const patch = Number(parsedVersion[3]);
assert.ok(major > 7 || major === 7 && (minor > 0 || patch >= 2), "Do not execute a compiler older than TypeScript 7.0.2.");

const packagePath = "packages/contexts/agent-execution";
const featurePath = `${packagePath}/src/features/interactive-agent-session`;
const testsPath = `${packagePath}/tests/features/interactive-agent-session`;
const retainedTests = ["owner.test.ts", "composition.test.ts", "postgres-store.test.ts"] as const;
const compiledSourcePaths = [...await sourceFiles(featurePath), `${packagePath}/src/interactive-contracts.ts`];
const fixturePaths = [`${testsPath}/support.ts`, ...retainedTests.map(name => `${testsPath}/${name}`)];
const sourcePaths = [
  "docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md",
  "architecture/foundation/scaffold-tsconfig.json", `${packagePath}/tsconfig.json`, `${packagePath}/package.json`,
  `${featurePath}/README.md`, ...compiledSourcePaths, ...fixturePaths,
];
assert.equal(git("diff", "HEAD", "--", ...sourcePaths), "", "Retained owner source and tests must remain unchanged.");
const hashes = await Promise.all(sourcePaths.map(async path => ({
  path, sha256: createHash("sha256").update(await readFile(join(runtimeRoot, path))).digest("hex"),
})));
await mkdir(outputDirectory, {recursive: true});
const stage = await mkdtemp(join(tmpdir(), "TEST-continuity-runtime-"));
try {
  await mkdir(join(stage, "node_modules/@types"), {recursive: true});
  await symlink(nodeTypesPackage, join(stage, "node_modules/@types/node"));
  await symlink(pgPackage, join(stage, "node_modules/pg"));
  for (const path of [...compiledSourcePaths, ...fixturePaths]) {
    const target = join(stage, "subject", path.slice(packagePath.length + 1));
    await mkdir(dirname(target), {recursive: true});
    await copyFile(join(runtimeRoot, path), target);
    assert.equal(createHash("sha256").update(await readFile(target)).digest("hex"),
      hashes.find(item => item.path === path)?.sha256, "Staging preserves actual source bytes.");
  }
  const settings: unknown = JSON.parse(await readFile(join(sourceDirectory, "tsconfig.json"), "utf8"));
  assert.ok(typeof settings === "object" && settings !== null && "compilerOptions" in settings);
  assert.ok(typeof settings.compilerOptions === "object" && settings.compilerOptions !== null);
  await Promise.all([
    copyFile(join(sourceDirectory, "owner-boundary.test.ts"), join(stage, "owner-boundary.test.ts")),
    copyFile(join(sourceDirectory, "run-spike.ts"), join(stage, "run-spike.ts")),
    copyFile(join(sourceDirectory, "tsconfig.json"), join(stage, "tsconfig.json")),
    writeFile(join(stage, "package.json"), JSON.stringify({private: true, type: "module"}, null, 2) + "\n"),
    writeFile(join(stage, "subject/tsconfig.json"), JSON.stringify({compilerOptions: {
      ...settings.compilerOptions, allowImportingTsExtensions: false, noEmit: false, declaration: true,
      // Runtime's actual Foundation 1.7.2 strict profile does not select this extra check.
      noPropertyAccessFromIndexSignature: false,
      rootDir: "src", outDir: "dist",
    }, include: ["src/**/*.ts"]}, null, 2) + "\n"),
  ]);
  const compiler = nativeCompiler ? join(compilerPackage, "lib/tsc") : process.execPath;
  const compilerPrefix: readonly string[] = nativeCompiler ? [] : [join(compilerPackage, "bin/tsc")];
  const build = execute(stage, [...compilerPrefix, "--project", join(stage, "subject/tsconfig.json"), "--pretty", "false"], {}, compiler);
  await writeFile(join(outputDirectory, "actual-source-build.log"), build.stdout + build.stderr);
  assert.equal(build.exitCode, 0, "The unchanged source closure must build with TypeScript >=7.0.2.");
  const typecheck = execute(stage, [...compilerPrefix, "--project", join(stage, "tsconfig.json"), "--pretty", "false"], {}, compiler);
  await writeFile(join(outputDirectory, "typecheck.log"), typecheck.stdout + typecheck.stderr);
  assert.equal(typecheck.exitCode, 0, "Strict checking must cover both new maintained TypeScript files.");
  const retained = execute(stage, ["--test", "--test-concurrency=1", "--test-reporter=tap",
    ...retainedTests.map(name => join(stage, "subject/tests/features/interactive-agent-session", name))], {POSTGRES_DURABILITY_URL: undefined});
  await writeFile(join(outputDirectory, "retained-owner-tests.tap"), retained.stdout + retained.stderr);
  const tests = execute(stage, ["--test", "--test-concurrency=1", "--test-reporter=tap", join(stage, "owner-boundary.test.ts")], {
    CONTINUITY_RESULT_PATH: join(outputDirectory, "owner-observations.json"), CONTINUITY_REFERENCE_BAD: "0",
  });
  await writeFile(join(outputDirectory, "owner-tests.tap"), tests.stdout + tests.stderr);
  const control = execute(stage, ["--test", "--test-concurrency=1", "--test-reporter=tap", join(stage, "owner-boundary.test.ts")], {
    CONTINUITY_RESULT_PATH: join(outputDirectory, "reference-bad-observations.json"), CONTINUITY_REFERENCE_BAD: "1",
  });
  await writeFile(join(outputDirectory, "reference-bad.tap"), control.stdout + control.stderr);
  assert.equal(git("diff", "HEAD", "--", ...sourcePaths), "", "Execution must not mutate its retained source.");
  const result = {
    schema: "continuity-runtime-owner-spike/v1", observedAt: new Date().toISOString(), runtimeRevision: revision,
    node: process.version, typescript: compilerVersion, compilerPackage: compilerIdentity.name, nodeTypes: await packageVersion(nodeTypesPackage), pg: await packageVersion(pgPackage), sourceHashes: hashes,
    execution: {build, typecheck, retained, tests, referenceBadControl: control},
    referenceBadControlDetected: control.exitCode === 1 && control.stdout.includes("one continuation handoff must not create two provider effects"),
    scope: "Byte-identical interactive source compiled in disposable staging and called through its existing feature factory; retained memory-store fixture and synthetic driver. Not packed public API, full workspace, real provider or native qualification.",
    exactInvocation: {command: [process.execPath, ...process.argv.slice(1)], environmentOverrides: {
      CONTINUITY_RUNTIME_ROOT: runtimeRoot, CONTINUITY_TYPESCRIPT_PACKAGE: compilerPackage,
      CONTINUITY_NODE_TYPES_PACKAGE: nodeTypesPackage, CONTINUITY_PG_PACKAGE: pgPackage,
      CONTINUITY_RUNTIME_EVIDENCE: outputDirectory,
    }},
    retainedRealDatabaseCase: "Skipped intentionally: POSTGRES_DURABILITY_URL is absent from this subprocess; the separately owned PostgreSQL lane records its own execution.",
    portableInvocation: "CONTINUITY_RUNTIME_ROOT=<pinned checkout> CONTINUITY_TYPESCRIPT_PACKAGE=<typescript or @typescript/typescript-linux-x64 package directory >=7.0.2> CONTINUITY_NODE_TYPES_PACKAGE=<@types/node package directory> CONTINUITY_PG_PACKAGE=<pg8.23.0 package directory> node runtime/run-spike.ts",
  };
  await writeFile(join(outputDirectory, "execution.json"), JSON.stringify(result, null, 2) + "\n");
  assert.equal(retained.exitCode, 0, "Retained owner/store/composition tests must pass.");
  assert.equal(tests.exitCode, 0, "Actual-owner positive scenarios must pass.");
  assert.equal(result.referenceBadControlDetected, true, "The unsafe control must fail the same effect oracle.");
  console.log(JSON.stringify({runtimeRevision: revision, typecheck: "passed", retainedTests: "passed", ownerTests: "passed", referenceBadControl: "detected", evidence: outputDirectory}, null, 2));
} finally {
  await rm(stage, {recursive: true, force: true});
}
