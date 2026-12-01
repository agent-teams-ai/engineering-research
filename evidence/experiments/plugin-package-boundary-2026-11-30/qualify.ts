import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const tsc = realpathSync(join(root, "node_modules/@typescript/typescript-linux-x64/lib/tsc"));
const esbuild = realpathSync(join(root, "node_modules/@esbuild/linux-x64/bin/esbuild"));
const sha = (path: string): string => createHash("sha256").update(readFileSync(path)).digest("hex");
const observations: Array<{ name: string; bytes?: number; output?: string; installedDependency?: boolean }> = [];
const env = { ...process.env, GOMAXPROCS: "2", PNPM_MAX_WORKERS: "1", npm_config_audit: "false", npm_config_fund: "false" };

function invoke(command: string, args: string[], cwd: string, reject = false): string {
  const p = spawnSync(command, args, { cwd, env, encoding: "utf8", timeout: 120_000, maxBuffer: 4 * 1024 * 1024 });
  assert.equal(p.error, undefined, command + " " + args.join(" "));
  assert.equal(p.signal, null);
  if (reject) assert.equal(p.status, 1, p.stdout + p.stderr);
  else assert.equal(p.status, 0, command + " " + args.join(" ") + "\n" + p.stdout + p.stderr);
  return (p.stdout + p.stderr).trim();
}

function write(path: string, content: string): void {
  writeFileSync(path, content);
}
function json(path: string, value: unknown): void {
  write(path, JSON.stringify(value, null, 2) + "\n");
}

const temp = mkdtempSync(join(tmpdir(), "plugin-package-boundary-"));
const contractJs = 'export const id = "review";\n';
const contractDts = 'export interface Review { review(): number }\nexport declare const id: "review";\n';
const rootDts = 'export * from "./contract.js";\nexport * from "./implementation.js";\n';
const rootJs = 'export * from "./contract.js";\nexport * from "./implementation.js";\n';
const implementationDts = 'export declare function review(): number;\n';
const registration = 'console.log("IMPLEMENTATION_EVALUATED");\n';
const nativeImport = 'import { existsSync } from "node:fs";\nconsole.log("NATIVE_SIDE_EFFECT", typeof existsSync);\n';
const implBase = 'import { value } from "spike-impl-dep";\n';
const implFn = 'export function review() { return value; }\n';

function pack(name: string, files: Record<string, string>, fields: Record<string, unknown> = {}): string {
  const dir = join(temp, name);
  mkdirSync(dir);
  json(join(dir, "package.json"), { name, version: "1.0.0", type: "module", ...fields });
  for (const [file, source] of Object.entries(files)) write(join(dir, file), source);
  invoke("npm", ["pack", "--offline", "--ignore-scripts", "--json"], dir);
  const archive = join(dir, name + "-1.0.0.tgz");
  assert(existsSync(archive));
  return archive;
}
function combined(name: string, dependency: string, sideEffects: boolean, body: string): string {
  return pack(name, {
    "index.js": rootJs, "index.d.ts": rootDts, "contract.js": contractJs, "contract.d.ts": contractDts,
    "implementation.js": body, "implementation.d.ts": implementationDts
  }, {
    sideEffects, exports: {
      ".": { types: "./index.d.ts", import: "./index.js" },
      "./contracts": { types: "./contract.d.ts", import: "./contract.js" }
    }, dependencies: { "spike-impl-dep": "file:" + dependency }
  });
}
function consumer(name: string, packageName: string, archive: string, source: string): string {
  const dir = join(temp, "consumer-" + name);
  mkdirSync(dir);
  json(join(dir, "package.json"), { name: "consumer-" + name, version: "1.0.0", private: true, type: "module",
    packageManager: "pnpm@11.25.0", dependencies: { [packageName]: "file:" + archive } });
  write(join(dir, "entry.ts"), source);
  // Only disposable, locally created tarballs are resolved; no external fixture dependencies.
  invoke("pnpm", ["install", "--offline", "--ignore-scripts", "--lockfile-only", "--network-concurrency=1"], dir);
  invoke("pnpm", ["install", "--offline", "--ignore-scripts", "--frozen-lockfile", "--network-concurrency=1"], dir);
  return dir;
}
function installedDependency(dir: string): boolean {
  return readFileSync(join(dir, "pnpm-lock.yaml"), "utf8").includes("spike-impl-dep");
}
function typecheck(dir: string): string {
  return invoke(tsc, ["--strict", "--noEmit", "--module", "NodeNext", "--moduleResolution", "NodeNext",
    "--target", "ES2022", "--verbatimModuleSyntax", "--listFiles", "entry.ts"], dir);
}
function bundle(dir: string, name: string, platform: "browser" | "node", extra: string[] = []): { source: string; output: string } {
  const outputFile = "bundle-" + name + ".mjs";
  invoke(esbuild, ["entry.ts", "--bundle", "--tree-shaking=true", "--minify", "--format=esm",
    "--platform=" + platform, "--outfile=" + outputFile, ...extra], dir);
  const source = readFileSync(join(dir, outputFile), "utf8");
  // Browser-target JS is inspected and evaluated on Node for this portable console-only fixture.
  // This is not an actual browser or UI execution qualification.
  return { source, output: invoke(process.execPath, [outputFile], dir) };
}
function pass(name: string, dir: string, result: { source: string; output: string }, expected: string, hasDependency: boolean): void {
  assert.equal(result.output, expected, name + " observable result");
  assert.equal(installedDependency(dir), hasDependency, name + " installed dependency");
  observations.push({ name, bytes: Buffer.byteLength(result.source), output: result.output, installedDependency: hasDependency });
}

