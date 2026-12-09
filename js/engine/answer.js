/**
 * answer.js - answer normalisation, checking and multiple-choice option building (pure).
 *
 * Exports:
 *   randInt(min, max, rng = Math.random)
 *   shuffle(arr, rng = Math.random)                -> new array
 *   normalize(s)                                   -> comparison key: trimmed, lowercased, no whitespace,
 *                                                     unicode minus -> '-', '.' -> ',', leading zeros stripped
 *   parseNumber(s)                                 -> number | NaN (accepts "3,5", "3.5", "−2")
 *   isCorrect(item, given)                         -> boolean. item = { a, answerType, acceptEquivalent?, accept? }
 *       int/choice: exact on normalised strings; decimal: numeric equality ("3,50" == "3,5");
 *       fraction: exact as written ("6/8" != "3/4") unless item.acceptEquivalent === true;
 *       item.accept (string[]) lists extra accepted answers.
 *   numericDistractors(answer, count, extra = [], rng = Math.random) -> number[] (integers)
 *   buildOptions(item, n = 4, rng = Math.random)   -> string[] shuffled, contains item.a, unique.
 *       'choice' + item.choices => the given choices in the given order (a appended if missing).
 *   formatInt(n) -> string using U+2212 for negatives
 */

export function randInt(min, max, rng = Math.random) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function shuffle(arr, rng = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function normalize(s) {
  let t = String(s == null ? '' : s).toLowerCase();
  t = t.replace(/[\s ]+/g, '');
  t = t.replace(/[−–—‐‑]/g, '-');
  t = t.replace(/\./g, ',');
  // Strip leading zeros of every number token ("07" -> "7", "-05" -> "-5", "0,5" stays, "03/4" -> "3/4").
  t = t.replace(/(^|[^\d,])0+(?=\d)/g, '$1');
  return t;
}

export function parseNumber(s) {
  const t = normalize(s);
  if (!/^-?\d+(,\d*)?$/.test(t)) return NaN;
  return Number(t.replace(',', '.'));
}

function parseFraction(s) {
  const m = /^(-?\d+)\/(\d+)$/.exec(normalize(s));
  if (!m) return null;
  const n = Number(m[1]), d = Number(m[2]);
  return d === 0 ? null : { n, d };
}

export function isCorrect(item, given) {
  const g = normalize(given);
  if (!g) return false;
  const a = normalize(item.a);
  if (g === a) return true;
  if (Array.isArray(item.accept) && item.accept.some((x) => normalize(x) === g)) return true;
  const type = item.answerType;
  if (type === 'decimal') {
    const x = parseNumber(g), y = parseNumber(a);
    return Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) < 1e-9;
  }
  if (type === 'fraction' || a.includes('/')) {
    if (item.acceptEquivalent === true) {
      const f = parseFraction(g), h = parseFraction(a);
      return !!f && !!h && f.n * h.d === h.n * f.d;
    }
  }
  return false;
}

export function formatInt(n) {
  return n < 0 ? '−' + String(-n) : String(n);
}

/** Swap the two digits of a two-digit number (42 -> 24); null when not applicable. */
function swapDigits(n) {
  if (n < 10 || n > 99) return null;
  const s = String(n);
  return Number(s[1] + s[0]);
}

/**
 * Plausible wrong integer answers: near-misses first (random order inside each tier), then random
 * nearby numbers. Unique, never the answer, never negative unless the answer/extra is negative.
 * `extra` holds context-specific near-misses (e.g. neighbouring table facts).
 */
export function numericDistractors(answer, count, extra = [], rng = Math.random) {
  const allowNeg = answer < 0 || extra.some((x) => x < 0);
  const out = [];
  const seen = new Set([answer]);
  const push = (n) => {
    if (out.length >= count) return;
    if (!Number.isInteger(n) || (n < 0 && !allowNeg) || seen.has(n)) return;
    seen.add(n);
    out.push(n);
  };
  const tiers = [
    shuffle(extra, rng),
    shuffle([answer + 1, answer - 1, answer + 2, answer - 2], rng),
    shuffle([answer + 10, answer - 10, swapDigits(answer)].filter((n) => n !== null), rng),
  ];
  shuffle([...tiers[0], ...tiers[1]], rng).forEach(push);
  tiers[2].forEach(push);
  let spread = 5;
  let guard = 0;
  while (out.length < count && guard++ < 200) {
    push(answer + randInt(-spread, spread, rng));
    if (guard % 20 === 0) spread += 5;
  }
  return out;
}

function decimalsOf(t) {
  const i = t.indexOf(',');
  return i < 0 ? 0 : t.length - i - 1;
}

function fractionDistractors(a, count, extraStrs, rng) {
  const f = parseFraction(a);
  if (!f) return [];
  const { n, d } = f;
  const out = [];
  const seen = new Set([normalize(a)]);
  const push = (nn, dd) => {
    if (out.length >= count || nn < 0 || dd < 1 || !Number.isInteger(nn) || !Number.isInteger(dd)) return;
    if (nn * d === n * dd) return; // equal value => would also be "correct"
    const s = nn + '/' + dd;
    if (seen.has(s)) return;
    seen.add(s);
    out.push(s);
  };
  for (const e of extraStrs) { const g = parseFraction(e); if (g) push(g.n, g.d); }
  shuffle([[n + 1, d], [n - 1, d], [n, d + 1], [n, d - 1], [d, n], [n + 1, d + 1], [n - 1, d - 1], [n * 2, d + 1]], rng)
    .forEach(([x, y]) => push(x, y));
  let guard = 0;
  while (out.length < count && guard++ < 100) push(randInt(1, Math.max(d, n) + 3, rng), randInt(2, d + 3, rng));
  return out;
}

export function buildOptions(item, n = 4, rng = Math.random) {
  const a = String(item.a);
  if (item.answerType === 'choice' && Array.isArray(item.choices) && item.choices.length) {
    const opts = item.choices.map(String);
    return opts.includes(a) ? opts : [...opts, a];
  }
  const aKey = normalize(a);
  const wrong = [];
  const seen = new Set([aKey]);
  const add = (s) => {
    const k = normalize(s);
    if (!k || seen.has(k) || wrong.length >= n - 1) return;
    seen.add(k);
    wrong.push(String(s));
  };
  const given = Array.isArray(item.distractors) ? item.distractors : [];
  shuffle(given, rng).forEach(add);
  const need = n - 1 - wrong.length;
  if (need > 0) {
    const type = item.answerType;
    if (type === 'fraction' || aKey.includes('/')) {
      fractionDistractors(a, need, given, rng).forEach(add);
    } else if (/^-?\d+(,\d*)?$/.test(aKey)) {
      const dec = decimalsOf(aKey);
      const scale = Math.pow(10, dec);
      const toScaled = (s) => Math.round(parseNumber(s) * scale);
      const fmt = (x) => {
        if (dec === 0) return formatInt(x);
        const abs = (Math.abs(x) / scale).toFixed(dec).replace('.', ',');
        return (x < 0 ? '−' : '') + abs;
      };
      const extra = given.map(toScaled).filter((x) => Number.isFinite(x));
      numericDistractors(toScaled(a), need + wrong.length + 2, extra, rng).map(fmt).forEach(add);
    }
  }
  return shuffle([a, ...wrong], rng);
}
