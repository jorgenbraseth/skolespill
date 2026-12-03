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

/* ------------------------------------------------------------------ target mode */

/**
 * Enumerate every distinct puzzle a generator can produce, using the same notation as
 * makeArithmetic. Returns [{ label, n, explain, a, b, trivial }]; `a`/`b` are the operands
 * as shown (for neighbour look-ups), `trivial` marks ×0/×1/+0/−0/:1 style puzzles.
 */
function enumeratePuzzles(gen) {
  const out = [];
  const seen = new Set();
  const add = (label, n, a, b, trivial) => {
    if (seen.has(label) || !Number.isInteger(n) || n < 0) return;
    seen.add(label);
    out.push({ label, n, explain: `${label} = ${n}`, a, b, trivial });
  };
  const type = gen.type;
  if (type === 'add') {
    const [aMin, aMax] = range(gen.a, [1, 10]);
    const [bMin, bMax] = range(gen.b, [1, 10]);
    for (let a = aMin; a <= aMax; a++) for (let b = bMin; b <= bMax; b++) {
      if (gen.maxResult != null && a + b > gen.maxResult) continue;
      add(`${a} + ${b}`, a + b, a, b, a === 0 || b === 0);
    }
  } else if (type === 'subtract') {
    const [aMin, aMax] = range(gen.a, [1, 20]);
    const [bMin, bMax] = range(gen.b, [1, 10]);
    for (let x = aMin; x <= aMax; x++) for (let y = bMin; y <= bMax; y++) {
      const a = Math.max(x, y), b = Math.min(x, y); // same swap as the generator
      add(`${a} − ${b}`, a - b, a, b, b === 0 || a === b);
    }
  } else if (type === 'multiply') {
    const [aMin, aMax] = range(gen.a, [1, 10]);
    const [bMin, bMax] = range(gen.b, [1, 10]);
    for (let a = aMin; a <= aMax; a++) for (let b = bMin; b <= bMax; b++) {
      add(`${a} · ${b}`, a * b, a, b, a <= 1 || b <= 1);
      add(`${b} · ${a}`, a * b, b, a, a <= 1 || b <= 1); // commuted form (deduped by label)
    }
  } else if (type === 'divide') {
    const [dMin, dMax] = range(gen.divisor, [1, 10]);
    const [qMin, qMax] = range(gen.quotient, [1, 10]);
    for (let d = Math.max(1, dMin); d <= dMax; d++) for (let q = qMin; q <= qMax; q++) {
      add(`${d * q} : ${d}`, q, d * q, d, d === 1 || q <= 1);
    }
  } else {
    throw new Error(`Unknown generator type: ${type}`);
  }
  return out;
}

/**
 * createTargetSource(set, { correctRatio = 0.4 }) -> source | null
 * Target mode ("Finn tallet"): one target answer at a time, many different puzzles.
 * Returns null for item sets. See docs/ARCHITECTURE.md §2.
 */
