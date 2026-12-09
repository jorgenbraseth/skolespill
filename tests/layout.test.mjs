import test from 'node:test';
import assert from 'node:assert/strict';
import { layoutMap, makeTrailIndex, MIN_DIST, TRUNK_W } from '../js/map/layout.js';

const LANDS = ['eng', 'fjell', 'grotte', 'vulkan', 'is', 'rom', 'skog'];

// New format: regions with 3 legs; `shape` = stations per branch for each leg. old = branches-only region.
export function fakeContent({ regions = 3, shape = [[8, 7, 8], [7, 8, 6, 7], [7, 7, 8]], subjects = ['matte'], old = false, chests = 9 } = {}) {
  const index = { subjects: {}, regions: [] };
  const out = [];
  for (const s of subjects) {
    index.subjects[s] = { name: s, emoji: '🔢', gemEmoji: '🔷', color: '#3d8bff' };
    for (let r = 1; r <= regions; r++) {
      const id = `${s}-${r}`;
      const mkBranches = (lid, lens) => lens.map((n, b) => ({
        id: `${lid}-b${b}`, title: `Gren ${b}`, emoji: '✖️',
        stations: Array.from({ length: n }, (_, i) => ({ id: `${lid}-b${b}-s${i}`, kind: 'skill', title: `S${i}`, emoji: '2️⃣' })),
      }));
      const reg = {
        id, subject: s, grade: r, title: `Region ${r}`, landscape: LANDS[r % 7],
        guard: { id: `${id}-vokter`, title: 'Portvokteren', emoji: '🐲' },
        gate: { id: `${id}-port`, title: 'Porten', need: 40, style: 'castle' },
        chests: Array.from({ length: chests }, (_, k) => ({ id: `${id}-kiste-${k}`, at: 8 * (k + 1), reward: '🦜', name: 'Papegøye' })),
      };
      if (old) reg.branches = mkBranches(id, shape.flat().slice(0, 4 + (r % 3)));
      else {
        reg.legs = shape.map((lens, li) => {
          const lid = `${id}-e${li + 1}`;
          const lg = { id: lid, title: `Etappe ${li + 1}`, landscape: LANDS[(r + li) % 7], branches: mkBranches(lid, lens) };
          if (li < shape.length - 1) lg.gate = { id: `${lid}-port`, title: `Port ${li + 1}`, need: 20, style: ['bridge', 'cliff', 'hedge'][li % 3] };
          return lg;
        });
      }
      out.push(reg);
    }
  }
  return { index, regions: out };
}

const stationsOf = (r) => (r.legs ? r.legs.flatMap((l) => l.branches) : r.branches).flatMap((b) => b.stations);

function check(content) {
  const L = layoutMap(content);
  const ids = new Set();
  for (const n of L.nodes) {
    assert.ok(!ids.has(n.id), 'duplicate node ' + n.id);
    ids.add(n.id);
    assert.ok(Number.isFinite(n.x) && Number.isFinite(n.y));
    assert.ok(n.x >= 0 && n.x <= L.width && n.y >= 0 && n.y <= L.height, 'inside world ' + n.id);
  }
  const sorted = [...L.nodes].sort((a, b) => a.y - b.y);
  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length && sorted[j].y - sorted[i].y < MIN_DIST; j++) {
      const a = sorted[i], b = sorted[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      assert.ok(d >= MIN_DIST, `nodes ${a.id} and ${b.id} too close: ${d.toFixed(1)}`);
    }
  }
  return L;
}

test('all stations, guards, gates, hubs and chests are placed (new legs format)', () => {
  const c = fakeContent();
  const L = check(c);
  for (const r of c.regions) {
    for (const s of stationsOf(r)) assert.ok(L.nodeById.has(s.id), s.id);
    for (const id of [r.guard.id, r.gate.id, `${r.id}-hub`]) assert.ok(L.nodeById.has(id), id);
    for (const ch of r.chests) assert.equal(L.nodeById.get(ch.id).kind, 'chest');
  }
  assert.equal(L.nodes.filter((n) => n.kind === 'station').length, c.regions.reduce((a, r) => a + stationsOf(r).length, 0));
});

test('old format (branches only) still lays out: one leg per region with the region gate', () => {
  const c = fakeContent({ old: true });
  const L = check(c);
  assert.equal(L.legs.length, c.regions.length);
  for (const r of c.regions) {
    for (const s of stationsOf(r)) assert.ok(L.nodeById.has(s.id), s.id);
    const g = L.nodeById.get(r.gate.id);
    assert.equal(g.kind, 'gate'); assert.ok(g.legId); assert.equal(g.last, true);
  }
});

test('every leg has a gate with legId/gateStyle/last; legs are stacked and contiguous', () => {
  const c = fakeContent();
  const L = check(c);
  assert.equal(L.legs.length, c.regions.length * 3);
  for (const r of c.regions) {
    const legs = L.legs.filter((l) => l.regionId === r.id).sort((a, b) => a.index - b.index);
    assert.equal(legs.length, 3);
    legs.forEach((lg, i) => {
      const g = L.nodeById.get(lg.gateId);
      assert.equal(g.kind, 'gate'); assert.equal(g.legId, lg.id);
      assert.equal(g.last, i === 2);
      assert.ok(g.gateStyle);
      assert.equal(g.id, i === 2 ? r.gate.id : r.legs[i].gate.id);
      assert.ok(lg.y0 < lg.y1 && Math.abs(g.y - lg.y0) < 1, 'gate at the top of its leg');
      if (i > 0) assert.equal(lg.y1, legs[i - 1].y0);
    });
    for (const lg of r.legs) for (const b of lg.branches) for (const s of b.stations) {
      const n = L.nodeById.get(s.id);
      assert.equal(n.legId, lg.id);
      const leg = L.legs.find((l) => l.id === lg.id);
      assert.ok(n.y > leg.y0 && n.y < leg.y1, s.id + ' inside its leg');
    }
  }
});

