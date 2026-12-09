import test from 'node:test';
import assert from 'node:assert/strict';
import { normalize, isCorrect, numericDistractors, buildOptions, parseNumber } from '../js/engine/answer.js';
import { seeded } from './helpers/prng.mjs';

test('normalize: trim, spaces, decimal point, unicode minus, leading zeros', () => {
  assert.equal(normalize('  3.5 '), '3,5');
  assert.equal(normalize('1 000'), '1000');
  assert.equal(normalize('−3'), '-3');
  assert.equal(normalize('07'), '7');
  assert.equal(normalize('007'), '7');
  assert.equal(normalize('0,5'), '0,5');
  assert.equal(normalize('10'), '10');
  assert.equal(normalize('100'), '100');
  assert.equal(normalize('3,05'), '3,05');
  assert.equal(normalize('-05'), '-5');
  assert.equal(normalize('03/04'), '3/4');
  assert.equal(normalize(null), '');
  assert.equal(normalize('0'), '0');
});

test('isCorrect int', () => {
  const item = { a: '56', answerType: 'int' };
  assert.ok(isCorrect(item, '56'));
  assert.ok(isCorrect(item, ' 056 '));
  assert.ok(!isCorrect(item, '65'));
  assert.ok(!isCorrect(item, ''));
  assert.ok(!isCorrect(item, '5 6x'));
  assert.ok(isCorrect({ a: '−3', answerType: 'int' }, '-3'));
  assert.ok(isCorrect({ a: '-3', answerType: 'int' }, '−3'));
});

test('isCorrect decimal accepts point and comma and trailing zero', () => {
  const item = { a: '3,5', answerType: 'decimal' };
  assert.ok(isCorrect(item, '3,5'));
  assert.ok(isCorrect(item, '3.5'));
  assert.ok(isCorrect(item, '3,50'));
  assert.ok(!isCorrect(item, '3,4'));
  assert.ok(!isCorrect(item, '35'));
});

test('isCorrect fraction: exact unless acceptEquivalent', () => {
  const item = { a: '3/4', answerType: 'fraction' };
  assert.ok(isCorrect(item, '3/4'));
  assert.ok(isCorrect(item, ' 3 / 4 '));
  assert.ok(!isCorrect(item, '6/8'));
  assert.ok(!isCorrect(item, '4/3'));
  assert.ok(isCorrect({ ...item, acceptEquivalent: true }, '6/8'));
  assert.ok(!isCorrect({ ...item, acceptEquivalent: true }, '6/9'));
  assert.ok(!isCorrect({ ...item, acceptEquivalent: true }, '1/0'));
});

test('isCorrect choice and accept list', () => {
  assert.ok(isCorrect({ a: '<', answerType: 'choice' }, '<'));
  assert.ok(!isCorrect({ a: '<', answerType: 'choice' }, '>'));
  assert.ok(isCorrect({ a: 'hund', answerType: 'choice', accept: ['Hunden'] }, 'hunden'));
});

test('parseNumber', () => {
  assert.equal(parseNumber('3.5'), 3.5);
  assert.equal(parseNumber('−2'), -2);
  assert.ok(Number.isNaN(parseNumber('3/4')));
});

test('numericDistractors: unique, count, never answer, never negative', () => {
  for (let seed = 1; seed < 60; seed++) {
    const rng = seeded(seed);
    for (const ans of [0, 1, 2, 9, 12, 56, 100]) {
      const d = numericDistractors(ans, 3, [ans + 7, ans], rng);
      assert.equal(d.length, 3, `ans ${ans}`);
      assert.equal(new Set(d).size, 3);
      assert.ok(!d.includes(ans));
      assert.ok(d.every((x) => x >= 0 && Number.isInteger(x)));
    }
  }
});

test('buildOptions numeric: 4 unique options containing answer, item distractors first', () => {
  for (let seed = 1; seed < 80; seed++) {
    const rng = seeded(seed);
    const opts = buildOptions({ a: '56', answerType: 'int', distractors: ['54', '48'] }, 4, rng);
    assert.equal(opts.length, 4);
    assert.equal(new Set(opts).size, 4);
    assert.ok(opts.includes('56') && opts.includes('54') && opts.includes('48'));
  }
});

test('buildOptions ignores distractors equal to the answer and duplicates', () => {
  const opts = buildOptions({ a: '56', answerType: 'int', distractors: ['56', '056', '54', '54'] }, 4, seeded(3));
  assert.equal(opts.length, 4);
  assert.equal(new Set(opts.map(normalize)).size, 4);
});

test('buildOptions choice: given order, all choices', () => {
  const opts = buildOptions({ a: '>', answerType: 'choice', choices: ['<', '>', '='] }, 4, seeded(1));
  assert.deepEqual(opts, ['<', '>', '=']);
});

test('buildOptions decimals keep comma and decimals count', () => {
  for (let seed = 1; seed < 30; seed++) {
    const opts = buildOptions({ a: '3,5', answerType: 'decimal' }, 4, seeded(seed));
    assert.equal(opts.length, 4);
    assert.ok(opts.every((o) => /^\d+,\d$/.test(o)), opts.join('|'));
    assert.equal(new Set(opts).size, 4);
  }
});

test('buildOptions fractions: no equivalent fraction among wrong options', () => {
  for (let seed = 1; seed < 30; seed++) {
    const opts = buildOptions({ a: '1/2', answerType: 'fraction' }, 4, seeded(seed));
    assert.equal(opts.length, 4);
    for (const o of opts) {
      if (o === '1/2') continue;
      const [n, d] = o.split('/').map(Number);
      assert.notEqual(n * 2, d, o);
    }
  }
});

test('buildOptions negative answers', () => {
  const opts = buildOptions({ a: '−3', answerType: 'int' }, 4, seeded(5));
  assert.equal(opts.length, 4);
  assert.ok(opts.includes('−3'));
});

test('buildOptions: answer always present and shuffled across seeds', () => {
  const firstPos = new Set();
  for (let seed = 1; seed < 40; seed++) {
    const opts = buildOptions({ a: '12', answerType: 'int' }, 4, seeded(seed));
    firstPos.add(opts.indexOf('12'));
  }
  assert.ok(firstPos.size >= 3);
});
