import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeLocalStorage } from './helpers/fakels.mjs';
import { seeded } from './helpers/prng.mjs';
import * as S from '../js/storage.js';
import { emptyState, normalizeState, completeMission, setSettings } from '../js/engine/progress.js';
import { record, DAY_MS } from '../js/engine/leitner.js';

const T = new Date(2026, 11, 9, 15).getTime();
let ls;
beforeEach(() => { ls = createFakeLocalStorage(); S._useBackend(ls); });

test('importable in Node without window; falls back to memory', () => {
  S._useBackend(null);
  assert.equal(typeof window, 'undefined');
  const p = S.saveProfile({ name: 'Mem', grade: 3 });
  assert.equal(S.getProfiles().length, 1);
  assert.equal(S.getProfile(p.id).name, 'Mem');
  S.setMuted(true); assert.equal(S.isMuted(), true);
});

test('profiles: uuid ids, normalised fields, createdAt kept on update', () => {
  const p = S.saveProfile({ name: '  Edgar the Great and Mighty Ruler  ', avatar: '🦊', grade: 12 });
  assert.match(p.id, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  assert.equal(p.name.length, 20); assert.equal(p.grade, 7); assert.equal(p.local, true);
  assert.ok(p.createdAt > 0);
  const again = S.saveProfile({ ...p, name: 'Edgar', grade: 0 });
  assert.equal(again.createdAt, p.createdAt); assert.equal(again.grade, 1);
  assert.equal(S.getProfiles().length, 1);
  assert.ok(ls._map.has('skolespill2.profiles'));
  const q = S.saveProfile({ name: 'Jens', grade: 3 });
  assert.notEqual(p.id, q.id);
});

test('current profile set/get/clear; delete removes state and current', () => {
  const p = S.saveProfile({ name: 'A', grade: 2 });
  S.setCurrentProfile(p.id);
  assert.equal(S.getCurrentProfile().id, p.id);
  S.saveState(p.id, emptyState());
  assert.ok(ls._map.has('skolespill2.state.' + p.id));
  S.deleteProfile(p.id);
  assert.equal(S.getCurrentProfile(), null);
  assert.equal(S.getProfiles().length, 0);
  assert.equal(ls._map.has('skolespill2.state.' + p.id), false);
  S.setCurrentProfile(null);
});

test('loadState: default for missing/corrupt; save/load roundtrip', () => {
  const p = S.saveProfile({ name: 'A', grade: 2 });
  assert.deepEqual(S.loadState(p.id), emptyState());
  ls.setItem('skolespill2.state.' + p.id, '{not json');
  assert.deepEqual(S.loadState(p.id), emptyState());
  let st = completeMission(emptyState(), { sid: 's', level: 1, kind: 'gem', completed: true, correctSoFar: 10, now: T, id: 'e1' });
  st.facts.x = record(null, true, 1, T);
  S.saveState(p.id, st);
  assert.deepEqual(S.loadState(p.id), normalizeState(st));
});

test('quota errors fall back to memory without throwing or losing data', () => {
  const p = S.saveProfile({ name: 'A', grade: 2 });
  ls.failWrites = true;
  const st = { ...emptyState(), playerAt: 'abc' };
  S.saveState(p.id, st);
  assert.equal(S.loadState(p.id).playerAt, 'abc');
  assert.equal(S.getProfiles().length, 1);
});

test('migration from v1 keys: profiles get uuids, progress dropped, once only', () => {
  ls.setItem('skolespill.profiles', JSON.stringify([{ id: 'p1abc', name: 'Edgar', avatar: '🐯', grade: 5 }, { id: 'p2', name: 'Jens', avatar: '🦊', grade: 3 }]));
  ls.setItem('skolespill.currentProfile', JSON.stringify('p2'));
  ls.setItem('skolespill.progress.p1abc', JSON.stringify({ 'whack:x': { best: 5 } }));
  ls.setItem('skolespill.muted', '1');
  const list = S.getProfiles();
  assert.equal(list.length, 2);
  assert.deepEqual(list.map((p) => p.name), ['Edgar', 'Jens']);
  assert.ok(list.every((p) => /^[0-9a-f-]{36}$/.test(p.id) && p.local === true));
  assert.equal(list[0].grade, 5); assert.equal(list[0].avatar, '🐯');
  assert.equal(S.getCurrentProfile().name, 'Jens');
  assert.equal(S.isMuted(), true);
  assert.deepEqual(S.loadState(list[0].id), emptyState());
  // old keys untouched, and a second call does not migrate again
  assert.ok(ls.getItem('skolespill.profiles'));
  S.deleteProfile(list[0].id);
  assert.equal(S.getProfiles().length, 1);
});

test('migration does not overwrite existing v2 profiles', () => {
  ls.setItem('skolespill2.profiles', JSON.stringify([{ id: 'x', name: 'New', avatar: 'a', grade: 1, createdAt: 1, local: true }]));
  ls.setItem('skolespill.profiles', JSON.stringify([{ id: 'p1', name: 'Old', avatar: 'b', grade: 4 }]));
  assert.deepEqual(S.getProfiles().map((p) => p.name), ['New']);
});

test('flags: muted, pwa hint', () => {
  assert.equal(S.isMuted(), false); S.setMuted(true); assert.equal(S.isMuted(), true); S.setMuted(false); assert.equal(S.isMuted(), false);
  assert.equal(S.isPwaHintDismissed(), false); S.dismissPwaHint(); assert.equal(S.isPwaHintDismissed(), true);
});

test('requestPersist never throws', async () => {
  assert.equal(await S.requestPersist(), false); // no navigator.storage in node
  const orig = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', { value: { storage: { persist: async () => { throw new Error('no'); } } }, configurable: true });
  assert.equal(await S.requestPersist(), false);
  Object.defineProperty(globalThis, 'navigator', { value: { storage: { persist: async () => true } }, configurable: true });
  assert.equal(await S.requestPersist(), true);
  if (orig) Object.defineProperty(globalThis, 'navigator', orig); else delete globalThis.navigator;
});

// ---------------------------------------------------------------- merge

function randomState(seed) {
  const r = seeded(seed);
  const pick = (arr) => arr[Math.floor(r() * arr.length)];
  const s = emptyState();
  for (let i = 0; i < 6; i++) {
    const id = pick(['f1', 'f2', 'f3', 'f4', 'f5']);
    s.facts[id] = { b: Math.floor(r() * 6), d: Math.floor(r() * 1000), s: 1 + Math.floor(r() * 5), c: Math.floor(r() * 5), w: Math.floor(r() * 3), ms: Math.floor(r() * 3000), u: Math.floor(r() * 20) };
  }
  for (const sid of ['a', 'b', 'c']) {
    if (r() < 0.7) s.stations[sid] = { g: [r() < 0.7, r() < 0.4, r() < 0.2], p: { 1: Math.floor(r() * 10), 2: Math.floor(r() * 15), 3: Math.floor(r() * 15) }, u: Math.floor(r() * 20) };
  }
  for (let i = 0; i < 5; i++) s.events.push({ id: pick(['e1', 'e2', 'e3', 'e4', 'e5', 'e6']), t: T + Math.floor(r() * 5), type: 'mission', sid: 'a', level: 1, kind: 'gem', completed: r() < 0.5, n: 5 });
  s.events = [...new Map(s.events.map((e) => [e.id, e])).values()];
  s.chests = ['k1', 'k2', 'k3'].filter(() => r() < 0.5);
  for (const k of ['a:1:whack', 'a:2:balloons']) if (r() < 0.6) s.records[k] = Math.floor(r() * 1000);
  s.settings = { daily: 1 + Math.floor(r() * 5), u: Math.floor(r() * 10) };
  s.playerAt = pick([null, 'a', 'b']);
  s.u = Math.floor(r() * 10);
  return s;
}

test('mergeStates is commutative and idempotent (property test)', () => {
  for (let i = 1; i <= 300; i++) {
    const a = randomState(i), b = randomState(i * 31 + 7), c = randomState(i * 17 + 3);
    const opt = { now: T };
    const ab = S.mergeStates(a, b, opt), ba = S.mergeStates(b, a, opt);
    assert.deepEqual(ab, ba, `commutative ${i}`);
    assert.deepEqual(S.mergeStates(a, a, opt), normalizeState(a), `idempotent ${i}`);
    assert.deepEqual(S.mergeStates(ab, b, opt), ab, `absorbing ${i}`);
    assert.deepEqual(S.mergeStates(ab, a, opt), ab);
    // associative as a bonus
    assert.deepEqual(S.mergeStates(S.mergeStates(a, b, opt), c, opt), S.mergeStates(a, S.mergeStates(b, c, opt), opt), `associative ${i}`);
  }
});

test('mergeStates semantics', () => {
  const a = emptyState(), b = emptyState();
  a.stations.s = { g: [true, false, false], p: { 1: 4, 2: 9, 3: 0 }, u: 5 };
  b.stations.s = { g: [false, true, false], p: { 1: 7, 2: 2, 3: 1 }, u: 8 };
  a.facts.f = { b: 3, d: 10, s: 3, c: 3, w: 0, ms: 1, u: 100 };
  b.facts.f = { b: 1, d: 99, s: 4, c: 3, w: 1, ms: 2, u: 200 };
  a.facts.only = { b: 1, d: 1, s: 1, c: 1, w: 0, ms: 1, u: 1 };
  a.events = [{ id: 'e1', t: T, type: 'mission' }, { id: 'e2', t: T + 1, type: 'mission' }];
  b.events = [{ id: 'e2', t: T + 1, type: 'mission' }, { id: 'e3', t: T + 2, type: 'mission' }];
  a.chests = ['k1']; b.chests = ['k2', 'k1'];
  a.records = { x: 5, y: 9 }; b.records = { x: 8 };
  a.settings = { daily: 4, u: 50 }; b.settings = { daily: 2, u: 60 };
  a.playerAt = 'pa'; a.u = 10; b.playerAt = 'pb'; b.u = 5;
  const m = S.mergeStates(a, b, { now: T });
  assert.deepEqual(m.stations.s, { g: [true, true, false], p: { 1: 7, 2: 9, 3: 1 }, u: 8 });
  assert.equal(m.facts.f.b, 1); assert.equal(m.facts.f.u, 200);
  assert.ok(m.facts.only);
  assert.deepEqual(m.events.map((e) => e.id), ['e1', 'e2', 'e3']);
  assert.deepEqual(m.chests, ['k1', 'k2']);
  assert.deepEqual(m.records, { x: 8, y: 9 });
  assert.equal(m.settings.daily, 2);
  assert.equal(m.playerAt, 'pa'); assert.equal(m.u, 10);
});

test('mergeStates prunes events older than 400 days', () => {
  const a = emptyState();
  a.events = [{ id: 'old', t: T - 401 * DAY_MS, type: 'mission' }, { id: 'new', t: T - 399 * DAY_MS, type: 'mission' }];
  assert.deepEqual(S.mergeStates(a, emptyState(), { now: T }).events.map((e) => e.id), ['new']);
});

test('mergeStates does not mutate its inputs', () => {
  const a = randomState(1), b = randomState(2);
  const sa = JSON.stringify(a), sb = JSON.stringify(b);
  S.mergeStates(a, b, { now: T });
  assert.equal(JSON.stringify(a), sa); assert.equal(JSON.stringify(b), sb);
});

// ---------------------------------------------------------------- export / import

test('export -> import into a fresh device restores profile and state', () => {
  const p = S.saveProfile({ name: 'Edgar', avatar: '🐯', grade: 5 });
  let st = completeMission(emptyState(), { sid: 's2', level: 1, kind: 'gem', completed: true, correctSoFar: 10, now: T, id: 'e1' });
  st.facts.f = record(null, true, 100, T);
  S.saveState(p.id, st);
  const json = S.exportProfile(p.id);
  assert.equal(JSON.parse(json).v, 2);

  const ls2 = createFakeLocalStorage();
  S._useBackend(ls2);
  assert.equal(S.getProfiles().length, 0);
  const pid = S.importProfile(json);
  assert.equal(pid, p.id);
  assert.equal(S.getProfile(pid).name, 'Edgar');
  assert.deepEqual(S.loadState(pid), normalizeState(st));
});

test('import into the same id merges instead of overwriting; importing twice is a no-op', () => {
  const p = S.saveProfile({ name: 'Edgar', grade: 5 });
  const base = emptyState();
  const a = completeMission(base, { sid: 's2', level: 1, kind: 'gem', completed: true, correctSoFar: 10, now: T, id: 'e1' });
  S.saveState(p.id, a);
  const json = S.exportProfile(p.id);
  // local progress continues after the export
  const b = completeMission(a, { sid: 's3', level: 1, kind: 'gem', completed: true, correctSoFar: 10, now: T + 1000, id: 'e2' });
  S.saveState(p.id, b);
  // another device made progress too
  const other = completeMission(base, { sid: 'p1', level: 1, kind: 'gem', completed: true, correctSoFar: 10, now: T + 500, id: 'e3' });
  const foreign = JSON.stringify({ ...JSON.parse(json), state: other });
  S.importProfile(foreign);
  const m = S.loadState(p.id);
  assert.deepEqual(['s2', 's3', 'p1'].map((s) => m.stations[s].g[0]), [true, true, true]);
  assert.equal(m.events.length, 3);
  const before = JSON.stringify(S.loadState(p.id));
  S.importProfile(foreign);
  assert.equal(JSON.stringify(S.loadState(p.id)), before);
  assert.equal(S.getProfiles().length, 1);
});

test('import rejects garbage', () => {
  for (const bad of ['', 'nope', '{}', '[]', JSON.stringify({ app: 'other', profile: { id: 'x' }, state: { v: 2 } }),
    JSON.stringify({ app: 'skolespill', profile: { id: 'x' }, state: { v: 1 } }), JSON.stringify({ app: 'skolespill', profile: {}, state: { v: 2 } })]) {
    assert.throws(() => S.importProfile(bad), /Ugyldig fil/);
  }
  assert.equal(S.getProfiles().length, 0);
});

test('exportProfile of unknown profile throws', () => {
  assert.throws(() => S.exportProfile('nope'));
});

test('settings merge picks the newer settings (setSettings keeps timestamps)', () => {
  const a = setSettings(emptyState(), { daily: 5 }, T + 10);
  const b = setSettings(emptyState(), { daily: 2 }, T + 20);
  assert.equal(S.mergeStates(a, b).settings.daily, 2);
  assert.equal(S.mergeStates(b, a).settings.daily, 2);
});
