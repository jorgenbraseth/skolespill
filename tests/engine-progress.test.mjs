import test from 'node:test';
import assert from 'node:assert/strict';
import { makeContent } from './helpers/fixture.mjs';
import {
  emptyState, normalizeState, regionStatus, stationStatus, chestStatus, dueFacts, suggestDaily,
  todayDone, weekDays, currentRegionId, completeMission, claimChest, newlyEarnedChests, setSettings, applyMissionResult,
} from '../js/engine/progress.js';
import { record, DAY_MS } from '../js/engine/leitner.js';
import { createMission } from '../js/engine/mission.js';
import { seeded } from './helpers/prng.mjs';

const content = makeContent();
const T = new Date(2026, 11, 9, 15, 0, 0).getTime(); // Wed 9 Dec 2026, local

function withGems(state, sid, n, u = 1) {
  const g = [0, 1, 2].map((i) => i < n);
  return { ...state, stations: { ...state.stations, [sid]: { g, p: { 1: 0, 2: 0, 3: 0 }, u } } };
}

test('empty state shape', () => {
  const s = emptyState();
  assert.equal(s.v, 2); assert.deepEqual(s.settings, { daily: 3 }); assert.equal(s.playerAt, null);
});

test('normalizeState repairs garbage', () => {
  assert.deepEqual(normalizeState(null), emptyState());
  assert.deepEqual(normalizeState('x'), emptyState());
  const s = normalizeState({ facts: { a: { b: 99, d: 'x', s: 2 } }, stations: { q: { g: [1, 0] } }, settings: { daily: 99 }, events: [{ id: 1 }, { id: 2, t: 5 }] });
  assert.equal(s.facts.a.b, 5); assert.equal(s.facts.a.d, 0);
  assert.deepEqual(s.stations.q.g, [true, false, false]);
  assert.equal(s.settings.daily, 5);
  assert.equal(s.events.length, 1);
});

test('station unlock: first in branch open, next needs >= 1 gem on previous', () => {
  let s = emptyState();
  assert.equal(stationStatus(s, content, 's2', 1).open, true);
  assert.equal(stationStatus(s, content, 's3', 1).open, false);
  assert.equal(stationStatus(s, content, 'p1', 1).open, true);
  assert.equal(stationStatus(s, content, 'p2', 1).open, false);
  s = withGems(s, 's2', 1);
  assert.equal(stationStatus(s, content, 's3', 1).open, true);
  assert.equal(stationStatus(s, content, 'mix1', 1).open, false);
  s = withGems(s, 's3', 1);
  assert.equal(stationStatus(s, content, 'mix1', 1).open, true);
});

test('guard open iff region open', () => {
  const s = emptyState();
  assert.equal(stationStatus(s, content, 'g1', 1).open, true);
  assert.equal(stationStatus(s, content, 'g2', 1).open, false);
  assert.equal(stationStatus(s, content, 'g2', 2).open, true);
});

test('levels: k+1 opens when level k gem earned; closed stations have no open levels', () => {
  let s = emptyState();
  assert.deepEqual(stationStatus(s, content, 's2', 1).levelOpen, [true, false, false]);
  s = withGems(s, 's2', 1);
  assert.deepEqual(stationStatus(s, content, 's2', 1).levelOpen, [true, true, false]);
  s = withGems(s, 's2', 3);
  assert.deepEqual(stationStatus(s, content, 's2', 1).levelOpen, [true, true, true]);
  assert.deepEqual(stationStatus(emptyState(), content, 's3', 1).levelOpen, [false, false, false]);
});

test('partial progress is exposed per level and zero once the gem is earned', () => {
  let s = emptyState();
  s = completeMission(s, { sid: 's2', level: 1, kind: 'gem', completed: false, correctSoFar: 7, now: T });
  assert.equal(stationStatus(s, content, 's2', 1).partial[1], 7);
  s = completeMission(s, { sid: 's2', level: 1, kind: 'gem', completed: true, correctSoFar: 10, now: T + 1 });
  assert.equal(stationStatus(s, content, 's2', 1).partial[1], 0);
  assert.equal(stationStatus(s, content, 's2', 1).gems[0], true);
});

