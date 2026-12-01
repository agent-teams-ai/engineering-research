import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {execFileSync, spawnSync} from "node:child_process";
import {copyFile, mkdir, readFile, readdir, rm, writeFile} from "node:fs/promises";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const directory = dirname(fileURLToPath(import.meta.url)); const cohort = resolve(directory, "..");
const runtime = process.env["CONTINUITY_RUNTIME_ROOT"]; assert.ok(runtime);
const pinned = "be8a55df3f5cf177a08fe7e2c5492c957872cbaf";
assert.equal(execFileSync("git", ["-C", runtime, "rev-parse", "HEAD"], {encoding: "utf8"}).trim(), pinned);
const compilerPackage = process.env["CONTINUITY_TYPESCRIPT_PACKAGE"] ?? join(cohort, "node_modules/@typescript/typescript-linux-x64");
const metadata: unknown = JSON.parse(await readFile(join(compilerPackage, "package.json"), "utf8"));
assert.ok(typeof metadata === "object" && metadata !== null && "name" in metadata && "version" in metadata);
assert.equal(metadata.version, "7.0.2"); assert.equal(metadata.name, "@typescript/typescript-linux-x64");
const compiler = join(compilerPackage, "lib/tsc"); const work = join(directory, ".work");
await rm(work, {recursive: true, force: true}); await mkdir(join(work, "subject"), {recursive: true});
const hashes: {path: string; sha256: string}[] = []; const root = "packages/contexts/agent-execution";
async function retain(path: string) {
  const input = join(runtime!, root, path); const bytes = await readFile(input);
  assert.ok(bytes.equals(execFileSync("git", ["-C", runtime!, "show", `${pinned}:${root}/${path}`])), `Unchanged source required: ${path}`);
  const output = join(work, "subject", path); await mkdir(dirname(output), {recursive: true}); await copyFile(input, output);
  hashes.push({path: `${root}/${path}`, sha256: createHash("sha256").update(bytes).digest("hex")});
}
async function walk(path: string): Promise<void> {
  for (const entry of await readdir(join(runtime!, root, path), {withFileTypes: true})) {
    if (entry.isDirectory()) {await walk(join(path, entry.name));} else if (entry.name.endsWith(".ts")) {await retain(join(path, entry.name));}
  }
}
const commands: {command: readonly string[]; exit: number | null; stdout: string; stderr: string}[] = [];
function run(executable: string, args: readonly string[]) {
  const result = spawnSync(executable, args, {cwd: directory, env: process.env, encoding: "utf8", timeout: 60_000, maxBuffer: 4 * 1024 * 1024});
  commands.push({command: [executable, ...args], exit: result.status, stdout: result.stdout, stderr: result.stderr});
  assert.equal(result.error, undefined); assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
}
try {
  await walk("src/features/interactive-agent-session"); await retain("src/interactive-contracts.ts");
  await writeFile(join(work, "subject/package.json"), '{"type":"module","private":true}\n');
  const settings: unknown = JSON.parse(await readFile(join(cohort, "runtime/tsconfig.json"), "utf8"));
  assert.ok(typeof settings === "object" && settings !== null && "compilerOptions" in settings && typeof settings.compilerOptions === "object" && settings.compilerOptions !== null);
  await writeFile(join(work, "subject/tsconfig.json"), JSON.stringify({compilerOptions: {...settings.compilerOptions,
    noEmit: false, allowImportingTsExtensions: false, declaration: true, rootDir: "src", outDir: "dist", noPropertyAccessFromIndexSignature: false}, include: ["src/**/*.ts"]}, null, 2));
  run(compiler, ["--project", join(work, "subject/tsconfig.json"), "--pretty", "false"]);
  run(compiler, ["--project", join(directory, "tsconfig.json"), "--pretty", "false"]);
  run(process.execPath, [join(directory, "suite.ts")]);
} finally {
  await writeFile(join(directory, "execution.json"), JSON.stringify({observedAt: new Date().toISOString(), runtimeRevision: pinned, compiler: metadata, sourceHashes: hashes, commands}, null, 2) + "\n");
  await rm(work, {recursive: true, force: true});
}
