"""Run the exact production Lua using lupa; Redis commands are a local fake.

Requires Python + lupa. No network, Redis server, credentials or database.
This validates Lua execution/ordering, not an Upstash deployment's configuration.
"""
from pathlib import Path
import re
from lupa import LuaRuntime

source = (Path(__file__).resolve().parents[2] / 'lib/ai/cost-guard.ts').read_text(encoding='utf8')
state = re.search(r'const COST_STATE_LUA = `([\s\S]*?)`;', source)[1]
scripts = {name: re.search(r'export const ' + name + r' = `([\s\S]*?)`;', source)[1].replace('${COST_STATE_LUA}', state)
           for name in ('RESERVE_COST_LUA', 'SETTLE_COST_LUA')}
store = {}
writes = []

def command(name, *args):
    if name == 'GET':
        value = store.get(args[0])
        if isinstance(value, dict): raise RuntimeError('WRONGTYPE')
        return value
    if name == 'HGET': return store.get(args[0], {}).get(args[1])
    if name == 'ZRANGEBYSCORE':
        key, low, high = args
        return lua.table_from([member for member, score in store.get(key, {}).items()
                               if float(low) <= score <= float(high)])
    if name == 'EXISTS': return int(args[0] in store)
    writes.append((name, args))
    if name == 'ZADD':
        key, score, member = args
        store.setdefault(key, {})[member] = score
        return 1
    if name == 'ZREM':
        return int(store.get(args[0], {}).pop(args[1], None) is not None)
    if name == 'SETEX':
        store[args[0]] = args[2]
        return 'OK'
    if name == 'HSET':
        store.setdefault(args[0], {}).update(zip(args[1::2], args[2::2]))
        return 1
    if name == 'MSET':
        store.update(zip(args[::2], args[1::2]))
        return 'OK'
    if name in ('HINCRBY', 'ZINCRBY'):
        key, field, delta = args if name == 'HINCRBY' else (args[0], args[2], args[1])
        counts = store.setdefault(key, {})
        counts[field] = counts.get(field, 0) + int(delta)
        return counts[field]
    if name == 'EXPIRE': return 1
    if name == 'DEL': store.pop(args[0], None); return 1
    raise RuntimeError('Unexpected Redis command')

def fail(message): raise RuntimeError(message)
lua = LuaRuntime(unpack_returned_tuples=True)
lua.globals().redis = lua.table_from({'call': command, 'pcall': command, 'error_reply': fail})

def run(name, month='ai_cost:old-month', receipt='receipt', amount=6, scope='learning', stats=None, cap=20000, now=0):
    keys = [month, receipt, month + ':learning']
    args = [str(amount), '50000', '6048000', str(cap), scope]
    if scope == 'non-learning' or stats or str(store.get(receipt)).startswith('non-learning:'):
        keys.extend([month + ':apps', month + ':callers', month + ':holds'])
    if name == 'RESERVE_COST_LUA' and scope == 'non-learning':
        args.extend(['printapp', '2026-12-31', str(now), '180000'])
    elif stats:
        args.extend(stats)
    elif name == 'SETTLE_COST_LUA' and len(keys) == 6:
        args.extend(['printapp', '2026-12-31', '', 'settle'])
    lua.globals().KEYS = lua.table_from(keys)
    lua.globals().ARGV = lua.table_from(args)
    return lua.execute(scripts[name])

store['ai_cost:old-month'] = '49990'
admissions = [run('RESERVE_COST_LUA', receipt=f'receipt-{i}')[1] for i in range(20)]
assert sum(admissions) == 1 and float(store['ai_cost:old-month']) == 49996
run('SETTLE_COST_LUA', receipt='receipt-0', amount=.06)
once = store.copy()
run('SETTLE_COST_LUA', receipt='receipt-0', amount=.06)
assert store == once and abs(float(store['ai_cost:old-month']) - 49990.06) < .00001

# Month rollover: the admitted request settles its captured month, never the new bucket.
store['ai_cost:new-month'] = '0'
run('RESERVE_COST_LUA', receipt='old-flight', amount=2)
run('SETTLE_COST_LUA', receipt='old-flight', amount=1)
assert store['ai_cost:new-month'] == '0'