test('regions: first open; next region behind the gate; grade opens regions', () => {
  let s = emptyState();
  assert.equal(regionStatus(s, content, 'matte-1', 1).open, true);
  assert.equal(regionStatus(s, content, 'matte-2', 1).open, false);
  const r1 = regionStatus(s, content, 'matte-1', 1);
  assert.equal(r1.gemTotal, 18); assert.equal(r1.gateNeed, 8); assert.equal(r1.gateOpen, false);
  // 7 gems: still closed; 8 gems: open
  s = withGems(s, 's2', 3); s = withGems(s, 's3', 3); s = withGems(s, 'p1', 1);
  assert.equal(regionStatus(s, content, 'matte-1', 1).gems, 7);
  assert.equal(regionStatus(s, content, 'matte-2', 1).open, false);
  s = withGems(s, 'p1', 2);
  assert.equal(regionStatus(s, content, 'matte-1', 1).gems, 8);
  assert.equal(regionStatus(s, content, 'matte-1', 1).gateOpen, true);
  assert.equal(regionStatus(s, content, 'matte-2', 1).open, true);
});

test('profile grade: grade 2 opens region 2 and region 1 gate; grade 1 gate still needs gems', () => {
  const s = emptyState();
  assert.equal(regionStatus(s, content, 'matte-2', 2).open, true);
  assert.equal(regionStatus(s, content, 'matte-1', 2).gateOpen, true);   // region.grade < profileGrade
  assert.equal(regionStatus(s, content, 'matte-2', 2).gateOpen, false);  // grade == profileGrade: needs gems
  assert.equal(regionStatus(s, content, 'matte-2', 3).gateOpen, true);
  assert.equal(regionStatus(s, content, 'matte-1', 1).gateOpen, false);
});

test('stations in a grade-opened region still follow in-branch gem rule', () => {
  const s = emptyState();
  assert.equal(stationStatus(s, content, 's4', 2).open, true);
  assert.equal(stationStatus(s, content, 'cmp', 2).open, false);
  assert.equal(stationStatus(s, content, 's4', 1).open, false);
});

test('chests: earned by region gems, claimed separately', () => {
  let s = emptyState();
  let c = chestStatus(s, content, 'matte-1');
  assert.deepEqual(c.map((x) => x.earned), [false, false, false]);
  s = withGems(s, 's2', 3);
  c = chestStatus(s, content, 'matte-1');
  assert.deepEqual(c.map((x) => x.earned), [true, false, false]);
  assert.equal(c[0].name, 'A');
  const before = s;
  s = withGems(s, 's3', 3);
  assert.deepEqual(newlyEarnedChests(content, before, s).map((x) => x.id), ['k2']);
  s = claimChest(s, 'k1', T);
  assert.deepEqual(chestStatus(s, content, 'matte-1').map((x) => x.claimed), [true, false, false]);
  assert.equal(claimChest(s, 'k1', T).chests.length, 1);
});

test('gems are monotonic: a failed replay never removes one', () => {
  let s = withGems(emptyState(), 's2', 2);
  s = completeMission(s, { sid: 's2', level: 2, kind: 'gem', completed: false, correctSoFar: 3, now: T });
  assert.deepEqual(s.stations.s2.g, [true, true, false]);
  s = completeMission(s, { sid: 's2', level: 1, kind: 'gem', completed: false, correctSoFar: 0, now: T });
  assert.deepEqual(s.stations.s2.g, [true, true, false]);
});

