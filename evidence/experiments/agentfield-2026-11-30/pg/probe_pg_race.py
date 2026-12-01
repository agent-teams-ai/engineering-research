#!/usr/bin/env python3
"""Two real controllers, one synthetic interrupted root; deterministic SQL lock barrier."""
import hashlib, json, pathlib, re, select, subprocess, tempfile, time
from probe_recovery import BIN, SHA, Worker, emit
from probe_pg import DSN, PgControl, wait_calls

def sql(statement):
    return subprocess.check_output(["psql", DSN, "-X", "-qAt", "-v", "ON_ERROR_STOP=1",
                                    "-c", statement], text=True).strip()

def run():
    assert hashlib.sha256(BIN.read_bytes()).hexdigest() == SHA
    emit("race-binary", sha256=SHA)
    with tempfile.TemporaryDirectory(prefix="af-race-") as tmp:
        homes = [pathlib.Path(tmp) / n for n in ("seed", "a", "b")]
        for home in homes:
            home.mkdir()
        seed, a, b = [PgControl(str(h)) for h in homes]
        seed.env["AGENTFIELD_AGENT_DRAIN_GRACE"] = "2s"
        for c in (a, b):
            c.env.update({"AGENTFIELD_RESUME_INTERRUPTED_RUNS": "true",
                          "AGENTFIELD_RESUME_INTERRUPTED_DELAY": "8s",
                          "AGENTFIELD_RESUME_INTERRUPTED_MAX_ATTEMPTS": "1"})
        old, new = Worker("old", True), Worker("new", True)
        lock = None
        try:
            seed.start()
            seed.register(old, "old-instance")
            source = seed.execute("interrupted")
            assert re.fullmatch(r"[A-Za-z0-9_-]+", source)
            assert old.entered.wait(5)
            assert seed.wait(source, {"running"})["instance_id"] == "old-instance"
            seed.register(new, "new-instance")
            failed = seed.wait(source, {"failed"})
            assert "agent_restart_orphaned" in failed.get("status_reason", ""), failed
            assert not failed.get("restarted_as")
            seed.stop(kill=True)
            old.gate.set()
            a.start()
            b.start()
            # No row contents are changed by this fixture. Delay only the source
            # forward-pointer write, letting both startup sweeps see the same root.
            lock = subprocess.Popen(["psql", DSN, "-X", "-qAt", "-v", "ON_ERROR_STOP=1"],
                                    stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                    text=True, bufsize=1)
            lock.stdin.write("BEGIN;\nSELECT execution_id FROM executions WHERE execution_id='" + source + "' FOR UPDATE;\n")
            lock.stdin.flush()
            assert select.select([lock.stdout], [], [], 5)[0], "lock not acquired"
            assert lock.stdout.readline().strip() == source
            emit("source-row-locked", source=source)
            wait_calls(new, 2)
            assert len(new.calls) == 2
            assert not a.state(source).get("restarted_as")
            emit("both-successors-dispatched-before-pointer", worker_calls=len(new.calls))
            lock.stdin.write("COMMIT;\n\\q\n")
            lock.stdin.flush()
            assert lock.wait(timeout=5) == 0
            new.gate.set()
            deadline = time.monotonic() + 10
            rows = []
            while time.monotonic() < deadline:
                rows = json.loads(sql(
                    "SELECT COALESCE(json_agg(json_build_object('execution_id',e.execution_id,"
                    "'run_id',e.run_id,'status',e.status,'lineage',convert_from(w.metadata, 'UTF8')::jsonb->'lineage')), '[]'::json) "
                    "FROM executions e JOIN workflow_runs w ON w.run_id=e.run_id "
                    "WHERE convert_from(w.metadata, 'UTF8')::jsonb->'lineage'->>'source_execution_id'='" + source + "'"))
                if len(rows) == 2 and all(r["status"] == "succeeded" for r in rows):
                    break
                time.sleep(.2)
            emit("persisted-successors", rows=rows)
            assert len(rows) == 2 and all(r["status"] == "succeeded" for r in rows), rows
            assert len({r["run_id"] for r in rows}) == 2
            assert all(r["lineage"]["kind"] == "resume" and r["lineage"]["resume_attempt"] == 1 for r in rows)
            pointer = a.state(source)["restarted_as"]["execution_id"]
            assert pointer in {r["execution_id"] for r in rows}
            emit("race-observation-pass", source=source, pointer=pointer,
                 successors=[r["execution_id"] for r in rows], old_calls=len(old.calls),
                 replacement_calls=len(new.calls))
        except Exception:
            for c in (seed, a, b):
                if hasattr(c, "logpath") and c.logpath.exists():
                    print(c.logpath.read_text(errors="replace")[-18000:], flush=True)
            raise
        finally:
            if lock is not None and lock.poll() is None:
                lock.terminate()
                lock.wait(timeout=5)
            new.gate.set()
            old.gate.set()
            for c in (seed, a, b):
                c.stop()
            old.close()
            new.close()

if __name__ == "__main__":
    run()
