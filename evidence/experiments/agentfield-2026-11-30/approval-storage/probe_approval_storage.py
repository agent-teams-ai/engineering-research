"""Deterministic SQLite transaction projection of AgentField 1d83dbb9.

Sources: webhook_approval.go:224-360; execute_approval.go:146-289;
local.go:1884-1941,1996-2073; execution_state_validation.go.
Not the upstream Go service. Separate connections, exact canonical transition
matrix, projected relevant UPDATE fields, explicit interleaving, no real webhook.
"""
import sqlite3
import tempfile
import unittest
from pathlib import Path

TRANSITIONS = {
    'unknown': {'pending'},
    'pending': {'queued', 'running', 'cancelled'},
    'queued': {'running', 'waiting', 'paused', 'succeeded', 'failed', 'cancelled', 'timeout'},
    'waiting': {'running', 'cancelled', 'failed'},
    'running': {'waiting', 'paused', 'succeeded', 'failed', 'cancelled', 'timeout'},
    'paused': {'running', 'cancelled'},
    'succeeded': set(), 'failed': set(), 'cancelled': set(),
    'timeout': {'running', 'cancelled'},
}

class Projection:
    def __init__(self, path):
        self.a = sqlite3.connect(path, isolation_level=None)
        self.b = sqlite3.connect(path, isolation_level=None)
        self.a.executescript('''
        CREATE TABLE workflow_executions(execution_id TEXT PRIMARY KEY, status TEXT,
          approval_request_id TEXT, approval_status TEXT);
        CREATE TABLE execution_records(execution_id TEXT PRIMARY KEY, status TEXT);
        INSERT INTO workflow_executions VALUES ('e', 'waiting', 'r1', 'pending');
        INSERT INTO execution_records VALUES ('e', 'waiting');
        ''')
    def close(self):
        self.a.close(); self.b.close()
    def read(self, c):
        return c.execute("SELECT status, approval_request_id, approval_status FROM workflow_executions WHERE execution_id='e'").fetchone()
    def resolve_snapshot(self, c):
        snapshot = self.read(c)
        if snapshot[0] == 'waiting' or (snapshot[0] == 'timeout' and snapshot[2] == 'pending'):
            return snapshot
        return None
    def request_snapshot(self, c):
        snapshot = self.read(c)
        if snapshot[0] != 'running' or (snapshot[1] and snapshot[2] in (None, 'pending')):
            return None
        return snapshot
    def update(self, c, target_status, request_id=None, approval_status=None):
        # A fresh read and serialized transaction: stronger than stale row writes.
        # The upstream approval closure does not recheck its earlier snapshot/round.
        c.execute('BEGIN IMMEDIATE')
        try:
            status, rid, astatus = self.read(c)
            if target_status != status and target_status not in TRANSITIONS[status]:
                c.execute('ROLLBACK')
                return False
            c.execute('''UPDATE workflow_executions SET status=?, approval_request_id=?, approval_status=?
                         WHERE execution_id=?''', (target_status, request_id if request_id is not None else rid,
                                                   approval_status if approval_status is not None else astatus, 'e'))
            c.execute('COMMIT')
            return True
        except BaseException:
            if c.in_transaction:
                c.execute('ROLLBACK')
            raise
    def resolve(self, c, snapshot, decision):
        # snapshot was admitted before lock; the projected closure uses its decision,
        # not the snapshot's identity or pending state as a compare-and-set predicate.
        if snapshot is None:
            return False
        return self.update(c, 'running' if decision in ('approved','request_changes') else 'cancelled',
                           approval_status=decision)
    def request(self, c, snapshot, rid):
        return snapshot is not None and self.update(c, 'waiting', rid, 'pending')

class ApprovalStorageProbe(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.p = Projection(str(Path(self.directory.name) / 'fixture.sqlite'))
        self.addCleanup(self.directory.cleanup)
        self.addCleanup(self.p.close)
    def test_conflicting_decisions_approve_then_reject(self):
        p=self.p; a=p.resolve_snapshot(p.a); b=p.resolve_snapshot(p.b)
        self.assertTrue(p.resolve(p.a,a,'approved'))
        self.assertTrue(p.resolve(p.b,b,'rejected'))
        self.assertEqual(p.read(p.a), ('cancelled','r1','rejected'))
    def test_terminal_guard_reject_then_approve_control(self):
        p=self.p; a=p.resolve_snapshot(p.a); b=p.resolve_snapshot(p.b)
        self.assertTrue(p.resolve(p.a,a,'rejected'))
        self.assertFalse(p.resolve(p.b,b,'approved'))
        self.assertEqual(p.read(p.a), ('cancelled','r1','rejected'))
    def test_overlapping_same_decision_is_not_single_consumption(self):
        p=self.p; a=p.resolve_snapshot(p.a); b=p.resolve_snapshot(p.b)
        self.assertTrue(p.resolve(p.a,a,'approved'))
        self.assertTrue(p.resolve(p.b,b,'approved'))
    def test_fresh_duplicate_control(self):
        p=self.p; a=p.resolve_snapshot(p.a)
        self.assertTrue(p.resolve(p.a,a,'approved'))
        self.assertIsNone(p.resolve_snapshot(p.b))
    def test_stale_round_after_successor_requested(self):
        p=self.p; a=p.resolve_snapshot(p.a); b=p.resolve_snapshot(p.b)
        self.assertTrue(p.resolve(p.a,a,'approved'))
        self.assertTrue(p.request(p.a,p.request_snapshot(p.a),'r2'))
        self.assertTrue(p.resolve(p.b,b,'approved'))
        self.assertEqual(p.read(p.a), ('running','r2','approved'))
    def test_concurrent_new_requests_overwrite_pending_round(self):
        p=self.p; self.assertTrue(p.resolve(p.a,p.resolve_snapshot(p.a),'approved'))
        a=p.request_snapshot(p.a); b=p.request_snapshot(p.b)
        self.assertTrue(p.request(p.a,a,'r2'))
        self.assertTrue(p.request(p.b,b,'r3'))
        self.assertEqual(p.read(p.a), ('waiting','r3','pending'))
    def test_cancelled_transition_guard_control(self):
        p=self.p; a=p.resolve_snapshot(p.a)
        self.assertTrue(p.update(p.b,'cancelled'))
        self.assertFalse(p.resolve(p.a,a,'approved'))
    def test_separate_commits_interrupted_between_records(self):
        p=self.p
        # Project the two independent writes in the request handler. Simulate
        # interruption AFTER the first durable commit and BEFORE the second.
        p.resolve(p.a,p.resolve_snapshot(p.a),'approved')
        p.a.execute("UPDATE execution_records SET status='running' WHERE execution_id='e'")
        self.assertIsNotNone(p.request_snapshot(p.a))
        p.a.execute("UPDATE execution_records SET status='waiting' WHERE execution_id='e'")
        self.assertEqual(p.b.execute("SELECT status FROM execution_records WHERE execution_id='e'").fetchone()[0], 'waiting')
        self.assertEqual(p.read(p.b), ('running','r1','approved'))

if __name__ == '__main__':
    print('SQLite',sqlite3.sqlite_version, flush=True)
    unittest.main(verbosity=2)