# An ambiguous settlement/outage sends no commands: retained reservation remains charged.
run('RESERVE_COST_LUA', month='outage', receipt='lost-ack', amount=6)
assert float(store['outage']) == 6
run('SETTLE_COST_LUA', month='outage', receipt='lost-ack', amount=2)
run('SETTLE_COST_LUA', month='outage', receipt='lost-ack', amount=2)
assert float(store['outage']) == 2

# Unclassified spend includes numeric receipts issued before the rollout.
store.update({'mixed': '19994', 'legacy': '6'})
assert run('RESERVE_COST_LUA', 'mixed', 'study', 30000)[1] == 1
assert run('RESERVE_COST_LUA', 'mixed', 'image', 6, 'non-learning')[1] == 1
assert run('RESERVE_COST_LUA', 'mixed', 'blocked', 1)[1] == 0
assert run('RESERVE_COST_LUA', 'mixed', 'blocked', 1, 'non-learning')[1] == 0
run('SETTLE_COST_LUA', 'mixed', 'study', .06)
assert run('RESERVE_COST_LUA', 'mixed', 'blocked', .01, 'non-learning')[1] == -1
run('SETTLE_COST_LUA', 'mixed', 'legacy', 1)
run('SETTLE_COST_LUA', 'mixed', 'legacy', 0)
assert run('RESERVE_COST_LUA', 'mixed', 'retry', 5, 'non-learning')[1] == 1
run('SETTLE_COST_LUA', 'mixed', 'image', .01)
run('SETTLE_COST_LUA', 'mixed', 'image', 0)
assert float(store['mixed']) == 19994.07 and float(store['mixed:learning']) == .06

# A Flash 3.8 call spanning the price change holds the standard-rate maximum.
store.update({'january': '19980', 'january:learning': '0'})
assert run('RESERVE_COST_LUA', 'january', 'flash', 38.664, 'non-learning')[1] == -1
store.update({'january': '49980', 'january:learning': '30000'})
assert run('RESERVE_COST_LUA', 'january', 'flash', 38.664, 'non-learning')[1] == 0
assert store['january'] == '49980' and 'flash' not in store
store['january'] = '49961.336'
assert run('RESERVE_COST_LUA', 'january', 'flash', 38.664, 'non-learning')[1] == 1
assert float(store['january']) == 50000
run('SETTLE_COST_LUA', 'january', 'flash', 22.95)
run('SETTLE_COST_LUA', 'january', 'flash', 22.95)
assert float(store['january']) == 49984.286 and float(store['january:learning']) == 30000

for invalid in ('corrupt', '-1', 'NaN', 'inf', {}):
    store['bad:learning'] = invalid
    store['bad'] = '10'
    before = len(writes)
    try: run('RESERVE_COST_LUA', month='bad', receipt='bad-receipt', scope='non-learning')
    except Exception: pass
    else: raise AssertionError('Invalid learning subtotal was accepted')
    assert len(writes) == before and 'bad-receipt' not in store
    del store['bad:learning']
    store['bad'] = invalid
    before = len(writes)
    try: run('RESERVE_COST_LUA', month='bad', receipt='bad-receipt')
    except Exception: pass
    else: raise AssertionError('Invalid counter was accepted')
    assert len(writes) == before and 'bad-receipt' not in store

# A held image budget must not inflate daily spend, even with a duplicate callback.
stats = ['printapp', '2026-12-31', '0123456789abcdef']
store.update({'alerts': '31000', 'alerts:learning': '10000'})
assert run('RESERVE_COST_LUA', 'alerts', 'img', 250, 'non-learning', cap=30000)[1] == 1
result = run('SETTLE_COST_LUA', 'alerts', 'img', .06, stats=stats)
assert [float(result[i]) for i in (1, 2, 3)] == [31000.06, 21000.06, .06]
run('SETTLE_COST_LUA', 'alerts', 'img', .06, stats=stats)
run('RESERVE_COST_LUA', 'alerts', 'learning-call', 10)
run('SETTLE_COST_LUA', 'alerts', 'learning-call', 1, stats=stats)
assert store['alerts:apps'] == {'printapp': 6000000, 'printapp:count': 1, '2026-12-31': 6000000,
                                'pending': 0, 'used': '21000.06000000', 'total': '31000.06000000'}
assert store['alerts:callers'] == {'0123456789abcdef': 1}
for key in ('alerts:apps', 'alerts:callers'):
    assert ('EXPIRE', (key, 6048000)) in writes

