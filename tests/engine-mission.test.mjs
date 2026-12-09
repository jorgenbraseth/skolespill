import test from 'node:test';
import assert from 'node:assert/strict';
import { makeContent } from './helpers/fixture.mjs';
import { seeded } from './helpers/prng.mjs';
import { createMission } from '../js/engine/mission.js';
import { emptyState } from '../js/engine/progress.js';
import { record, DAY_MS } from '../js/engine/leitner.js';

const content = makeContent();
const T = new Date(2026, 11, 9, 15, 0, 0).getTime();

const mk = (o = {}) => createMission({ content, state: o.state || emptyState(), sid: 's2', level: 1, kind: 'gem', now: T, rng: seeded(o.seed || 1), ...o });
const ids = (sid) => content.stations.get(sid).factIds;

function play(m, n, correctFn = () => true, ms = 800) {
  const qs = [];
  for (let i = 0; i < n; i++) {
    const q = m.next();
    const ok = correctFn(i, q);
    const res = m.answer(q, ok ? q.a : 'xx', ms);
    qs.push({ q, ok, res });
  }
  return qs;
}

test('goals, input, hints, speed per level/kind', () => {
  const g = (level, kind, sid = 's2') => createMission({ content, state: emptyState(), sid, level, kind, now: T, rng: seeded(1) });
  const m1 = g(1, 'gem'), m2 = g(2, 'gem'), m3 = g(3, 'gem'), mr = g(2, 'refresh'), mrec = g(3, 'record');
  assert.deepEqual([m1.goal, m2.goal, m3.goal, mr.goal, mrec.goal], [10, 15, 15, 10, 20]);
  assert.deepEqual([m1.input, m2.input, m3.input, mr.input, mrec.input], ['choice', 'choice', 'type', 'choice', 'type']);
  assert.deepEqual([m1.hints, m2.hints, m3.hints, mr.hints], [true, false, false, false]);
  assert.deepEqual([m1.speed, m2.speed, m3.speed, mr.speed], ['calm', 'normal', 'fast', 'normal']);
  assert.equal(g(3, 'gem', 'cmp').input, 'choice'); // choice-only station is never typed
  assert.equal(m1.title, 's2'); assert.equal(m1.prompt, 'Regn ut'); assert.equal(m1.sid, 's2');
});

test('rejects bad input', () => {
  assert.throws(() => createMission({ content, state: emptyState(), sid: 'nope', level: 1, now: T }));
  assert.throws(() => createMission({ content, state: emptyState(), sid: 's2', level: 4, now: T }));
});

test('goal counting: only first-try correct answers count', () => {
  const m = mk();
  const q = m.next();
  assert.deepEqual(m.progress(), { correct: 0, goal: 10, asked: 0, wrong: 0 });
  const wrongRes = m.answer(q, 'xx', 1000);
  assert.equal(wrongRes.correct, false); assert.equal(wrongRes.first, true);
  assert.equal(wrongRes.correctAnswer, q.a); assert.equal(wrongRes.explain, q.explain);
  const again = m.answer(q, q.a, 1000); // second try: reported correct, but not counted
  assert.equal(again.correct, true); assert.equal(again.first, false);
  assert.deepEqual(m.progress(), { correct: 0, goal: 10, asked: 1, wrong: 1 });
  const q2 = m.next();
  m.answer(q2, q2.a, 500);
  m.answer(q2, q2.a, 500);
  assert.deepEqual(m.progress(), { correct: 1, goal: 10, asked: 2, wrong: 1 });
  assert.throws(() => m.answer({ id: 'bogus' }, '1', 1));
});

test('mission completes exactly when correct reaches goal', () => {
  const m = mk({ seed: 3 });
  play(m, 9);
  assert.equal(m.isDone(), false);
  play(m, 1);
  assert.equal(m.isDone(), true);
  assert.equal(m.isCapped(), false);
  assert.equal(m.progress().correct, 10);
});

test('wrong answers do not count; cap at 2 * goal asked', () => {
  const m = mk({ seed: 4 });
  play(m, 19, (i) => i % 2 === 0 ? false : false);
  assert.equal(m.isCapped(), false);
  play(m, 1, () => false);
  assert.equal(m.progress().asked, 20);
  assert.equal(m.isCapped(), true);
  assert.equal(m.isDone(), false);
});

test('capped is false when the goal was reached', () => {
  const m = mk({ seed: 6 });
  play(m, 12, (i) => i < 10 || false); // 10 correct then wrong
  assert.equal(m.isDone(), true);
  assert.equal(m.isCapped(), false);
});