test('completeMission: partial = max, never reset; refresh/record leave stations alone; immutable', () => {
  const s0 = emptyState();
  const s1 = completeMission(s0, { sid: 's2', level: 1, kind: 'gem', completed: false, correctSoFar: 6, now: T, id: 'a' });
  const s2 = completeMission(s1, { sid: 's2', level: 1, kind: 'gem', completed: false, correctSoFar: 4, now: T + 1, id: 'b' });
  assert.equal(s2.stations.s2.p[1], 6);
  assert.deepEqual(s0, emptyState());
  const s3 = completeMission(s2, { sid: 's2', level: 2, kind: 'refresh', completed: true, correctSoFar: 10, now: T + 2, id: 'c' });
  assert.deepEqual(s3.stations, s2.stations);
  assert.equal(s3.events.length, 3);
  assert.deepEqual(s3.events[2], { id: 'c', t: T + 2, type: 'mission', sid: 's2', level: 2, kind: 'refresh', completed: true, n: 10 });
});

test('todayDone counts finished (completed or capped) non-record missions of the local day', () => {
  let s = emptyState();
  const ev = (t, o) => completeMission(s, { sid: 's2', level: 1, kind: 'gem', correctSoFar: 3, now: t, ...o });
  s = ev(T, { completed: true });
  s = ev(T + 1000, { completed: false, capped: true });
  s = ev(T + 2000, { completed: false });                         // quit midway: not counted
  s = ev(T + 3000, { kind: 'record', completed: true });          // record play: not counted
  s = ev(new Date(2026, 11, 8, 23, 59).getTime(), { completed: true }); // yesterday
  s = ev(new Date(2026, 11, 10, 0, 1).getTime(), { completed: true });  // tomorrow
  assert.equal(todayDone(s, T), 2);
  assert.equal(todayDone(s, new Date(2026, 11, 9, 0, 0, 1).getTime()), 2);
  assert.equal(todayDone(emptyState(), T), 0);
});

test('weekDays: distinct local days in the ISO week (Mon-Sun)', () => {
  let s = emptyState();
  const day = (y, m, d, h = 12) => new Date(y, m, d, h).getTime();
  const add = (t) => { s = completeMission(s, { sid: 's2', level: 1, kind: 'gem', completed: true, correctSoFar: 10, now: t }); };
  add(day(2026, 11, 7)); // Monday 7 Dec
  add(day(2026, 11, 7, 18)); // same day again
  add(day(2026, 11, 9)); // Wed
  add(day(2026, 11, 13, 23)); // Sun 13 Dec 23:00
  add(day(2026, 11, 6)); // Sun 6 Dec: previous week
  add(day(2026, 11, 14)); // Mon 14 Dec: next week
  assert.equal(weekDays(s, T), 3);
  assert.equal(weekDays(s, day(2026, 11, 13)), 3);
  assert.equal(weekDays(s, day(2026, 11, 6)), 1);
  assert.equal(weekDays(emptyState(), T), 0);
});

test('dueFacts: seen facts with due <= now, ignoring unknown ids', () => {
  let s = emptyState();
  s.facts['mul:2x1'] = record(null, true, 1, T - 2 * DAY_MS);
  s.facts['mul:2x2'] = record(null, true, 1, T);
  s.facts['zzz:unknown'] = record(null, true, 1, T - 5 * DAY_MS);
  s.facts['mul:2x3'] = { b: 0, d: 0, s: 0, c: 0, w: 0, ms: 0, u: 0 };
  assert.deepEqual(dueFacts(s, content, T), ['mul:2x1']);
  assert.deepEqual(dueFacts(s, content, T + DAY_MS), ['mul:2x1', 'mul:2x2']);
  assert.equal(stationStatus(s, content, 's2', 1, T).dueCount, 1);
});

test('suggestDaily: fresh learner gets new stations (one per branch), level 1', () => {
  const s = emptyState();
  const d = suggestDaily(s, content, 1, T);
  assert.deepEqual(d.map((x) => x.sid).sort(), ['p1', 's2']);
  assert.ok(d.every((x) => x.level === 1 && x.kind === 'gem'));
});

