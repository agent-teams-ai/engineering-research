import assert from "node:assert/strict";
import {mkdtemp, readFile, realpath, rm, symlink, lstat, readlink} from "node:fs/promises";
import {createRequire} from "node:module";
import {createServer} from "node:net";
import {tmpdir} from "node:os";
import {dirname, isAbsolute, join, relative, resolve} from "node:path";
import {execFileSync} from "node:child_process";
import EmbeddedPostgres from "embedded-postgres";
import {ownedPool} from "./pool.ts";

/** Only this fixture's Linux x64 package and temporary cluster are touched. */
export async function createCluster() {
  assert.equal(process.platform, "linux"); assert.equal(process.arch, "x64");
  assert.notEqual(process.getuid?.(), 0, "Run as an ordinary user; never create system users.");
  const requireEmbedded = createRequire(import.meta.resolve("embedded-postgres"));
  const nativePackage = dirname(dirname(requireEmbedded.resolve("@embedded-postgres/linux-x64")));
  const native = join(nativePackage, "native");
  const metadata: unknown = JSON.parse(await readFile(join(nativePackage, "package.json"), "utf8"));
  assert.ok(typeof metadata === "object" && metadata !== null && "version" in metadata);
  assert.equal(metadata.version, "18.4.0-beta.17");
  const links: unknown = JSON.parse(await readFile(join(native, "pg-symlinks.json"), "utf8"));
  assert.ok(Array.isArray(links));
  for (const link of links as readonly unknown[]) {
    assert.ok(typeof link === "object" && link !== null && "source" in link && "target" in link);
    assert.equal(typeof link.source, "string"); assert.equal(typeof link.target, "string");
    const linkPath = resolve(nativePackage, String(link.target));
    const target = resolve(nativePackage, String(link.source));
    const relativeTarget = relative(dirname(linkPath), target);
    for (const value of [linkPath, target]) {
      const bounded = relative(join(native, "lib"), value);
      assert.ok(bounded !== "" && !bounded.startsWith("..") && !isAbsolute(bounded), "Only native/lib links may be hydrated.");
    }
    try {
      assert.ok((await lstat(linkPath)).isSymbolicLink()); assert.equal(await readlink(linkPath), relativeTarget);
    } catch (error) {
      if (typeof error !== "object" || error === null || !("code" in error) || error.code !== "ENOENT") {throw error;}
      await symlink(relativeTarget, linkPath);
    }
  }
  const version = execFileSync(join(native, "bin/postgres"), ["--version"], {encoding: "utf8"}).trim();
  assert.equal(version, "postgres (PostgreSQL) 18.4");
  const reservation = createServer();
  await new Promise<void>((accept, reject) => {reservation.once("error", reject); reservation.listen(0, "127.0.0.1", accept);});
  const address = reservation.address(); assert.ok(address && typeof address !== "string");
  const port = address.port;
  await new Promise<void>((accept, reject) => reservation.close(error => error ? reject(error) : accept()));
  const root = await mkdtemp(join(tmpdir(), "TEST-continuity-pg-"));
  const databaseDir = join(root, "data"); const logs: string[] = [];
  const database = new EmbeddedPostgres({databaseDir, port, user: "postgres", password: "TEST-only-continuity",
    authMethod: "scram-sha-256", persistent: true, createPostgresUser: false,
    postgresFlags: ["-h", "127.0.0.1", "-k", "", "-c", "shared_buffers=12MB", "-c", "max_connections=12"],
    onLog: message => {logs.push(message);}, onError: error => {logs.push(String(error));}});
  const url = `postgresql://postgres:TEST-only-continuity@127.0.0.1:${port}/postgres`;
  let startAttempted = false;
  async function start() {startAttempted = true; await database.start();}
  async function stop() {if (startAttempted) {await database.stop(); startAttempted = false;}}
  try {await database.initialise(); await start();} catch (error) {
    // The instance retains the exact spawned process even if readiness failed.
    // Preserve its data directory if stopping that owned process cannot settle.
    await stop(); await rm(root, {recursive: true, force: true});
    throw new Error(`${String(error)}\n${logs.join("")}`);
  }
  async function inspect() {
    const owned = ownedPool(url); const pool = owned.pool;
    try {
      const result = await pool.query<{data_directory: string; version: string}>("SELECT current_setting('data_directory') AS data_directory, version()");
      const row = result.rows[0]; assert.ok(row);
      assert.equal(await realpath(row.data_directory), await realpath(databaseDir), "Only our owned cluster is eligible for restart.");
      return row.version;
    } finally {await owned.end();}
  }
  return {url, version, inspect, logs,
    async restart() {await inspect(); await stop(); await start();},
    async dispose() {await stop(); await rm(root, {recursive: true, force: true});},
  };
}
