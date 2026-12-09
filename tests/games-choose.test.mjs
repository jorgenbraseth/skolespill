import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseGame } from '../js/games/index.js';
import { emptyState } from '../js/engine/progress.js';
import { makeContent } from './helpers/fixture.mjs';

const content = makeContent();
const state = emptyState();
const m = (o) => ({ sid: 's2', kind: 'gem', level: 1, long: false, input: 'choice', ...o });

test('game choice rules (spec section 3)', () => {
  const c = (mission, pick) => chooseGame({ content, state, mission, pick, now: 0 });
  assert.equal(c(m({ level: 1 })), 'calm');
  assert.equal(c(m({ level: 2 }), 'balloons'), 'balloons');
  assert.equal(c(m({ level: 2 }), undefined), 'whack');
  assert.equal(c(m({ level: 2, long: true }), 'balloons'), 'calm');
  assert.equal(c(m({ level: 3, input: 'type' })), 'rocket');
  assert.equal(c(m({ level: 3, input: 'choice' }), 'balloons'), 'balloons');
  assert.equal(c(m({ level: 3, input: 'type', long: true })), 'calm');
  assert.equal(c(m({ kind: 'refresh', level: 2 }), 'balloons'), 'balloons');
  assert.equal(c(m({ kind: 'record', level: 3, input: 'type' })), 'rocket');
});
