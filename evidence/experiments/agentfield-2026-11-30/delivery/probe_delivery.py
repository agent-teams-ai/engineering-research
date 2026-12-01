"""AgentField 1d83dbb9 SQL projections; Python stdlib, no external server.
Statements: storage/execution_webhooks.go:134-276; storage/relay.go:35-120.
Minimal fixture schema; explicit scheduling/refresh from webhook_dispatcher.go.
A child exits after a real SQLite claim commit; no actual Go handler is run.
"""
import os
import sqlite3
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

CLAIM = '''UPDATE execution_webhooks
SET status = ?, updated_at = ?
WHERE execution_id = ? AND status = ?
AND (next_attempt_at IS NULL OR next_attempt_at <= ?)'''
DUE = '''SELECT execution_id, url, secret, headers, status, attempt_count,
next_attempt_at, last_attempt_at, last_error, created_at, updated_at
FROM execution_webhooks WHERE status = ?
AND (next_attempt_at IS NULL OR next_attempt_at <= ?)
ORDER BY CASE WHEN next_attempt_at IS NULL THEN 0 ELSE 1 END,
next_attempt_at ASC, execution_id LIMIT ?'''
UPDATE = '''UPDATE execution_webhooks SET status = ?, attempt_count = ?,
next_attempt_at = ?, last_attempt_at = ?, last_error = ?, updated_at = ?
WHERE execution_id = ?'''
PUT = '''INSERT INTO execution_relay (execution_id, seq, kind, data, recorded_at)
VALUES (?, ?, ?, ?, ?) ON CONFLICT (execution_id, seq) DO NOTHING'''
READ = '''SELECT seq, kind, data, recorded_at FROM execution_relay
WHERE execution_id = ? AND seq > ? ORDER BY seq LIMIT ?'''
ACK = 'DELETE FROM execution_relay WHERE execution_id = ? AND seq <= ?'


def connect(path):
    return sqlite3.connect(path, isolation_level=None)


def claim(db, now):
    return db.execute(CLAIM, ('delivering', now, 'e', 'pending', now)).rowcount


def due(db, now):
    return db.execute(DUE, ('pending', now, 100)).fetchall()


def update(db, state, attempts, next_at, now):
    db.execute(UPDATE, (state, attempts, next_at, now, None, now, 'e'))


def put(db, seq, data):
    return db.execute(PUT, ('e', seq, 'line', data, 1)).rowcount


class DeliveryProbe(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.path = str(Path(self.tmp.name) / 'delivery.sqlite')
        self.db = connect(self.path)
        self.addCleanup(self.db.close)
        self.db.executescript('''CREATE TABLE execution_webhooks (
        execution_id TEXT PRIMARY KEY, url TEXT, secret TEXT, headers TEXT,
        status TEXT, attempt_count INTEGER, next_attempt_at INTEGER,
        last_attempt_at INTEGER, last_error TEXT, created_at INTEGER, updated_at INTEGER);
        INSERT INTO execution_webhooks VALUES ('e','fixture',NULL,'{}','pending',0,1,NULL,NULL,1,1);
        CREATE TABLE executions(execution_id TEXT PRIMARY KEY,status TEXT);
        INSERT INTO executions VALUES ('e','running');
        CREATE TABLE execution_relay (execution_id TEXT NOT NULL, seq BIGINT NOT NULL,
        kind TEXT NOT NULL, data TEXT, recorded_at TIMESTAMP NOT NULL,
        PRIMARY KEY (execution_id, seq));''')

    def test_pending_claim_one_winner_control(self):
        with connect(self.path) as other:
            self.assertEqual(claim(self.db, 2), 1)
            self.assertEqual(claim(other, 2), 0)

    def test_committed_claim_survives_child_exit_but_not_selected_by_due_scan(self):
        child = subprocess.run([sys.executable, __file__, '--claim-and-exit', self.path],
                               check=False, timeout=10)
        self.assertEqual(child.returncode, 23)
        with connect(self.path) as reopened:
            self.assertEqual(reopened.execute('SELECT status FROM execution_webhooks').fetchone(), ('delivering',))
            self.assertEqual(due(reopened, 9999), [])
            self.assertEqual(claim(reopened, 9999), 0)

    def test_running_execution_registration_is_due(self):
        self.assertEqual(self.db.execute('SELECT status FROM executions').fetchone(), ('running',))
        self.assertEqual(len(due(self.db, 2)), 1)
        self.assertEqual(claim(self.db, 2), 1)

    def test_state_update_has_no_claim_generation(self):
        self.assertEqual(claim(self.db, 2), 1)
        # Project a later Notify refresh and new claim; no concurrent timing assumption.
        with connect(self.path) as other:
            update(other, 'pending', 0, 3, 3)
            self.assertEqual(claim(other, 3), 1)
            update(other, 'delivered', 1, None, 4)
        # A stale attempt's status update is still keyed only by execution ID.
        update(self.db, 'pending', 1, 6, 5)
        self.assertEqual(len(due(self.db, 6)), 1)

    def test_relay_restart_and_exact_resend_control(self):
        self.assertEqual(put(self.db, 1, 'one'), 1)
        self.assertEqual(put(self.db, 2, 'two'), 1)
        with connect(self.path) as reopened:
            self.assertEqual(put(reopened, 2, 'two'), 0)
            self.assertEqual(put(reopened, 3, 'three'), 1)
            self.assertEqual([x[0] for x in reopened.execute(READ, ('e', 1, 200))], [2, 3])

    def test_same_sequence_different_payload_is_ignored(self):
        self.assertEqual(put(self.db, 1, 'original'), 1)
        self.assertEqual(put(self.db, 1, 'changed'), 0)
        self.assertEqual(self.db.execute(READ, ('e', 0, 200)).fetchone()[2], 'original')

    def test_deleted_acknowledged_sequence_can_be_inserted_again(self):
        self.assertEqual(put(self.db, 1, 'one'), 1)
        self.assertEqual(self.db.execute(ACK, ('e', 1)).rowcount, 1)
        # Models lost in-memory ack high-water mark after a controller restart.
        with connect(self.path) as reopened:
            self.assertEqual(put(reopened, 1, 'one'), 1)


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == '--claim-and-exit':
        db = connect(sys.argv[2])
        if claim(db, 2) != 1:
            os._exit(24)
        os._exit(23)
    print('SQLite', sqlite3.sqlite_version, flush=True)
    unittest.main(verbosity=2)