export function createTargetSource(set, { correctRatio = 0.4 } = {}) {
  if (!set || !set.generator) return null;
  const puzzles = enumeratePuzzles(set.generator);
  if (!puzzles.length) return null;

  const byAnswer = new Map();
  for (const p of puzzles) {
    if (!byAnswer.has(p.n)) byAnswer.set(p.n, []);
    byAnswer.get(p.n).push(p);
  }
  // Candidate targets: >= 3 distinct puzzles, preferring >= 3 non-trivial ones, never 0/1.
  const niceCount = (n) => byAnswer.get(n).filter((p) => !p.trivial).length;
  const answers = [...byAnswer.keys()];
  let targets = answers.filter((n) => n > 1 && niceCount(n) >= 3);
  // Small sets (e.g. 6-9 tables) have few rich targets: also allow targets with 2 non-trivial puzzles.
  if (targets.length < 6) targets = answers.filter((n) => n > 1 && niceCount(n) >= 2);
  if (!targets.length) targets = answers.filter((n) => n > 1 && byAnswer.get(n).length >= 3);
  if (!targets.length) targets = answers.filter((n) => byAnswer.get(n).length >= 3);
  if (!targets.length) targets = answers.filter((n) => byAnswer.get(n).length >= 2);
  if (!targets.length) targets = answers.slice();

  let target = null;
  let lastTarget = null;
  let deck = [];           // correct puzzles not yet shown for the current target
  let active = new Set();  // labels currently on screen
  const recent = [];       // recently shown distractor labels
  const RECENT = 8;

  function fillDeck() {
    const all = byAnswer.get(target);
    const nice = all.filter((p) => !p.trivial);
    deck = shuffle(nice.length >= 2 ? nice : all);
  }

  function newTarget() {
    let pool = targets.filter((n) => n !== lastTarget);
    if (!pool.length) pool = targets;
    // Favour targets with many puzzles (more variety), but keep it varied.
    const weights = pool.map((n) => Math.min(Math.max(niceCount(n), 1), 8));
    let r = Math.random() * weights.reduce((s, w) => s + w, 0);
    let chosen = pool[pool.length - 1];
    for (let i = 0; i < pool.length; i++) { r -= weights[i]; if (r <= 0) { chosen = pool[i]; break; } }
    target = chosen;
    lastTarget = chosen;
    fillDeck();
    return { target: String(target) };
  }

  function nextCorrect() {
    if (!deck.length) {
      // Everything shown once: start over (still never a label that is on screen).
      fillDeck();
    }
    const i = deck.findIndex((p) => !active.has(p.label));
    if (i < 0) return null;
    return deck.splice(i, 1)[0];
  }

  function nextWrong() {
    const free = (p) => p.n !== target && !active.has(p.label) && !recent.includes(p.label);
    const nonTrivial = (p) => !p.trivial;
    // Near-miss neighbours of a correct puzzle (a·(b±1), (a±1)·b, ...) feel the most "real".
    const diffPool = (maxDiff, minDiff = 1) => puzzles.filter((p) => {
      const d = Math.abs(p.n - target);
      return d >= minDiff && d <= maxDiff && free(p);
    });
    const tiers = [];
    const r = Math.random();
    if (r < 0.35) tiers.push(diffPool(2).filter(nonTrivial));
    else if (r < 0.65) {
      const anchor = pick(byAnswer.get(target));
      tiers.push(puzzles.filter((p) => free(p) && !p.trivial && p.n !== target &&
        Math.abs(p.n - target) <= Math.max(6, target * 0.3) &&
        (Math.abs(p.a - anchor.a) + Math.abs(p.b - anchor.b) <= 1 ||
         (set.generator.type === 'divide' && p.b === anchor.b && Math.abs(p.n - anchor.n) <= 2))));
    }
    tiers.push(diffPool(3).filter(nonTrivial), diffPool(6).filter(nonTrivial),
      diffPool(6), diffPool(Math.max(10, target)), puzzles.filter(free),
      puzzles.filter((p) => p.n !== target && !active.has(p.label)));
    for (const t of tiers) if (t.length) return pick(t);
    return null;
  }

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  return {
    kind: 'target',
    prompt: 'Finn alle som blir',
    newTarget,
    next() {
      if (target == null) newTarget();
      let p = null, correct = false;
      if (Math.random() < correctRatio) { p = nextCorrect(); correct = p != null; }
      if (!p) p = nextWrong();
      if (!p) { p = nextCorrect(); correct = p != null; } // degenerate tiny sets
      if (!p) throw new Error('No puzzle available');
      if (!correct) { recent.push(p.label); if (recent.length > RECENT) recent.shift(); }
      return { label: p.label, value: String(p.n), correct: p.n === target, explain: p.explain };
    },
    remainingDistinct() {
      if (target == null) return 0;
      const all = byAnswer.get(target);
      const nice = all.filter((p) => !p.trivial);
      const used = nice.length >= 2 ? nice : all;
      return deck.filter((p) => used.includes(p)).length;
    },
    setActive(labels) { active = new Set(labels || []); },
  };
}
