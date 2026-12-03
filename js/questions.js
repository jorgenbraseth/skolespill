// questions.js - turns a problem set (generator or items) into an endless
// stream of multiple-choice questions. Pure module: no DOM, no storage.

const HISTORY_SIZE = 5; // generators avoid repeating the last N questions

/** Random integer in [min, max] inclusive. */
export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Fisher-Yates shuffle, returns a new array. */
export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Normalise a [min,max] range (accepts a single number too). */
function range(r, fallback) {
  if (typeof r === 'number') return [r, r];
  if (Array.isArray(r) && r.length >= 2) return [Math.min(r[0], r[1]), Math.max(r[0], r[1])];
  return fallback;
}

/** Swap the two digits of a two-digit number (42 -> 24); null when not applicable. */
function swapDigits(n) {
  if (n < 10 || n > 99) return null;
  const s = String(n);
  return Number(s[1] + s[0]);
}

/**
 * Plausible wrong numeric answers: near-misses first (random order inside each tier),
 * then random nearby numbers as fallback. Never negative, unique, never the answer.
 * `extra` holds context-specific near-misses (e.g. neighbouring table facts).
 */
export function numericDistractors(answer, count, extra = []) {
  const out = [];
  const seen = new Set([answer]);
  const push = (n) => {
    if (out.length >= count) return;
    if (!Number.isInteger(n) || n < 0 || seen.has(n)) return;
    seen.add(n);
    out.push(n);
  };
  const tiers = [
    shuffle(extra),
    shuffle([answer + 1, answer - 1, answer + 2, answer - 2]),
    shuffle([answer + 10, answer - 10, swapDigits(answer)].filter((n) => n !== null)),
  ];
  // Mix tier 0/1 so we do not always show the same kind of near-miss.
  const first = shuffle([...tiers[0], ...tiers[1]]);
  first.forEach(push);
  tiers[2].forEach(push);
  // Fallback: random nearby numbers, widening the window if needed.
  let spread = 5;
  let guard = 0;
  while (out.length < count && guard++ < 200) {
    push(answer + randInt(-spread, spread));
    if (guard % 20 === 0) spread += 5;
  }
  return out;
}

/** Build one generated question: { q, a, explain, extra } with numeric answer. */
function makeArithmetic(gen) {
  const type = gen.type;
  if (type === 'add') {
    const [aMin, aMax] = range(gen.a, [1, 10]);
    const [bMin, bMax] = range(gen.b, [1, 10]);
    for (let i = 0; i < 50; i++) {
      const a = randInt(aMin, aMax), b = randInt(bMin, bMax);
      if (gen.maxResult != null && a + b > gen.maxResult && i < 49) continue;
      const r = a + b;
      return { q: `${a} + ${b}`, a: String(r), n: r, explain: `${a} + ${b} = ${r}`, extra: [] };
    }
  }
  if (type === 'subtract') {
    const [aMin, aMax] = range(gen.a, [1, 20]);
    const [bMin, bMax] = range(gen.b, [1, 10]);
    let a = randInt(aMin, aMax), b = randInt(bMin, bMax);
    if (b > a) [a, b] = [b, a]; // keep the result non-negative
    const r = a - b;
    return { q: `${a} − ${b}`, a: String(r), n: r, explain: `${a} − ${b} = ${r}`, extra: [] };
  }
  if (type === 'multiply') {
    const [aMin, aMax] = range(gen.a, [1, 10]);
    const [bMin, bMax] = range(gen.b, [1, 10]);
    const a = randInt(aMin, aMax), b = randInt(bMin, bMax);
    const r = a * b;
    // Neighbouring table facts are the classic wrong answers.
    const extra = [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b];
    return { q: `${a} · ${b}`, a: String(r), n: r, explain: `${a} · ${b} = ${r}`, extra };
  }
  if (type === 'divide') {
    const [dMin, dMax] = range(gen.divisor, [1, 10]);
    const [qMin, qMax] = range(gen.quotient, [1, 10]);
    const d = Math.max(1, randInt(dMin, dMax)), quo = randInt(qMin, qMax);
    const dividend = d * quo;
    const extra = [quo + 1, quo - 1, quo + 2, d];
    return { q: `${dividend} : ${d}`, a: String(quo), n: quo, explain: `${dividend} : ${d} = ${quo}`, extra };
  }
  throw new Error(`Unknown generator type: ${type}`);
}

/** Create the source for a generator set. */
function generatorSource(set, options) {
  const history = []; // last question strings
  return {
    next() {
      let item;
      for (let i = 0; i < 30; i++) {
        item = makeArithmetic(set.generator);
        if (!history.includes(item.q)) break; // small ranges may force repeats after 30 tries
      }
      history.push(item.q);
      if (history.length > HISTORY_SIZE) history.shift();
      const wrong = numericDistractors(item.n, options - 1, item.extra).map(String);
      return {
        prompt: set.prompt ?? null,
        q: item.q,
        a: item.a,
        options: shuffle([item.a, ...wrong]),
        explain: item.explain,
      };
    },
  };
}

/** Create the source for an items set (shuffled deck, `wrong` answers first). */
function itemsSource(set, options) {
  const items = set.items || [];
  if (!items.length) throw new Error('Set has no items');
  let deck = [];
  let lastQ = null;
  const draw = () => {
    if (!deck.length) {
      deck = shuffle(items);
      // Never the same q twice in a row across a reshuffle.
      if (items.length > 1 && deck[deck.length - 1].q === lastQ) {
        [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
      }
    }
    return deck.pop();
  };
  return {
    next() {
      const item = draw();
      lastQ = item.q;
      const seen = new Set([item.a]);
      const wrong = [];
      const add = (x) => {
        if (wrong.length < options - 1 && x != null && !seen.has(x)) {
          seen.add(x);
          wrong.push(x);
        }
      };
      shuffle(item.wrong || []).forEach(add);
      shuffle(items.map((i) => i.a)).forEach(add);
      return {
        prompt: item.prompt ?? set.prompt ?? null,
        q: item.q,
        a: item.a,
        options: shuffle([item.a, ...wrong]),
        explain: `${item.q} → ${item.a}`,
      };
    },
  };
}

/**
 * createQuestionSource(set, { options = 4 }) -> { next(): Question }
 * Question = { prompt, q, a, options[], explain }
 */
export function createQuestionSource(set, { options = 4 } = {}) {
  if (set.generator) return generatorSource(set, options);
  if (set.items) return itemsSource(set, options);
  throw new Error('Set needs either generator or items');
}
