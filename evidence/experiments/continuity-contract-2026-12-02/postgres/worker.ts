import assert from "node:assert/strict";
import {once} from "node:events";
import {ownedPool} from "./pool.ts";

const url = process.env["CONTINUITY_TEST_DATABASE_URL"];
assert.ok(url && new URL(url).hostname === "127.0.0.1", "Only the parent-owned loopback fixture is accepted.");
const [mode, participant, intent, childCommand, pause] = process.argv.slice(2);
assert.ok(mode === "claim" || mode === "bad-before-cas" || mode === "recover");
assert.ok(participant?.startsWith("TEST-") && intent?.startsWith("TEST-") && childCommand?.startsWith("TEST-"));
const owned = ownedPool(url); const pool = owned.pool;
const timer = setTimeout(() => {console.error("Fixture worker deadline expired"); process.exit(2);}, 20_000);
function send(value: Readonly<Record<string, unknown>>) {assert.ok(process.send); process.send(value);}
try {
  const go = once(process, "message"); send({kind: "ready", pid: process.pid}); await go;
  if (mode === "recover") {
    const pending = await pool.query<{intent_id: string; child_command: string}>(
      "SELECT intent_id,child_command FROM spike_intent WHERE participant=$1 AND wake_pending=true", [participant]);
    assert.equal(pending.rowCount, 1); const row = pending.rows[0]; assert.ok(row);
    // Separately committed synthetic receiver; no provider or Temporal is executed.
    await pool.query("INSERT INTO spike_effect(effect_key,participant,child_command) VALUES($1,$2,$3) ON CONFLICT(effect_key) DO NOTHING",
      [row.child_command, participant, row.child_command]);
    await pool.query("UPDATE spike_intent SET wake_pending=false,phase='applied' WHERE intent_id=$1 AND child_command=$2", [row.intent_id, row.child_command]);
    send({kind: "result", status: "recovered", intent: row.intent_id, childCommand: row.child_command});
  } else {
    if (mode === "bad-before-cas") {
      await pool.query("INSERT INTO spike_effect(effect_key,participant,child_command) VALUES($1,$2,$3)", [childCommand, participant, childCommand]);
    }
    const client = await pool.connect(); let won = false;
    try {
      await client.query("BEGIN");
      const update = await client.query("UPDATE spike_participant SET revision=revision+1 WHERE participant=$1 AND revision=0 RETURNING participant", [participant]);
      won = update.rowCount === 1;
      if (won) {
        await client.query("INSERT INTO spike_intent(intent_id,participant,child_command,target,wake_pending,phase) VALUES($1,$2,$3,'TEST-target-B',true,'accepted')", [intent, participant, childCommand]);
        await client.query("COMMIT");
      } else {await client.query("ROLLBACK");}
    } finally {client.release();}
    const finish = won && pause === "pause" ? once(process, "message") : undefined;
    send({kind: "result", status: won ? "accepted" : "conflict", intent, childCommand});
    if (finish) {await finish;}
  }
} finally {await owned.end(); clearTimeout(timer); process.disconnect?.();}