# Only confirmed charges count toward alerts while a second image is in flight.
store['parallel'] = '9900'
for image in ('one', 'two'):
    assert run('RESERVE_COST_LUA', 'parallel', image, 272.7936, 'non-learning')[1] == 1
first = run('SETTLE_COST_LUA', 'parallel', 'one', 1.125, stats=stats)
assert [float(first[i]) for i in (1, 2, 3)] == [10173.9186, 9901.125, 1.125]
second = run('SETTLE_COST_LUA', 'parallel', 'two', 1.125, stats=stats)
assert [float(second[i]) for i in (1, 2, 3)] == [9902.25, 9902.25, 2.25]
# Simulate an acknowledgement lost after a successful settlement.
recovered = run('SETTLE_COST_LUA', 'parallel', 'two', 0, stats=stats + ['retain'])
assert [float(recovered[i]) for i in (1, 2, 3)] == [9902.25, 9902.25, 2.25]
assert store['parallel:apps']['printapp:count'] == 2

# Failed streams still consume the full reservation exactly once, before denial.
crossings = {}
for i in range(1, 75):
    receipt = f'failed-{i}'
    result = run('RESERVE_COST_LUA', 'failed', receipt, 272.7936, 'non-learning')
    if i == 74:
        assert result[1] == -1
        break
    assert result[1] == 1
    result = run('SETTLE_COST_LUA', 'failed', receipt, 0, stats=stats + ['retain'])
    run('SETTLE_COST_LUA', 'failed', receipt, 0, stats=stats + ['retain'])
    assert float(result[1]) == float(result[2]) == float(result[3]) == round(272.7936 * i, 4)
    for limit in (2000, 10000, 16000):
        if float(result[2]) > limit: crossings.setdefault(limit, i)
assert crossings == {2000: 8, 10000: 37, 16000: 59}
assert store['failed:apps']['printapp:count'] == 73 and store['failed:apps']['pending'] == 0
assert store['failed:callers'] == {'0123456789abcdef': 73}
# A delayed actual charge adjusts only the amounts.
run('SETTLE_COST_LUA', 'failed', 'failed-1', 1.125, stats=stats)
assert store['failed:apps']['printapp:count'] == 73 and store['failed:apps']['pending'] == 0
assert store['failed:apps']['printapp'] == store['failed:apps'][stats[1]] == 72 * 27279360000 + 112500000
assert float(store['failed']) == 19642.2642

# Lost admission replies. The provider is never reached. A newer live hold
# stays excluded even when the next admission is denied for lack of funds.
store['lost'] = '15000'
for i in range(16):
    assert run('RESERVE_COST_LUA', 'lost', f'lost-{i}', 273, 'non-learning')[1] == 1
assert run('RESERVE_COST_LUA', 'lost', 'live', 273, 'non-learning', now=179999)[1] == 1
assert store['lost:apps']['pending'] == 17 * 27300000000
for now in [180000, 180001]:
    result = run('RESERVE_COST_LUA', 'lost', 'denied', 500, 'non-learning', now=now)
    assert result[1] == -1 and float(result[2]) == 19641
    assert float(result[3]) == 19368 and float(result[4]) == 4368 and result[5] == stats[1]
    assert store['lost:apps']['pending'] == 27300000000
    assert 'printapp:count' not in store['lost:apps']
    assert len(store['lost:holds']) == 1

# Correcting an expired hold, retaining it and cancelling before generation
# must each affect the original amount only once.
for _ in range(2):
    run('SETTLE_COST_LUA', 'lost', 'lost-0', 1, stats=stats)
    run('SETTLE_COST_LUA', 'lost', 'lost-1', 0, stats=stats + ['retain'])
    run('SETTLE_COST_LUA', 'lost', 'lost-2', 0, stats=stats + ['cancel'])
    run('SETTLE_COST_LUA', 'lost', 'live', 0, stats=stats + ['cancel'])
    assert float(store['lost']) == 15000 + 14 * 273 + 1
    assert store['lost:apps']['pending'] == 0 and not store['lost:holds']
    assert store['lost:apps']['printapp'] == store['lost:apps'][stats[1]] == (14 * 273 + 1) * 100000000
    assert store['lost:apps']['printapp:count'] == 2 and store['lost:callers'] == {stats[2]: 2}

print('PASS: Lua admission, settlement, rollover, retained reservations, corruption, alerts, expiry and cancellation')
