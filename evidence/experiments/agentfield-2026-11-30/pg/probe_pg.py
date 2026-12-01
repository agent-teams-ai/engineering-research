#!/usr/bin/env python3
"""Disposable two-controller PostgreSQL probe. No production data or credentials."""
import hashlib
import os
import pathlib
import subprocess
import tempfile
import time

from probe_recovery import BIN, SHA, KEY, Control, Worker, emit

DSN = os.environ["AF_PG_URL"]
assert DSN.startswith("postgresql://") and "@127.0.0.1:15432/" in DSN

class PgControl(Control):
    def __init__(self, home):
        super().__init__(home, workers="2")
        self.env["AGENTFIELD_MAX_CONCURRENT_PER_AGENT"] = "1"
        self.env.pop("AGENTFIELD_STORAGE_LOCAL_DATABASE_PATH", None)

    def start(self):
        self.boot += 1
        self.logpath = self.home / f"boot-{self.boot}.log"
        self.log = self.logpath.open("wb")
        self.proc = subprocess.Popen(
            [str(BIN), "server", "--config", str(self.cfg),
             "--host", "127.0.0.1", "--port", str(self.port),
             "--postgres-url", DSN, "--backend-only",
             "--open=false", "--no-vc-execution", "--api-key", KEY],
            cwd=self.home, env=self.env, stdout=self.log,
            stderr=subprocess.STDOUT, **self.identity,
        )
        for _ in range(200):
            if self.proc.poll() is not None:
                raise RuntimeError("controller exited")
            try:
                if self.req("/health")[0] == 200:
                    break
            except (OSError, ValueError):
                pass
            time.sleep(.15)
        else:
            raise RuntimeError("controller readiness timeout")
        assert "Per-agent concurrency limiter enabled" in self.logpath.read_text(errors="replace")
        emit("postgres-controller-ready", port=self.port)

def wait_calls(worker, expected):
    deadline = time.monotonic() + 10
    while time.monotonic() < deadline:
        if len(worker.calls) >= expected:
            return
        time.sleep(.1)
    raise AssertionError((expected, len(worker.calls)))

def run():
    assert hashlib.sha256(BIN.read_bytes()).hexdigest() == SHA
    emit("binary", sha256=SHA)
    with tempfile.TemporaryDirectory(prefix="af-pg-") as tmp:
        dirs = [pathlib.Path(tmp) / name for name in ("a", "b")]
        for p in dirs:
            p.mkdir()
        a, b = [PgControl(str(p)) for p in dirs]
        w = Worker("shared", True)
        try:
            a.start()
            a.register(w, "shared-instance")
            b.start()
            first = a.execute("controller-a")
            wait_calls(w, 1)
            assert a.wait(first, {"running"})["status"] == "running"
            cross_a = b.state(first)
            assert cross_a["status"] == "running"
            emit("b-reads-a", body=cross_a)
            a.call("a-local-limit", "/execute/async/fixture.task",
                   {"input": {"label": "a-reject"}}, 429)
            second = b.execute("controller-b")
            wait_calls(w, 2)
            cross_b = a.wait(second, {"running"})
            emit("a-reads-b", body=cross_b, simultaneous_worker_calls=len(w.calls))
            b.call("b-local-limit", "/execute/async/fixture.task",
                   {"input": {"label": "b-reject"}}, 429)
            assert first != second and len(w.calls) == 2
            w.gate.set()
            emit("a-completed-through-b", body=b.wait(first, {"succeeded"}))
            emit("b-completed-through-a", body=a.wait(second, {"succeeded"}))
            # A fresh request after completion must be admitted again.
            third = a.execute("released-slot")
            assert a.wait(third, {"succeeded"})["status"] == "succeeded"
            assert len(w.calls) == 3
            emit("distributed-concurrency-observation-pass", worker_calls=len(w.calls))
        except Exception:
            for c in (a, b):
                if hasattr(c, "logpath") and c.logpath.exists():
                    print(c.logpath.read_text(errors="replace")[-16000:], flush=True)
            raise
        finally:
            w.gate.set()
            a.stop()
            b.stop()
            w.close()

if __name__ == "__main__":
    run()
