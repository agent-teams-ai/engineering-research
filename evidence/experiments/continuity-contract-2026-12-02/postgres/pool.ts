import assert from "node:assert/strict";
import {Pool} from "pg";

/** Keep idle error custody and join native client end events before stopping PostgreSQL. */
export function ownedPool(connectionString: string, max = 1) {
  const pool = new Pool({connectionString, max});
  const failures: string[] = []; const ends: Promise<void>[] = [];
  pool.on("error", error => {failures.push(error.message);});
  pool.on("connect", client => {ends.push(new Promise<void>(resolve => {client.once("end", resolve);}));});
  let closing: Promise<void> | undefined;
  return {pool, end() {
    closing ??= (async () => {await pool.end(); await Promise.all(ends); assert.deepEqual(failures, [], "Unexpected idle pool errors invalidate the fixture run.");})();
    return closing;
  }};
}