test('edges connect every station to its leg gate path (guard before the region gate)', () => {
  const c = fakeContent();
  const L = check(c);
  const adj = new Map();
  for (const [a, b] of L.edges) {
    assert.ok(L.nodeById.has(a) && L.nodeById.has(b), `${a}->${b}`);
    (adj.get(a) || adj.set(a, []).get(a)).push(b);
  }
  const reach = (from, stopAt) => { const seen = new Set(); const st = [from]; while (st.length) { const id = st.pop(); if (seen.has(id)) continue; seen.add(id); if (id === stopAt) continue; st.push(...(adj.get(id) || [])); } return seen; };
  const hub = reach(`${c.regions[0].id}-hub`);
  for (const n of L.nodes) if (n.kind !== 'chest') assert.ok(hub.has(n.id), 'unreachable ' + n.id);
  for (const r of c.regions) r.legs.forEach((lg, i) => {
    const gateId = i === 2 ? r.gate.id : lg.gate.id;
    const entry = i === 0 ? `${r.id}-hub` : r.legs[i - 1].gate.id;
    const seen = reach(entry, gateId);
    for (const b of lg.branches) for (const s of b.stations) assert.ok(seen.has(s.id), `${s.id} on the way to ${gateId}`);
    assert.ok(seen.has(gateId));
    if (i === 2) { // guard comes before the region gate
      const g = reach(entry, r.guard.id);
      for (const b of lg.branches) for (const s of b.stations) assert.ok(g.has(s.id));
      assert.ok((adj.get(r.guard.id) || []).includes(r.gate.id));
    }
  });
  assert.equal(L.trails.length, L.edges.length);
  L.trails.forEach((t, i) => { assert.deepEqual([t.a, t.b], L.edges[i]); assert.ok(t.pts.length >= 2); });
});

test('no overlaps for varied shapes (1-6 branches, uneven lengths, empty branches)', () => {
  for (const shape of [[[1], [1], [1]], [[4, 4], [5], [3, 3, 3]], [[5, 6, 4], [8, 1, 8, 1, 8, 1], [2, 9, 3, 7]], [[6, 6, 6, 6, 6, 6], [6, 6], [10]]]) {
    check(fakeContent({ regions: 3, shape }));
  }
  check(fakeContent({ regions: 2, shape: [[3], [3], [3]], chests: 0 }));
});

test('deterministic', () => {
  const a = layoutMap(fakeContent());
  const b = layoutMap(fakeContent());
  assert.deepEqual({ ...a, nodeById: 0 }, { ...b, nodeById: 0 });
});

test('world size for ~75 stations x 7 regions is reasonable, and the route meanders sideways', () => {
  const c = fakeContent({ regions: 7 });
  const L = check(c);
  assert.equal(L.width, TRUNK_W);
  assert.ok(L.width >= 2400 && L.width <= 3200);
  assert.ok(L.height > 15000 && L.height < 60000, 'height ' + L.height);
  const xs = L.nodes.filter((n) => n.kind === 'gate').map((n) => n.x);
  assert.ok(Math.max(...xs) - Math.min(...xs) > 400, 'gates wander left/right');
  const per = L.nodes.filter((n) => n.kind === 'station').length / 7;
  assert.ok(per >= 60, 'stations per region ' + per);
});

test('bottom is the start; regions stack upwards; gate below next hub', () => {
  const L = check(fakeContent());
  assert.ok(L.nodeById.get('matte-1-hub').y > L.nodeById.get('matte-2-hub').y);
  assert.ok(L.nodeById.get('matte-1-port').y > L.nodeById.get('matte-2-hub').y);
  assert.ok(L.nodeById.get('matte-1-vokter').y > L.nodeById.get('matte-1-port').y);
  for (const r of L.regions) {
    assert.ok(r.y0 < r.y1);
    for (const n of L.nodes.filter((n) => n.regionId === r.id && n.kind !== 'chest')) assert.ok(n.y >= r.y0 - 0.5 && n.y <= r.y1, n.id + ' in region');
  }
  assert.equal(L.regions[0].y1 > L.regions[1].y1, true);
});

test('chests sit in nooks: about three per leg, away from every trail', () => {
  const c = fakeContent();
  const L = check(c);
  const idx = makeTrailIndex(L);
  const chests = L.nodes.filter((n) => n.kind === 'chest');
  assert.equal(chests.length, c.regions.length * 9);
  for (const ch of chests) {
    assert.ok(idx.dist(ch.x, ch.y, 400) >= 120, `${ch.id} too close to a trail`);
    assert.ok(ch.x > 80 && ch.x < TRUNK_W - 80);
  }
  for (const lg of L.legs) assert.equal(chests.filter((ch) => ch.legId === lg.id).length, 3);
});

test('multiple subjects become separate trunks sharing a start; column 0 unchanged', () => {
  const one = layoutMap(fakeContent({ subjects: ['matte'] }));
  const two = check(fakeContent({ subjects: ['matte', 'norsk'] }));
  assert.equal(two.width, 2 * TRUNK_W);
  assert.ok(two.nodeById.has('start'));
  const a = two.nodeById.get('matte-1-e1-b0-s0'), b = two.nodeById.get('norsk-1-e1-b0-s0');
  assert.ok(b.x >= TRUNK_W && a.x < TRUNK_W);
  assert.equal(one.nodeById.get('matte-1-e1-b0-s0').x, a.x);
});