test('suggestDaily: continue + new, no duplicates, respects settings.daily', () => {
  let s = withGems(emptyState(), 's2', 1, 100);
  s = withGems(s, 'p1', 2, 200);
  let d = suggestDaily(s, content, 1, T);
  assert.equal(d.length, 3);
  assert.deepEqual(d[0], { sid: 'p1', level: 3, kind: 'gem' }); // most recently played first
  assert.deepEqual(d[1], { sid: 's3', level: 1, kind: 'gem' }); // frontier of the branch with the fewest gems
  assert.deepEqual(d[2], { sid: 's2', level: 2, kind: 'gem' }); // slot 3 = more "continue"
  const keys = d.map((x) => x.sid + ':' + x.level);
  assert.equal(new Set(keys).size, keys.length);
  s = setSettings(s, { daily: 5 }, T);
  d = suggestDaily(s, content, 1, T);
  assert.ok(d.length <= 5 && d.length >= 4);
  assert.equal(new Set(d.map((x) => x.sid + ':' + x.level)).size, d.length);
  s = setSettings(s, { daily: 1 }, T);
  assert.equal(suggestDaily(s, content, 1, T).length, 1);
});

test('suggestDaily: refresh first when >= 5 facts are due', () => {
  let s = withGems(emptyState(), 's2', 1, 10);
  for (let i = 1; i <= 5; i++) s.facts[`mul:2x${i}`] = record(null, true, 1, T - 3 * DAY_MS);
  const d = suggestDaily(s, content, 1, T);
  assert.equal(d[0].kind, 'refresh');
  assert.equal(d[0].sid.length > 0, true);
  assert.ok(content.stations.has(d[0].sid));
  assert.ok(d.slice(1).every((x) => x.kind === 'gem'));
  // 4 due facts: no refresh
  delete s.facts['mul:2x5'];
  assert.ok(suggestDaily(s, content, 1, T).every((x) => x.kind === 'gem'));
});

test('suggestDaily: grade 2 learner starts in region 2; guard only when nothing else is new', () => {
  const s = emptyState();
  const d = suggestDaily(s, content, 2, T);
  assert.ok(d.length >= 1);
  // current region = grade-2 region (matte-2); new stations come from there first
  assert.ok(d.every((x) => ['s4', 'g2'].includes(x.sid)));
  assert.equal(d[0].sid, 's4');
});

test('suggestDaily: finished everything => fewer suggestions, never throws', () => {
  let s = emptyState();
  for (const id of content.stations.keys()) s = withGems(s, id, 3);
  assert.deepEqual(suggestDaily(s, content, 7, T), []);
});

test('applyMissionResult: merges facts, gem, playerAt, event; records only for record missions', () => {
  const rng = seeded(11);
  let s = emptyState();
  const m = createMission({ content, state: s, sid: 's2', level: 1, kind: 'gem', now: T, rng });
  while (!m.isDone()) { const q = m.next(); m.answer(q, q.a, 900); }
  const r = applyMissionResult(s, m, { completed: true, score: 500, gameId: 'calm' }, T + 5000);
  assert.equal(r.gemEarned, true);
  assert.deepEqual(r.state.stations.s2.g, [true, false, false]);
  assert.equal(r.state.playerAt, 's2');
  assert.ok(Object.keys(r.state.facts).length >= 4);
  assert.deepEqual(r.state.records, {});
  assert.equal(r.state.events.length, 1);
  assert.equal(r.state.events[0].completed, true);
  assert.equal(todayDone(r.state, T + 5000), 1);
  assert.equal(s.facts['mul:2x1'], undefined); // input untouched

  const m2 = createMission({ content, state: r.state, sid: 's2', level: 1, kind: 'record', now: T + 9000, rng });
  const q = m2.next(); m2.answer(q, q.a, 500);
  const r2 = applyMissionResult(r.state, m2, { completed: false, score: 800, gameId: 'whack' }, T + 9500);
  assert.equal(r2.newBest, true);
  assert.equal(r2.gemEarned, false);
  assert.equal(r2.state.records['s2:1:whack'], 800);
  const r3 = applyMissionResult(r2.state, m2, { completed: false, score: 300, gameId: 'whack' }, T + 9600);
  assert.equal(r3.newBest, false);
  assert.equal(r3.state.records['s2:1:whack'], 800);
});