try {
  assert.equal(process.platform, "linux");
  assert.equal(process.arch, "x64");
  assert.equal(process.version, "v24.22.1");
  assert.equal(invoke("pnpm", ["--version"], temp), "11.25.0");
  assert.equal(invoke(tsc, ["--version"], temp), "Version 7.0.2");
  assert.equal(sha(tsc), "4f2de678286401759b3fb4475bafe35b8f32b4b3a07d92642bbf37eadc9b34a4");
  assert.equal(invoke(esbuild, ["--version"], temp), "0.28.1");
  invoke(tsc, ["--strict", "--noEmit", "--target", "ES2022", "--module", "NodeNext", "--moduleResolution", "NodeNext",
    "--types", "node", "--verbatimModuleSyntax", "qualify.ts"], root);
  const heavy = pack("spike-impl-dep", { "index.js": 'export const value = 42;\n',
    "index.d.ts": "export declare const value: 42;\n", "payload.txt": "x".repeat(20_000) },
    { sideEffects: false, exports: { types: "./index.d.ts", import: "./index.js" } });
  const pure = combined("spike-combined-pure", heavy, false, implBase + implFn);
  const effect = combined("spike-combined-effect", heavy, true, implBase + registration + implFn);
  const wrong = combined("spike-combined-wrong", heavy, false, implBase + registration + implFn);
  const native = combined("spike-combined-native", heavy, true, nativeImport + implBase + implFn);
  const contracts = pack("spike-contracts", { "index.js": contractJs, "index.d.ts": contractDts },
    { sideEffects: false, exports: { types: "./index.d.ts", import: "./index.js" } });
  const implementation = pack("spike-implementation", {
    "index.js": implBase + implFn, "index.d.ts": 'import type { Review } from "spike-contracts";\nexport declare const review: Review["review"];\n'
  }, { sideEffects: false, exports: { types: "./index.d.ts", import: "./index.js" },
    dependencies: { "spike-contracts": "file:" + contracts, "spike-impl-dep": "file:" + heavy } });

  const a = consumer("pure", "spike-combined-pure", pure, 'import { id } from "spike-combined-pure"; console.log(id);\n');
  typecheck(a);
  const ab = bundle(a, "browser", "browser");
  assert(!ab.source.includes("IMPLEMENTATION_EVALUATED"));
  pass("pure root pruned but implementation dependency installed", a, ab, "review", true);

  const b = consumer("effect", "spike-combined-effect", effect, 'import { id } from "spike-combined-effect"; console.log(id);\n');
  typecheck(b);
  const bb = bundle(b, "browser", "browser");
  assert(bb.source.includes("IMPLEMENTATION_EVALUATED"));
  pass("correct side effect retained from root", b, bb, "IMPLEMENTATION_EVALUATED\nreview", true);
  pass("externalized Node bundle retains runtime evaluation", b, bundle(b, "external", "node", ["--packages=external"]), "IMPLEMENTATION_EVALUATED\nreview", true);

  const c = consumer("subpath", "spike-combined-effect", effect, 'import { id } from "spike-combined-effect/contracts"; console.log(id);\n');
  const cFiles = typecheck(c);
  assert(!cFiles.includes("implementation.d.ts"));
  pass("contract subpath excludes implementation from declaration and bundle graph", c, bundle(c, "browser", "browser"), "review", true);

  const d = consumer("split", "spike-contracts", contracts, 'import { id } from "spike-contracts"; console.log(id);\n');
  const dFiles = typecheck(d);
  assert(!dFiles.includes("implementation.d.ts") && !dFiles.includes("spike-impl-dep"));
  pass("separate contracts exclude implementation dependency from install", d, bundle(d, "browser", "browser"), "review", false);
  assert.equal(ab.source, readFileSync(join(d, "bundle-browser.mjs"), "utf8"), "pure root and split yield identical minified bundle");

  const e = consumer("wrong", "spike-combined-wrong", wrong, 'import { id } from "spike-combined-wrong"; console.log(id);\n');
  typecheck(e);
  pass("negative control: dishonest sideEffects loses observable registration", e, bundle(e, "browser", "browser"), "review", true);
  assert.equal(invoke(process.execPath, ["--input-type=module", "-e", 'import {id} from "spike-combined-wrong"; console.log(id)'], e), "IMPLEMENTATION_EVALUATED\nreview");

  const f = consumer("native", "spike-combined-native", native, 'import { id } from "spike-combined-native"; console.log(id);\n');
  const rejected = invoke(esbuild, ["entry.ts", "--bundle", "--platform=browser", "--outfile=bad.mjs"], f, true);
  assert(rejected.includes("node:fs"));
  assert(!existsSync(join(f, "bad.mjs")));
  observations.push({ name: "browser rejects Node-only root graph", output: rejected, installedDependency: installedDependency(f) });
  write(join(f, "entry.ts"), 'import { id } from "spike-combined-native/contracts"; console.log(id);\n');
  typecheck(f);
  pass("native implementation excluded by explicit contract subpath", f, bundle(f, "browser", "browser"), "review", true);

  write(join(d, "entry.ts"), 'import type { Review } from "spike-contracts"; const value: Review = { review: () => 42 }; console.log(value.review());\n');
  typecheck(d);
  invoke(tsc, ["--strict", "--module", "NodeNext", "--target", "ES2022", "--verbatimModuleSyntax", "entry.ts"], d);
  const emitted = readFileSync(join(d, "entry.js"), "utf8");
  assert(!emitted.includes("spike-contracts"));
  pass("type-only contract import erased", d, bundle(d, "type", "browser"), "42", false);

  const g = consumer("implementation", "spike-implementation", implementation, 'import { review } from "spike-implementation"; console.log(review());\n');
  typecheck(g);
  pass("independent concrete implementation consumer", g, bundle(g, "node", "node"), "42", true);
  assert.equal(observations.length, 10);
  console.log(JSON.stringify({ status: "PASS", node: process.version, pnpm: "11.25.0",
    compiler: { version: "7.0.2", sha256: sha(tsc) }, bundler: { version: "0.28.1", sha256: sha(esbuild) },
    input: { harness: sha(join(root, "qualify.ts")), lock: sha(join(root, "pnpm-lock.yaml")) },
    observations, scope: "Linux x64, local tarballs, synthetic ESM, browser-target bundle evaluated on Node; no product UI, benchmark or security isolation qualification" }, null, 2));
} finally {
  rmSync(temp, { recursive: true, force: true });
}
