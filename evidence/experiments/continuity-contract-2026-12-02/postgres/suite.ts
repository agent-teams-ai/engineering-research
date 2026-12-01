import assert from "node:assert/strict";
import {fork, type ChildProcess} from "node:child_process";
import {writeFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {ownedPool} from "./pool.ts";
import {createCluster} from "./cluster.ts";
import {PostgresInteractiveSessionStore, migrateInteractiveSessionStore, verifyInteractiveSessionStore,
  type InteractivePostgresPool} from "./.work/subject/dist/features/interactive-agent-session/adapters/outbound/postgres-session-store.js";
import type {SessionRecord} from "./.work/subject/dist/features/interactive-agent-session/domain/session.js";

interface Reply {readonly kind: string; readonly status: string; readonly intent: string; readonly childCommand: string}
const children: ChildProcess[] = [];
function worker(url: string, mode: string, participant: string, suffix: string, pause = false) {
  const child = fork(fileURLToPath(new URL("worker.ts", import.meta.url)), [mode, participant, `TEST-intent-${suffix}`, `TEST-command-${suffix}`, pause ? "pause" : "finish"],
    {stdio: ["ignore", "pipe", "pipe", "ipc"], env: {...process.env, CONTINUITY_TEST_DATABASE_URL: url}});
  children.push(child);
  let errors = ""; child.stderr?.on("data", (data: Buffer) => {errors += data.toString();});
  let readyResolve!: () => void; const ready = new Promise<void>(resolve => {readyResolve = resolve;});
  let resultResolve!: (value: Reply) => void; let resultReject!: (error: Error) => void;
  const result = new Promise<Reply>((resolve, reject) => {resultResolve = resolve; resultReject = reject;});
  child.on("message", (value: unknown) => {
    if (typeof value !== "object" || value === null || !("kind" in value)) {return;}
    if (value.kind === "ready") {readyResolve();}
    if (value.kind === "result") {
      assert.ok("status" in value && typeof value.status === "string" && "intent" in value && typeof value.intent === "string"
        && "childCommand" in value && typeof value.childCommand === "string");
      resultResolve({kind: "result", status: value.status, intent: value.intent, childCommand: value.childCommand});
    }
  });
  const exited = new Promise<{code: number | null; signal: NodeJS.Signals | null}>(resolve => {
    child.once("error", error => {resultReject(error); readyResolve();});
    child.once("exit", (code, signal) => {resolve({code, signal}); if (code !== 0 && signal !== "SIGKILL") {resultReject(new Error(errors || `worker exited ${code}`)); readyResolve();}});
  });
  return {child, ready, result, exited, go() {child.send({go: true});}};
}
const cluster = await createCluster();
let owned = ownedPool(cluster.url, 3); let pool = owned.pool;
const observations: Readonly<Record<string, unknown>>[] = [];
const started = new Date().toISOString();
try {
  const server = await cluster.inspect();
  await migrateInteractiveSessionStore(pool); await verifyInteractiveSessionStore(pool);
  const store = new PostgresInteractiveSessionStore(pool);
  const initial: SessionRecord = {schemaVersion: 1, tenantId: "TEST-tenant", projectId: "TEST-project", sessionId: "TEST-original-session", generation: 1,
    revision: 0, configRevision: "TEST-config-1", requiredCapabilities: [], status: "opening", controlPending: false,
    limits: {queuedInputs: 2, inputBytes: 1024, events: 20, eventBytes: 2048, interactions: 4, commands: 30}, inputs: [], interactions: [], commands: [], events: []};
  assert.equal(await store.create(initial), "written");
  let arrivals = 0; let release!: () => void; const barrier = new Promise<void>(resolve => {release = resolve;});
  const backends: number[] = [];
  const racingPool: InteractivePostgresPool = {async connect() {
    const client = await pool.connect();
    backends.push((await client.query<{pid: number}>("SELECT pg_backend_pid() AS pid")).rows[0]!.pid);
    return {query: async config => {
      if (config.text.startsWith("UPDATE interactive_session_v1")) {if (++arrivals === 2) {release();} await barrier;}
      return client.query(config);
    }, release: discard => {client.release(discard);}, on: (event, listener) => {client.on(event, listener);}, removeListener: (event, listener) => {client.removeListener(event, listener);}};
  }};
  const racing = new PostgresInteractiveSessionStore(racingPool);
  const races = await Promise.all([racing.compareAndSwap(initial, {...initial, revision: 1, status: "ready"}),
    racing.compareAndSwap(initial, {...initial, revision: 1, status: "unavailable"})]);
  assert.deepEqual([...races].sort(), ["conflict", "written"]); assert.equal(new Set(backends).size, 2);
  observations.push({case: "actual-store-concurrent-CAS", outcomes: races, independentBackends: backends.length, expectedWinners: 1});
  const previous = await store.read(initial); assert.ok(previous);
  const unknownRecord: SessionRecord = {...previous, revision: 2, status: "reconcile_required",
    inputs: [{inputId: "TEST-input-original", operationId: "TEST-operation-original", content: "TEST-synthetic-content", status: "reconcile_required", delivery: "unknown", cancellationRequested: false}],
    commands: [{commandId: "TEST-command-original", fingerprint: "TEST-fingerprint", disposition: "unknown"}]};
  let commitsDropped = 0;
  const lostReply: InteractivePostgresPool = {async connect() {
    const client = await pool.connect();
    return {query: async config => {const result = await client.query(config); if (config.text === "COMMIT") {commitsDropped++; throw new Error("TEST injected loss after actual COMMIT");} return result;},
      release: discard => {client.release(discard);}, on: (event, listener) => {client.on(event, listener);}, removeListener: (event, listener) => {client.removeListener(event, listener);}};
  }};
  assert.equal(await new PostgresInteractiveSessionStore(lostReply).compareAndSwap(previous, unknownRecord), "unknown");
  assert.equal(commitsDropped, 1); assert.deepEqual(await store.read(initial), unknownRecord);
  assert.equal(await store.read({...initial, tenantId: "TEST-other-tenant"}), undefined);
  observations.push({case: "actual-store-lost-COMMIT-reply", returned: "unknown", persistedRevision: 2, originalOperationId: "TEST-operation-original", foreignTenantVisible: false});
  await pool.query(`CREATE TABLE spike_participant(participant text PRIMARY KEY,revision integer NOT NULL);
    CREATE TABLE spike_intent(intent_id text PRIMARY KEY,participant text NOT NULL UNIQUE,child_command text NOT NULL,target text NOT NULL,wake_pending boolean NOT NULL,phase text NOT NULL);
    CREATE TABLE spike_effect(effect_key text PRIMARY KEY,participant text NOT NULL,child_command text NOT NULL);`);
  await pool.query("INSERT INTO spike_participant VALUES('TEST-positive',0),('TEST-bad',0),('TEST-independent',0)");
  const candidates = [worker(cluster.url, "claim", "TEST-positive", "A", true), worker(cluster.url, "claim", "TEST-positive", "B", true)];
  await Promise.all(candidates.map(candidate => candidate.ready)); candidates.forEach(candidate => {candidate.go();});
  const replies = await Promise.all(candidates.map(candidate => candidate.result));
  assert.deepEqual(replies.map(reply => reply.status).sort(), ["accepted", "conflict"]);
  const winnerIndex = replies.findIndex(reply => reply.status === "accepted"); const winner = candidates[winnerIndex]; const winnerReply = replies[winnerIndex]; assert.ok(winner && winnerReply);
  assert.equal((await pool.query("SELECT * FROM spike_effect WHERE participant='TEST-positive'")).rowCount, 0);
  assert.equal(winner.child.kill("SIGKILL"), true); assert.equal((await winner.exited).signal, "SIGKILL");
  await Promise.all(candidates.filter(candidate => candidate !== winner).map(candidate => candidate.exited));
  await owned.end(); await cluster.restart();
  owned = ownedPool(cluster.url, 3); pool = owned.pool;
  const restored = new PostgresInteractiveSessionStore(pool); assert.deepEqual(await restored.read(initial), unknownRecord);
  const pending = await pool.query<{intent_id: string; child_command: string}>("SELECT intent_id,child_command FROM spike_intent WHERE participant='TEST-positive' AND wake_pending=true");
  assert.deepEqual(pending.rows, [{intent_id: winnerReply.intent, child_command: winnerReply.childCommand}]);
  const recovery = worker(cluster.url, "recover", "TEST-positive", "unused-recovery-identity"); await recovery.ready; recovery.go();
  const recovered = await recovery.result; assert.equal((await recovery.exited).code, 0);
  assert.equal(recovered.intent, winnerReply.intent); assert.equal(recovered.childCommand, winnerReply.childCommand);
  assert.equal((await pool.query("SELECT * FROM spike_effect WHERE participant='TEST-positive'")).rowCount, 1);
  assert.equal((await pool.query("SELECT * FROM spike_intent WHERE participant='TEST-positive' AND wake_pending=true")).rowCount, 0);
  observations.push({case: "prototype-worker-killed-after-COMMIT-before-wake", acceptedIntents: 1, effectsBeforeKill: 0, killedSignal: "SIGKILL", databaseRestarted: true,
    recoveredIntent: recovered.intent, recoveredOriginalChildCommand: recovered.childCommand, effectsAfterRecovery: 1, actualSessionUnknownSurvivedRestart: true});
  const independent = worker(cluster.url, "claim", "TEST-independent", "independent"); await independent.ready; independent.go();
  assert.equal((await independent.result).status, "accepted"); assert.equal((await independent.exited).code, 0);
  observations.push({case: "prototype-unrelated-participant", accepted: true});
  const bad = [worker(cluster.url, "bad-before-cas", "TEST-bad", "bad-A"), worker(cluster.url, "bad-before-cas", "TEST-bad", "bad-B")];
  await Promise.all(bad.map(candidate => candidate.ready)); bad.forEach(candidate => {candidate.go();});
  const badResults = await Promise.all(bad.map(candidate => candidate.result)); await Promise.all(bad.map(candidate => candidate.exited));
  assert.equal(badResults.filter(reply => reply.status === "accepted").length, 1);
  const badEffects = (await pool.query("SELECT * FROM spike_effect WHERE participant='TEST-bad'")).rowCount; assert.equal(badEffects, 2);
  assert.throws(() => {assert.equal(badEffects, 1, "one accepted continuation must not create two receiver effects");}, assert.AssertionError);
  observations.push({case: "wrong-control-dispatch-before-CAS", acceptedIntents: 1, effects: badEffects, independentOneEffectOracleRejected: true});
  await writeFile(new URL("results.json", import.meta.url), JSON.stringify({schema: "continuity-postgres-spike/v1", startedAt: started, observedAt: new Date().toISOString(),
    server, node: process.version, observations,
    scope: "Actual pinned Runtime store with real PostgreSQL18.4; injected lost COMMIT response after successful SQL. Separate private SQL intent/wake prototype with independent Node worker processes and synthetic database receiver. Graceful database restart plus forced worker kill; no DB crash/power-loss, Temporal execution, provider or product E2E qualification."}, null, 2) + "\n");
  console.log(JSON.stringify({cases: observations.length, realPostgres: server, negativeControlDetected: true}));
} finally {
  try {
    await Promise.all(children.map(async child => {
      if (child.exitCode === null && child.signalCode === null) {
        const exited = new Promise<void>(resolve => {child.once("exit", () => {resolve();});});
        child.kill("SIGKILL"); await exited;
      }
    }));
    await owned.end();
  } finally {await cluster.dispose();}
}