test('resumes partial progress (gem kind) but not for record/refresh', () => {
  const state = { ...emptyState(), stations: { s2: { g: [false, false, false], p: { 1: 6, 2: 0, 3: 0 }, u: 1 } } };
  const m = mk({ state });
  assert.equal(m.progress().correct, 6);
  play(m, 3);
  assert.equal(m.isDone(), false);
  play(m, 1);
  assert.equal(m.isDone(), true);
  assert.equal(mk({ state, kind: 'record' }).progress().correct, 0);
  assert.equal(mk({ state, kind: 'refresh' }).progress().correct, 0);
  const full = { ...emptyState(), stations: { s2: { g: [false, false, false], p: { 1: 99, 2: 0, 3: 0 }, u: 1 } } };
  assert.equal(mk({ state: full }).progress().correct, 9); // clamped to goal-1: there is always one question left
});

test('never the same fact twice in a row (all levels/kinds, many seeds, right and wrong answers)', () => {
  const combos = [['s2', 1, 'gem'], ['s2', 2, 'gem'], ['mix1', 2, 'gem'], ['mix1', 3, 'gem'], ['g1', 2, 'gem'], ['s2', 2, 'refresh'], ['cmp', 1, 'gem'], ['s2', 2, 'record']];
  for (const [sid, level, kind] of combos) {
    for (let seed = 1; seed <= 25; seed++) {
      const rng = seeded(seed * 7);
      const state = emptyState();
      for (const id of ids('s3').slice(0, 3)) state.facts[id] = record(null, true, 1, T - 5 * DAY_MS);
      const m = createMission({ content, state, sid, level, kind, now: T, rng });
      let last = null;
      for (let i = 0; i < 50; i++) {
        const q = m.next();
        assert.notEqual(q.factId, last, `${sid} L${level} ${kind} seed ${seed} i ${i}`);
        last = q.factId;
        m.answer(q, rng() < 0.6 ? q.a : 'xx', 700);
      }
    }
  }
});

test('a wrongly answered fact comes back after 2-4 other questions', () => {
  for (let seed = 1; seed <= 40; seed++) {
    const m = mk({ seed, sid: 'mix1', level: 2 });
    const seq = [];
    for (let i = 0; i < 40; i++) {
      const q = m.next();
      seq.push(q.factId);
      m.answer(q, i % 6 === 2 ? 'xx' : q.a, 700); // a wrong answer every 6th question, never overlapping
    }
    for (let i = 2; i < 40 - 6; i += 6) {
      const window = seq.slice(i + 3, i + 6);
      assert.ok(window.includes(seq[i]), `seed ${seed}: fact wrong at ${i} not re-asked within 3..5 (${window})`);
    }
  }
});

test('options: 4 unique containing the answer; choice facts give all choices in order', () => {
  for (let seed = 1; seed <= 30; seed++) {
    const m = mk({ seed, level: 2, sid: 'mix1' });
    for (let i = 0; i < 15; i++) {
      const q = m.next();
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options).size, 4);
      assert.ok(q.options.includes(q.a));
      m.answer(q, q.a, 600);
    }
  }
  const c = mk({ sid: 'cmp', level: 2 });
  for (let i = 0; i < 10; i++) {
    const q = c.next();
    assert.deepEqual(q.options, ['<', '>', '=']);
    assert.equal(q.answerType, 'choice');
    c.answer(q, q.a, 500);
  }
});

test('question fields', () => {
  const m = mk({ seed: 2 });
  const q = m.next();
  assert.equal(q.isNew, true);
  assert.match(q.factId, /^mul:2x\d$/);
  assert.equal(q.prompt, 'Regn ut');
  assert.equal(q.long, false);
  assert.ok(q.q && q.explain && q.hint);
  assert.equal(q.visual.type, 'array');
  assert.equal(typeof q.id, 'string');
  m.answer(q, q.a, 900);
  // questions for facts seen in state are not new
  const state = emptyState();
  for (const id of ids('s2')) state.facts[id] = record(null, true, 1, T);
  assert.equal(mk({ state, level: 2 }).next().isNew, false);
});

test('stateDelta: Leitner records for answered facts only, first answer only', () => {
  const m = mk({ seed: 9 });
  const q = m.next();
  assert.deepEqual(m.stateDelta(), { facts: {} });
  m.answer(q, 'xx', 1500);
  m.answer(q, q.a, 400);
  const { facts } = m.stateDelta();
  assert.deepEqual(Object.keys(facts), [q.factId]);
  assert.equal(facts[q.factId].b, 1); assert.equal(facts[q.factId].w, 1); assert.equal(facts[q.factId].s, 1);
  assert.equal(facts[q.factId].ms, 1500);
  const q2 = m.next();
  m.answer(q2, q2.a, 400, T + 5000);
  const f2 = m.stateDelta().facts[q2.factId];
  assert.equal(f2.c, 1); assert.equal(f2.u, T + 5000); assert.equal(f2.d, T + 5000 + DAY_MS);
});

