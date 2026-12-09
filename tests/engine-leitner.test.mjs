import test from 'node:test';
import assert from 'node:assert/strict';
import { record, isDue, isNew, INTERVAL_DAYS, DAY_MS } from '../js/engine/leitner.js';

const T = 1_700_000_000_000;

test('intervals by box', () => {
  assert.deepEqual(INTERVAL_DAYS, [0, 1, 3, 7, 14, 30]);
});

test('first correct answer: box 1, due in 1 day', () => {
  const r = record(null, true, 1200, T);
  assert.equal(r.b, 1); assert.equal(r.d, T + DAY_MS); assert.equal(r.s, 1); assert.equal(r.c, 1); assert.equal(r.w, 0);
  assert.equal(r.ms, 1200); assert.equal(r.u, T);
});

test('correct climbs one box at a time, capped at 5 (30 days)', () => {
  let r = null;
  const boxes = [];
  for (let i = 0; i < 7; i++) { r = record(r, true, 500, T); boxes.push(r.b); }
  assert.deepEqual(boxes, [1, 2, 3, 4, 5, 5, 5]);
  assert.equal(r.d, T + 30 * DAY_MS);
  assert.equal(r.s, 7);
});

test('wrong answer sends the fact to box 1 from anywhere', () => {
  let r = null;
  for (let i = 0; i < 5; i++) r = record(r, true, 500, T);
  r = record(r, false, 4000, T + 10);
  assert.equal(r.b, 1); assert.equal(r.d, T + 10 + DAY_MS); assert.equal(r.w, 1); assert.equal(r.c, 5);
  const fresh = record(null, false, 100, T);
  assert.equal(fresh.b, 1);
});

test('record does not mutate its input', () => {
  const r0 = record(null, true, 1, T);
  const snap = JSON.stringify(r0);
  record(r0, false, 2, T + 5);
  assert.equal(JSON.stringify(r0), snap);
});

test('isNew / isDue', () => {
  assert.equal(isNew(undefined), true);
  assert.equal(isNew({ b: 0, d: 0, s: 0 }), true);
  const r = record(null, true, 1, T);
  assert.equal(isNew(r), false);
  assert.equal(isDue(r, T), false);
  assert.equal(isDue(r, T + DAY_MS - 1), false);
  assert.equal(isDue(r, T + DAY_MS), true);
  assert.equal(isDue(null, T), false);
  assert.equal(isDue({ b: 0, d: 0, s: 0 }, T), false); // unseen facts are never "due"
});
