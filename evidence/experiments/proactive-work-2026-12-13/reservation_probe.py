"""Synthetic budget-admission probe; not an Orchestrator implementation or billing test."""
import concurrent.futures
import json
import pathlib
import sqlite3
import tempfile
import threading

CAP = 10
AMOUNT = 6

def setup(path):
    with sqlite3.connect(path) as c:
        c.execute('CREATE TABLE entries (id TEXT PRIMARY KEY, reserved INTEGER NOT NULL, actual INTEGER, state TEXT NOT NULL)')

def exposure(c):
    return c.execute("SELECT COALESCE(SUM(CASE WHEN state='pending' THEN reserved WHEN state='settled' THEN actual ELSE 0 END),0) FROM entries").fetchone()[0]

def admit(c, key, amount):
    c.execute('BEGIN IMMEDIATE')
    old = c.execute('SELECT reserved FROM entries WHERE id=?', (key,)).fetchone()
    if old is not None:
        result = 'replay' if old[0] == amount else 'conflict'
    elif exposure(c) + amount > CAP:
        result = 'denied'
    else:
        c.execute("INSERT INTO entries VALUES (?,?,NULL,'pending')", (key, amount))
        result = 'accepted'
    c.commit()
    return result

def settle(c, key, actual):
    c.execute('BEGIN IMMEDIATE')
    row = c.execute('SELECT state, actual FROM entries WHERE id=?', (key,)).fetchone()
    if row[0] == 'settled':
        result = 'replay' if row[1] == actual else 'conflict'
    else:
        c.execute("UPDATE entries SET state='settled', actual=? WHERE id=?", (actual, key))
        result = 'settled'
    c.commit()
    return result

def race(path, atomic):
    setup(path)
    gate = threading.Barrier(2)
    def worker(key):
        with sqlite3.connect(path, timeout=10) as c:
            if atomic:
                gate.wait(timeout=10)
                return admit(c, key, AMOUNT)
            observed = exposure(c)
            gate.wait(timeout=10)  # both reads precede both writes
            if observed + AMOUNT <= CAP:
                c.execute("INSERT INTO entries VALUES (?,?,NULL,'pending')", (key, AMOUNT))
                return 'accepted'
            return 'denied'
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as ex:
        results = sorted(ex.map(worker, ['A', 'B']))
    with sqlite3.connect(path) as c:
        return results, exposure(c)

def main():
    with tempfile.TemporaryDirectory() as d:
        p = pathlib.Path(d)
        trials = 30
        naive = [race(p / f'n{i}.db', False) for i in range(trials)]
        atomic = [race(p / f'a{i}.db', True) for i in range(trials)]
        assert all(x == (['accepted', 'accepted'], 12) for x in naive)
        assert all(x == (['accepted', 'denied'], 6) for x in atomic)
        hold = p / 'hold.db'; setup(hold)
        with sqlite3.connect(hold) as c:
            assert admit(c, 'A', 6) == 'accepted'
            assert admit(c, 'A', 6) == 'replay'
            assert admit(c, 'A', 5) == 'conflict'
        # Close/reopen the connection: process-local state is insufficient.
        with sqlite3.connect(hold) as c:
            # A timed-out / stopped request may still have an unsettled charge.
            assert admit(c, 'B', 6) == 'denied'
            assert settle(c, 'A', 6) == 'settled'
            assert settle(c, 'A', 6) == 'replay'
            assert settle(c, 'A', 7) == 'conflict'
            assert admit(c, 'B', 6) == 'denied'
            assert exposure(c) == 6
        premature = p / 'premature.db'; setup(premature)
        with sqlite3.connect(premature) as c:
            assert admit(c, 'A', 6) == 'accepted'
            c.execute("UPDATE entries SET state='released' WHERE id='A'")
            c.commit()  # deliberately invalid: timeout was not proof of no charge
            assert admit(c, 'B', 6) == 'accepted'
            assert settle(c, 'A', 6) == 'settled'  # actual late charge
            assert exposure(c) == 12
            assert admit(c, 'C', 1) == 'denied'
        overrun = p / 'overrun.db'; setup(overrun)
        with sqlite3.connect(overrun) as c:
            assert admit(c, 'A', 6) == 'accepted'
            assert settle(c, 'A', 11) == 'settled'  # reservation was not a proven maximum
            assert exposure(c) == 11
            assert admit(c, 'B', 1) == 'denied'
        return {'cap_units':CAP,'per_request_reservation':AMOUNT,'trials_per_race_profile':trials,
          'naive_over_admissions':sum(x[1]>CAP for x in naive), 'atomic_over_admissions':sum(x[1]>CAP for x in atomic),
          'hold_unknown_reopen': 'second request denied; replay and conflict controls passed; late charge settled once',
          'premature_release_exposure':12, 'unbounded_actual_overrun':11,
          'scope':'disposable SQLite, integer synthetic units; no provider, billing, Postgres, Temporal, or product test'}

if __name__ == '__main__':
    print(json.dumps(main(), indent=2, sort_keys=True))