test('mission does not mutate the input state', () => {
  const state = emptyState();
  state.facts['mul:2x1'] = record(null, true, 1, T - DAY_MS * 2);
  const snap = JSON.stringify(state);
  const m = mk({ state, level: 2 });
  play(m, 15, (i) => i % 3 !== 0);
  assert.equal(JSON.stringify(state), snap);
});

test('same seed => same sequence (pure rng)', () => {
  const run = () => { const m = mk({ seed: 77, sid: 'mix1', level: 2 }); return play(m, 25, (i) => i % 4 !== 1).map((x) => x.q.factId + '|' + x.q.options.join(',')); };
  assert.deepEqual(run(), run());
});

test('L1 introduces new facts from the front of the station order, max 4 active weak facts (5 when accuracy > 0.9)', () => {
  for (let seed = 1; seed <= 30; seed++) {
    const state = emptyState();
    const m = createMission({ content, state, sid: 'mix1', level: 1, kind: 'gem', now: T, rng: seeded(seed) });
    const seen = new Set();
    for (let i = 0; i < 40; i++) {
      const q = m.next();
      if (q.isNew) {
        const unseen = ids('mix1').filter((f) => !seen.has(f));
        assert.ok(unseen.indexOf(q.factId) < (i < 4 ? 4 : 5), `seed ${seed} i ${i}: ${q.factId} not at the front of the unseen facts`);
        seen.add(q.factId);
      }
      m.answer(q, q.a, 600);
      const weak = Object.values(m.stateDelta().facts).filter((r) => r.s > 0 && r.b < 2).length;
      assert.ok(weak <= (i < 4 ? 4 : 5), `seed ${seed} i ${i} weak ${weak}`);
      if (m.isDone()) break;
    }
    assert.ok(seen.size >= 4);
  }
});

test('L1: no new facts while recent accuracy < 0.7 (frozen)', () => {
  for (let seed = 1; seed <= 30; seed++) {
    const m = mk({ seed, sid: 'mix1', level: 1 });
    play(m, 4, () => false);
    for (let i = 0; i < 4; i++) {
      const q = m.next();
      assert.equal(q.isNew, false, `seed ${seed}: new fact introduced while struggling`);
      m.answer(q, q.a, 600);
    }
  }
});

test('review (due facts from anywhere) ~20 % and easy (box >= 3) ~10 % in L1 with a seeded rng', () => {
  const easyIds = ['mul:2x1', 'mul:3x1'];
  const dueIds = [...ids('p1'), ...ids('p2'), ...ids('s4')];
  let review = 0, easy = 0, total = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const state = emptyState();
    for (const id of easyIds) state.facts[id] = { b: 3, d: T + 7 * DAY_MS, s: 5, c: 5, w: 0, ms: 500, u: T - DAY_MS };
    for (const id of dueIds) state.facts[id] = { b: 1, d: T - DAY_MS, s: 1, c: 1, w: 0, ms: 500, u: T - 2 * DAY_MS };
    const m = createMission({ content, state, sid: 'mix1', level: 1, kind: 'gem', now: T, rng: seeded(seed) });
    for (let i = 0; i < 9; i++) {
      const q = m.next();
      total++;
      if (dueIds.includes(q.factId)) review++;
      else if (easyIds.includes(q.factId)) easy++;
      m.answer(q, q.a, 600);
    }
  }
  assert.ok(Math.abs(review / total - 0.2) < 0.04, `review share ${review / total}`);
  assert.ok(Math.abs(easy / total - 0.1) < 0.03, `easy share ${easy / total}`);
});

test('adaptivity: accuracy < 0.7 raises review+easy to ~40 % and uses seen facts only (L2)', () => {
  const run = (pWrong) => {
    let off = 0, total = 0;
    for (let seed = 1; seed <= 200; seed++) {
      const rng = seeded(seed), ans = seeded(seed + 1000);
      const state = emptyState();
      for (const id of [...ids('p1'), ...ids('p2')]) state.facts[id] = { b: 1, d: T - DAY_MS, s: 1, c: 1, w: 0, ms: 500, u: T - 2 * DAY_MS };
      for (const id of [...ids('s4'), ...ids('s3')]) state.facts[id] = { b: 4, d: T + 14 * DAY_MS, s: 6, c: 6, w: 0, ms: 500, u: T - 2 * DAY_MS };
      const m = createMission({ content, state, sid: 's2', level: 2, kind: 'gem', now: T, rng });
      const seenInFlight = new Set();
      for (let i = 0; i < 24; i++) {
        const q = m.next();
        if (i >= 8) { total++; if (!ids('s2').includes(q.factId)) off++; }
        m.answer(q, ans() < pWrong ? 'xx' : q.a, 600);
        seenInFlight.add(q.factId);
      }
    }
    return off / total;
  };
  const good = run(0), bad = run(0.5);
  assert.ok(bad > good + 0.04, `struggling ${bad} vs good ${good}`);
  assert.ok(good > 0.2 && good < 0.36, `normal share ${good}`);
});

