import test from 'node:test';
import assert from 'node:assert/strict';
import { layoutMap, MIN_DIST, TRUNK_W } from '../js/map/layout.js';

export function fakeContent({ regions = 3, branches = [5, 6, 4, 7], subjects = ['matte'] } = {}) {
  const index = { subjects: {}, regions: [] };
  const out = [];
  for (const s of subjects) {
    index.subjects[s] = { name: s, emoji: '🔢', gemEmoji: '🔷', color: '#3d8bff' };
    for (let r = 1; r <= regions; r++) {
      const id = `${s}-${r}`;
      out.push({
        id, subject: s, grade: r, title: `Region ${r}`, landscape: ['eng', 'fjell', 'grotte', 'vulkan', 'is', 'rom', 'skog'][r % 7],
        branches: branches.slice(0, 3 + (r % 4)).map((n, b) => ({
          id: `${id}-b${b}`, title: `Gren ${b}`, emoji: '✖️',
          stations: Array.from({ length: n }, (_, i) => ({ id: `${id}-b${b}-s${i}`, kind: 'skill', title: `S${i}`, emoji: '2️⃣' })),
        })),
        guard: { id: `${id}-vokter`, title: 'Portvokteren', emoji: '🐲' },
        gate: { id: `${id}-port`, title: 'Porten', need: 40 },
        chests: Array.from({ length: 3 + (r % 3) }, (_, k) => ({ id: `${id}-kiste-${k}`, at: 8 * (k + 1), reward: '🦜', name: 'Papegøye' })),
      });
    }
  }
  return { index, regions: out };
}

function check(content) {
  const L = layoutMap(content);
  const ids = new Set();
  for (const n of L.nodes) {
    assert.ok(!ids.has(n.id), 'duplicate node ' + n.id);
    ids.add(n.id);
    assert.ok(Number.isFinite(n.x) && Number.isFinite(n.y));
    assert.ok(n.x >= 0 && n.x <= L.width && n.y >= 0 && n.y <= L.height, 'inside world ' + n.id);
  }
  for (let i = 0; i < L.nodes.length; i++) {
    for (let j = i + 1; j < L.nodes.length; j++) {
      const a = L.nodes[i], b = L.nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      assert.ok(d >= MIN_DIST, `nodes ${a.id} and ${b.id} too close: ${d.toFixed(1)}`);
    }
  }
  return L;
}

test('all stations, guards, gates, hubs and chests are placed', () => {
  const c = fakeContent();
  const L = check(c);
  for (const r of c.regions) {
    for (const b of r.branches) for (const s of b.stations) assert.ok(L.nodeById.has(s.id), s.id);
    for (const id of [r.guard.id, r.gate.id, `${r.id}-hub`]) assert.ok(L.nodeById.has(id), id);
    for (const ch of r.chests) assert.equal(L.nodeById.get(ch.id).kind, 'chest');
  }
  const stations = c.regions.flatMap((r) => r.branches.flatMap((b) => b.stations));
  assert.equal(L.nodes.filter((n) => n.kind === 'station').length, stations.length);
});

test('no overlaps for varied shapes (1-6 branches, uneven lengths)', () => {
  for (const branches of [[1], [4, 4], [5, 6, 4], [5, 5, 5, 5, 5, 5], [8, 1, 8, 1, 8, 1], [2, 9, 3, 7]]) {
    check(fakeContent({ regions: 4, branches }));
  }
});

test('deterministic', () => {
  const a = layoutMap(fakeContent());
  const b = layoutMap(fakeContent());
  assert.deepEqual({ ...a, nodeById: 0 }, { ...b, nodeById: 0 });
});

test('edges reference real nodes; every non-hub path node is reachable from the first hub', () => {
  const L = check(fakeContent());
  const adj = new Map();
  for (const [a, b] of L.edges) {
    assert.ok(L.nodeById.has(a) && L.nodeById.has(b), `${a}->${b}`);
    (adj.get(a) || adj.set(a, []).get(a)).push(b);
  }
  const seen = new Set();
  const stack = [L.regions[0].id + '-hub'];
  while (stack.length) { const id = stack.pop(); if (seen.has(id)) continue; seen.add(id); stack.push(...(adj.get(id) || [])); }
  for (const n of L.nodes) if (n.kind !== 'chest') assert.ok(seen.has(n.id), 'unreachable ' + n.id);
});

test('bottom is the start; regions stack upwards; gate below next hub', () => {
  const c = fakeContent();
  const L = check(c);
  assert.ok(L.nodeById.get('matte-1-hub').y > L.nodeById.get('matte-2-hub').y);
  assert.ok(L.nodeById.get('matte-1-port').y > L.nodeById.get('matte-2-hub').y);
  assert.ok(L.nodeById.get('matte-1-vokter').y > L.nodeById.get('matte-1-port').y);
  for (const r of L.regions) {
    assert.ok(r.y0 < r.y1);
    for (const n of L.nodes.filter((n) => n.regionId === r.id)) assert.ok(n.y >= r.y0 && n.y <= r.y1, n.id + ' in band');
  }
  assert.equal(L.regions[0].y1 > L.regions[1].y1, true);
});

test('chests are beside the lanes (side margins), stations inside', () => {
  const L = check(fakeContent());
  for (const n of L.nodes) {
    if (n.kind === 'chest') assert.ok(n.x < 130 || n.x > TRUNK_W - 130, n.id);
  }
});

test('multiple subjects become separate trunks sharing a start; column 0 unchanged', () => {
  const one = layoutMap(fakeContent({ subjects: ['matte'] }));
  const two = check(fakeContent({ subjects: ['matte', 'norsk'] }));
  assert.equal(two.width, 2 * TRUNK_W);
  assert.ok(two.nodeById.has('start'));
  const a = two.nodeById.get('matte-1-b0-s0'), b = two.nodeById.get('norsk-1-b0-s0');
  assert.ok(b.x >= TRUNK_W && a.x < TRUNK_W);
  assert.equal(one.nodeById.get('matte-1-b0-s0').x, a.x);
});
