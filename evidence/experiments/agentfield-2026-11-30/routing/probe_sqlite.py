"""Disposable SQLite source extract; AgentField 1d83dbb9.
Query and update from local.go:4433-4440,5034-5036. The registration
fixture projects only relevant fields of 4352-4408; no Go server is run.
"""
import sqlite3
import sys

with sqlite3.connect(':memory:') as db:
    db.execute('''CREATE TABLE agent_nodes (
      id TEXT, version TEXT, group_id TEXT DEFAULT '', team_id TEXT DEFAULT '',
      base_url TEXT DEFAULT '', traffic_weight INTEGER NOT NULL DEFAULT 100,
      deployment_type TEXT, invocation_url TEXT, reasoners TEXT, skills TEXT,
      communication_config TEXT, health_status TEXT, lifecycle_status TEXT,
      last_heartbeat TEXT, registered_at TEXT, features TEXT, metadata TEXT,
      proposed_tags TEXT, approved_tags TEXT, instance_id TEXT,
      PRIMARY KEY(id, version))''')
    query = '''SELECT
        id, version, group_id, team_id, base_url, traffic_weight, deployment_type, invocation_url, reasoners, skills,
        communication_config, health_status, lifecycle_status, last_heartbeat,
        registered_at, features, metadata, proposed_tags, approved_tags, COALESCE(instance_id, '')
        FROM agent_nodes WHERE id = ?
        ORDER BY CASE WHEN version = '' THEN 0 ELSE 1 END, version ASC
        LIMIT 1'''
    update = 'UPDATE agent_nodes SET traffic_weight = ? WHERE id = ? AND version = ?'
    insert = 'INSERT INTO agent_nodes(id,version,traffic_weight,health_status,lifecycle_status) VALUES(?,?,?,?,?)'
    db.executemany(insert, [('node','v1',1,'inactive','ready'), ('node','v2',100,'active','ready')])
    # GetAgent returns an ordinary row, so execute_prepare.go:95-105 does not enter weighted selection.
    row = db.execute(query, ('node',)).fetchone()
    assert (row[1], row[5], row[11]) == ('v1', 1, 'inactive')
    print('PASS versioned-only GetAgent selects lexicographically first, even inactive and lower weight')
    db.execute(update, (0, 'node', 'v1'))
    row = db.execute(query, ('node',)).fetchone()
    assert (row[1], row[5]) == ('v1', 0)
    print('PASS zero persists through storage update; query still selects first version')
    # Projection of the registration upsert and zero default, not the full handler.
    weight = 0
    if weight == 0:
        weight = 100
    db.execute('''INSERT INTO agent_nodes(id,version,traffic_weight) VALUES(?,?,?)
        ON CONFLICT(id,version) DO UPDATE SET traffic_weight = excluded.traffic_weight''', ('node','v1',weight))
    assert db.execute(query, ('node',)).fetchone()[5] == 100
    print('PASS projected registration upsert can replace explicit zero with default 100')
    db.execute(insert, ('node','',7,'active','ready'))
    assert db.execute(query, ('node',)).fetchone()[1] == ''
    assert db.execute(query, ('absent',)).fetchone() is None
    print('PASS explicit unversioned preference and missing-node controls')
print(f'Python {sys.version.split()[0]}, SQLite {sqlite3.sqlite_version}; 4 cases passed')