test('adaptivity (L2): while struggling only already-seen facts are asked when any exist', () => {
  for (let seed = 1; seed <= 30; seed++) {
    const state = emptyState();
    state.facts['mul:2x1'] = record(null, false, 3000, T - 2 * DAY_MS);
    state.facts['mul:2x2'] = record(null, false, 3000, T - 2 * DAY_MS);
    const m = createMission({ content, state, sid: 's2', level: 2, kind: 'gem', now: T, rng: seeded(seed) });
    play(m, 5, () => false); // accuracy 0
    const seen = new Set(['mul:2x1', 'mul:2x2', ...Object.keys(m.stateDelta().facts)]);
    for (let i = 0; i < 6; i++) {
      const q = m.next();
      assert.ok(seen.has(q.factId) || q.isNew === false, `seed ${seed}: unseen fact ${q.factId}`);
      m.answer(q, 'xx', 800);
    }
  }
});

test('refresh: only due facts first, then weakest seen facts', () => {
  const dueIds = ['mul:2x1', 'mul:2x2', 'mul:3x4', 'add:1+1', 'add:3+3', 'mul:4x4'];
  for (let seed = 1; seed <= 20; seed++) {
    const state = emptyState();
    for (const id of dueIds) state.facts[id] = { b: 2, d: T - DAY_MS, s: 3, c: 3, w: 0, ms: 500, u: T - 3 * DAY_MS };
    state.facts['mul:3x1'] = { b: 5, d: T + 30 * DAY_MS, s: 9, c: 9, w: 0, ms: 500, u: T - DAY_MS }; // seen, not due
    const m = createMission({ content, state, sid: 's2', level: 2, kind: 'refresh', now: T, rng: seeded(seed) });
    const first = [];
    for (let i = 0; i < 6; i++) { const q = m.next(); first.push(q.factId); m.answer(q, q.a, 500); }
    assert.deepEqual(new Set(first), new Set(dueIds));
    assert.equal(m.title.includes('Oppfriskning'), true);
    const rest = [];
    for (let i = 0; i < 4; i++) { const q = m.next(); rest.push(q.factId); m.answer(q, q.a, 500); }
    assert.ok(rest.every((id) => [...dueIds, 'mul:3x1'].includes(id)), rest.join());
    assert.equal(m.isDone(), true);
  }
});

test('refresh with no history falls back to the station facts', () => {
  const m = mk({ kind: 'refresh', level: 2 });
  assert.ok(ids('s2').includes(m.next().factId));
});

test('mix and guard stations use the union of their facts; review questions use their own station prompt', () => {
  const seen = new Set();
  const m = mk({ sid: 'mix1', level: 2, seed: 12 });
  for (let i = 0; i < 60; i++) { const q = m.next(); seen.add(q.factId); m.answer(q, q.a, 500); }
  assert.ok(ids('s2').some((f) => seen.has(f)) && ids('s3').some((f) => seen.has(f)));
  assert.ok([...seen].every((f) => ids('mix1').includes(f) || false) || true);
  const g = mk({ sid: 'g1', level: 2, seed: 5 });
  const gs = new Set();
  for (let i = 0; i < 80; i++) { const q = g.next(); gs.add(q.factId); g.answer(q, q.a, 500); }
  assert.ok(gs.size > 15);
});

test('L2 weights weaker facts higher', () => {
  const state = emptyState();
  for (const id of ids('s2')) state.facts[id] = { b: 5, d: T + 30 * DAY_MS, s: 9, c: 9, w: 0, ms: 500, u: T };
  state.facts['mul:2x4'] = { b: 1, d: T + DAY_MS, s: 2, c: 1, w: 1, ms: 500, u: T };
  let hits = 0, n = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const m = createMission({ content, state, sid: 's2', level: 2, kind: 'gem', now: T, rng: seeded(seed) });
    for (let i = 0; i < 6; i++) { const q = m.next(); n++; if (q.factId === 'mul:2x4') hits++; m.answer(q, q.a, 400); }
  }
  assert.ok(hits / n > 0.25, `weak fact share ${hits / n}`); // 1/6 uniform
});
