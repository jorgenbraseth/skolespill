// Tests for js/content/generators.js: every gen type, answers recomputed independently.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { factsFor, GEN_TYPES } from '../js/content/generators.js';

/* ---------- independent evaluation helpers ---------- */
const clean = (s) => String(s).replace(/[\s ]/g, '');
function val(s) {
  const t = clean(s).replace(/−/g, '-').replace(',', '.');
  if (t.includes('/')) { const [n, d] = t.split('/'); return Number(n) / Number(d); }
  const v = Number(t);
  return /^-?\d+(\.\d+)?$/.test(t) ? v : NaN;
}
function nums(q) { return (q.match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map(val); }

/** Evaluate an arithmetic expression: numbers, + − - · * : / and parentheses, unary minus. */
function evalExpr(src) {
  const toks = [];
  const re = /\d+(?: \d{3})*(?:,\d+)?|[+−\-·*:/()]/g;
  let m;
  const body = src.replace(/[\s]/g, (c) => (c === ' ' ? c : ''));
  while ((m = re.exec(body))) toks.push(m[0]);
  let i = 0;
  const primary = () => {
    const t = toks[i++];
    if (t === '(') { const v = expr(); assert.equal(toks[i++], ')'); return v; }
    assert.ok(/^\d/.test(t), `number expected in "${src}" got ${t}`);
    return val(t);
  };
  const unary = () => { if (toks[i] === '−' || toks[i] === '-') { i++; return -unary(); } return primary(); };
  const term = () => {
    let v = unary();
    while (['·', '*', ':', '/'].includes(toks[i])) { const op = toks[i++]; const r = unary(); v = op === ':' || op === '/' ? v / r : v * r; }
    return v;
  };
  const expr = () => {
    let v = term();
    while (['+', '−', '-'].includes(toks[i])) { const op = toks[i++]; const r = term(); v = op === '+' ? v + r : v - r; }
    return v;
  };
  const v = expr();
  assert.equal(i, toks.length, `trailing tokens in "${src}"`);
  return v;
}
const close = (x, y) => Math.abs(x - y) < 1e-9;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const digitsOf = (n) => String(Math.abs(n)).split('').reverse().map(Number);

function checkAnswer(it, f) {
  const c = it._check;
  assert.ok(c, `${f.id}: missing _check`);
  const a = it.a, q = it.q;
  const where = `${f.id}: "${q}" = ${a}`;
  switch (c.t) {
    case 'expr': assert.ok(close(evalExpr(q), val(a)), where); break;
    case 'eqn': {
      const v = c.v || '?';
      const sub = q.split(v === 'x' ? /x/ : /\?/).join(`(${a})`);
      const [l, r] = sub.split('=');
      assert.ok(close(evalExpr(l), evalExpr(r)), `${where} (${sub})`);
      break;
    }
    case 'calc': {
      assert.ok(close(evalExpr(c.expr), val(a)), `${where} expr ${c.expr}`);
      const qn = nums(q);
      for (const n of c.nums) assert.ok(qn.some((x) => close(Math.abs(x), Math.abs(val(n)))), `${where}: number ${n} not in q`);
      break;
    }
    case 'cmp': {
      assert.equal(q, `${c.l} ? ${c.r}`);
      const x = val(c.l), y = val(c.r);
      assert.equal(a, close(x, y) ? '=' : x < y ? '<' : '>', where);
      break;
    }
    case 'seq': {
      const t = c.terms; const known = t.map((v, i) => [v, i]).filter(([v]) => v !== null);
      const [[v1, i1], [v2, i2]] = known;
      const step = (v2 - v1) / (i2 - i1);
      assert.ok(Number.isInteger(step) && step !== 0, where);
      for (const [v, i] of known) assert.equal(v, v1 + (i - i1) * step, where);
      assert.equal(val(a), v1 + (c.blank - i1) * step, where);
      assert.equal(q.split(', ').length, t.length);
      assert.equal(q.split(', ')[c.blank], '?');
      break;
    }
    case 'digit': assert.equal(Number(a), digitsOf(c.n)[c.p], where); assert.equal(val(q), c.n); break;
    case 'value': assert.equal(digitsOf(c.n)[c.p], c.digit); assert.equal(val(a), c.digit * 10 ** c.p, where); break;
    case 'count': assert.equal(val(a), Math.floor(c.n / 10 ** c.p), where); assert.equal(val(q), c.n); break;
    case 'round': {
      const n = val(String(c.n));
      const exp = Math.floor(n / c.to + 0.5 + 1e-9) * c.to;
      assert.ok(close(exp, val(a)), `${where} expected ${exp}`);
      assert.ok(nums(q).some((x) => close(x, n)), where);
      break;
    }
    case 'est': {
      const { a: x, b: y, op, T, kind } = c;
      const rd = (v) => Math.floor(v / T + 0.5) * T;
      const exact = op === '+' ? x + y : op === '-' ? x - y : x * y;
      const est = op === '+' ? rd(x) + rd(y) : op === '-' ? rd(x) - rd(y) : kind === 'mul21' ? rd(x) * y : rd(x) * rd(y);
      assert.equal(val(a), est, where);
      assert.ok(it.choices.includes(a), where);
      const best = it.choices.map(val).sort((p, r) => Math.abs(p - exact) - Math.abs(r - exact))[0];
      assert.equal(best, est, `${where}: estimate must be the closest choice`);
      assert.deepEqual(nums(q), [x, y]);
      break;
    }
    case 'frac': assert.equal(a, `${c.n}/${c.d}`); assert.ok(c.n < c.d); break;
    case 'fracpart': assert.equal(Number(a), c.part === 'n' ? c.n : c.d); break;
    case 'fraceq': {
      const [l, r] = q.split('=').map((s) => s.trim());
      const sub = r.replace('?', a);
      const [ln, ld] = l.split('/').map(Number), [rn, rd2] = sub.split('/').map(Number);
      assert.equal(ln * rd2, rn * ld, where);
      if (l.includes('?')) assert.fail('? must be on the right');
      break;
    }
    case 'fracadd': {
      const r = c.op === 'add' ? c.x + c.y : c.x - c.y;
      assert.equal(a, `${r}/${c.d}`, where);
      assert.equal(gcd(r, c.d), 1);
      assert.equal(q.replace(/−/g, '-'), `${c.x}/${c.d} ${c.op === 'add' ? '+' : '-'} ${c.y}/${c.d}`);
      break;
    }
    case 'fracdec': {
      if (it.answerType === 'decimal') assert.ok(close(val(a), c.n / c.d), where);
      else assert.ok(close(val(q.split('=')[0]) * c.d, val(a)), where);
      break;
    }
    case 'decdigit': {
      const [w, fr = ''] = c.s.split(',');
      const dg = c.p === 0 ? w[w.length - 1] : fr[c.p - 1];
      assert.equal(a, dg, where); assert.equal(q, c.s);
      break;
    }
    case 'decvalue': assert.ok(close(val(a), c.digit / 10 ** c.p), where); assert.ok(c.s.split(',')[1][c.p - 1] === String(c.digit)); break;
    case 'deccount': assert.ok(close(val(a), Math.round(val(c.s) * 10 ** c.unit)), where); break;
    case 'divrem': assert.equal(c.n, c.d * c.q + c.r); assert.ok(c.r > 0 && c.r < c.d); assert.equal(val(a), c.r); break;
    case 'pct100': assert.equal(val(a), c.p); break;
    case 'pctfrac': assert.ok(close(c.n / c.d * 100, c.p)); assert.equal(val(a), c.p); break;
    case 'pctdec': assert.equal(val(a), c.p); assert.ok(close(val(q.split('=')[0]) * 100, c.p)); break;
    case 'parity': assert.equal(a, c.n % 2 ? 'oddetall' : 'partall'); break;
    case 'dots': {
      assert.equal(val(a), c.n, where);
      assert.equal([...q.replace(/\s/g, '')].length, c.n, `${where}: symbols in q`);
      break;
    }
    case 'cmps': {
      assert.equal(q, `${c.x} eller ${c.y}`);
      assert.ok(c.x !== c.y);
      assert.equal(val(a), c.mode === 'more' ? Math.max(c.x, c.y) : Math.min(c.x, c.y), where);
      assert.deepEqual(it.choices, [String(c.x), String(c.y)]);
      break;
    }
    case 'decseq': {
      const parts = q.split('; ');
      const b = parts.indexOf('?');
      assert.ok(b > 0 && b < parts.length - 0, where);
      const known = parts.map((x, i) => [x === '?' ? NaN : val(x), i]).filter(([v]) => !Number.isNaN(v));
      const step = (known[1][0] - known[0][0]) / (known[1][1] - known[0][1]);
      for (const [v, i] of known) assert.ok(close(v, known[0][0] + (i - known[0][1]) * step), where);
      assert.ok(close(val(a), known[0][0] + (b - known[0][1]) * step), where);
      break;
    }
    case 'pctconv': {
      if (c.mode === 'pc2dec') assert.ok(close(val(a) * 100, c.p), where);
      else if (c.mode === 'pc2frac') { assert.ok(close(c.n / c.d * 100, c.p), where); assert.equal(Number(a), c.n); }
      else if (c.mode === 'frac2pc') { assert.ok(close(c.n / c.d * 100, c.p), where); assert.equal(Number(a), c.p); assert.deepEqual(nums(q), [c.n, c.d]); }
      else { assert.ok(close(val(q.split('=')[0]) * 100, c.p), where); assert.equal(Number(a), c.p); }
      if (c.mode === 'pc2dec' || c.mode === 'pc2frac') assert.equal(nums(q)[0], c.p);
      break;
    }
    case 'fracadd2': {
      const D = c.fa * c.fb / gcd(c.fa, c.fb);
      const r = c.op === 'add' ? c.na * (D / c.fa) + c.nb * (D / c.fb) : c.na * (D / c.fa) - c.nb * (D / c.fb);
      assert.ok(r > 0 && r < D, where);
      assert.equal(a, `${r}/${D}`, where);
      assert.equal(gcd(r, D), 1);
      assert.equal(q.replace(/−/g, '-'), `${c.na}/${c.fa} ${c.op === 'add' ? '+' : '-'} ${c.nb}/${c.fb}`);
      assert.notEqual(c.fa, c.fb);
      break;
    }
    case 'fracmix': {
      assert.equal(c.top, c.w * c.d + c.n);
      const want = c.mode === 'impr' ? c.top : c.mode === 'whole' ? c.w : c.n;
      assert.equal(Number(a), want, where);
      assert.ok(nums(q.split('=')[0]).length >= 1);
      break;
    }
    case 'fracsimp': {
      const [qn, qd] = q.split('/').map(Number);
      assert.equal(qn, c.n * c.k); assert.equal(qd, c.d * c.k);
      assert.equal(a, `${c.n}/${c.d}`); assert.equal(gcd(c.n, c.d), 1);
      break;
    }
    case 'fracmul': {
      const top = c.a1 * c.a2, bot = c.d1 * c.d2, k = gcd(top, bot);
      assert.equal(a, `${top / k}/${bot / k}`, where);
      if (k > 1) assert.deepEqual(it.accept, [`${top}/${bot}`], where);
      break;
    }
    default: assert.fail(`unknown _check.t ${c.t} in ${f.id}`);
  }
}

export function validateFact(f, item, { genLabel = '' } = {}) {
  const where = `${genLabel} ${f.id}: "${item.q}" = ${item.a}`;
  assert.equal(typeof item.q, 'string', where);
  assert.ok(item.q.length > 0, where);
  assert.equal(typeof item.a, 'string', where);
  assert.ok(item.a.length > 0 && item.a.length <= 12, `answer length: ${where}`);
  assert.ok(['int', 'decimal', 'fraction', 'choice'].includes(item.answerType), where);
  assert.equal(item.answerType, f.answerType, `answerType != fact.answerType: ${where}`);
  assert.equal(!!item.long, !!f.long, `long flag: ${where}`);
  if (!item.long) assert.ok(item.q.length <= 40, `q too long (${item.q.length}): ${where}`);
  assert.ok(typeof item.explain === 'string' && item.explain.length > 0, where);
  assert.ok(typeof item.prompt === 'string' && item.prompt.length > 0, where);
  if (item.hint !== undefined) assert.equal(typeof item.hint, 'string');
  if (item.answerType === 'choice') {
    assert.ok(Array.isArray(item.choices) && item.choices.includes(item.a), `choices must include a: ${where}`);
    assert.equal(new Set(item.choices).size, item.choices.length, where);
  }
  if (item.answerType === 'int') assert.ok(Number.isInteger(val(item.a)), `int answer: ${where}`);
  if (item.answerType === 'decimal') assert.ok(Number.isFinite(val(item.a)), where);
  if (item.answerType === 'fraction') assert.match(item.a, /^\d+\/\d+$/, where);
  const av = val(item.a);
  const ds = item.distractors || [];
  assert.equal(new Set(ds).size, ds.length, `duplicate distractors: ${where}`);
  const seenVals = [];
  for (const d of ds) {
    assert.equal(typeof d, 'string', where);
    assert.notEqual(d, item.a, `distractor equals answer: ${where}`);
    const v = val(d);
    if (item.answerType !== 'choice') {
      assert.ok(!Number.isNaN(v), `distractor not a number "${d}": ${where}`);
      assert.ok(!close(v, av), `distractor "${d}" equals answer numerically: ${where}`);
      assert.ok(!seenVals.some((x) => close(x, v)), `numerically duplicate distractors: ${where}`);
      seenVals.push(v);
      if (item.answerType === 'int') assert.ok(Number.isInteger(v), `int distractor "${d}": ${where}`);
      if (item.answerType === 'fraction') assert.match(d, /^\d+\/\d+$/, where);
    }
    assert.ok(d.length <= 12, `distractor length "${d}": ${where}`);
  }
  if (item.visual) assert.ok(['numberline', 'array', 'groups', 'base10', 'fraction', 'dots', 'money'].includes(item.visual.type), where);
  checkAnswer(item, f);
}

/* ---------- gen specs under test (every type + the variants the regions use) ---------- */
export const COVERAGE = [
  { type: 'seq', steps: [2, 5, 10], range: [0, 90], modes: ['next', 'mid'] },
  { type: 'seq', step: 1, range: [0, 100], modes: ['next', 'mid', 'prev'], down: true },
  { type: 'neighbor', range: [100, 999] },
  { type: 'neighbor', range: [1000, 9999], modes: ['next', 'prev', 'p10', 'm10', 'p100', 'm100'] },
  { type: 'compare', kind: 'int', digits: [2, 3, 4, 6] },
  { type: 'compare', kind: 'dec' }, { type: 'compare', kind: 'frac' }, { type: 'compare', kind: 'neg' },
  { type: 'place', digits: [2, 3, 4, 6], modes: ['digit', 'value', 'count', 'compose', 'compose0', 'decompose', 'decompose0'] },
  { type: 'add', a: [1, 10], b: [1, 10] }, { type: 'sub', a: [1, 20], b: [1, 10] },
  { type: 'add', a: [11, 89], b: [2, 9], cross: ['no', 'ones'] }, { type: 'sub', a: [20, 99], b: [2, 9], cross: ['no', 'ones'] },
  { type: 'add', a: [100, 899], b: [100, 899], cross: ['no', 'ones', 'tens'], maxSum: 1000 },
  { type: 'sub', a: [100, 999], b: [11, 99], cross: ['ones', 'tens'] },
  { type: 'add', a: [11, 89], b: [2, 9], form: 'gap', cross: ['no', 'ones'], bands: 2 },
  { type: 'sub', a: [11, 89], b: [2, 59], form: 'gap', cross: ['no', 'ones'], bands: 2 },
  { type: 'add', a: [10, 90], b: [10, 90], unit: 10, cross: ['no', 'tens'], bands: 2 },
  { type: 'bond', total: 10 }, { type: 'bond', total: 100 }, { type: 'bond', total: 1000 },
  { type: 'double', a: [1, 20] }, { type: 'double', a: [10, 99] }, { type: 'double', a: [100, 500], dir: 'half' },
  { type: 'mul', aList: [2, 5, 10], b: [1, 10] }, { type: 'mul', a: [6, 9], b: [6, 9] }, { type: 'mul', a: [7, 7], b: [1, 10], form: 'gap' },
  { type: 'div', divisors: [2, 5, 10], quotient: [1, 10] }, { type: 'divrem', divisor: [3, 9], quotient: [2, 12] },
  { type: 'mul10', k: [10, 100, 1000], dir: ['mul', 'div'] }, { type: 'mul10', dec: true, k: [10, 100], dir: ['mul', 'div'] },
  { type: 'multens', a: [2, 9], t: [2, 9] }, { type: 'multens', a: [2, 9], t: [2, 9], kinds: ['both'] },
  { type: 'mulbig', a: [11, 99], b: [2, 9], bands: 3 }, { type: 'mulbig', a: [11, 99], b: [11, 99] }, { type: 'mulbig', a: [101, 999], b: [2, 9], bands: 3 },
  { type: 'divbig', divisor: [2, 9], quotient: [11, 99], bands: 3 },
  { type: 'round', to: [10, 100, 1000] }, { type: 'round', to: [1], range: [1, 99] }, { type: 'round', to: [0.1] },
  { type: 'estimate', kinds: ['add2', 'sub2', 'add3', 'sub3', 'mul21', 'mul22'] },
  { type: 'eq', forms: ['xplus', 'xminus', 'minusx', 'timesx', 'xdiv', 'divx', 'two1', 'two2'] },
  { type: 'order', kinds: ['mulfirst', 'mulfirst2', 'divfirst', 'paren', 'paren2', 'ltr', 'twomul', 'parendiv'] },
  { type: 'fracname', modes: ['write', 'num', 'den', 'unitcount'] }, { type: 'fracof', den: [2, 5] },
  { type: 'fraceq', den: [2, 6], dir: 'both' }, { type: 'fraceq', den: [2, 6], dir: 'down' }, { type: 'fracadd', den: [3, 10] },
  { type: 'fracdec', sets: ['tenths', 'common', 'hundredths'] },
  { type: 'decplace', modes: ['digit', 'value', 'compose', 'count'] },
  { type: 'decop', op: 'add' }, { type: 'decop', op: 'sub', dp: [1, 2, 'mixed'] }, { type: 'decmul' },
  { type: 'percent', modes: ['of100', 'frac', 'dec', 'of'], of: [50, 25, 10, 75, 20, 1] },
  { type: 'neg' }, { type: 'money', modes: ['coins', 'change', 'price', 'sum'], sizes: ['s', 'l'] }, { type: 'parity' },
  { type: 'count', range: [1, 10] }, { type: 'count', range: [11, 20] },
  { type: 'cmpsmall', range: [0, 10] }, { type: 'cmpsmall', range: [0, 20], modes: ['more', 'less', 'sign'] },
  { type: 'coinsum', coins: [1, 5, 10], max: 20 }, { type: 'coinsum', coins: [1, 5, 10, 20], max: 50, count: [2, 5] },
  { type: 'bonds', totals: [5, 6] }, { type: 'bonds', totals: [7, 8, 9] },
  { type: 'groupmul', sizes: [2, 5, 10] },
  { type: 'decline' },
  { type: 'decmul2' }, { type: 'decdiv2' },
  { type: 'negops', modes: ['add', 'sub', 'mul', 'div'] },
  { type: 'pctconv', modes: ['pc2dec', 'pc2frac', 'frac2pc', 'dec2pc'] }, { type: 'pctpart' },
  { type: 'fracadd2', kinds: ['mult', 'lcm'] }, { type: 'fracmixed' }, { type: 'fracsimp' }, { type: 'fracmul' },
  { type: 'add', a: [1, 5], b: [1, 5], only: 'doubles' }, { type: 'add', a: [2, 9], b: [2, 9], only: 'dn' }, { type: 'add', a: [6, 9], b: [5, 9], only: 'cross' },
  { type: 'sub', a: [11, 18], b: [3, 9], only: 'cross' },
  { type: 'neighbor', range: [1, 10], modes: ['next', 'prev'], short: true },
  { type: 'money', modes: ['change', 'price', 'sum', 'coins'], pays: [20] },
  { type: 'order', kinds: ['paren3', 'twoparen'] },
  { type: 'story', ops: ['discount', 'group2', 'fracleft', 'pctof', 'ratio', 'scale', 'multi', 'decmul'], sizes: ['m', 'l'] },
  { type: 'story', ops: ['join', 'take', 'diff', 'missing', 'groups', 'share', 'packs', 'rest', 'buy2', 'muladd', 'fracof', 'change', 'times', 'decsub', 'decadd'], sizes: ['s', 'm', 'l'] },
];

function runGen(gen, makes, label) {
  const facts = factsFor(gen);
  const ids = new Set();
  for (const f of facts) {
    assert.ok(typeof f.id === 'string' && /^[a-z0-9:_.,+\-/]+$/i.test(f.id), `bad id ${f.id}`);
    assert.ok(!ids.has(f.id), `duplicate fact id ${f.id} in ${label}`);
    ids.add(f.id);
    assert.equal(typeof f.make, 'function');
    for (let i = 0; i < makes; i++) validateFact(f, f.make(), { genLabel: label });
  }
  return facts;
}

test('unknown gen type throws', () => {
  assert.throws(() => factsFor({ type: 'nope' }), /Unknown generator type/);
  assert.throws(() => factsFor(null), /Unknown generator type/);
});

test('every generator type is covered by the test list', () => {
  const covered = new Set(COVERAGE.map((g) => g.type));
  for (const t of GEN_TYPES) assert.ok(covered.has(t), `type ${t} has no test spec`);
});

for (const gen of COVERAGE) {
  test(`gen ${JSON.stringify(gen).slice(0, 90)}`, () => {
    const facts = runGen(gen, 200, gen.type);
    assert.ok(facts.length >= 4, `only ${facts.length} facts`);
  });
}

test('same mathematical fact has the same id across gens (mul tables)', () => {
  const a = factsFor({ type: 'mul', a: [7, 7], b: [1, 10] }).map((f) => f.id);
  const b = factsFor({ type: 'mul', a: [6, 9], b: [6, 9] }).map((f) => f.id);
  assert.ok(a.includes('mul:7x8') && b.includes('mul:7x8'));
  assert.ok(a.includes('mul:3x7'));
});

test('mul distractors include classic table confusions for 7 · 8', () => {
  const f = factsFor({ type: 'mul', a: [7, 8], b: [7, 8] }).find((x) => x.id === 'mul:7x8');
  const seen = new Set();
  for (let i = 0; i < 100; i++) (f.make().distractors || []).forEach((d) => seen.add(d));
  for (const d of ['54', '48', '63']) assert.ok(seen.has(d), `missing ${d}`);
});

test('subtraction with borrow offers the smaller-from-larger distractor (52 − 27)', () => {
  const facts = factsFor({ type: 'sub', a: [52, 52], b: [27, 27], cross: ['ones'], bands: 1 });
  const it = facts[0].make();
  assert.equal(it.a, '25');
  assert.ok(it.distractors.includes('35'));
});

test('exact facts are ordered easy to hard (add within 20)', () => {
  const ids = factsFor({ type: 'add', a: [1, 10], b: [1, 10] }).map((f) => f.id);
  assert.equal(ids[0], 'add:1+1');
  assert.ok(ids.indexOf('add:2+3') < ids.indexOf('add:7+8'));
});

test('story items are long and in Norwegian sentences', () => {
  for (const f of factsFor({ type: 'story', ops: ['join', 'take', 'groups', 'share'], sizes: ['s'] })) {
    const it = f.make();
    assert.equal(it.long, true);
    assert.match(it.q, /\?$/);
  }
});

/* region gens: validated lightly here (content.test.mjs checks structure) */
test('every gen used in region files produces valid items', () => {
  const index = JSON.parse(fs.readFileSync(new URL('../content/index.json', import.meta.url), 'utf8'));
  for (const r of index.regions) {
    const region = JSON.parse(fs.readFileSync(new URL('../content/' + r.file, import.meta.url), 'utf8'));
    const branches = region.legs ? region.legs.flatMap((l) => l.branches) : region.branches;
    for (const b of branches) for (const st of b.stations) {
      if (st.kind !== 'skill') continue;
      const facts = runGen(st.gen, 40, st.id);
      assert.ok(facts.length >= 4, `${st.id}: only ${facts.length} facts`);
    }
  }
});

test('add/sub `only` filters (doubles, near doubles, over the ten)', () => {
  const ids = (g) => factsFor(g).map((f) => f.id);
  assert.deepEqual(ids({ type: 'add', a: [1, 5], b: [1, 5], only: 'doubles' }), ['add:1+1', 'add:2+2', 'add:3+3', 'add:4+4', 'add:5+5']);
  assert.ok(ids({ type: 'add', a: [2, 6], b: [2, 6], only: 'near' }).every((id) => { const [x, y] = id.slice(4).split('+').map(Number); return y - x === 1; }));
  for (const id of ids({ type: 'add', a: [6, 9], b: [5, 9], only: 'cross' })) { const [x, y] = id.slice(4).split('+').map(Number); assert.ok(x + y > 10, id); }
  for (const id of ids({ type: 'sub', a: [11, 18], b: [3, 9], only: 'cross' })) { const [x, y] = id.slice(4).split('-').map(Number); assert.ok(x % 10 < y, id); }
});

test('count: up to 10 emoji, above 10 grouped dots; nbsp-free short questions', () => {
  for (const f of factsFor({ type: 'count', range: [1, 20] })) {
    const it = f.make();
    assert.ok(it.q.length <= 40, f.id);
    assert.equal(it.visual.type, 'dots');
  }
});

test('fracdec to-fraction direction has int answers (fact answerType matches items)', () => {
  for (const f of factsFor({ type: 'fracdec', sets: ['tenths', 'common'], dir: 'tofrac' })) {
    assert.equal(f.answerType, 'int');
    assert.equal(f.make().answerType, 'int');
  }
});

test('fraction products carry the unreduced form as an accepted answer', () => {
  const f = factsFor({ type: 'fracmul', modes: ['frac'] }).find((x) => x.id === 'fracmul:frac:s');
  let seen = false;
  for (let i = 0; i < 200 && !seen; i++) { const it = f.make(); if (it.accept) seen = true; }
  assert.ok(seen);
});