test('applyMissionResult: quitting midway keeps partial, no gem, not counted as finished', () => {
  const rng = seeded(5);
  const s = emptyState();
  const m = createMission({ content, state: s, sid: 's2', level: 1, kind: 'gem', now: T, rng });
  for (let i = 0; i < 4; i++) { const q = m.next(); m.answer(q, q.a, 700); }
  const r = applyMissionResult(s, m, { completed: false, capped: false }, T + 100);
  assert.equal(r.gemEarned, false);
  assert.equal(r.state.stations.s2.p[1], 4);
  assert.equal(todayDone(r.state, T + 100), 0);
});

// ---- current region / grade-based suggestions (small 3-region fixture)
function threeRegions() {
  const mk = (n) => ({
    id: `r${n}`, subject: 'matte', grade: n, title: `R${n}`,
    branches: [{ id: `b${n}`, stations: [{ id: `x${n}a`, kind: 'skill' }, { id: `x${n}b`, kind: 'skill' }] }],
    guard: { id: `gd${n}`, title: 'G' }, gate: { id: `gt${n}`, need: 99 }, chests: [],
  });
  const regions = [mk(1), mk(3), mk(5)];
  const stations = new Map();
  for (const r of regions) {
    r.branches[0].stations.forEach((s, i) => stations.set(s.id, { id: s.id, kind: 'skill', regionId: r.id, branchId: r.branches[0].id, indexInBranch: i, factIds: [] }));
    stations.set(r.guard.id, { id: r.guard.id, kind: 'guard', regionId: r.id, branchId: null, indexInBranch: -1, factIds: [] });
  }
  return { regions, stations, facts: new Map() };
}

test('currentRegionId: grade match, above max -> highest, playerAt wins', () => {
  const c = threeRegions();
  assert.equal(currentRegionId(emptyState(), c, 3), 'r3');
  assert.equal(currentRegionId(emptyState(), c, 1), 'r1');
  assert.equal(currentRegionId(emptyState(), c, 9), 'r5');
  assert.equal(currentRegionId({ ...emptyState(), playerAt: 'x1a' }, c, 3), 'r1');
});

test('suggestDaily: grade-3 learner gets stations from the grade-3 region', () => {
  const c = threeRegions();
  const d = suggestDaily(emptyState(), c, 3, T);
  assert.deepEqual(d.map((x) => x.sid), ['x3a']);
});

test('suggestDaily: when the current region has nothing new, next higher open region', () => {
  const c = threeRegions();
  let s = emptyState();
  for (const sid of ['x3a', 'x3b', 'gd3']) s = withGems(s, sid, 3);
  const d = suggestDaily(s, c, 4, T); // grade 4 -> current r3 (highest <= 4); r5 not open? grade 4 < 5 but gate open via gems?
  assert.ok(d.every((x) => x.sid.startsWith('x1') || x.sid.startsWith('x5') || x.sid.startsWith('gd')));
  const d3 = suggestDaily(s, c, 3, T);
  // r5 is closed (gate need 99, grade 3), so fall back to lower region r1
  assert.deepEqual(d3.map((x) => x.sid), ['x1a']);
});

test('suggestDaily: next higher open region is preferred over lower ones', () => {
  const c = threeRegions();
  c.regions[1].gate.need = 1; // r3 gate opens with 1 gem -> r5 open
  let s = withGems(emptyState(), 'x3a', 3);
  for (const sid of ['x3b', 'gd3']) s = withGems(s, sid, 3);
  const d = suggestDaily(s, c, 3, T);
  assert.deepEqual(d.map((x) => x.sid), ['x5a']);
});

test('suggestDaily: grade above max region -> highest region', () => {
  const c = threeRegions();
  const d = suggestDaily(emptyState(), c, 9, T);
  assert.deepEqual(d.map((x) => x.sid), ['x5a']);
});
