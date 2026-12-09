// generators.js - turns a `gen` spec from a region file into an ordered list of facts (pure, no DOM).
//
//   factsFor(gen) -> Fact[]   Fact = { id, make(): Item, answerType, long }
//
// See docs/PLAN-v2-tech.md section 1.3. Notation: "·" multiply, ":" divide, "−" (U+2212) minus,
// decimal comma, numbers >= 10 000 are grouped with U+00A0. Every Item also carries `_check`, an
// internal description that tests/generators.test.mjs uses to recompute the answer independently.

const MINUS = '−';
const DOT = '·';
const NBSP = ' ';

/* ------------------------------------------------------------------ randomness & small helpers */

let rnd = Math.random;
/** Replace the random source (tests). `setRandom()` restores Math.random. */
export function setRandom(fn) { rnd = fn || Math.random; }

const ri = (lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1));
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const chance = (p) => rnd() < p;
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function range2(r, fallback) {
  if (r == null) return fallback;
  if (typeof r === 'number') return [r, r];
  return [Math.min(r[0], r[1]), Math.max(r[0], r[1])];
}

/** Split [lo, hi] into at most n consecutive bands. */
function bandsOf(lo, hi, n) {
  const span = hi - lo + 1;
  n = Math.max(1, Math.min(n, span));
  const out = [];
  for (let i = 0; i < n; i++) {
    out.push([lo + Math.floor((span * i) / n), lo + Math.floor((span * (i + 1)) / n) - 1]);
  }
  return out;
}

const digitsOf = (n) => String(Math.abs(n)).split('').reverse().map(Number); // least significant first
const place = (i) => Math.pow(10, i);

/** Integer formatting: U+2212 for negatives, U+00A0 grouping from 5 digits. */
function nf(n) {
  let s = String(Math.abs(n));
  if (s.length >= 5) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return (n < 0 ? MINUS : '') + s;
}

/** Format a scaled integer v (value = v / 10^dp) with decimal comma. */
function dec(v, dp, trim = false) {
  const neg = v < 0;
  let s = String(Math.abs(v)).padStart(dp + 1, '0');
  let whole = s.slice(0, s.length - dp);
  let frac = dp ? s.slice(s.length - dp) : '';
  if (trim) frac = frac.replace(/0+$/, '');
  if (whole.length >= 5) whole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return (neg && (+whole || +frac) ? MINUS : '') + whole + (frac ? ',' + frac : '');
}

/** Parse "3,5", "−2", "3/4", "1 234" -> number (NaN when not a number). */
function parseVal(s) {
  const t = String(s).replace(/[\s ]/g, '').replace(/−/g, '-').replace(',', '.');
  if (t.includes('/')) {
    const [n, d] = t.split('/');
    return Number(n) / Number(d);
  }
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}

/* ------------------------------------------------------------------ item building */

function cleanDistractors(list, a, answerType, allowNeg) {
  const out = [];
  const av = parseVal(a);
  const seen = new Set([String(a)]);
  for (let d of list || []) {
    if (d == null) continue;
    if (typeof d === 'number') {
      if (!Number.isFinite(d)) continue;
      d = nf(d);
    }
    d = String(d);
    const v = parseVal(d);
    if (Number.isNaN(v)) continue;
    if (answerType === 'int' && !Number.isInteger(v)) continue;
    if (answerType === 'fraction') { const [fn, fd] = d.split('/').map(Number); if (!(fn >= 1 && fd >= 2 && fn < fd)) continue; }
    if (v < 0 && !allowNeg && !(av < 0)) continue;
    if (Math.abs(v - av) < 1e-9 || seen.has(d)) continue;
    if (out.some((o) => Math.abs(parseVal(o) - v) < 1e-9)) continue;
    seen.add(d);
    out.push(d);
    if (out.length >= 6) break;
  }
  return out;
}

/** o: { q, a, answerType?, explain, distractors?, hint?, visual?, prompt?, long?, choices?, check, allowNeg? } */
function build(o) {
  const answerType = o.answerType || 'int';
  const a = typeof o.a === 'number' ? nf(o.a) : String(o.a); // U+2212 for negatives, nbsp grouping like the distractors
  const it = { q: o.q, a, answerType, explain: o.explain };
  if (o.choices) it.choices = o.choices.map(String);
  const d = cleanDistractors(o.distractors, a, answerType, o.allowNeg);
  if (d.length) it.distractors = d;
  if (o.hint) it.hint = o.hint;
  it.visual = o.visual || null;
  it.prompt = o.prompt || 'Regn ut';
  if (o.long) it.long = true;
  if (o.accept) it.accept = o.accept.map(String);
  it._check = o.check;
  return it;
}

/** Fact whose make() samples with `sampler` (returns an item-spec or null to retry). */
function fact(id, sampler, meta = {}) {
  return {
    id,
    answerType: meta.answerType || 'int',
    long: !!meta.long,
    make() {
      for (let i = 0; i < 30; i++) {
        const o = sampler();
        if (o) return build(o);
      }
      throw new Error(`generator ${id}: could not sample an item`);
    },
  };
}

/** Pattern fact, kept only if the sampler can produce something. */
function patternFact(id, sampler, meta) {
  for (let i = 0; i < 300; i++) if (sampler()) return fact(id, sampler, meta);
  return null;
}

const compact = (arr) => arr.filter(Boolean);

/* ------------------------------------------------------------------ number-shape helpers */

/** 'no' | 'ones' | 'tens' for the carries of a + b (tens = a carry out of the tens column or higher). */
function addClass(a, b) {
  const da = digitsOf(a), db = digitsOf(b);
  let carry = 0, any = false, high = false;
  for (let i = 0; i < Math.max(da.length, db.length); i++) {
    const s = (da[i] || 0) + (db[i] || 0) + carry;
    carry = s >= 10 ? 1 : 0;
    if (carry) { any = true; if (i >= 1) high = true; }
  }
  return high ? 'tens' : any ? 'ones' : 'no';
}
/** Same for borrows in a − b (a >= b). */
function subClass(a, b) {
  const da = digitsOf(a), db = digitsOf(b);
  let borrow = 0, any = false, high = false;
  for (let i = 0; i < da.length; i++) {
    const s = da[i] - borrow - (db[i] || 0);
    borrow = s < 0 ? 1 : 0;
    if (borrow) { any = true; if (i >= 1) high = true; }
  }
  return high ? 'tens' : any ? 'ones' : 'no';
}
/** Digit-wise sum without carrying. */
function addNoCarry(a, b) {
  const da = digitsOf(a), db = digitsOf(b);
  let out = 0;
  for (let i = 0; i < Math.max(da.length, db.length); i++) out += (((da[i] || 0) + (db[i] || 0)) % 10) * place(i);
  return out;
}
/** Digit-wise |difference| ("smaller digit from larger"). */
function subSmallFromLarge(a, b) {
  const da = digitsOf(a), db = digitsOf(b);
  let out = 0;
  for (let i = 0; i < da.length; i++) out += Math.abs(da[i] - (db[i] || 0)) * place(i);
  return out;
}
const swapTwo = (n) => (n >= 10 && n <= 99 ? Number(String(n)[1] + String(n)[0]) : null);

/** Non-zero place values of n, high to low: 347 -> [300, 40, 7]. */
function placeParts(n) {
  const d = digitsOf(n);
  const out = [];
  for (let i = d.length - 1; i >= 0; i--) if (d[i]) out.push(d[i] * place(i));
  return out;
}

const RANK = { 0: 0, 1: 0, 10: 1, 2: 1, 5: 2, 3: 3, 4: 3, 9: 4, 6: 5, 7: 6, 8: 6 };
const rank = (n) => (RANK[n] !== undefined ? RANK[n] : 7);
const STRATEGY_ORDER = [0, 1, 10, 5, 2, 9, 3, 4, 6, 8, 7];

/* ------------------------------------------------------------------ seq: counting patterns */

function seqFacts(g) {
  const steps = g.steps || [g.step || 1];
  const [lo, hi] = range2(g.range, [0, 100]);
  const modes = g.modes || ['next'];
  const dirs = g.down === 'only' ? ['down'] : g.down ? ['up', 'down'] : ['up'];
  const nb = g.bands || 2;
  const out = [];
  for (const step of steps) for (const dir of dirs) for (const mode of modes) {
    for (const [bl, bh] of bandsOf(lo, hi, nb)) {
      const sampler = () => {
        for (let i = 0; i < 50; i++) {
          let s = ri(bl, bh);
          if (step > 1) s = Math.round(s / step) * step;
          const sign = dir === 'up' ? 1 : -1;
          if (dir === 'down' && s < 4 * step) s = 4 * step + (bh >= 4 * step ? 0 : 0);
          const terms = [];
          for (let k = 0; k < 5; k++) terms.push(s + sign * k * step);
          if (terms.some((t) => t < 0)) continue;
          const blank = mode === 'next' ? 3 : mode === 'mid' ? 2 : 0;
          const shown = mode === 'mid' ? terms : terms.slice(0, 4);
          const ans = terms[blank];
          const q = shown.map((t, k) => (k === blank ? '?' : nf(t))).join(', ');
          const known = shown.filter((_, k) => k !== blank);
          const distractors = [ans + 1, ans - 1, ans + sign * 10 * (step === 10 ? 1 : 0) || ans + 2,
            known[known.length - 1] + sign, ans + (step > 1 ? step : 2)];
          const word = dir === 'up' ? 'legger til' : 'trekker fra';
          const explain = mode === 'next' ? `${nf(terms[2])} ${dir === 'up' ? '+' : MINUS} ${step} = ${nf(ans)}`
            : mode === 'mid' ? `${nf(terms[1])} ${dir === 'up' ? '+' : MINUS} ${step} = ${nf(ans)}`
              : `${nf(terms[1])} ${dir === 'up' ? MINUS : '+'} ${step} = ${nf(ans)}`;
          const lowT = Math.min(...shown.filter((t) => t !== undefined && !isNaN(t)).concat(ans));
          const highT = Math.max(...terms.slice(0, mode === 'mid' ? 5 : 4));
          const visual = highT <= 120 ? {
            type: 'numberline', from: Math.max(0, Math.floor(lowT / 10) * 10), to: Math.ceil(highT / 10) * 10,
            start: terms[dir === 'up' ? 0 : 0], jumps: Array(Math.min(4, shown.length - 1)).fill(sign * step),
          } : null;
          return {
            q, a: ans, explain, distractors,
            hint: step === 1 ? `Hvert tall er ${dir === 'up' ? '1 mer' : '1 mindre'} enn det forrige`
              : `Hopp ${step} om gangen – du ${word} ${step} hver gang`,
            prompt: mode === 'next' ? 'Hvilket tall kommer så?' : 'Hvilket tall mangler?',
            visual, check: { t: 'seq', terms: shown.map((t, k) => (k === blank ? null : t)), blank, ans },
          };
        }
        return null;
      };
      out.push(patternFact(`seq:s${step}:${dir}:${mode}:${bl}-${bh}`, sampler));
    }
  }
  return compact(out);
}

/* ------------------------------------------------------------------ neighbor: next/previous/±10/±100 */

function neighborFacts(g) {
  const [lo, hi] = range2(g.range, [100, 999]);
  const modes = g.modes || ['next', 'prev', 'p10', 'm10'];
  const variants = g.variants || ['plain', 'cross'];
  const out = [];
  const delta = { next: 1, prev: -1, p10: 10, m10: -10, p100: 100, m100: -100 };
  const crossTest = (mode, n) => {
    const d = digitsOf(n);
    return { next: d[0] === 9, prev: d[0] === 0, p10: d[1] === 9, m10: d[1] === 0, p100: d[2] === 9, m100: d[2] === 0 }[mode];
  };
  for (const mode of modes) for (const v of variants) {
    const sampler = () => {
      for (let i = 0; i < 100; i++) {
        const n = ri(lo, hi);
        const r = n + delta[mode];
        if (r < 0 || r > hi + 100) continue;
        if (crossTest(mode, n) !== (v === 'cross')) continue;
        const q = mode === 'next' ? `Tallet ${g.short ? '' : 'rett '}etter ${nf(n)}` : mode === 'prev' ? `Tallet ${g.short ? '' : 'rett '}før ${nf(n)}`
          : delta[mode] > 0 ? `${Math.abs(delta[mode])} mer enn ${nf(n)}` : `${Math.abs(delta[mode])} mindre enn ${nf(n)}`;
        const sign = delta[mode] > 0 ? '+' : MINUS;
        const others = [1, -1, 10, -10, 100, -100].filter((x) => x !== delta[mode]).map((x) => n + x);
        const near = delta[mode] > 0 ? [n + 1, n + 10, n + 100] : [n - 1, n - 10, n - 100];
        return {
          q, a: r, distractors: g.short ? shuffle([n + 1, n - 1, n + 2, n - 2, n].filter((x) => x !== r && x >= 0)) : shuffle(near.filter((x) => x !== r)).concat(shuffle(others)),
          explain: `${nf(n)} ${sign} ${Math.abs(delta[mode])} = ${nf(r)}`,
          hint: v === 'cross' && !g.short ? 'Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større'
            : Math.abs(delta[mode]) === 1 ? 'Tell ett steg videre eller tilbake'
              : `Bare sifferet på ${Math.abs(delta[mode]) === 10 ? 'tierplassen' : 'hundreplassen'} endrer seg`,
          prompt: 'Finn tallet', check: { t: 'calc', expr: `${n} ${sign} ${Math.abs(delta[mode])}`, nums: [n] },
        };
      }
      return null;
    };
    out.push(patternFact(`nb:${mode}:${v}:${lo}-${hi}`, sampler));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ compare: <, >, = */

const CMP = ['<', '>', '='];
function cmpSign(x, y) { return Math.abs(x - y) < 1e-9 ? '=' : x < y ? '<' : '>'; }

function randDigits(d, noZeroLead = true) {
  let s = '';
  for (let i = 0; i < d; i++) s += ri(i === 0 && noZeroLead ? 1 : 0, 9);
  return s;
}

function cmpItem(l, r, explain, hint, prompt) {
  const a = cmpSign(parseVal(l), parseVal(r));
  return {
    q: `${l} ? ${r}`, a, answerType: 'choice', choices: CMP, explain: explain(a), hint,
    prompt: prompt || 'Hvilket tegn passer?', check: { t: 'cmp', l, r },
  };
}

function compareFacts(g) {
  const kind = g.kind || 'int';
  const out = [];
  if (kind === 'int') {
    for (const d of g.digits || [2, 3]) {
      const variants = ['head', 'swap', 'late', ...(d >= 3 ? ['mid'] : []), 'len'];
      for (const v of variants) {
        const sampler = () => {
          let x, y;
          for (let i = 0; i < 100; i++) {
            if (v === 'head') {
              x = randDigits(d); y = randDigits(d);
              if (x[0] === y[0]) continue;
            } else if (v === 'swap') {
              const s = randDigits(d);
              const i1 = ri(0, d - 2);
              const t = s.split('');
              [t[i1], t[i1 + 1]] = [t[i1 + 1], t[i1]];
              if (t[0] === '0' || t.join('') === s) continue;
              x = s; y = t.join('');
            } else if (v === 'late') {
              const head = randDigits(d - 1);
              x = head + ri(0, 9); y = head + ri(0, 9);
              if (x === y && !chance(0.08)) continue;
            } else if (v === 'mid') {
              const head = randDigits(1), tail = ri(0, 9);
              x = head + ri(0, 9) + String(ri(0, 9)).repeat(d - 3 ? 1 : 0) + tail;
              y = head + ri(0, 9) + String(ri(0, 9)).repeat(d - 3 ? 1 : 0) + tail;
              x = x.slice(0, d); y = y.slice(0, d);
              if (x === y) continue;
            } else { // len
              x = randDigits(d); y = randDigits(d - 1);
              if (d === 1) return null;
            }
            if (chance(0.5)) [x, y] = [y, x];
            if (x[0] === '0' || y[0] === '0') continue;
            const L = nf(Number(x)), R = nf(Number(y));
            return cmpItem(L, R, (a) => `${L} ${a} ${R}`,
              v === 'len' ? 'Flest siffer betyr størst tall' : 'Sammenlign sifrene fra venstre mot høyre');
          }
          return null;
        };
        out.push(patternFact(`cmp:int:${d}d:${v}`, sampler, { answerType: 'choice' }));
      }
    }
  } else if (kind === 'dec') {
    const variants = g.variants || ['tenths', 'swap2', 'longer', 'zero', 'whole'];
    for (const v of variants) {
      const sampler = () => {
        let L, R, why = '';
        if (v === 'tenths') {
          const w = ri(0, 9);
          const a = ri(0, 9), b = ri(0, 9);
          if (a === b) return null;
          L = `${w},${a}`; R = `${w},${b}`;
        } else if (v === 'swap2') {
          const w = ri(0, 9), a = ri(1, 9), b = ri(0, 9);
          if (a === b) return null;
          L = `${w},${a}${b}`; R = `${w},${b}${a}`;
        } else if (v === 'longer') {
          const w = ri(0, 9), t1 = ri(1, 9), t2 = ri(0, 9), u = ri(1, 9);
          if (t1 === t2) return null;
          L = `${w},${t1}`; R = `${w},${t2}${u}`;
          why = `${L} = ${L}0`;
        } else if (v === 'zero') {
          const w = ri(0, 9), t = ri(1, 9);
          if (chance(0.5)) { L = `${w},${t}`; R = `${w},${t}0`; } else { L = `${w},${t}`; R = `${w},0${t}`; }
        } else { // whole
          const w = ri(0, 8);
          L = `${w},${ri(5, 9)}${ri(0, 9)}`; R = `${w + 1},${ri(0, 4)}`;
        }
        if (chance(0.5)) [L, R] = [R, L];
        return cmpItem(L, R, (a) => {
          const dl = L.split(',')[1].length, dr = R.split(',')[1].length;
          const ld = dl < dr ? L + '0'.repeat(dr - dl) : L, rd = dr < dl ? R + '0'.repeat(dl - dr) : R;
          return `${ld} ${a} ${rd}${ld !== L || rd !== R ? ' (like mange desimaler)' : ''}`;
        }, 'Gjør tallene like lange: 0,5 er det samme som 0,50', 'Hvilket tegn passer?');
      };
      out.push(patternFact(`cmp:dec:${v}`, sampler, { answerType: 'choice' }));
    }
  } else if (kind === 'frac') {
    const variants = g.variants || ['samden', 'samnum', 'half', 'equiv'];
    for (const v of variants) {
      const sampler = () => {
        let L, R, hint = '';
        if (v === 'samden') {
          const d = ri(3, 10), a = ri(1, d - 1), b = ri(1, d - 1);
          if (a === b && !chance(0.1)) return null;
          L = `${a}/${d}`; R = `${b}/${d}`; hint = 'Like store deler – flest deler er størst';
        } else if (v === 'samnum') {
          const n = ri(1, 3), d1 = ri(n + 1, 10), d2 = ri(n + 1, 10);
          if (d1 === d2) return null;
          L = `${n}/${d1}`; R = `${n}/${d2}`; hint = 'Jo flere deler helheten er delt i, jo mindre er hver del';
        } else if (v === 'half') {
          const d = pick([4, 6, 8, 10]), n = ri(1, d - 1);
          if (n * 2 === d && !chance(0.1)) return null;
          L = `${n}/${d}`; R = '1/2'; hint = 'Sammenlign med 1/2: halvparten av nevneren er telleren';
        } else { // equiv
          const bases = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5]];
          const [n, d] = pick(bases), k = ri(2, 4);
          L = `${n}/${d}`;
          R = chance(0.5) ? `${n * k}/${d * k}` : `${n * k + (chance(0.5) ? 1 : -1)}/${d * k}`;
          if (R.startsWith('0/')) return null;
          hint = 'Gjør brøkene like: utvid den ene';
        }
        if (chance(0.5)) [L, R] = [R, L];
        return cmpItem(L, R, (a) => `${L} ${a} ${R}`, hint, 'Hvilket tegn passer?');
      };
      out.push(patternFact(`cmp:frac:${v}`, sampler, { answerType: 'choice' }));
    }
  } else if (kind === 'neg') {
    for (const v of ['negpos', 'negneg', 'zero', 'len']) {
      const sampler = () => {
        let x, y;
        if (v === 'negpos') { x = -ri(1, 9); y = ri(1, 9); }
        else if (v === 'negneg') { x = -ri(1, 9); y = -ri(1, 9); if (x === y) return null; }
        else if (v === 'zero') { x = 0; y = chance(0.5) ? -ri(1, 9) : ri(1, 9); }
        else { x = -ri(10, 20); y = -ri(1, 9); }
        if (chance(0.5)) [x, y] = [y, x];
        return cmpItem(nf(x), nf(y), (a) => `${nf(x)} ${a} ${nf(y)}`,
          'Tenk på tallinja: tall lenger til venstre er mindre', 'Hvilket tegn passer?');
      };
      out.push(patternFact(`cmp:neg:${v}`, sampler, { answerType: 'choice' }));
    }
  } else throw new Error(`compare: unknown kind ${kind}`);
  return compact(out);
}

/* ------------------------------------------------------------------ place value */

const PLACE_NAMES = ['enerplassen', 'tierplassen', 'hundreplassen', 'tusenplassen', 'titusenplassen', 'hundretusenplassen'];
const PLACE_UNITS = ['ener', 'tiere', 'hundrere', 'tusener', 'titusener', 'hundretusener'];

function randNum(d, { distinct = false, zeroMid = false } = {}) {
  for (let i = 0; i < 200; i++) {
    let s = randDigits(d);
    if (zeroMid) { const p = ri(1, d - 1); s = s.slice(0, p) + '0' + s.slice(p + 1); if (d >= 3 && !s.includes('0')) continue; }
    if (distinct && new Set(s).size !== s.length) continue;
    return Number(s);
  }
  return null;
}

function placeFacts(g) {
  const out = [];
  for (const d of g.digits || [3]) for (const mode of g.modes || ['digit', 'value', 'count', 'compose']) {
    const sampler = () => {
      let n, o;
      if (mode === 'digit') {
        n = randNum(d); const p = ri(0, d - 1), dg = digitsOf(n);
        o = { q: nf(n), prompt: `Hvilket siffer står på ${PLACE_NAMES[p]}?`, a: dg[p],
          distractors: [dg[p + 1], dg[p - 1], dg[p + 2], dg[0] === dg[p] ? undefined : dg[0]].filter((x) => x !== undefined),
          explain: `I ${nf(n)} står ${dg[p]} på ${PLACE_NAMES[p]}`, hint: 'Tell plassene fra høyre: ener, tier, hundrere …',
          check: { t: 'digit', n, p } };
      } else if (mode === 'value') {
        n = randNum(d, { distinct: true }); if (n == null) return null;
        const dg = digitsOf(n); const p = chance(0.2) ? 0 : ri(1, d - 1);
        if (!dg[p]) return null;
        o = { q: `Verdien av ${dg[p]} i ${nf(n)}`, prompt: 'Hva er verdien?', a: dg[p] * place(p),
          distractors: [dg[p], dg[p] * place(p + 1), dg[p] * place(Math.max(0, p - 1)), dg[p] * place(p) * 10],
          explain: `${dg[p]} står på ${PLACE_NAMES[p]}, så verdien er ${nf(dg[p] * place(p))}`,
          hint: 'Sifferet ganger plassverdien', check: { t: 'value', n, digit: dg[p], p } };
      } else if (mode === 'count') {
        n = randNum(d); const p = ri(1, d - 1), dg = digitsOf(n);
        o = { q: nf(n), prompt: `Hvor mange hele ${PLACE_UNITS[p]} er det i tallet?`, a: Math.floor(n / place(p)),
          distractors: [dg[p], Math.floor(n / place(p + 1)), Math.floor(n / place(p - 1)), n % place(p)],
          explain: `${nf(n)} : ${nf(place(p))} = ${nf(Math.floor(n / place(p)))} (rest ${nf(n % place(p))})`,
          hint: `Se bort fra sifrene til høyre for ${PLACE_NAMES[p]}`, check: { t: 'count', n, p } };
      } else if (mode === 'compose' || mode === 'compose0') {
        n = randNum(d, { zeroMid: mode === 'compose0' }); if (n == null) return null;
        let parts = placeParts(n);
        if (parts.length < 2) return null;
        if (chance(0.3)) parts = shuffle(parts);
        const q = parts.map(nf).join(' + ');
        if (q.length > 40) return null;
        const dg = digitsOf(n).reverse();
        o = { q, prompt: 'Skriv som ett tall', a: n,
          distractors: [Number(parts.map((p) => String(p).replace(/0+$/, '')).join('')), Number(dg.slice().reverse().join('')),
            Number(String(n) + '0'), n + place(parts.length > 1 ? String(parts[parts.length - 1]).length - 1 : 0)],
          explain: `${parts.map(nf).join(' + ')} = ${nf(n)}`, hint: 'Hvert tall hører til sin plass – null der det mangler',
          visual: n <= 999 ? { type: 'base10', value: n } : null, check: { t: 'calc', expr: parts.join(' + '), nums: parts } };
      } else if (mode === 'decompose' || mode === 'decompose0') {
        n = randNum(d, { zeroMid: mode === 'decompose0' }); if (n == null) return null;
        const parts = placeParts(n);
        if (parts.length < 2) return null;
        const hide = ri(0, parts.length - 1);
        const q = `${nf(n)} = ${parts.map((p, k) => (k === hide ? '?' : nf(p))).join(' + ')}`;
        if (q.length > 40) return null;
        const a = parts[hide];
        o = { q, prompt: 'Hva mangler?', a,
          distractors: [a / 10, a * 10, parseInt(String(a)[0]), a + place(String(a).length - 1)],
          explain: `${parts.map(nf).join(' + ')} = ${nf(n)}`, hint: 'Se på hvilket siffer og hvilken plass som mangler',
          visual: n <= 999 ? { type: 'base10', value: n } : null, check: { t: 'eqn' } };
      } else throw new Error(`place: unknown mode ${mode}`);
      if (mode === 'digit' || mode === 'count') o.visual = n <= 999 ? { type: 'base10', value: n } : null;
      return o;
    };
    out.push(patternFact(`place:${mode}:${d}d`, sampler));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ add / sub */

function hintAdd(a, b) {
  const x = Math.max(a, b), y = Math.min(a, b);
  if (y < 10 && x % 10 + y === 10) return 'Tiervenner! Hvor mange mangler til 10?';
  if (y < 10 && x % 10 + y >= 10) { const t = 10 - (x % 10); return `Fyll opp til hel tier: ${nf(x)} + ${t} = ${nf(x + t)}, så ${y - t} til`; }
  if (y % 10 === 0 && y >= 10) return 'Legg til tierne først';
  if (y >= 10) return 'Legg til tierne først, så enerne';
  return 'Tell videre fra det største tallet';
}
function hintSub(a, b) {
  if (b < 10 && a >= 10 && a % 10 === 0) return `Tenk: hva må legges til ${b} for å få ${nf(a)}?`;
  if (b < 10 && a >= 10 && a % 10 < b) { const t = a % 10; return `Gå ned til hel tier: ${nf(a)} − ${t} = ${nf(a - t)}, så ${b - t} til`; }
  if (b >= 10 && b % 10 === 0) return 'Trekk fra tierne først';
  if (b >= 10) return `Trekk fra ${nf(b - (b % 10))} først, så ${b % 10}`;
  return 'Tell tilbake fra det største tallet';
}
function explainAdd(a, b, r) {
  const x = Math.max(a, b), y = Math.min(a, b);
  if (y < 10 && x % 10 + y === 10) return `${nf(a)} + ${nf(b)} = ${nf(r)}`;
  if (y < 10 && x % 10 + y >= 10) { const t = 10 - (x % 10); return `${nf(a)} + ${nf(b)} = ${nf(r)} (${nf(x)} + ${t} = ${nf(x + t)}, så ${y - t} til)`; }
  const parts = placeParts(b);
  if (b >= 10 && parts.length > 1) {
    let cur = a; const steps = [];
    for (const p of parts) { steps.push(`${nf(cur)} + ${nf(p)} = ${nf(cur + p)}`); cur += p; }
    return steps.join(', ');
  }
  return `${nf(a)} + ${nf(b)} = ${nf(r)}`;
}
function explainSub(a, b, r) {
  if (b < 10 && a >= 10 && a % 10 === 0) return `${nf(a)} − ${nf(b)} = ${nf(r)}, fordi ${nf(b)} + ${nf(r)} = ${nf(a)}`;
  if (b < 10 && a >= 10 && a % 10 < b) { const t = a % 10; return `${nf(a)} − ${nf(b)} = ${nf(r)} (${nf(a)} − ${t} = ${nf(a - t)}, så ${b - t} til)`; }
  const parts = placeParts(b);
  if (b >= 10 && parts.length > 1) {
    let cur = a; const steps = [];
    for (const p of parts) { steps.push(`${nf(cur)} − ${nf(p)} = ${nf(cur - p)}`); cur -= p; }
    return steps.join(', ');
  }
  return `${nf(a)} − ${nf(b)} = ${nf(r)}`;
}

function jumpsAdd(a, b) {
  if (b < 10 && a % 10 + b >= 10) { const t = 10 - (a % 10); return [t, b - t]; }
  const out = [];
  const parts = placeParts(b);
  let cur = a;
  for (const p of parts) {
    if (p < 10 && cur % 10 + p >= 10) { const t = 10 - (cur % 10); out.push(t, p - t); } else out.push(p);
    cur += p;
  }
  return out;
}
function jumpsSub(a, b) {
  if (b < 10 && a % 10 < b && a >= 10) { const t = a % 10; return [-t, -(b - t)]; }
  return placeParts(b).map((p) => -p);
}
function lineVisual(a, r, jumps) {
  const lo = Math.min(a, r), hi = Math.max(a, r);
  const from = Math.floor(lo / 10) * 10, to = Math.ceil(hi / 10) * 10;
  if (to - from > 60 || to > 200) return null;
  return { type: 'numberline', from, to: Math.max(to, from + 10), start: a, jumps };
}

function pickUnit([lo, hi], unit) {
  const l = Math.ceil(lo / unit), h = Math.floor(hi / unit);
  if (h < l) return null;
  return ri(l, h) * unit;
}

function addSubItem(op, a, b, form) {
  const r = op === 'add' ? a + b : a - b;
  const sym = op === 'add' ? '+' : MINUS;
  if (form === 'result') {
    const wrong = op === 'add'
      ? [addNoCarry(a, b), r - 10, r + 10, r + 1, r - 1, Math.max(a, b)]
      : [subSmallFromLarge(a, b), r + 10, r - 10, r + 1, r - 1, r + 100];
    const cls = op === 'add' ? addClass(a, b) : subClass(a, b);
    return {
      q: `${nf(a)} ${sym} ${nf(b)}`, a: r,
      distractors: cls === 'no' ? [r + 1, r - 1, r + 10, r - 10, Math.max(a, b)] : wrong,
      explain: op === 'add' ? explainAdd(a, b, r) : explainSub(a, b, r),
      hint: op === 'add' ? hintAdd(a, b) : hintSub(a, b),
      visual: lineVisual(a, r, op === 'add' ? jumpsAdd(a, b) : jumpsSub(a, b)),
      check: { t: 'expr' },
    };
  }
  // gap forms
  const side = chance(0.5);
  let q, ans, explain;
  if (op === 'add') {
    if (side) { q = `${nf(a)} + ? = ${nf(r)}`; ans = b; } else { q = `? + ${nf(b)} = ${nf(r)}`; ans = a; }
    explain = `${nf(r)} − ${nf(ans === b ? a : b)} = ${nf(ans)}`;
    return { q, a: ans, prompt: 'Hva mangler?', explain, distractors: [r + (ans === b ? a : b), ans + 1, ans - 1, ans + 10, ans - 10],
      hint: 'Tenk: hvor mye må legges til? Regn minus', visual: ans === b ? lineVisual(a, r, [b]) : null, check: { t: 'eqn' } };
  }
  if (side) { q = `${nf(a)} − ? = ${nf(r)}`; ans = b; explain = `${nf(a)} − ${nf(r)} = ${nf(b)}`; }
  else { q = `? − ${nf(b)} = ${nf(r)}`; ans = a; explain = `${nf(r)} + ${nf(b)} = ${nf(a)}`; }
  return { q, a: ans, prompt: 'Hva mangler?', explain, distractors: side ? [a + r, ans + 1, ans - 1, ans + 10, ans - 10] : [r - b > 0 ? r - b : undefined, ans + 1, ans - 1, ans + 10, ans - 10].filter((x) => x !== undefined),
    hint: side ? 'Hvor mye ble tatt bort?' : 'Hva var det før noe ble tatt bort?', check: { t: 'eqn' } };
}

/** Optional filter for the exact (<= 20) add/sub facts: 'doubles', 'near' (neighbour doubles), 'dn' (both), 'cross' (over the ten). */
function onlyOk(op, x, y, only) {
  if (only === 'doubles') return x === y;
  if (only === 'near') return Math.abs(x - y) === 1;
  if (only === 'dn') return Math.abs(x - y) <= 1;
  if (only === 'cross') return op === 'add' ? (x % 10) + (y % 10) >= 10 : x > 10 && (x % 10) < (y % 10);
  return true;
}

function addSubFacts(g, op) {
  const A = range2(g.a, [1, 20]), B = range2(g.b, [1, 10]);
  const unit = g.unit || 1;
  const form = g.form || 'result';
  const crossList = g.cross == null ? ['any'] : Array.isArray(g.cross) ? g.cross : [g.cross];
  const sym = op === 'add' ? '+' : '-';
  const out = [];
  const basic = A[1] <= 20 && B[1] <= 20 && unit === 1 && form === 'result' && !g.pattern;
  if (basic) {
    const seen = new Set();
    const list = [];
    for (let x = A[0]; x <= A[1]; x++) for (let y = B[0]; y <= B[1]; y++) {
      if (g.maxSum != null && op === 'add' && x + y > g.maxSum) continue;
      let key, aa, bb;
      if (op === 'add') { aa = Math.min(x, y); bb = Math.max(x, y); key = `add:${aa}+${bb}`; }
      else { if (y > x) continue; aa = x; bb = y; key = `sub:${aa}-${bb}`; }
      if (seen.has(key)) continue;
      if (g.only && !onlyOk(op, x, y, g.only)) continue;
      seen.add(key);
      const r = op === 'add' ? aa + bb : aa - bb;
      const hard = op === 'add' ? (r > 10 ? 1 : 0) : (aa > 10 && aa % 10 < bb ? 1 : 0);
      list.push({ key, aa, bb, hard, r });
    }
    list.sort((p, q) => p.hard - q.hard || p.r - q.r || p.aa - q.aa);
    for (const f of list) {
      out.push(fact(f.key, () => {
        let [x, y] = [f.aa, f.bb];
        if (op === 'add' && chance(0.5)) [x, y] = [y, x];
        return addSubItem(op, x, y, 'result');
      }));
    }
    return out;
  }
  const nb = g.bands || (A[1] - A[0] >= 20 ? 2 : 1);
  for (const cv of crossList) for (const [bl, bh] of bandsOf(A[0], A[1], nb)) {
    const sampler = () => {
      for (let i = 0; i < 300; i++) {
        const a = pickUnit([bl, bh], unit), b = pickUnit(B, unit);
        if (a == null || b == null) return null;
        if (op === 'sub' && b > a) continue;
        if (op === 'add' && g.maxSum != null && a + b > g.maxSum) continue;
        if (g.minResult != null && (op === 'add' ? a + b : a - b) < g.minResult) continue;
        const cls = op === 'add' ? addClass(a, b) : subClass(a, b);
        if (cv !== 'any' && cls !== cv) continue;
        return addSubItem(op, a, b, form);
      }
      return null;
    };
    const id = `${op}${form === 'gap' ? 'gap' : ''}:${A[0]}-${A[1]}${sym}${B[0]}-${B[1]}${unit > 1 ? `u${unit}` : ''}:${cv}:${bl}-${bh}`;
    out.push(patternFact(id, sampler));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ bond (number bonds) */

function bondFacts(g) {
  const total = g.total || 10;
  const step = g.step || (total >= 1000 ? 100 : total >= 100 ? 10 : 1);
  const out = [];
  const seen = new Set();
  const pairs = [];
  for (let p = step; p < total; p += step) {
    const lo = Math.min(p, total - p), hi = Math.max(p, total - p);
    const key = `${lo}-${hi}`;
    if (seen.has(key)) continue;
    seen.add(key);
    pairs.push([lo, hi]);
  }
  const roundness = (p) => (p % 100 === 0 ? 0 : p % 50 === 0 ? 1 : p % 10 === 0 ? 2 : p % 5 === 0 ? 3 : 4);
  pairs.sort((x, y) => roundness(x[0]) - roundness(y[0]) || x[0] - y[0]);
  for (const [lo, hi] of pairs) {
    out.push(fact(`bond:${total}:${lo}-${hi}`, () => {
      const known = chance(0.5) ? lo : hi, ans = total - known;
      const q = chance(0.5) ? `${nf(known)} + ? = ${nf(total)}` : `? + ${nf(known)} = ${nf(total)}`;
      return {
        q, a: ans, prompt: 'Hva mangler?', distractors: [known, ans + 1, ans - 1, ans + (total >= 100 ? 10 : 2), ans - (total >= 100 ? 10 : 2), total],
        explain: `${nf(known)} + ${nf(ans)} = ${nf(total)}`, hint: total === 10 ? 'Tenk tiervenner: hvor mange til 10?' : `Hvor mye mangler til ${nf(total)}?`,
        visual: total <= 100 ? { type: 'numberline', from: 0, to: total, start: known, jumps: [ans] } : null,
        check: { t: 'eqn' },
      };
    }));
  }
  return out;
}

/* ------------------------------------------------------------------ doubling / halving */

function dblExplain(n, r) {
  const parts = placeParts(n);
  if (parts.length <= 1) return `${nf(n)} + ${nf(n)} = ${nf(r)}`;
  return `Dobbelt av ${nf(n)}: ${parts.map((p) => `${nf(p)} + ${nf(p)} = ${nf(2 * p)}`).join(', ')}. Til sammen ${nf(r)}`;
}

function doubleFacts(g) {
  const [lo, hi] = range2(g.a, [1, 20]);
  const dir = g.dir || 'both';
  const out = [];
  const exact = hi - lo <= 50 && !g.pattern;
  const mk = (isHalf, n) => {
    if (!isHalf) {
      const r = 2 * n;
      return {
        q: `Dobbelt av ${nf(n)}`, a: r, prompt: 'Regn ut',
        distractors: [n + 2, r + 2, r - 2, r + 10, r - 10, n * n],
        explain: dblExplain(n, r), hint: n >= 10 ? 'Doble tierne og enerne hver for seg' : 'Tenk n + n',
        check: { t: 'calc', expr: `${n} · 2`, nums: [n] },
      };
    }
    const r = n / 2;
    const parts = placeParts(n);
    return {
      q: `Halvparten av ${nf(n)}`, a: r, prompt: 'Regn ut',
      distractors: [r + 1, r - 1, r + 10, r - 10, n - 2],
      explain: parts.length > 1 ? `Halvparten av ${nf(n)}: ${parts.map((p) => `${nf(p)} : 2 = ${nf(p / 2)}`).join(', ')}. Til sammen ${nf(r)}` : `${nf(n)} : 2 = ${nf(r)}, fordi ${nf(r)} + ${nf(r)} = ${nf(n)}`,
      hint: n >= 20 ? 'Halver tierne og enerne hver for seg' : 'Hvilket tall + seg selv blir dette?',
      check: { t: 'calc', expr: `${n} : 2`, nums: [n] },
    };
  };
  if (exact) {
    if (dir !== 'half') for (let n = lo; n <= hi; n++) out.push({ k: 0, n });
    if (dir !== 'double') for (let n = lo; n <= hi; n++) if (n % 2 === 0) out.push({ k: 1, n: n });
    out.sort((x, y) => x.n - y.n || x.k - y.k);
    return out.map(({ k, n }) => fact(`${k ? 'half' : 'dbl'}:${n}`, () => mk(!!k, n)));
  }
  const ff = [];
  const nb = g.bands || 2;
  for (const isHalf of dir === 'both' ? [false, true] : [dir === 'half']) for (const cv of ['nocross', 'cross']) {
    for (const [bl, bh] of bandsOf(lo, hi, nb)) {
      const sampler = () => {
        for (let i = 0; i < 200; i++) {
          let n = ri(bl, bh);
          if (isHalf) { n = n - (n % 2); if (n < lo) continue; }
          // "cross": doubling a digit >= 5 (carry) / halving an odd tens digit
          const d = digitsOf(n);
          const crosses = isHalf ? d.slice(1).some((x) => x % 2 === 1) : d.some((x) => x >= 5);
          if (crosses !== (cv === 'cross')) continue;
          return mk(isHalf, n);
        }
        return null;
      };
      ff.push(patternFact(`${isHalf ? 'half' : 'dbl'}:${lo}-${hi}:${cv}:${bl}-${bh}`, sampler));
    }
  }
  return compact(ff);
}

/* ------------------------------------------------------------------ multiplication tables & division */

function mulStrategy(x, y) {
  const f = STRATEGY_ORDER.indexOf(x) >= STRATEGY_ORDER.indexOf(y) ? x : y;
  const o = f === x ? y : x;
  switch (f) {
    case 0: return { hint: 'Noe ganger null er null', explain: `${o} · 0 = 0` };
    case 1: return { hint: 'Ganger du med 1, blir tallet det samme', explain: `${o} · 1 = ${o}` };
    case 10: return { hint: 'Legg til en null', explain: `${o} · 10 = ${o * 10}` };
    case 5: return { hint: `Tenk halvparten av 10 · ${o}`, explain: `10 · ${o} = ${10 * o}, og halvparten er ${5 * o}` };
    case 2: return { hint: `Tenk dobbelt av ${o}`, explain: `${o} + ${o} = ${2 * o}` };
    case 9: return { hint: `Tenk 10 · ${o} − ${o}`, explain: `${10 * o} − ${o} = ${9 * o}` };
    case 3: return { hint: `Tenk 2 · ${o} + ${o}`, explain: `${2 * o} + ${o} = ${3 * o}` };
    case 4: return { hint: `Tenk dobbelt av 2 · ${o}`, explain: `2 · ${o} = ${2 * o}, og dobbelt av ${2 * o} er ${4 * o}` };
    case 6: return { hint: `Tenk dobbelt av 3 · ${o}`, explain: `3 · ${o} = ${3 * o}, og dobbelt av ${3 * o} er ${6 * o}` };
    case 8: return { hint: `Tenk dobbelt av 4 · ${o}`, explain: `4 · ${o} = ${4 * o}, og dobbelt av ${4 * o} er ${8 * o}` };
    case 7: return { hint: `Tenk 5 · ${o} + 2 · ${o}`, explain: `${5 * o} + ${2 * o} = ${7 * o}` };
    default: return { hint: `Tenk ${f - (f % 10)} · ${o} + ${f % 10} · ${o}`, explain: `${(f - (f % 10)) * o} + ${(f % 10) * o} = ${f * o}` };
  }
}

function listOf(list, r, fb) {
  if (list) return list.slice();
  const [lo, hi] = range2(r, fb);
  const out = [];
  for (let i = lo; i <= hi; i++) out.push(i);
  return out;
}

function mulFacts(g) {
  const As = listOf(g.aList, g.a, [1, 10]), Bs = listOf(g.bList, g.b, [1, 10]);
  const form = g.form || 'result';
  const seen = new Set(), list = [];
  for (const x of As) for (const y of Bs) {
    const lo = Math.min(x, y), hi = Math.max(x, y);
    const key = `${lo}x${hi}`;
    if (seen.has(key)) continue;
    seen.add(key);
    list.push({ x, y, key });
  }
  list.sort((p, q) => rank(p.x) + rank(p.y) + (p.x * p.y) / 1000 - (rank(q.x) + rank(q.y) + (q.x * q.y) / 1000));
  const singleA = As.length === 1;
  return list.map(({ x, y, key }) => fact(`${form === 'gap' ? 'mulgap' : 'mul'}:${key}`, () => {
    let [u, v] = [x, y];
    if (singleA ? chance(0.35) : chance(0.5)) [u, v] = [v, u];
    const p = u * v;
    const st = mulStrategy(u, v);
    const extra = [u * (v + 1), u * (v - 1), (u + 1) * v, (u - 1) * v, (u - 1) * (v + 1), u + v];
    const visual = u <= 12 && v <= 12 && p <= 100 && u > 0 && v > 0 ? { type: 'array', rows: u, cols: v } : null;
    if (form === 'gap') {
      const hideFirst = chance(0.5);
      const q = hideFirst ? `? ${DOT} ${v} = ${p}` : `${u} ${DOT} ? = ${p}`;
      const ans = hideFirst ? u : v, known = hideFirst ? v : u;
      if (known === 0) return null;
      return { q, a: ans, prompt: 'Hva mangler?', distractors: [ans + 1, ans - 1, p - known, p + known, ans + 2],
        explain: `${p} : ${known} = ${ans}, fordi ${known} · ${ans} = ${p}`, hint: `Hvilket tall ganger ${known} blir ${p}?`, visual, check: { t: 'eqn' } };
    }
    return { q: `${u} ${DOT} ${v}`, a: p, distractors: extra, explain: `${u} · ${v} = ${p} (${st.explain})`, hint: st.hint, visual, check: { t: 'expr' } };
  }));
}

function divFacts(g) {
  const Ds = listOf(g.divisors, g.divisor, [1, 10]).filter((d) => d >= 1);
  const Qs = listOf(g.quotients, g.quotient, [1, 10]);
  const list = [];
  for (const d of Ds) for (const q of Qs) list.push({ d, q, n: d * q });
  list.sort((p, q) => rank(p.d) + rank(p.q) + p.n / 1000 - (rank(q.d) + rank(q.q) + q.n / 1000));
  return list.map(({ d, q, n }) => fact(`div:${n}:${d}`, () => ({
    q: `${nf(n)} : ${d}`, a: q, distractors: [q + 1, q - 1, d, q + 2, q - 2, n - d],
    explain: `${nf(n)} : ${d} = ${q}, fordi ${d} · ${q} = ${nf(n)}`, hint: `Hvilket tall ganger ${d} blir ${nf(n)}?`,
    visual: d <= 10 && q <= 12 && n <= 100 && q > 0 ? { type: 'array', rows: d, cols: q } : null, check: { t: 'expr' },
  })));
}

function divremFacts(g) {
  const Ds = listOf(g.divisors, g.divisor, [2, 9]);
  const [ql, qh] = range2(g.quotient, [1, 9]);
  const modes = g.modes || ['quot', 'rem'];
  const out = [];
  for (const mode of modes) for (const d of Ds) {
    const sampler = () => {
      const q = ri(ql, qh), r = ri(1, d - 1), n = d * q + r;
      if (mode === 'quot') {
        return { q: `Hvor mange ${d}-ere går opp i ${nf(n)}?`, a: q, prompt: 'Hele ganger', distractors: [q + 1, q - 1, r, n - d * q + q, d],
          explain: `${d} · ${q} = ${nf(d * q)}, og ${nf(n)} − ${nf(d * q)} = ${r} er til overs`, hint: 'Hvor langt kommer du i tabellen uten å gå forbi?',
          check: { t: 'calc', expr: `${n - r} : ${d}`, nums: [d, n] } };
      }
      return { q: `${nf(n)} : ${d} = ${q} og rest ?`, a: r, prompt: 'Hva er resten?', distractors: [q, d - r, r + 1, r - 1, d],
        explain: `${d} · ${q} = ${nf(d * q)}, og ${nf(n)} − ${nf(d * q)} = ${r}`, hint: 'Resten er det som er igjen, og er mindre enn tallet du deler med',
        check: { t: 'divrem', n, d, q, r } };
    };
    out.push(patternFact(`divrem:${mode}:${d}:${ql}-${qh}`, sampler));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ mul10, multens, mulbig, divbig */

function mul10Facts(g) {
  const ks = g.k || [10, 100, 1000];
  const dirs = g.dir ? (Array.isArray(g.dir) ? g.dir : [g.dir]) : ['mul'];
  const isDec = !!g.dec;
  const [lo, hi] = range2(g.a, isDec ? [11, 999] : [2, 99]);
  const out = [];
  for (const dir of dirs) for (const k of ks) for (const z of (isDec ? ['plain'] : ['plain', 'zero'])) {
    const zeros = String(k).length - 1;
    const sampler = () => {
      for (let i = 0; i < 100; i++) {
        let n = ri(lo, hi);
        if (z === 'zero') { n = n - (n % 10); if (n < lo || n === 0) continue; }
        else if (n % 10 === 0) continue;
        if (!isDec) {
          if (dir === 'mul') {
            const r = n * k;
            return { q: `${nf(n)} ${DOT} ${nf(k)}`, a: r, distractors: [n * k * 10, n * (k / 10), n + k, r + 1, n * k / 10 * 100],
              explain: `${nf(n)} ${DOT} ${nf(k)} = ${nf(r)}: sifrene flytter ${zeros} ${zeros === 1 ? 'plass' : 'plasser'} til venstre`,
              hint: `Legg til ${zeros === 1 ? 'en null' : zeros + ' nuller'} (sifrene flytter til venstre)`, check: { t: 'expr' } };
          }
          const r = n; const big = n * k;
          return { q: `${nf(big)} : ${nf(k)}`, a: r, distractors: [r * 10, Math.floor(r / 10) || undefined, big / (k * 10) >= 1 && Number.isInteger(big / (k * 10)) ? big / (k * 10) : undefined, r + 1, r - 1].filter((x) => x !== undefined),
            explain: `${nf(big)} : ${nf(k)} = ${nf(r)}: sifrene flytter ${zeros} ${zeros === 1 ? 'plass' : 'plasser'} til høyre`,
            hint: `Stryk ${zeros === 1 ? 'en null' : zeros + ' nuller'} (sifrene flytter til høyre)`, check: { t: 'expr' } };
        }
        // decimals: n is a scaled number with 1-2 decimals
        const dp = chance(0.5) ? 1 : 2;
        const v = dp === 1 ? n : n; // value n / 10^dp
        if (dir === 'mul') {
          const r = v * k; // scaled by 10^dp -> result scaled by 10^dp
          const rs = dec(r, dp, true);
          const wrongDir = dec(v, dp + zeros, true);
          const tooFar = dec(v * k * 10, dp, true);
          return { q: `${dec(v, dp)} ${DOT} ${nf(k)}`, a: rs, answerType: 'decimal', distractors: [wrongDir, tooFar, dec(v * (k / 10 || 1), dp, true)],
            explain: `${dec(v, dp)} ${DOT} ${nf(k)} = ${rs}: kommaet flytter ${zeros} ${zeros === 1 ? 'plass' : 'plasser'} til høyre`,
            hint: 'Kommaet flytter mot høyre – like mange plasser som nuller', check: { t: 'expr' } };
        }
        const wholeScale = chance(0.5);
        if (wholeScale) { // whole : k
          const w = ri(2, 999);
          const rs = dec(w, zeros, true);
          return { q: `${nf(w)} : ${nf(k)}`, a: rs, answerType: 'decimal', distractors: [dec(w * 10, zeros, true), dec(w, zeros + 1, true), dec(w, Math.max(0, zeros - 1), true)],
            explain: `${nf(w)} : ${nf(k)} = ${rs}: kommaet flytter ${zeros} ${zeros === 1 ? 'plass' : 'plasser'} til venstre`,
            hint: 'Kommaet flytter mot venstre – like mange plasser som nuller', check: { t: 'expr' } };
        }
        const rs = dec(v, dp + zeros, true);
        return { q: `${dec(v, dp)} : ${nf(k)}`, a: rs, answerType: 'decimal', distractors: [dec(v, Math.max(0, dp + zeros - 1), true), dec(v, dp + zeros + 1, true), dec(v * k, dp, true)],
          explain: `${dec(v, dp)} : ${nf(k)} = ${rs}: kommaet flytter ${zeros} ${zeros === 1 ? 'plass' : 'plasser'} til venstre`,
          hint: 'Kommaet flytter mot venstre – like mange plasser som nuller', check: { t: 'expr' } };
      }
      return null;
    };
    out.push(patternFact(`mul10${isDec ? 'dec' : ''}:${dir === 'mul' ? 'x' : 'd'}${k}${z === 'zero' ? ':z' : ''}`, sampler, { answerType: isDec ? 'decimal' : 'int' }));
  }
  return compact(out);
}

function multensFacts(g) {
  const As = listOf(g.aList, g.a, [2, 9]), Ts = listOf(g.tList, g.t, [2, 9]);
  const kinds = g.kinds || ['ten'];
  const out = [];
  const seen = new Set();
  const list = [];
  for (const kind of kinds) for (const x of As) for (const t of Ts) {
    const second = kind === 'ten' ? t * 10 : kind === 'hundred' ? t * 100 : t * 10;
    const first = kind === 'both' ? x * 10 : x;
    const key = `${first}x${second}`;
    if (seen.has(key)) continue;
    seen.add(key);
    list.push({ first, second, p: first * second, kind, x, t });
  }
  list.sort((p, q) => p.kind.localeCompare(q.kind) || rank(p.x) + rank(p.t) - rank(q.x) - rank(q.t) || p.p - q.p);
  for (const f of list) {
    out.push(fact(`mult:${f.first}x${f.second}`, () => {
      const [u, v] = chance(0.5) ? [f.first, f.second] : [f.second, f.first];
      const zeros = String(f.p / (f.x * f.t)).length - 1;
      return { q: `${nf(u)} ${DOT} ${nf(v)}`, a: f.p, distractors: [f.x * f.t, f.p * 10, f.p / 10, f.x + f.second, f.p + f.x * 10],
        explain: `${f.x} ${DOT} ${f.t} = ${f.x * f.t}, og med ${zeros} ${zeros === 1 ? 'null' : 'nuller'} bak blir det ${nf(f.p)}`,
        hint: `Regn ${f.x} · ${f.t} først, og legg til nullene etterpå`, check: { t: 'expr' } };
    }));
  }
  return out;
}

function mulbigFacts(g) {
  const A = range2(g.a, [11, 99]), B = range2(g.b, [2, 9]);
  const carries = g.carry || ['no', 'yes'];
  const nb = g.bands || 2;
  const out = [];
  const hasCarry = (a, b) => {
    // any partial product column (digit * digit + carry) >= 10 when multiplying a by every digit of b
    const db = digitsOf(b), da = digitsOf(a);
    for (const y of db) {
      let c = 0;
      for (const x of da) { const s = x * y + c; if (s >= 10) return true; c = Math.floor(s / 10); }
    }
    return false;
  };
  for (const cv of carries) for (const [bl, bh] of bandsOf(A[0], A[1], nb)) {
    const sampler = () => {
      for (let i = 0; i < 1500; i++) {
        const a = ri(bl, bh), b = ri(B[0], B[1]);
        if (a % 10 === 0 || b % 10 === 0 && b >= 10 && chance(0.7)) continue;
        if (hasCarry(a, b) !== (cv === 'yes')) continue;
        const p = a * b;
        const [u, v] = a >= b || chance(0.3) ? [a, b] : [b, a];
        const bigB = b >= 10;
        // distractors: forgot the carry; added the partial products without place value
        const da = digitsOf(a);
        let noCarry = 0;
        if (!bigB) for (let k = 0; k < da.length; k++) noCarry += ((da[k] * b) % 10) * place(k);
        const partsWrong = bigB ? a * Math.floor(b / 10) + a * (b % 10) : da.reduce((s, x) => s + x * b, 0);
        const parts = bigB ? placeParts(b).map((q) => [a, q]) : placeParts(a).map((q) => [q, b]);
        const explain = `${nf(u)} ${DOT} ${nf(v)} = ${nf(p)} (${parts.map(([x, y]) => `${nf(x)} ${DOT} ${nf(y)} = ${nf(x * y)}`).join(', ')}, til sammen ${nf(p)})`;
        return { q: `${nf(u)} ${DOT} ${nf(v)}`, a: p,
          distractors: [noCarry, partsWrong, p + 10, p - 10, p + place(String(p).length - 1)],
          explain, hint: bigB ? `Del opp: ${nf(a)} · ${nf(b - (b % 10))} og ${nf(a)} · ${b % 10}` : `Del opp ${nf(a)}: ${placeParts(a).map(nf).join(' + ')}`,
          check: { t: 'expr' } };
      }
      return null;
    };
    out.push(patternFact(`mulbig:${A[0]}-${A[1]}x${B[0]}-${B[1]}:${cv}:${bl}-${bh}`, sampler));
  }
  return compact(out);
}

function divbigFacts(g) {
  const Ds = listOf(g.divisors, g.divisor, [2, 9]);
  const [ql, qh] = range2(g.quotient, [11, 99]);
  const variants = g.variants || ['easy', 'carry'];
  const nb = g.bands || 2;
  const out = [];
  const easy = (n, d) => {
    let r = 0;
    for (const dg of String(n)) { const cur = r * 10 + Number(dg); if (cur % d !== 0 && cur >= d) return false; r = cur % d; if (cur < d) r = cur; }
    return String(n).split('').every((dg) => Number(dg) % d === 0 || Number(dg) === 0);
  };
  for (const v of variants) for (const [bl, bh] of bandsOf(ql, qh, nb)) {
    const sampler = () => {
      for (let i = 0; i < 400; i++) {
        const d = pick(Ds), q = ri(bl, bh), n = d * q;
        if (easy(n, d) !== (v === 'easy')) continue;
        const parts = placeParts(q);
        const explain = `${nf(n)} : ${d} = ${nf(q)} (${parts.map((p) => `${nf(p * d)} : ${d} = ${nf(p)}`).join(', ')})`;
        return { q: `${nf(n)} : ${d}`, a: q, distractors: [q + 1, q - 1, q + 10, q - 10, swapTwo(q), Math.floor(q / 10)],
          explain, hint: `Del opp: ${parts.map((p) => nf(p * d)).join(' + ')} : ${d}`, check: { t: 'expr' } };
      }
      return null;
    };
    out.push(patternFact(`divbig:${Ds.join('')}:${ql}-${qh}:${v}:${bl}-${bh}`, sampler));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ rounding */

function roundFacts(g) {
  const tos = g.to || [10];
  const [lo, hi] = range2(g.range, [10, 999]);
  const variants = g.variants || ['down', 'up', 'half', 'carry'];
  const out = [];
  for (const to of tos) for (const v of variants) {
    const isDec = to === 1 && !g.whole || to === 0.1;
    const sampler = () => {
      for (let i = 0; i < 200; i++) {
        let T, dp, scale; // integer units: T = rounding step in scaled units
        if (to >= 10) { T = to; dp = 0; scale = 1; }
        else if (to === 1) { dp = ri(1, 2); scale = 10 ** dp; T = scale; }
        else { dp = 2; scale = 100; T = 10; }
        const half = T / 2;
        const maxBase = Math.floor((to >= 10 ? hi : Math.min(hi, 99)) / (to >= 10 ? T : 1));
        const minBase = Math.floor((to >= 10 ? lo : 0) / (to >= 10 ? T : 1));
        let base = ri(Math.max(minBase, to >= 10 ? 0 : 0), Math.max(minBase, maxBase));
        if (to < 10) base = ri(0, 99); // whole part (to=1) or tenths-base (to=0.1)
        let r;
        if (v === 'down') r = ri(1, half - 1 || 1);
        else if (v === 'up') r = ri(half + 1, T - 1);
        else if (v === 'half') r = half;
        else { // carry: base ends in 9, rounds up
          if (base % 10 !== 9) base = Math.floor(base / 10) * 10 + 9;
          r = ri(half, T - 1);
        }
        if (to < 10 && T === scale && dp === 1 && v === 'down' && T === 10) r = ri(1, 4);
        const n = base * T + r;
        if (to >= 10 && (n < lo || n > hi)) continue;
        if (n === 0) continue;
        const rounded = r >= half ? (base + 1) * T : base * T;
        const unitName = to === 10 ? 'tier' : to === 100 ? 'hundre' : to === 1000 ? 'tusen' : to === 10000 ? 'titusen' : to === 1 ? 'hele tall' : 'tidel';
        const nStr = dp ? dec(n, dp) : nf(n);
        const aStr = to >= 10 ? nf(rounded) : to === 1 ? String(rounded / scale) : dec(rounded, dp, true);
        const down = base * T, up = (base + 1) * T;
        const conv = (x) => (to >= 10 ? nf(x) : to === 1 ? String(x / scale) : dec(x, dp, true));
        const otherWay = rounded === up ? down : up;
        const distractors = [conv(otherWay)];
        if (to >= 100) distractors.push(nf(Math.round(n / (T / 10)) * (T / 10)), nf(Math.round(n / (T * 10)) * (T * 10)), nf(Math.floor(n / 10) * 10));
        else if (to === 10) distractors.push(nf(Math.floor(n / 10) * 10 + (n % 10 >= 5 ? 0 : 10)), nf(n + (n % 10 === 0 ? 10 : 0)));
        else if (to === 1) distractors.push(String(Math.floor(n / scale) + (r >= half ? 0 : 1)), dec(n, dp, true).replace(',', ''), String(Math.ceil(n / scale) + 1));
        else distractors.push(dec(Math.floor(n / 100) * 100, dp, true), dec(otherWay + 10, dp, true));
        const q = `Rund av ${nStr} til nærmeste ${unitName}`;
        return { q, a: aStr, answerType: to >= 10 || to === 1 ? 'int' : 'decimal', prompt: 'Avrunding', distractors,
          explain: r === half ? `${nStr} ligger midt mellom ${conv(down)} og ${conv(up)}. 5 eller mer runder opp, til ${conv(up)}` : `${nStr} ligger nærmest ${conv(r >= half ? up : down)}`,
          hint: `Se på sifferet til høyre for ${unitName === 'hele tall' ? 'kommaet' : unitName + 'plassen'}: 5 eller mer runder opp, under 5 runder ned`,
          visual: to >= 10 && T <= 100 ? { type: 'numberline', from: down, to: up, start: Math.min(n, up), jumps: [] } : null,
          check: { t: 'round', n: dp ? dec(n, dp) : n, to, rounded: aStr } };
      }
      return null;
    };
    out.push(patternFact(`round:${to}:${v}`, sampler, { answerType: to === 0.1 ? 'decimal' : 'int' }));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ estimation (multiple choice) */

function roundTo(n, T) { return Math.round(n / T) * T; }

function estimateFacts(g) {
  const kinds = g.kinds || ['add2', 'sub2', 'add3', 'sub3'];
  const out = [];
  for (const kind of kinds) {
    const sampler = () => {
      for (let i = 0; i < 300; i++) {
        let a, b, T, op, estA, estB, est, exact;
        if (kind === 'add2' || kind === 'sub2') { T = 10; a = ri(21, 98); b = ri(11, 89); }
        else if (kind === 'add3' || kind === 'sub3') { T = 100; a = ri(210, 989); b = ri(110, 890); }
        else if (kind === 'mul21') { T = 10; a = ri(21, 98); b = ri(3, 9); }
        else if (kind === 'mul22') { T = 10; a = ri(21, 98); b = ri(21, 89); }
        else throw new Error(`estimate: unknown kind ${kind}`);
        op = kind.startsWith('add') ? '+' : kind.startsWith('sub') ? '-' : '*';
        if (op === '-' && b >= a) continue;
        if (a % T === T / 2 || b % T === T / 2 || (op !== '*' || kind === 'mul22') && b % T === T / 2) continue;
        estA = roundTo(a, T); estB = kind === 'mul21' ? b : roundTo(b, T);
        if (estA === a && estB === b) continue;
        est = op === '+' ? estA + estB : op === '-' ? estA - estB : estA * estB;
        exact = op === '+' ? a + b : op === '-' ? a - b : a * b;
        if (est <= 0) continue;
        const dist = Math.abs(est - exact);
        const u = 10 ** (String(est).length - 1);
        const cands = shuffle([est * 10, est % 10 === 0 ? est / 10 : null, est + 2 * u, est - 2 * u, est + 3 * u, est - 3 * u, est * 2, est + u * 5, est - u * 5]);
        const wrong = [];
        for (const c of cands) {
          if (c == null || c <= 0 || !Number.isInteger(c) || c === est || wrong.includes(c)) continue;
          if (Math.abs(c - exact) <= dist) continue; // keep the estimate the unique closest choice
          wrong.push(c);
          if (wrong.length === 3) break;
        }
        if (wrong.length < 3) continue;
        const choices = [est, ...wrong].sort((x, y) => x - y).map(nf);
        const sym = op === '+' ? '+' : op === '-' ? MINUS : DOT;
        const q = `${nf(a)} ${sym} ${nf(b)} ≈ ?`;
        const expl = kind === 'mul21' ? `${nf(a)} ≈ ${nf(estA)}, så ${nf(estA)} · ${b} = ${nf(est)}`
          : `${nf(a)} ≈ ${nf(estA)} og ${nf(b)} ≈ ${nf(estB)}, så ${nf(estA)} ${sym} ${nf(estB)} = ${nf(est)}`;
        return { q, a: est, answerType: 'choice', choices, prompt: 'Hvilket overslag passer best?', explain: expl,
          hint: `Rund av tallene til nærmeste ${T === 10 ? 'tier' : 'hundre'} først`,
          check: { t: 'est', a, b, op, T, kind, est } };
      }
      return null;
    };
    out.push(patternFact(`est:${kind}`, sampler, { answerType: 'choice' }));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ simple equations */

function eqFacts(g) {
  const forms = g.forms || ['xplus', 'xminus', 'timesx', 'xdiv'];
  const out = [];
  for (const form of forms) for (const [band, big] of [['s', false], ['l', true]]) {
    const mx = big ? (g.max || 50) : 12;
    const sampler = () => {
      for (let i = 0; i < 100; i++) {
        let x = ri(big ? 10 : 2, mx), a, b, q, wrong, expl;
        const lo = big ? 10 : 2;
        switch (form) {
          case 'xplus': a = ri(lo, mx); b = x + a; q = chance(0.5) ? `x + ${a} = ${b}` : `${a} + x = ${b}`; wrong = [a + b, b + 1, x + 1]; expl = `x = ${b} − ${a} = ${x}`; break;
          case 'xminus': a = ri(lo, mx); b = x; x = a + b; q = `x − ${a} = ${b}`; wrong = [b - a > 0 ? b - a : undefined, x + 1, x - 1, x + 10]; expl = `x = ${b} + ${a} = ${x}`; break;
          case 'minusx': b = ri(2, mx); a = x + b; q = `${a} − x = ${b}`; wrong = [a + b, b - x > 0 ? b - x : undefined, x + 1]; expl = `x = ${a} − ${b} = ${x}`; break;
          case 'timesx': a = ri(2, big ? 12 : 9); x = ri(2, big ? 12 : 10); b = a * x; q = chance(0.5) ? `${a} ${DOT} x = ${b}` : `x ${DOT} ${a} = ${b}`; wrong = [b - a, b + a, x + 1, x - 1]; expl = `x = ${b} : ${a} = ${x}`; break;
          case 'xdiv': a = ri(2, big ? 12 : 9); b = ri(2, big ? 12 : 10); x = a * b; q = `x : ${a} = ${b}`; wrong = [b / a, x + a, b + a, x - a].filter((v) => Number.isInteger(v)); expl = `x = ${b} ${DOT} ${a} = ${x}`; break;
          case 'divx': b = ri(2, big ? 12 : 9); x = ri(2, big ? 12 : 10); a = b * x; q = `${a} : x = ${b}`; wrong = [a * b, a - b, b, x + 1]; expl = `x = ${a} : ${b} = ${x}`; break;
          case 'two1': a = ri(2, 9); x = ri(2, big ? 12 : 9); b = ri(1, 9); q = `${a} ${DOT} x + ${b} = ${a * x + b}`; wrong = [a * x + b - a, (a * x) , x + 1, x - 1, a * x + b + a]; expl = `${a} · x = ${a * x + b} − ${b} = ${a * x}, så x = ${x}`; break;
          case 'two2': a = ri(2, 9); x = ri(3, big ? 12 : 9); b = ri(1, a * x - 1); q = `${a} ${DOT} x − ${b} = ${a * x - b}`; wrong = [(a * x - b) / a, a * x, x + 1, x - 1]; expl = `${a} · x = ${a * x - b} + ${b} = ${a * x}, så x = ${x}`; break;
          default: throw new Error(`eq: unknown form ${form}`);
        }
        if (q.length > 40) continue;
        return { q, a: x, prompt: 'Finn x', distractors: wrong, explain: expl, hint: 'Gjør det omvendte: pluss ↔ minus, gange ↔ dele', check: { t: 'eqn', v: 'x' } };
      }
      return null;
    };
    out.push(patternFact(`eq:${form}:${band}`, sampler));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ order of operations */

function evalTokens(tokens, mode) {
  // tokens: numbers and '+', '-', '*', '/', '(', ')'. mode 'prec' | 'ltr' | 'rtl'
  if (mode === 'rtl') {
    const t = tokens.filter((x) => x !== '(' && x !== ')');
    let val = t[t.length - 1];
    for (let i = t.length - 2; i >= 1; i -= 2) {
      const op = t[i], l = t[i - 1];
      val = op === '+' ? l + val : op === '-' ? l - val : op === '*' ? l * val : l / val;
    }
    return val;
  }
  let pos = 0;
  const apply = (op, x, y) => (op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : x / y);
  const factor = () => {
    const t = tokens[pos++];
    if (t === '(') { const v = expr(); pos++; return v; }
    return t;
  };
  const term = () => {
    let v = factor();
    while (tokens[pos] === '*' || tokens[pos] === '/') {
      const op = tokens[pos++]; const r = factor();
      if (mode === 'ltr') v = apply(op, v, r); else v = apply(op, v, r);
    }
    return v;
  };
  const expr = () => {
    if (mode === 'ltr') {
      let v = factor();
      while (['+', '-', '*', '/'].includes(tokens[pos])) { const op = tokens[pos++]; v = apply(op, v, factor()); }
      return v;
    }
    let v = term();
    while (tokens[pos] === '+' || tokens[pos] === '-') { const op = tokens[pos++]; v = apply(op, v, term()); }
    return v;
  };
  return expr();
}
const tokStr = (tokens) => {
  const sym = { '+': '+', '-': MINUS, '*': DOT, '/': ':' };
  let s = '';
  tokens.forEach((t, i) => {
    if (t === '(') s += (i > 0 && tokens[i - 1] !== '(' ? ' ' : '') + '(';
    else if (t === ')') s += ')';
    else {
      const prev = tokens[i - 1];
      const txt = typeof t === 'number' ? String(t) : sym[t];
      s += (i > 0 && prev !== '(' && t !== ')' ? ' ' : '') + txt;
    }
  });
  return s;
};

function orderFacts(g) {
  const kinds = g.kinds || ['mulfirst', 'mulfirst2', 'paren', 'divfirst'];
  const sizes = g.sizes || ['s', 'm'];
  const out = [];
  for (const kind of kinds) for (const size of sizes) {
    const m = size === 's' ? 5 : 9, big = size === 's' ? 12 : 40;
    const sampler = () => {
      for (let i = 0; i < 100; i++) {
        const a = ri(2, big), b = ri(2, m), c = ri(2, m), d = ri(2, m);
        let tokens, explain, hint;
        switch (kind) {
          case 'mulfirst': tokens = chance(0.7) ? [a, '+', b, '*', c] : [b, '*', c, '+', a];
            explain = `Gange før pluss: ${b} · ${c} = ${b * c}, så ${a} + ${b * c} = ${a + b * c}`; hint = 'Gange og dele kommer før pluss og minus'; break;
          case 'mulfirst2': if (a <= b * c) continue; tokens = [a, '-', b, '*', c];
            explain = `Gange før minus: ${b} · ${c} = ${b * c}, så ${a} − ${b * c} = ${a - b * c}`; hint = 'Gange og dele kommer før pluss og minus'; break;
          case 'divfirst': tokens = [a, '+', b * c, '/', c];
            explain = `Dele før pluss: ${b * c} : ${c} = ${b}, så ${a} + ${b} = ${a + b}`; hint = 'Gange og dele kommer før pluss og minus'; break;
          case 'paren': tokens = chance(0.5) ? ['(', a, '+', b, ')', '*', c] : [c, '*', '(', a, '+', b, ')'];
            explain = `Parentes først: ${a} + ${b} = ${a + b}, så ${a + b} · ${c} = ${(a + b) * c}`; hint = 'Regn det som står i parentes først'; break;
          case 'paren2': if (a <= b) continue; tokens = [c, '*', '(', a, '-', b, ')'];
            explain = `Parentes først: ${a} − ${b} = ${a - b}, så ${c} · ${a - b} = ${c * (a - b)}`; hint = 'Regn det som står i parentes først'; break;
          case 'ltr': if (a <= b) continue; tokens = [a, '-', b, '+', c];
            explain = `Fra venstre mot høyre: ${a} − ${b} = ${a - b}, så ${a - b} + ${c} = ${a - b + c}`; hint = 'Pluss og minus regnes fra venstre mot høyre'; break;
          case 'twomul': tokens = [a % 10 + 2, '*', b, '+', c, '*', d];
            explain = `Gange først: ${a % 10 + 2} · ${b} = ${(a % 10 + 2) * b} og ${c} · ${d} = ${c * d}, så ${(a % 10 + 2) * b + c * d}`; hint = 'Gange før pluss'; break;
          case 'parendiv': tokens = ['(', a, '+', b, ')', '/', 1]; { const s = a + b, ds = [2, 3, 4, 5].filter((x) => s % x === 0); if (!ds.length) continue; const dv = pick(ds); tokens[6] = dv; explain = `Parentes først: ${a} + ${b} = ${s}, så ${s} : ${dv} = ${s / dv}`; hint = 'Regn det som står i parentes først'; } break;
          case 'paren3': if (c * (a + b) <= d) continue; tokens = ['(', a, '+', b, ')', '*', c, '-', d];
            explain = `Parentes først: ${a} + ${b} = ${a + b}. Så gange: ${a + b} · ${c} = ${(a + b) * c}. Til slutt minus: ${(a + b) * c} − ${d} = ${(a + b) * c - d}`; hint = 'Parentes først, så gange, så minus'; break;
          case 'twoparen': if (a <= b) continue; tokens = ['(', a, '-', b, ')', '*', '(', c, '+', d, ')'];
            explain = `Parentesene først: ${a} − ${b} = ${a - b} og ${c} + ${d} = ${c + d}. Så ${a - b} · ${c + d} = ${(a - b) * (c + d)}`; hint = 'Regn ut begge parentesene først'; break;
          default: throw new Error(`order: unknown kind ${kind}`);
        }
        const correct = evalTokens(tokens, 'prec');
        if (!Number.isInteger(correct) || correct < 0) continue;
        const wrong = [evalTokens(tokens, 'ltr'), evalTokens(tokens, 'rtl'), evalTokens(tokens.filter((x) => x !== '(' && x !== ')'), 'prec'), correct + 1, correct - 1]
          .filter((x) => Number.isInteger(x));
        return { q: tokStr(tokens), a: correct, prompt: 'Regn ut (husk regnerekkefølgen)', distractors: wrong, explain, hint, check: { t: 'expr' } };
      }
      return null;
    };
    out.push(patternFact(`order:${kind}:${size}`, sampler));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ fractions */

function fracNameFacts(g) {
  const modes = g.modes || ['write', 'num', 'den'];
  const [dl, dh] = range2(g.den, [2, 8]);
  const out = [];
  for (const mode of modes) {
    const sampler = () => {
      const d = ri(Math.max(2, dl), dh), n = ri(1, d - 1);
      if (mode === 'write') {
        return { q: `${n} av ${d} like deler`, a: `${n}/${d}`, answerType: 'fraction', prompt: 'Skriv som brøk',
          distractors: [`${d}/${n}`, `${n}/${d + 1}`, `${n + 1}/${d}`, `${d - n}/${d}`], explain: `Telleren er ${n} (deler vi har), nevneren er ${d} (like deler i alt): ${n}/${d}`,
          hint: 'Øverst: hvor mange deler. Nederst: hvor mange like deler helheten er delt i', visual: { type: 'fraction', num: n, den: d }, check: { t: 'frac', n, d } };
      }
      if (mode === 'num') return { q: `${n}/${d}`, a: n, prompt: 'Hva er telleren?', distractors: [d, n + 1, n - 1], explain: `Telleren står øverst: ${n}`, hint: 'Telleren står over brøkstreken', visual: { type: 'fraction', num: n, den: d }, check: { t: 'fracpart', n, d, part: 'n' } };
      if (mode === 'den') return { q: `${n}/${d}`, a: d, prompt: 'Hva er nevneren?', distractors: [n, d + 1, d - 1], explain: `Nevneren står nederst: ${d}`, hint: 'Nevneren står under brøkstreken', visual: { type: 'fraction', num: n, den: d }, check: { t: 'fracpart', n, d, part: 'd' } };
      if (mode === 'unitcount') {
        return { q: `Hvor mange 1/${d} er det i 1 hel?`, a: d, prompt: 'Telle deler', distractors: [d - 1, d + 1, 1, 2 * d], explain: `1 hel = ${d}/${d}, altså ${d} stykker på 1/${d}`, hint: 'Hvor mange like deler er helheten delt i?', visual: { type: 'fraction', num: d, den: d }, check: { t: 'fracpart', n: 1, d, part: 'd' } };
      }
      throw new Error(`fracname: unknown mode ${mode}`);
    };
    const ans = mode === 'write' ? 'fraction' : 'int';
    out.push(patternFact(`fracname:${mode}:${dl}-${dh}`, sampler, { answerType: ans }));
  }
  return compact(out);
}

function fracOfFacts(g) {
  const dens = g.dens || listOf(null, g.den, [2, 5]);
  const numMode = g.num || 'any';
  const maxK = g.maxK || 6;
  const out = [];
  const list = [];
  for (const d of dens) for (let n = 1; n < d; n++) { if (numMode === 'unit' && n > 1) continue; list.push([n, d]); }
  list.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
  for (const [n, d] of list) {
    out.push(fact(`fracof:${n}/${d}`, () => {
      const k = ri(1, maxK), whole = d * k, part = whole / d, a = part * n;
      return { q: `${n}/${d} av ${nf(whole)}`, a, prompt: 'Brøk av mengde',
        distractors: n > 1 ? [part, whole - a, whole * n, a + part, a - part] : [whole * d, whole - a, part + 1, d, part - 1],
        explain: `${nf(whole)} : ${d} = ${part}${n > 1 ? `, og ${part} · ${n} = ${a}` : ''}`,
        hint: `Del ${nf(whole)} i ${d} like deler${n > 1 ? `, ta ${n} av dem` : ''}`,
        visual: whole <= 60 ? { type: 'groups', groups: d, size: part } : { type: 'fraction', num: n, den: d },
        check: { t: 'calc', expr: `${whole} : ${d} · ${n}`, nums: [whole] } };
    }));
  }
  return out;
}

function fracEqFacts(g) {
  const dens = g.dens || listOf(null, g.den, [2, 5]);
  const dir = g.dir || 'up';
  const bases = [];
  for (const d of dens) for (let n = 1; n < d; n++) if (gcd(n, d) === 1) bases.push([n, d]);
  bases.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
  const out = [];
  for (const [n, d] of bases) {
    out.push(fact(`fraceq:${n}/${d}:${dir}`, () => {
      const k = ri(2, 4), down = dir === 'down' || (dir === 'both' && chance(0.5));
      if (down) {
        const missingNum = chance(0.5);
        const q = missingNum ? `${n * k}/${d * k} = ?/${d}` : `${n * k}/${d * k} = ${n}/?`;
        const a = missingNum ? n : d;
        return { q, a, prompt: 'Forkort brøken', distractors: [a + 1, a - 1, a * k, n * k, d * k - k],
          explain: `Del teller og nevner med ${k}: ${n * k}/${d * k} = ${n}/${d}`, hint: `Del både øverst og nederst med ${k}`,
          visual: { type: 'fraction', num: n, den: d }, check: { t: 'fraceq', n, d, k, missing: missingNum ? 'num' : 'den', down: true } };
      }
      const missingNum = chance(0.5);
      const q = missingNum ? `${n}/${d} = ?/${d * k}` : `${n}/${d} = ${n * k}/?`;
      const a = missingNum ? n * k : d * k;
      return { q, a, prompt: 'Utvid brøken', distractors: missingNum ? [n + (d * k - d), a + 1, a - 1, d * k, n * k + k] : [d + (n * k - n), a + 1, a - 1, n * k],
        explain: `Gang teller og nevner med ${k}: ${n}/${d} = ${n * k}/${d * k}`, hint: `Gang både øverst og nederst med ${k}`,
        visual: { type: 'fraction', num: n, den: d }, check: { t: 'fraceq', n, d, k, missing: missingNum ? 'num' : 'den', down: false } };
    }));
  }
  return out;
}

function fracAddFacts(g) {
  const dens = g.dens || listOf(null, g.den, [3, 8]);
  const ops = g.op === 'both' || !g.op ? ['add', 'sub'] : [g.op];
  const out = [];
  for (const op of ops) for (const d of dens) {
    const sampler = () => {
      for (let i = 0; i < 100; i++) {
        const x = ri(1, d - 1), y = ri(1, d - 1);
        const r = op === 'add' ? x + y : x - y;
        if (r <= 0 || r >= d || gcd(r, d) !== 1) continue;
        const sym = op === 'add' ? '+' : MINUS;
        return { q: `${x}/${d} ${sym} ${y}/${d}`, a: `${r}/${d}`, answerType: 'fraction', prompt: 'Regn ut',
          distractors: [`${r}/${2 * d}`, `${r + 1}/${d}`, `${r - 1}/${d}`, op === 'add' ? `${x + y}/${d + d}` : `${x}/${y}`],
          explain: `Nevneren er lik, så vi regner bare teller: ${x} ${sym} ${y} = ${r}, altså ${r}/${d}`, hint: 'Like nevnere: regn bare med tellerne, nevneren blir lik',
          check: { t: 'fracadd', x, y, d, op } };
      }
      return null;
    };
    out.push(patternFact(`frac${op}:${d}`, sampler, { answerType: 'fraction' }));
  }
  return compact(out);
}

function fracDecFacts(g) {
  const sets = g.sets || ['tenths', 'common'];
  const items = [];
  if (sets.includes('tenths')) for (let n = 1; n <= 9; n++) items.push([n, 10, n, 1]);
  if (sets.includes('common')) items.push([1, 2, 5, 1], [1, 4, 25, 2], [3, 4, 75, 2], [1, 5, 2, 1], [2, 5, 4, 1], [3, 5, 6, 1]);
  if (sets.includes('hundredths')) for (const n of [1, 3, 7, 9, 21, 37, 49, 63, 99]) items.push([n, 100, n, 2]);
  return items.map(([n, d, v, dp]) => fact(`fracdec:${n}/${d}`, () => {
    const toDec = (g.dir || 'tod') === 'tod' ? true : (g.dir === 'tofrac' ? false : chance(0.5));
    const ds = dec(v, dp, false);
    if (toDec) {
      return { q: `${n}/${d} som desimaltall`, a: dec(v, dp, true), answerType: 'decimal', prompt: 'Skriv som desimaltall',
        distractors: [dec(v, dp + 1, true), dec(v * 10, dp, true), `${n},${d}`.replace(/\D*$/, ''), dec(v + 1, dp, true)],
        explain: `${n}/${d} = ${ds}`, hint: d === 10 ? '1/10 er 0,1' : d === 100 ? '1/100 er 0,01' : 'Gjør nevneren til 10 eller 100',
        check: { t: 'fracdec', n, d } };
    }
    return { q: `${ds} = ?/${d}`, a: n, prompt: 'Skriv som brøk', distractors: [d, n + 1, n - 1, v * 10], explain: `${ds} = ${n}/${d}`, hint: 'Hvor mange tideler eller hundredeler?',
      check: { t: 'fracdec', n, d } };
  }, { answerType: (g.dir || 'tod') === 'tofrac' ? 'int' : 'decimal' }));
}

/* ------------------------------------------------------------------ decimals */

function decPlaceFacts(g) {
  const out = [];
  const dps = g.dp || [1, 2];
  for (const dp of dps) for (const mode of g.modes || ['digit', 'value', 'compose', 'count']) {
    const sampler = () => {
      const wholeD = g.whole || 1;
      for (let i = 0; i < 100; i++) {
        const wholeN = randNum(wholeD);
        let fr = ''; for (let k = 0; k < dp; k++) fr += ri(k === dp - 1 ? 1 : 0, 9);
        const v = wholeN * 10 ** dp + Number(fr);
        const s = dec(v, dp);
        const digits = (String(wholeN) + fr).split('').map(Number);
        const names = ['enerplassen', 'tideplassen', 'hundredeplassen'];
        if (mode === 'digit') {
          const p = ri(0, dp); // 0 = ones, 1 = tenths, ...
          const dg = p === 0 ? wholeN % 10 : Number(fr[p - 1]);
          return { q: s, a: dg, prompt: `Hvilket siffer står på ${names[p]}?`, distractors: [p < dp ? Number(fr[p]) : undefined, p > 0 ? (p === 1 ? wholeN % 10 : Number(fr[p - 2])) : Number(fr[0]), Number(fr[dp - 1])].filter((x) => x !== undefined && !Number.isNaN(x)),
            explain: `I ${s} står ${dg} på ${names[p]}`, hint: 'Etter kommaet: tideplassen, så hundredeplassen', check: { t: 'decdigit', s, p } };
        }
        if (mode === 'value') {
          if (new Set(digits).size !== digits.length) continue;
          const p = ri(1, dp);
          const dg = Number(fr[p - 1]); if (!dg) continue;
          const val = dec(dg * 10 ** (dp - p), dp, true);
          return { q: `Verdien av ${dg} i ${s}`, a: val, answerType: 'decimal', prompt: 'Hva er verdien?', distractors: [String(dg), dec(dg * 10 ** (dp - p) * 10, dp, true), dec(dg, p + 1, true), dec(dg * 10 ** (dp - p), dp + 1, true)],
            explain: `${dg} står på ${names[p]}, så verdien er ${val}`, hint: p === 1 ? 'Tideplassen: sifferet delt på 10' : 'Hundredeplassen: sifferet delt på 100', check: { t: 'decvalue', s, digit: dg, p } };
        }
        if (mode === 'compose') {
          const parts = [String(wholeN)];
          for (let k = 0; k < dp; k++) if (Number(fr[k])) parts.push(dec(Number(fr[k]) * 10 ** (dp - k - 1), dp, true));
          if (parts.length < 3) continue;
          return { q: parts.join(' + '), a: dec(v, dp, true), answerType: 'decimal', prompt: 'Skriv som ett tall', distractors: [parts.join('').replace(/0,/g, ''), dec(v, dp + 1, true), dec(v * 10, dp, true), dec(v + 1, dp, true)],
            explain: `${parts.join(' + ')} = ${dec(v, dp, true)}`, hint: 'Hele tall før kommaet, tideler og hundredeler etter', check: { t: 'calc', expr: parts.join(' + '), nums: parts } };
        }
        if (mode === 'count') {
          const unit = dp === 1 ? 1 : 2;
          const cnt = unit === 1 ? Math.floor(v / 10 ** (dp - 1)) : v;
          const name = unit === 1 ? 'tideler' : 'hundredeler';
          return { q: `Hvor mange ${name} er ${s}?`, a: cnt, prompt: 'Tell desimaler', distractors: [wholeN, Number(fr[0]), cnt * 10, Math.floor(cnt / 10)], explain: `${s} = ${nf(cnt)} ${name}`,
            hint: unit === 1 ? '1 hel er 10 tideler' : '1 hel er 100 hundredeler, 1 tidel er 10 hundredeler', check: { t: 'deccount', s, unit } };
        }
        throw new Error(`decplace: unknown mode ${mode}`);
      }
      return null;
    };
    const at = mode === 'value' ? 'decimal' : mode === 'compose' ? 'decimal' : 'int';
    out.push(patternFact(`decplace:${mode}:${dp}`, sampler, { answerType: at }));
  }
  return compact(out);
}

function decOpFacts(g) {
  const op = g.op || 'add';
  const dps = g.dp || [1, 2];
  const crosses = g.cross || ['no', 'yes'];
  const [wl, wh] = range2(g.range, [1, 20]);
  const out = [];
  for (const dp of dps) for (const cv of crosses) {
    const sampler = () => {
      for (let i = 0; i < 300; i++) {
        const dpA = dp === 'mixed' ? 1 : dp, dpB = dp === 'mixed' ? 2 : dp, S = 10 ** Math.max(dpA, dpB);
        const mkNum = (d, dpv) => { const w = ri(wl, wh); let f = 0; for (let k = 0; k < dpv; k++) f = f * 10 + ri(k === dpv - 1 ? 1 : 0, 9); return w * 10 ** dpv + f; };
        let a = mkNum(0, dpA), b = mkNum(0, dpB);
        const A = a * (S / 10 ** dpA), B = b * (S / 10 ** dpB); // common scale
        if (op === 'sub' && B >= A) continue;
        const fracA = A % S, fracB = B % S;
        const crossed = op === 'add' ? fracA + fracB >= S : fracA < fracB;
        if (crossed !== (cv === 'yes')) continue;
        const r = op === 'add' ? A + B : A - B;
        const dpR = Math.max(dpA, dpB);
        const sym = op === 'add' ? '+' : MINUS;
        const aStr = dec(a, dpA), bStr = dec(b, dpB);
        let wrong;
        if (op === 'add') {
          const concat = `${Math.floor(A / S) + Math.floor(B / S)},${fracA + fracB}`.replace(/,$/, '');
          wrong = [crossed && dpA === dpB && dpA === 1 ? concat : undefined, dec(r, dpR + 1, true), dec(r + (S / 10), dpR, true), dec(r - S / 10, dpR, true), dec(r * 10, dpR, true)];
        } else {
          const wh2 = Math.abs(Math.floor(A / S) - Math.floor(B / S)), fr2 = Math.abs(fracA - fracB);
          wrong = [crossed ? dec(wh2 * S + fr2, dpR, true) : undefined, dec(r + S, dpR, true), dec(r - S / 10, dpR, true), dec(r + S / 10, dpR, true)];
        }
        const A2 = dec(A, dpR), B2 = dec(B, dpR);
        const explain = `${aStr} ${sym} ${bStr} = ${dec(r, dpR, true)}` + (aStr !== A2 || bStr !== B2 ? ` (${A2} ${sym} ${B2})` : '');
        return { q: `${aStr} ${sym} ${bStr}`, a: dec(r, dpR, true), answerType: 'decimal', prompt: 'Regn ut', distractors: wrong, explain,
          hint: 'Sett kommaene under hverandre – tideler under tideler', check: { t: 'expr' } };
      }
      return null;
    };
    out.push(patternFact(`dec${op}:${dp}dp:${cv}`, sampler, { answerType: 'decimal' }));
  }
  return compact(out);
}

function decMulFacts(g) {
  const fs = listOf(g.fList, g.f, [2, 9]);
  const dp = g.dp || 1;
  return fs.map((f) => fact(`decmul:${dp}dp:${f}`, () => {
    const w = chance(0.5) ? 0 : ri(1, 4);
    let fr = ri(1, 9) * (dp === 2 ? 1 : 1);
    const v = w * 10 ** dp + (dp === 2 ? ri(1, 9) * 10 + ri(1, 9) : fr);
    const r = v * f;
    return { q: `${dec(v, dp)} ${DOT} ${f}`, a: dec(r, dp, true), answerType: 'decimal', prompt: 'Regn ut', distractors: [dec(r, dp + 1, true), dec(r * 10, dp, true), dec(r + 10 ** (dp - 1), dp, true), dec(r - 10 ** (dp - 1), dp, true)],
      explain: `${dec(v, dp)} · ${f} = ${dec(r, dp, true)} (${v} · ${f} = ${r}, så sett kommaet ${dp} plass${dp > 1 ? 'er' : ''} fra høyre)`,
      hint: 'Gang som om det ikke var komma, og sett kommaet tilbake', check: { t: 'expr' } };
  }, { answerType: 'decimal' }));
}

/* ------------------------------------------------------------------ percent */

function percentFacts(g) {
  const modes = g.modes || ['of100', 'frac', 'dec'];
  const ofs = g.of || [50, 25, 10];
  const out = [];
  const P = (n) => `${n}${NBSP}%`;
  for (const mode of modes) {
    const sampler = () => {
      if (mode === 'of100') { const p = ri(1, 99); return { q: `${p} av 100 = ? %`, a: p, prompt: 'Hvor mange prosent?', distractors: [100 - p, p / 10 | 0, p + 10, 100 + p], explain: `Prosent betyr "av 100": ${p} av 100 er ${p} %`, hint: '1 % er 1 av 100', check: { t: 'pct100', p } }; }
      if (mode === 'frac') {
        const list = [[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 5, 20], [1, 10, 10], [3, 10, 30], [7, 10, 70], [2, 5, 40], [1, 20, 5]];
        const [n, d, p] = pick(g.fracs ? list.filter((x) => g.fracs.includes(`${x[0]}/${x[1]}`)) : list);
        return { q: `${n}/${d} = ? %`, a: p, prompt: 'Skriv som prosent', distractors: [n * 10, d, 100 - p, p + 10, p / 2 | 0, n * d], explain: `${n}/${d} = ${p}/100 = ${p} %`, hint: 'Gjør nevneren til 100', check: { t: 'pctfrac', n, d, p } };
      }
      if (mode === 'dec') {
        const p = pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 5, 15, 35]);
        return { q: `${dec(p, 2)} = ? %`, a: p, prompt: 'Skriv som prosent', distractors: [p / 10, p * 10, dec(p, 2, true).replace(',', ''), 100 - p].filter((x) => Number.isInteger(x)), explain: `${dec(p, 2)} = ${p}/100 = ${p} %`, hint: 'Flytt kommaet to plasser til høyre', check: { t: 'pctdec', p } };
      }
      if (mode === 'of') {
        const p = pick(ofs), base = p === 50 || p === 25 || p === 75 ? 4 : p === 10 ? 10 : p === 20 ? 5 : p === 1 ? 100 : p === 5 ? 20 : 10;
        const whole = base * ri(1, p === 1 ? 9 : 12) * (p === 10 || p === 1 ? ri(1, 5) : 1);
        const a = whole * p / 100;
        if (!Number.isInteger(a) || whole > 1000) return null;
        return { q: `${P(p)} av ${nf(whole)}`, a, prompt: 'Prosent av tall', distractors: [p, whole - a, whole / 10 !== a ? whole / 10 : undefined, a * 2, a + 10, a / 2].filter((x) => x !== undefined && Number.isInteger(x)),
          explain: p === 50 ? `50 % er halvparten: ${nf(whole)} : 2 = ${nf(a)}` : p === 25 ? `25 % er en fjerdedel: ${nf(whole)} : 4 = ${nf(a)}` : p === 10 ? `10 % er en tidel: ${nf(whole)} : 10 = ${nf(a)}` : `${P(p)} av ${nf(whole)} = ${nf(a)}`,
          hint: p === 50 ? '50 % er halvparten' : p === 25 ? '25 % er en fjerdedel' : p === 10 ? '10 % er en tidel' : p === 1 ? '1 % er en hundredel' : p === 75 ? '75 % er tre fjerdedeler' : 'Finn 10 % først', check: { t: 'calc', expr: `${whole} · ${p} : 100`, nums: [whole, p] } };
      }
      throw new Error(`percent: unknown mode ${mode}`);
    };
    if (mode === 'of') for (const p of ofs) out.push(patternFact(`pct:of:${p}`, () => { const keep = ofs; ofs; return (() => { const save = g.of; g.of = [p]; try { return sampler(); } finally { g.of = save; } })(); }));
    else out.push(patternFact(`pct:${mode}`, sampler));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ negative numbers */

function negFacts(g) {
  const modes = g.modes || ['temp', 'pm', 'np', 'np2', 'nm', 'step'];
  const out = [];
  const line = (a, r, jumps) => {
    const m = Math.max(Math.abs(a), Math.abs(r));
    if (m > 20) return null;
    const lim = m <= 10 ? 10 : 20;
    return { type: 'numberline', from: -lim, to: lim, start: a, jumps };
  };
  for (const mode of modes) {
    const sampler = () => {
      if (mode === 'temp') {
        const s = ri(-8, 12), d = ri(1, 12), colder = chance(0.5), r = colder ? s - d : s + d;
        if (Math.abs(r) > 20 || (s >= 0 && r >= 0 && chance(0.6))) return null;
        return { q: `${nf(s)} °C og ${d} grader ${colder ? 'kaldere' : 'varmere'}`, a: r, prompt: 'Hvor mange grader er det nå?', allowNeg: true,
          distractors: [colder ? s + d : s - d, Math.abs(r), -r, r + 1, r - 1], explain: `${nf(s)} ${colder ? MINUS : '+'} ${d} = ${nf(r)}`,
          hint: colder ? 'Kaldere: gå til venstre på tallinja' : 'Varmere: gå til høyre på tallinja', visual: line(s, r, [colder ? -d : d]), check: { t: 'calc', expr: `${s} ${colder ? '-' : '+'} ${d}`, nums: [s, d] } };
      }
      if (mode === 'pm') { const a = ri(1, 9), b = ri(a + 1, 15); return { q: `${a} ${MINUS} ${b}`, a: a - b, prompt: 'Regn ut', allowNeg: true, distractors: [b - a, a + b, -(a + b), a - b + 1, a - b - 1], explain: `${a} ${MINUS} ${b} = ${nf(a - b)}: du går ${b} til venstre fra ${a}`, hint: 'Gå til venstre på tallinja – forbi 0', visual: line(a, a - b, [-b]), check: { t: 'expr' } }; }
      if (mode === 'np') { const a = ri(1, 9), b = ri(a + 1, 15); return { q: `${MINUS}${a} + ${b}`, a: b - a, prompt: 'Regn ut', allowNeg: true, distractors: [a - b, a + b, -(a + b), b - a + 1], explain: `${MINUS}${a} + ${b} = ${b - a}: du går ${b} til høyre fra ${MINUS}${a}`, hint: 'Gå til høyre på tallinja', visual: line(-a, b - a, [b]), check: { t: 'expr' } }; }
      if (mode === 'np2') { const b = ri(1, 8), a = ri(b + 1, 15); return { q: `${MINUS}${a} + ${b}`, a: b - a, prompt: 'Regn ut', allowNeg: true, distractors: [a - b, a + b, -(a + b), b - a + 1, b - a - 1], explain: `${MINUS}${a} + ${b} = ${nf(b - a)}: du går ${b} til høyre fra ${MINUS}${a}`, hint: 'Gå til høyre på tallinja – du er fortsatt under 0', visual: line(-a, b - a, [b]), check: { t: 'expr' } }; }
      if (mode === 'nm') { const a = ri(1, 9), b = ri(1, 9); return { q: `${MINUS}${a} ${MINUS} ${b}`, a: -(a + b), prompt: 'Regn ut', allowNeg: true, distractors: [a + b, b - a, a - b, -(a + b) + 1, -(a + b) - 1], explain: `${MINUS}${a} ${MINUS} ${b} = ${nf(-(a + b))}: du går ${b} til venstre fra ${MINUS}${a}`, hint: 'Gå til venstre på tallinja', visual: line(-a, -(a + b), [-b]), check: { t: 'expr' } }; }
      if (mode === 'step') {
        const less = chance(0.5), d = ri(1, 9), x = less ? ri(-3, 8) : ri(-12, -1);
        const r = less ? x - d : x + d;
        if (less && r >= 0) return null; if (!less && r >= 0 && chance(0.5)) return null;
        return { q: `${d} ${less ? 'mindre' : 'mer'} enn ${nf(x)}`, a: r, prompt: 'Finn tallet', allowNeg: true, distractors: [less ? x + d : x - d, Math.abs(r), -r, r + 1], explain: `${nf(x)} ${less ? MINUS : '+'} ${d} = ${nf(r)}`, hint: 'Tegn tallinja og hopp', visual: line(x, r, [less ? -d : d]), check: { t: 'calc', expr: `${x} ${less ? '-' : '+'} ${d}`, nums: [d, x] } };
      }
      throw new Error(`neg: unknown mode ${mode}`);
    };
    out.push(patternFact(`neg:${mode}`, sampler));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ money */

const COIN = { 100: ['hundrelapp', 'hundrelapper'], 50: ['femtilapp', 'femtilapper'], 20: ['tjuekrone', 'tjuekroner'], 10: ['tikrone', 'tikroner'], 5: ['femkrone', 'femkroner'], 1: ['enkrone', 'enkroner'] };

function moneyFacts(g) {
  const modes = g.modes || ['coins', 'change', 'price', 'sum'];
  const sizes = g.sizes || ['s'];
  const out = [];
  for (const mode of modes) for (const size of sizes) {
    if (mode === 'change' && g.pays && g.pays.length > 1) { for (const p of g.pays) out.push(...moneyFacts({ ...g, modes: ['change'], pays: [p], sizes: [size] })); continue; }
    const big = size === 'l';
    const sampler = () => {
      if (mode === 'coins') {
        const pool = big ? [100, 50, 20, 10, 5, 1] : [10, 5, 1];
        for (let i = 0; i < 50; i++) {
          const kinds = shuffle(pool).slice(0, ri(2, 3)).sort((x, y) => y - x);
          const counts = kinds.map(() => ri(1, big ? 3 : 4));
          const q = kinds.map((k, j) => `${counts[j]} ${COIN[k][counts[j] === 1 ? 0 : 1]}`).join(' + ');
          if (q.length > 40) continue;
          const total = kinds.reduce((s, k, j) => s + k * counts[j], 0);
          return { q, a: total, prompt: 'Hvor mange kroner er det?', distractors: [counts.reduce((s, c) => s + c, 0), total + 10, total - 10, total + 5, total - 5, total + 1],
            explain: kinds.map((k, j) => `${counts[j]} · ${k}`).join(' + ') + ` = ${total} kr`, hint: 'Regn ut hvor mye hver slags mynt eller seddel er verdt',
            visual: total <= 500 ? { type: 'money', kr: total } : null, check: { t: 'calc', expr: kinds.map((k, j) => `${counts[j]} · ${k}`).join(' + '), nums: counts } };
        }
        return null;
      }
      if (mode === 'change') {
        const pay = g.pays ? pick(g.pays) : big ? pick([200, 500, 1000]) : pick([20, 50, 100]);
        const price = ri(big ? 101 : 3, pay - (big ? 1 : 2));
        if (price % 10 === 0 && chance(0.7)) return null;
        const ch = pay - price;
        return { q: `Varen koster ${nf(price)} kr. Du betaler ${nf(pay)} kr.`, a: ch, prompt: 'Hvor mye får du tilbake?', distractors: [pay + price, ch + 10, ch - 10, ch + 1, ch - 1, price],
          explain: `${nf(pay)} − ${nf(price)} = ${nf(ch)} kr`, hint: 'Tell opp fra prisen til beløpet du betaler med', visual: { type: 'numberline', from: 0, to: 0 + 0, start: 0, jumps: [] } && null,
          check: { t: 'calc', expr: `${pay} - ${price}`, nums: [price, pay] } };
      }
      if (mode === 'price') {
        const k = ri(2, big ? 9 : 5), p = pick(big ? [12, 15, 25, 30, 45, 50, 60] : [2, 3, 4, 5, 6, 10]);
        const thing = pick(['kuler', 'ballonger', 'blyanter', 'klistremerker', 'epler', 'bamser']);
        return { q: `${k} ${thing} à ${p} kr`, a: k * p, prompt: 'Hva koster det til sammen? (kr)', distractors: [k + p, k * p + p, k * p - p, k * p + 10, k * p - 10],
          explain: `${k} · ${p} = ${k * p} kr`, hint: `${k} ganger prisen for én`, check: { t: 'calc', expr: `${k} · ${p}`, nums: [k, p] } };
      }
      if (mode === 'sum') {
        const [lo, hi] = big ? [45, 399] : [3, 49];
        const a = ri(lo, hi), b = ri(lo, hi), c = ri(lo, hi);
        const q = `${a} kr + ${b} kr + ${c} kr`;
        return { q, a: a + b + c, prompt: 'Hvor mye er det til sammen?', distractors: [a + b + c + 10, a + b + c - 10, a + b + c + 1, a + b], explain: `${a} + ${b} + ${c} = ${a + b + c} kr`,
          hint: 'Legg sammen to og to', check: { t: 'calc', expr: `${a} + ${b} + ${c}`, nums: [a, b, c] } };
      }
      throw new Error(`money: unknown mode ${mode}`);
    };
    out.push(patternFact(`money:${mode}:${size}${g.pays && mode === 'change' ? ':p' + g.pays.join('-') : ''}`, sampler));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ parity */

function parityFacts(g) {
  const [lo, hi] = range2(g.range, [1, 100]);
  return compact(bandsOf(lo, hi, g.bands || 4).map(([bl, bh]) => patternFact(`parity:${bl}-${bh}`, () => {
    const n = ri(bl, bh);
    return { q: `Er ${nf(n)} partall eller oddetall?`, a: n % 2 ? 'oddetall' : 'partall', answerType: 'choice', choices: ['partall', 'oddetall'], prompt: 'Partall eller oddetall?',
      explain: `${nf(n)} ${n % 2 ? 'kan ikke deles i to like deler uten rest' : 'kan deles i to like deler'}: ${n % 2 ? 'oddetall' : 'partall'}`, hint: 'Se på sifferet på enerplassen: 0, 2, 4, 6, 8 er partall',
      check: { t: 'parity', n } };
  }, { answerType: 'choice' })));
}

/* ------------------------------------------------------------------ word problems */

const NAMES = [['Mia', 'hun'], ['Emil', 'han'], ['Sara', 'hun'], ['Jonas', 'han'], ['Nora', 'hun'], ['Lars', 'han'], ['Ida', 'hun'], ['Oliver', 'han'],
  ['Selma', 'hun'], ['Magnus', 'han'], ['Maja', 'hun'], ['Filip', 'han'], ['Ella', 'hun'], ['Theo', 'han']];
const THINGS = ['klistremerker', 'fotballkort', 'epler', 'perler', 'steiner', 'ballonger', 'bøker', 'blyanter', 'kuler', 'klosser'];
const BOXES = ['esker', 'poser', 'kasser'];
const BUYS = [['en bok', 'en ball'], ['en is', 'et blad'], ['en leke', 'en brus'], ['en caps', 'en bamse']];

function twoNames() { const a = pick(NAMES); let b = pick(NAMES); while (b[0] === a[0]) b = pick(NAMES); return [a, b]; }
const SZ = {
  s: { add: [[3, 12], [2, 8], 20], big: 20 },
  m: { add: [[20, 70], [10, 40], 100], big: 100 },
  l: { add: [[100, 600], [50, 300], 1000], big: 1000 },
};
function twoNums(size, op) {
  const [[al, ah], [bl, bh], cap2] = SZ[size].add;
  for (let i = 0; i < 100; i++) {
    const a = ri(al, ah), b = ri(bl, bh);
    if (op === 'add' && a + b > cap2) continue;
    if (op === 'sub' && b >= a) continue;
    return [a, b];
  }
  return [al + 5, bl];
}

const STORIES = {
  join: { sizes: ['s', 'm', 'l'], gen(size) {
    const [[N, p]] = [pick(NAMES)], [a, b] = twoNums(size, 'add'), T = pick(THINGS);
    return { q: `${N} har ${a} ${T}. ${cap(p)} får ${b} til. Hvor mange har ${p} nå?`, a: a + b, expr: `${a} + ${b}`, nums: [a, b], dist: [Math.abs(a - b), a + b + 10, a + b - 10, a + b + 1],
      explain: `${a} + ${b} = ${a + b}`, hint: 'Får flere – legg sammen' };
  } },
  take: { sizes: ['s', 'm', 'l'], gen(size) {
    const [N, p] = pick(NAMES), [a, b] = twoNums(size, 'sub'), T = pick(THINGS);
    return { q: `${N} har ${a} ${T}. ${cap(p)} gir bort ${b}. Hvor mange har ${p} igjen?`, a: a - b, expr: `${a} - ${b}`, nums: [a, b], dist: [a + b, a - b + 10, a - b - 10, a - b + 1],
      explain: `${a} − ${b} = ${a - b}`, hint: 'Gir bort – trekk fra' };
  } },
  diff: { sizes: ['s', 'm', 'l'], gen(size) {
    const [[N1], [N2]] = twoNames(), [a, b] = twoNums(size, 'sub'), T = pick(THINGS);
    return { q: `${N1} har ${a} ${T}. ${N2} har ${b}. Hvor mange flere har ${N1}?`, a: a - b, expr: `${a} - ${b}`, nums: [a, b], dist: [a + b, a - b + 10, a - b - 1, a - b + 1],
      explain: `${a} − ${b} = ${a - b}`, hint: 'Hvor mye større er det ene? Regn forskjellen (minus)' };
  } },
  missing: { sizes: ['s', 'm', 'l'], gen(size) {
    const [N, p] = pick(NAMES), [a, c] = (() => { const [x, y] = twoNums(size, 'add'); return [x, x + y]; })(), T = pick(THINGS);
    return { q: `${N} har ${a} ${T}, men trenger ${c}. Hvor mange mangler ${p}?`, a: c - a, expr: `${c} - ${a}`, nums: [a, c], dist: [c + a, c - a + 10, c - a - 10, c - a + 1],
      explain: `${c} − ${a} = ${c - a}`, hint: 'Hvor mange til trenger du? Regn forskjellen' };
  } },
  groups: { sizes: ['s', 'm', 'l'], gen(size) {
    const [k, m] = size === 's' ? [pick([2, 3, 4, 5]), pick([2, 3, 4, 5, 10])] : size === 'm' ? [ri(3, 9), ri(3, 9)] : [ri(6, 9), ri(11, 30)];
    const B = pick(BOXES), T = pick(THINGS);
    return { q: `Det er ${k} ${B} med ${m} ${T} i hver. Hvor mange ${T} er det til sammen?`, a: k * m, expr: `${k} · ${m}`, nums: [k, m], dist: [k + m, k * m + m, k * m - m, k * m + 10],
      explain: `${k} · ${m} = ${k * m}`, hint: 'Like store grupper – gang' };
  } },
  share: { sizes: ['s', 'm', 'l'], gen(size) {
    const [k, per] = size === 's' ? [pick([2, 3, 4, 5]), ri(2, 5)] : size === 'm' ? [ri(3, 9), ri(3, 9)] : [ri(3, 9), ri(11, 40)];
    const T = pick(THINGS), total = k * per;
    return { q: `${total} ${T} deles likt mellom ${k} barn. Hvor mange får hvert barn?`, a: per, expr: `${total} : ${k}`, nums: [total, k], dist: [total - k, k, per + 1, per - 1, total + k],
      explain: `${total} : ${k} = ${per}`, hint: 'Dele likt – del' };
  } },
  packs: { sizes: ['s', 'm'], gen(size) {
    const [m, k] = size === 's' ? [pick([2, 5, 10]), ri(2, 5)] : [ri(3, 9), ri(3, 9)];
    const B = pick(BOXES), T = pick(THINGS), total = m * k;
    return { q: `${total} ${T} pakkes i ${B} med ${m} i hver. Hvor mange ${B} trengs?`, a: k, expr: `${total} : ${m}`, nums: [total, m], dist: [m, total - m, k + 1, k - 1, total + m],
      explain: `${total} : ${m} = ${k}`, hint: 'Hvor mange ganger går tallet opp? Del' };
  } },
  rest: { sizes: ['m'], gen() {
    const k = ri(3, 9), per = ri(2, 9), r = ri(1, k - 1), total = k * per + r, T = pick(THINGS);
    return { q: `${total} ${T} deles likt mellom ${k} barn. Hvor mange blir til overs?`, a: r, expr: `${total} - ${k * per}`, nums: [total, k], dist: [per, k - r, r + 1, k, r - 1],
      explain: `${k} · ${per} = ${k * per}, og ${total} − ${k * per} = ${r} blir til overs`, hint: 'Del så langt det går – resten er det som er igjen' };
  } },
  buy2: { sizes: ['s', 'm', 'l'], gen(size) {
    const [N, p] = pick(NAMES), [i1, i2] = pick(BUYS);
    const [tot, x, y] = size === 's' ? [ri(15, 20), ri(3, 8), ri(2, 6)] : size === 'm' ? [ri(60, 100), ri(10, 40), ri(5, 30)] : [ri(500, 1000), ri(100, 400), ri(50, 300)];
    const left = tot - x - y;
    return { q: `${N} har ${tot} kr. ${cap(p)} kjøper ${i1} til ${x} kr og ${i2} til ${y} kr. Hvor mye har ${p} igjen?`, a: left, expr: `${tot} - ${x} - ${y}`, nums: [tot, x, y],
      dist: [tot - x, tot - y, tot + x + y, x + y, left + 10, left - 10], explain: `${x} + ${y} = ${x + y}, og ${tot} − ${x + y} = ${left} kr`, hint: 'Legg sammen det hun betaler, og trekk fra' };
  } },
  muladd: { sizes: ['s', 'm'], gen(size) {
    const [m, k, e] = size === 's' ? [pick([2, 3, 4, 5]), pick([2, 3, 4]), ri(1, 5)] : [ri(4, 9), ri(3, 9), ri(2, 9)];
    const [N, p] = pick(NAMES), T = pick(THINGS);
    return { q: `En pakke har ${m} ${T}. ${N} kjøper ${k} pakker og får ${e} ${T} i tillegg. Hvor mange har ${p} nå?`, a: k * m + e, expr: `${k} · ${m} + ${e}`, nums: [m, k, e],
      dist: [k * m, (k + e) * m, k + m + e, k * m - e], explain: `${k} · ${m} = ${k * m}, og ${k * m} + ${e} = ${k * m + e}`, hint: 'Først gange, så pluss' };
  } },
  fracof: { sizes: ['m'], gen() {
    const d = pick([2, 3, 4, 5, 10]), n = d === 2 ? 1 : ri(1, Math.min(3, d - 1)), whole = d * ri(2, 9), [N, p] = pick(NAMES), T = pick(THINGS);
    const part = whole / d, a = part * n;
    return { q: `${N} har ${whole} ${T}. ${cap(p)} gir bort ${n}/${d} av dem. Hvor mange gir ${p} bort?`, a, expr: `${whole} : ${d} · ${n}`, nums: [whole],
      dist: [part, whole - a, whole * n, a + part, a + 1].filter((x) => x !== a), explain: `${whole} : ${d} = ${part}${n > 1 ? `, og ${part} · ${n} = ${a}` : ''}`, hint: `Del i ${d} like deler` };
  } },
  change: { sizes: ['s', 'm'], gen(size) {
    const [N, p] = pick(NAMES), item = pick(['Isen', 'Bladet', 'Brusen', 'Ballen', 'Boka']);
    const pay = size === 's' ? pick([20, 50]) : pick([100, 200]), price = size === 's' ? ri(5, pay - 3) : ri(31, pay - 4);
    return { q: `${item} koster ${price} kr. ${N} betaler med ${pay} kr. Hvor mye får ${p} tilbake?`, a: pay - price, expr: `${pay} - ${price}`, nums: [price, pay],
      dist: [pay + price, pay - price + 10, pay - price - 10, price], explain: `${pay} − ${price} = ${pay - price} kr`, hint: 'Hvor mye er det igjen av pengene?' };
  } },
  times: { sizes: ['s', 'm'], gen(size) {
    const [[N1], [N2]] = twoNames(), k = size === 's' ? 2 : ri(2, 5), a = size === 's' ? ri(3, 9) : ri(6, 20), T = pick(THINGS);
    const word = k === 2 ? 'dobbelt så mange' : `${['', '', '', 'tre', 'fire', 'fem'][k]} ganger så mange`;
    return { q: `${N1} har ${a} ${T}. ${N2} har ${word}. Hvor mange har ${N2}?`, a: k * a, expr: `${k} · ${a}`, nums: [a],
      dist: [a + k, k * a + a, k * a - a, k * a + 10], explain: `${k} · ${a} = ${k * a}`, hint: `${word} betyr ${k} ganger` };
  } },
  decsub: { sizes: ['m'], gen() {
    const [N, p] = pick(NAMES), a = ri(25, 90), b = ri(5, a - 5), r = a - b;
    return { q: `Et tau er ${dec(a, 1)} m. ${N} klipper av ${dec(b, 1)} m. Hvor mange meter er igjen?`, a: dec(r, 1, true), answerType: 'decimal', expr: `${dec(a, 1)} - ${dec(b, 1)}`, nums: [dec(a, 1), dec(b, 1)],
      dist: [dec(a + b, 1, true), dec(r + 10, 1, true), dec(r - 10, 1, true), dec(r * 10, 1, true)], explain: `${dec(a, 1)} − ${dec(b, 1)} = ${dec(r, 1, true)}`, hint: 'Sett kommaene under hverandre' };
  } },
  decadd: { sizes: ['m'], gen() {
    const [N, p] = pick(NAMES), a = ri(12, 60), b = ri(12, 60), r = a + b;
    return { q: `${N} løper ${dec(a, 1)} km mandag og ${dec(b, 1)} km tirsdag. Hvor langt løper ${p} til sammen?`, a: dec(r, 1, true), answerType: 'decimal', expr: `${dec(a, 1)} + ${dec(b, 1)}`, nums: [dec(a, 1), dec(b, 1)],
      dist: [dec(Math.abs(a - b), 1, true), dec(r + 10, 1, true), dec(r - 10, 1, true), dec(r * 10, 1, true)], explain: `${dec(a, 1)} + ${dec(b, 1)} = ${dec(r, 1, true)} km`, hint: 'Sett kommaene under hverandre' };
  } },
};

function storyFacts(g) {
  const ops = g.ops || ['join', 'take'];
  const sizes = g.sizes || ['s'];
  const out = [];
  for (const op of ops) {
    const def = STORIES[op];
    if (!def) throw new Error(`story: unknown op ${op}`);
    for (const size of sizes) {
      if (!def.sizes.includes(size)) continue;
      const at = op.startsWith('dec') ? 'decimal' : 'int';
      out.push(patternFact(`story:${op}:${size}`, () => {
        const s = def.gen(size);
        if (s.q.length > 400) return null;
        return { q: s.q, a: s.a, answerType: s.answerType || 'int', long: true, prompt: 'Les og regn ut', distractors: s.dist, explain: s.explain, hint: s.hint, check: { t: 'calc', expr: s.expr, nums: s.nums } };
      }, { long: true, answerType: at }));
    }
  }
  return compact(out);
}

/* ------------------------------------------------------------------ additions for trinn 1, 2, 6 and 7 */

const PC = (n) => `${n}${NBSP}%`;
const fmtFrac = (n, d) => `${n}/${d}`;

/* ---- more word problems (appended to STORIES) ---- */
Object.assign(STORIES, {
  discount: { sizes: ['m'], gen() {
    let price, p;
    do { price = pick([80, 120, 150, 200, 240, 300, 400, 500, 600, 800]); p = pick([10, 20, 25, 50]); } while ((price * p) % 100 !== 0);
    const [item, den] = pick([['En jakke', 'den'], ['En sykkel', 'den'], ['En ball', 'den'], ['Et spill', 'det'], ['En sekk', 'den']]);
    const off = price * p / 100, a = price - off;
    return { q: `${item} koster ${price} kr. Nå er det ${PC(p)} avslag. Hva koster ${den} nå?`, a, expr: `${price} - ${price} · ${p} : 100`, nums: [price, p],
      dist: [off, price + off, price - p, a + 10, a - 10], explain: `${PC(p)} av ${price} = ${off}, og ${price} − ${off} = ${a} kr`, hint: 'Finn avslaget først, og trekk det fra prisen' };
  } },
  group2: { sizes: ['m'], gen() {
    const k = ri(3, 6), A = pick([79, 89, 99, 119, 129]), B = pick([25, 29, 30, 35]), a = k * (A + B);
    return { q: `${k} venner kjøper hver en pizza til ${A} kr og en brus til ${B} kr. Hva koster alt?`, a, expr: `${k} · (${A} + ${B})`, nums: [k, A, B],
      dist: [A + B, k * A + B, k * A, a + k, a - 10], explain: `${A} + ${B} = ${A + B} kr for hver, og ${k} · ${A + B} = ${a} kr`, hint: 'Hva koster det for én? Gang så med antall venner' };
  } },
  fracleft: { sizes: ['m'], gen() {
    const [d1, d2, l] = pick([[2, 4, 4], [3, 4, 12], [2, 3, 6], [2, 5, 10], [4, 5, 20]]);
    const W = l * ri(1, Math.floor(120 / l)), [N, p] = pick(NAMES), a = W - W / d1 - W / d2;
    return { q: `${N} har ${W} kr. ${cap(p)} bruker 1/${d1} på is og 1/${d2} på bøker. Hvor mye har ${p} igjen?`, a, expr: `${W} - ${W} : ${d1} - ${W} : ${d2}`, nums: [W],
      dist: [W / d1, W / d2, W - W / d1, a + 10, a - 10].filter((x) => x !== a), explain: `${W} : ${d1} = ${W / d1} og ${W} : ${d2} = ${W / d2}. ${W} − ${W / d1} − ${W / d2} = ${a} kr`, hint: 'Finn hvor mye hver del er, og trekk begge fra' };
  } },
  pctof: { sizes: ['m'], gen() {
    let w, p;
    do { p = pick([10, 20, 25, 50, 75, 5]); w = ri(2, 40) * 5; } while ((w * p) % 100 !== 0 || w > 200);
    const T = pick(THINGS), a = w * p / 100;
    return { q: `I en pose er det ${w} ${T}. ${PC(p)} av dem er røde. Hvor mange er røde?`, a, expr: `${w} · ${p} : 100`, nums: [w, p],
      dist: [p, w - a, a * 2, a + 10, a / 2].filter((x) => Number.isInteger(x) && x !== a), explain: `${PC(p)} av ${w} = ${a}`, hint: p === 50 ? '50 % er halvparten' : p === 25 ? '25 % er en fjerdedel' : p === 10 ? '10 % er en tidel' : 'Finn 10 % først' };
  } },
  ratio: { sizes: ['m', 'l'], gen(size) {
    const [X, Y] = pick([['gutter', 'jenter'], ['røde kuler', 'blå kuler'], ['epler', 'pærer'], ['hunder', 'katter']]);
    const [x, y] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]]), k = size === 'l' ? ri(7, 15) : ri(2, 6), gx = x * k, a = y * k;
    return { q: `Forholdet mellom ${X} og ${Y} er ${x} : ${y}. Det er ${gx} ${X}. Hvor mange ${Y} er det?`, a, expr: `${gx} : ${x} · ${y}`, nums: [gx, x, y],
      dist: [gx + a, a + 1, a - 1, gx - x + y, gx * y].filter((v) => v !== a), explain: `${gx} : ${x} = ${k}, og ${k} · ${y} = ${a}`, hint: `Hvor mange ganger går ${x} opp i ${gx}?` };
  } },
  scale: { sizes: ['m', 'l'], gen(size) {
    const S = pick([100, 500, 1000, 2000]), x = size === 'l' ? ri(11, 45) : ri(2, 9), a = x * S / 100;
    return { q: `Målestokken på et kart er 1 : ${S}. En vei er ${x} cm på kartet. Hvor mange meter er den i virkeligheten?`, a, expr: `${x} · ${S} : 100`, nums: [x, S],
      dist: [x * S, a * 10, a / 10, x, a + x].filter((v) => Number.isInteger(v) && v !== a), explain: `1 cm på kartet er ${S} cm i virkeligheten. ${x} · ${S} = ${x * S} cm = ${a} m`, hint: '1 : 1000 betyr at 1 cm på kartet er 1000 cm i virkeligheten. 100 cm er 1 m' };
  } },
  multi: { sizes: ['m'], gen() {
    const [I1, I2] = pick([['bøker', 'blyanter'], ['T-skjorter', 'capser'], ['pizzaer', 'brusflasker']]);
    const k1 = ri(2, 5), p1 = ri(40, 99), k2 = ri(2, 6), p2 = ri(8, 25), [N, p] = pick(NAMES), a = k1 * p1 + k2 * p2;
    return { q: `${N} kjøper ${k1} ${I1} à ${p1} kr og ${k2} ${I2} à ${p2} kr. Hvor mye betaler ${p}?`, a, expr: `${k1} · ${p1} + ${k2} · ${p2}`, nums: [k1, p1, k2, p2],
      dist: [k1 * p1, k2 * p2, (k1 + k2) * (p1 + p2), a + 10, a - 10].filter((v) => v !== a), explain: `${k1} · ${p1} = ${k1 * p1} og ${k2} · ${p2} = ${k2 * p2}. Til sammen ${a} kr`, hint: 'Regn ut hver slags for seg, og legg sammen' };
  } },
  decmul: { sizes: ['m'], gen() {
    const v = ri(15, 45), k = ri(3, 9), [N] = pick(NAMES), r = v * k;
    return { q: `Et bånd er ${dec(v, 1)} m. ${N} trenger ${k} slike bånd. Hvor mange meter er det?`, a: dec(r, 1, true), answerType: 'decimal', expr: `${dec(v, 1)} · ${k}`, nums: [dec(v, 1), k],
      dist: [dec(r, 2, true), dec(r * 10, 1, true), dec(r + 10, 1, true), dec(r - 10, 1, true)], explain: `${dec(v, 1)} · ${k} = ${dec(r, 1, true)} m`, hint: 'Gang som om det ikke var komma, og sett kommaet tilbake' };
  } },
});

/* ---- count: dots/objects -> number (trinn 1) ---- */
const COUNT_EMOJI = ['🍎', '⭐', '🐞', '🎈', '🐟', '🌼', '🐥', '🍓', '🚗', '🦋'];
function groupsOfFive(sym, n) {
  const parts = [];
  for (let i = 0; i < n; i += 5) parts.push(sym.repeat(Math.min(5, n - i)));
  return parts.join(' ');
}
function countFacts(g) {
  const [lo, hi] = range2(g.range, [1, 10]);
  const out = [];
  for (let n = lo; n <= hi; n++) {
    out.push(fact(`count:${n}`, () => {
      const sym = n > 10 ? '●' : pick(COUNT_EMOJI);
      return { q: groupsOfFive(sym, n), a: n, prompt: 'Hvor mange?', distractors: [n + 1, n - 1, n + 2, n - 2].filter((x) => x > 0),
        explain: `Det er ${n}`, hint: 'Pek og tell: 1, 2, 3 …', visual: { type: 'dots', n }, check: { t: 'dots', n } };
    }));
  }
  return out;
}

/* ---- cmpsmall: compare small numbers: pick the largest/smallest, or <, >, = ---- */
function cmpSmallFacts(g) {
  const [lo, hi] = range2(g.range, [0, 10]);
  const modes = g.modes || ['more', 'less'];
  const out = [];
  for (const mode of modes) for (const v of mode === 'sign' ? ['near', 'far', 'same', 'small'] : ['near', 'far']) {
    const sampler = () => {
      for (let i = 0; i < 200; i++) {
        const x = ri(lo, v === 'small' ? Math.min(hi, lo + 5) : hi), y = ri(lo, v === 'small' ? Math.min(hi, lo + 5) : hi), gap = Math.abs(x - y);
        if (v === 'small') { if (gap === 0 && !chance(0.1)) continue; } else if (v === 'same' ? gap !== 0 : v === 'near' ? gap < 1 || gap > 2 : gap < 3) continue;
        if (mode === 'sign') return cmpItem(String(x), String(y), (a) => `${x} ${a} ${y}`, 'Det største tallet kommer senere når du teller', 'Hvilket tegn passer?');
        const big = Math.max(x, y), small = Math.min(x, y), a = mode === 'more' ? big : small;
        return { q: `${x} eller ${y}`, a, answerType: 'choice', choices: [String(x), String(y)], prompt: mode === 'more' ? 'Hvilket er størst?' : 'Hvilket er minst?',
          explain: `${small} er mindre enn ${big}`, hint: 'Det tallet som kommer sist når du teller, er størst', check: { t: 'cmps', x, y, mode } };
      }
      return null;
    };
    out.push(patternFact(`cmps:${mode}:${v}:${lo}-${hi}`, sampler, { answerType: 'choice' }));
  }
  return compact(out);
}

/* ---- coinsum: add coins (1, 5, 10, 20 kr) ---- */
function coinSumFacts(g) {
  const coins = (g.coins || [1, 5, 10]).slice().sort((a, b) => b - a);
  const max = g.max || 20;
  const [nlo, nhi] = range2(g.count, [2, 4]);
  const out = [];
  for (const [v, need] of [['same', 1], ['two', 2], ['three', 3]]) for (const band of ['lo', 'hi']) {
    if (need > coins.length) continue;
    const sampler = () => {
      for (let i = 0; i < 300; i++) {
        const n = ri(nlo, nhi);
        if (n < need) continue;
        const kinds = shuffle(coins).slice(0, need);
        const list = [];
        for (let k = 0; k < n; k++) list.push(k < need ? kinds[k] : pick(kinds));
        const total = list.reduce((s, c) => s + c, 0);
        if (total > max || total < 2 || (total <= max / 2) !== (band === 'lo')) continue;
        list.sort((x, y) => y - x);
        const q = list.map((c) => `${c} kr`).join(' + ');
        if (q.length > 40) continue;
        return { q, a: total, prompt: 'Hvor mange kroner?', distractors: [total + 1, total - 1, total + 5, total - 5, total + 10, n].filter((x) => x > 0),
          explain: `${list.join(' + ')} = ${total} kr`, hint: 'Tell sammen. Begynn med den største mynten', check: { t: 'calc', expr: list.join(' + '), nums: list } };
      }
      return null;
    };
    out.push(patternFact(`coin:${coins.join('-')}:${v}:${band}`, sampler));
  }
  return compact(out);
}

/* ---- bonds: number bonds for several totals at once ---- */
function bondsFacts(g) {
  return (g.totals || [10]).flatMap((t) => bondFacts({ ...g, total: t }));
}

/* ---- groupmul: equal groups, repeated addition, rows (intro to multiplication) ---- */
function groupMulFacts(g) {
  const sizes = g.sizes || [2, 5, 10];
  const [kl, kh] = range2(g.k, [2, 5]);
  const modes = g.modes || ['groups', 'add', 'rows'];
  const out = [];
  for (const mode of modes) for (const m of sizes) {
    out.push(fact(`grp:${mode}:${m}`, () => {
      const k = ri(kl, kh), p = k * m;
      const dist = [k + m, p + m, p - m, p + 1, p - 1, p + 10];
      if (mode === 'groups') {
        return { q: `${k} grupper med ${m}`, a: p, prompt: 'Hvor mange til sammen?', distractors: dist, explain: `${k} grupper med ${m}: ${Array(k).fill(m).join(' + ')} = ${p}`,
          hint: `Tell ${m} om gangen`, visual: { type: 'groups', groups: k, size: m }, check: { t: 'calc', expr: `${k} · ${m}`, nums: [k, m] } };
      }
      if (mode === 'add') {
        const q = Array(k).fill(m).join(' + ');
        return { q, a: p, prompt: 'Hvor mye er det?', distractors: dist, explain: `${q} = ${p}, og det er ${k} · ${m}`, hint: `Legg til ${m} hver gang`,
          visual: { type: 'groups', groups: k, size: m }, check: { t: 'calc', expr: q, nums: [m] } };
      }
      return { q: `${k} rader med ${m}`, a: p, prompt: 'Hvor mange til sammen?', distractors: dist, explain: `${k} rader med ${m}: ${Array(k).fill(m).join(' + ')} = ${p}`,
        hint: `Tell ${m} om gangen`, visual: { type: 'array', rows: k, cols: m }, check: { t: 'calc', expr: `${k} · ${m}`, nums: [k, m] } };
    }));
  }
  return out;
}

/* ---- decline: decimals on the number line (steps, +/- 0,1 or 0,01, midpoints) ---- */
function decLineFacts(g) {
  const modes = g.modes || ['seq', 'jump', 'mid'];
  const out = [];
  if (modes.includes('seq')) {
    for (const [dp, S, id] of [[1, 1, 't1'], [1, 2, 't2'], [1, 5, 't5'], [2, 25, 'h25'], [2, 5, 'h5']]) {
      out.push(fact(`decline:seq:${id}`, () => {
        const top = dp === 1 ? 70 : 150;
        let start = ri(0, top); if (dp === 2) start = Math.round(start / S) * S;
        const b = chance(0.5) ? 2 : 3;
        const terms = [0, 1, 2, 3, 4].map((k) => start + k * S);
        const q = terms.map((t, k) => (k === b ? '?' : dec(t, dp))).join('; ');
        const ans = terms[b], u = 10 ** (dp - 1);
        return { q, a: dec(ans, dp, true), answerType: 'decimal', prompt: 'Hvilket tall mangler?', distractors: [dec(ans + u, dp, true), dec(ans - u, dp, true), dec(ans + 2 * S, dp, true), dec(ans - S, dp, true), dec(ans + 10 ** dp, dp, true)],
          explain: `Hvert tall er ${dec(S, dp)} større enn det forrige: ${dec(terms[b - 1], dp)} + ${dec(S, dp)} = ${dec(ans, dp)}`, hint: `Hopp ${dec(S, dp)} om gangen`, check: { t: 'decseq' } };
      }, { answerType: 'decimal' }));
    }
  }
  if (modes.includes('jump')) {
    for (const [dp, id] of [[1, 't'], [2, 'h']]) for (const up of [true, false]) {
      out.push(fact(`decline:jump:${id}:${up ? 'up' : 'down'}`, () => {
        let x = dp === 1 ? ri(10, 99) : ri(5, 150);
        if (dp === 1 && chance(0.5)) x = up ? x - (x % 10) + 9 : x - (x % 10);
        if (dp === 2 && chance(0.5)) x = up ? x - (x % 10) + 9 : Math.max(10, x - (x % 10));
        if (!up && x < 1) x = 10;
        const step = dp === 1 ? '0,1' : '0,01', r = up ? x + 1 : x - 1;
        return { q: `${step} ${up ? 'mer' : 'mindre'} enn ${dec(x, dp)}`, a: dec(r, dp, true), answerType: 'decimal', prompt: 'Hvilket tall er det?',
          distractors: [dec(up ? x - 1 : x + 1, dp, true), dec(r + (up ? 10 : -10), dp, true), dec(x + (up ? 10 : -10) , dp, true), dec(r, dp + 1, true)],
          explain: `${dec(x, dp)} ${up ? '+' : MINUS} ${step} = ${dec(r, dp, true)}`, hint: `Hopp ${step} ${up ? 'oppover' : 'nedover'} på tallinja`,
          check: { t: 'calc', expr: `${dec(x, dp)} ${up ? '+' : '-'} ${step}`, nums: [dec(x, dp), step] } };
      }, { answerType: 'decimal' }));
    }
  }
  if (modes.includes('mid')) {
    out.push(fact('decline:mid:w', () => {
      const x = ri(0, 19);
      return { q: `Midt mellom ${x} og ${x + 1}`, a: dec(x * 10 + 5, 1, true), answerType: 'decimal', prompt: 'Hvilket tall ligger midt imellom?', distractors: [dec(x * 10 + 1, 1, true), dec(x * 10 + 9, 1, true), dec(x * 10 + 6, 1, true), String(x + 1)],
        explain: `Midt mellom ${x} og ${x + 1} er ${dec(x * 10 + 5, 1, true)}`, hint: 'Halvparten av 1 er 0,5', check: { t: 'calc', expr: `(${x} + ${x + 1}) : 2`, nums: [x, x + 1] } };
    }, { answerType: 'decimal' }));
    out.push(fact('decline:mid:t', () => {
      const x = ri(1, 89), l = dec(x, 1), r = dec(x + 1, 1);
      return { q: `Midt mellom ${l} og ${r}`, a: dec(x * 10 + 5, 2, true), answerType: 'decimal', prompt: 'Hvilket tall ligger midt imellom?', distractors: [dec(x * 10 + 1, 2, true), dec(x * 10 + 9, 2, true), dec(x * 10 + 6, 2, true), dec(x, 1, true)],
        explain: `${l} = ${dec(x * 10, 2)} og ${r} = ${dec(x * 10 + 10, 2)}. Midt imellom er ${dec(x * 10 + 5, 2, true)}`, hint: 'Gjør tallene om til hundredeler: 0,3 er 0,30', check: { t: 'calc', expr: `(${l} + ${r}) : 2`, nums: [l, r] } };
    }, { answerType: 'decimal' }));
    out.push(fact('decline:mid:t2', () => {
      const x = ri(1, 60), k = ri(1, 4), l = dec(x, 1), r = dec(x + 2 * k, 1), m = x + k;
      return { q: `Midt mellom ${l} og ${r}`, a: dec(m, 1, true), answerType: 'decimal', prompt: 'Hvilket tall ligger midt imellom?', distractors: [dec(m + 1, 1, true), dec(m - 1, 1, true), dec(x + 2 * k - 1, 1, true), dec(m * 10 + 5, 2, true)],
        explain: `(${l} + ${r}) : 2 = ${dec(m, 1, true)}`, hint: 'Legg sammen og del på 2', check: { t: 'calc', expr: `(${l} + ${r}) : 2`, nums: [l, r] } };
    }, { answerType: 'decimal' }));
  }
  return out;
}

/* ---- decmul2: decimal x decimal, whole x decimal ---- */
function decMul2Facts(g) {
  const modes = g.modes || ['dd', 'wd'];
  const out = [];
  for (const mode of modes) for (const band of ['s', 'l']) {
    out.push(fact(`decmul2:${mode}:${band}`, () => {
      if (mode === 'dd') {
        const A = band === 's' ? ri(2, 9) : ri(11, 59), b = ri(2, 9);
        if (A % 10 === 0) return null;
        const P = A * b, flip = chance(0.5), l = dec(A, 1), r = dec(b, 1);
        return { q: flip ? `${r} ${DOT} ${l}` : `${l} ${DOT} ${r}`, a: dec(P, 2, true), answerType: 'decimal', prompt: 'Regn ut',
          distractors: [dec(P, 1, true), dec(P, 3, true), dec(P * 10, 2, true), dec(P + 1, 2, true), dec(P - 1, 2, true)],
          explain: `${l} · ${r} = ${dec(P, 2, true)} (${A} · ${b} = ${P}, og 1 + 1 = 2 desimaler)`, hint: 'Gang som hele tall. Sett så like mange desimaler som det er til sammen i tallene', check: { t: 'expr' } };
      }
      const m = band === 's' ? pick([5, 15, 25]) : pick([2, 3, 4, 6, 8, 12]), w = band === 's' ? ri(2, 20) * 2 : ri(3, 40);
      const P = w * m, flip = chance(0.5), r = dec(m, 1);
      return { q: flip ? `${r} ${DOT} ${w}` : `${w} ${DOT} ${r}`, a: dec(P, 1, true), answerType: 'decimal', prompt: 'Regn ut',
        distractors: [dec(P, 2, true), dec(P * 10, 1, true), dec(P, 0, true), dec(P + 1, 1, true), dec(P - 1, 1, true)],
        explain: `${w} · ${r} = ${dec(P, 1, true)} (${w} · ${m} = ${P}, og 1 desimal)`, hint: m === 5 ? '0,5 er halvparten' : 'Gang som hele tall. Sett kommaet tilbake', check: { t: 'expr' } };
    }, { answerType: 'decimal' }));
  }
  return out;
}

/* ---- decdiv2: decimal : whole, and division by a decimal ---- */
function decDiv2Facts(g) {
  const modes = g.modes || ['whole', 'bydec'];
  const out = [];
  if (modes.includes('whole')) for (const dp of [1, 2]) for (const band of ['s', 'l']) {
    out.push(fact(`decdiv2:whole:${dp}:${band}`, () => {
      const d = band === 's' ? ri(2, 5) : ri(6, 9), qv = dp === 1 ? ri(3, 59) : ri(5, 49), v = qv * d;
      if (qv % 10 === 0) return null;
      return { q: `${dec(v, dp)} : ${d}`, a: dec(qv, dp, true), answerType: 'decimal', prompt: 'Regn ut',
        distractors: [dec(qv, dp + 1, true), dec(qv * 10, dp, true), dec(qv + 1, dp, true), dec(qv - 1, dp, true)],
        explain: `${dec(v, dp)} : ${d} = ${dec(qv, dp, true)}, fordi ${d} · ${dec(qv, dp, true)} = ${dec(v, dp)}`, hint: `Del som om det ikke var komma: ${v} : ${d}. Sett kommaet tilbake`, check: { t: 'expr' } };
    }, { answerType: 'decimal' }));
  }
  if (modes.includes('bydec')) {
    out.push(fact('decdiv2:bydec:t', () => {
      const t = ri(2, 9), qi = ri(2, 30), v = qi * t;
      return { q: `${dec(v, 1)} : ${dec(t, 1)}`, a: qi, prompt: 'Regn ut', distractors: [qi * 10, Math.floor(qi / 10) || undefined, qi + 1, qi - 1, v],
        explain: `Gang begge med 10: ${v} : ${t} = ${qi}`, hint: `Gang begge tallene med 10: ${dec(v, 1)} : ${dec(t, 1)} = ${v} : ${t}`, check: { t: 'expr' } };
    }));
    out.push(fact('decdiv2:bydec:w', () => {
      const [t, s, id] = pick([[5, 10, 0.5], [2, 10, 0.2], [1, 10, 0.1], [25, 100, 0.25]]);
      const w = ri(2, 30), a = w * s / t;
      return { q: `${w} : ${dec(t, s === 10 ? 1 : 2, true)}`, a, prompt: 'Regn ut', distractors: [a * 10, a / 10, w + a, Math.floor(w / 2), a + 1].filter((x) => Number.isInteger(x) && x > 0),
        explain: `Hvor mange ${dec(t, s === 10 ? 1 : 2, true)} går det i ${w}? ${w} : ${dec(t, s === 10 ? 1 : 2, true)} = ${a}`, hint: 'Gang begge tallene med 10 (eller 100) så du slipper komma', check: { t: 'expr' } };
    }));
  }
  return out;
}

/* ---- negops: negative numbers, all four operations ---- */
function negOpsFacts(g) {
  const modes = g.modes || ['add', 'sub'];
  const out = [];
  const P = (x) => (x < 0 ? `(${nf(x)})` : nf(x)); // brackets around a negative second operand
  for (const mode of modes) for (const v of ['pn', 'np', 'nn']) {
    out.push(fact(`negops:${mode}:${v}`, () => {
      const hi = mode === 'mul' || mode === 'div' ? 9 : 12, lo = mode === 'mul' || mode === 'div' ? 2 : 1;
      const a = ri(lo, hi), b = ri(lo, hi), sx = v[0] === 'n' ? -1 : 1, sy = v[1] === 'n' ? -1 : 1;
      let q, r, explain, hint, dist;
      if (mode === 'add') {
        const x = sx * a, y = sy * b; r = x + y; q = `${nf(x)} + ${P(y)}`;
        explain = v === 'pn' ? `Å legge til ${nf(y)} er det samme som å trekke fra ${b}: ${a} − ${b} = ${nf(r)}` : v === 'np' ? `Fra ${nf(x)} går du ${b} til høyre: ${nf(r)}` : `Begge er negative: ${a} + ${b} = ${a + b}, så svaret er ${nf(r)}`;
        hint = 'Tegn tallinja. Pluss: gå til høyre. Minus: gå til venstre';
        dist = [a + b, -(a + b), Math.abs(a - b), -Math.abs(a - b), r + 1, r - 1];
      } else if (mode === 'sub') {
        const x = sx * a, y = sy * b; r = x - y; q = `${nf(x)} ${MINUS} ${P(y)}`;
        explain = v === 'pn' ? `Å trekke fra ${nf(y)} er det samme som å legge til ${b}: ${a} + ${b} = ${nf(r)}` : v === 'np' ? `Fra ${nf(x)} går du ${b} til venstre: ${nf(r)}` : `Å trekke fra ${nf(y)} er å legge til ${b}: ${nf(x)} + ${b} = ${nf(r)}`;
        hint = v === 'np' ? 'Minus: gå til venstre på tallinja' : 'Å trekke fra et negativt tall er det samme som å legge til';
        dist = [a + b, -(a + b), Math.abs(a - b), -Math.abs(a - b), r + 1, r - 1];
      } else if (mode === 'mul') {
        const x = sx * a, y = sy * b; r = x * y; q = `${nf(x)} ${DOT} ${P(y)}`;
        explain = `${a} · ${b} = ${a * b}. ${v === 'nn' ? 'Like fortegn gir pluss' : 'Ulike fortegn gir minus'}, så svaret er ${nf(r)}`;
        hint = 'Like fortegn gir pluss. Ulike fortegn gir minus'; dist = [-r, a + b, -(a + b), r + a, r - b];
      } else {
        const x = sx * a * b, y = sy * b; r = x / y; q = `${nf(x)} : ${P(y)}`;
        explain = `${a * b} : ${b} = ${a}. ${v === 'nn' ? 'Like fortegn gir pluss' : 'Ulike fortegn gir minus'}, så svaret er ${nf(r)}`;
        hint = 'Like fortegn gir pluss. Ulike fortegn gir minus'; dist = [-r, a * b, a + b, r + 1, r - 1];
      }
      return { q, a: r, prompt: 'Regn ut', allowNeg: true, distractors: dist.filter((x) => x !== r), explain, hint, check: { t: 'expr' } };
    }));
  }
  return out;
}

/* ---- pctconv: percent -> decimal / fraction ---- */
function pctConvFacts(g) {
  const out = [];
  const modes = g.modes || ['pc2dec', 'pc2frac'];
  if (modes.includes('frac2pc')) {
    const sets = { s: [[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 5, 20], [2, 5, 40], [3, 5, 60], [4, 5, 80], [1, 10, 10], [3, 10, 30], [7, 10, 70], [9, 10, 90]], l: [[1, 20, 5], [3, 20, 15], [7, 20, 35], [1, 25, 4], [3, 25, 12], [9, 25, 36], [13, 20, 65], [17, 20, 85]] };
    for (const id of ['s', 'l']) out.push(fact(`pctconv:frac2pc:${id}`, () => {
      const [n, d, p] = pick(sets[id]);
      return { q: `${n}/${d} = ?${NBSP}%`, a: p, prompt: 'Skriv som prosent', distractors: [n * 10, d, 100 - p, p + 10, p - 10, n * d].filter((x) => x > 0), explain: `${n}/${d} = ${p}/100 = ${p} %`,
        hint: `Gjør nevneren til 100: ${d} · ${100 / d} = 100`, check: { t: 'pctconv', mode: 'frac2pc', p, n, d } };
    }));
  }
  if (modes.includes('dec2pc')) for (const [id, pool] of [['lo', [5, 8, 12, 15, 20, 25, 30, 35, 40, 45]], ['hi', [50, 55, 60, 65, 70, 75, 80, 85, 90, 95]]]) {
    out.push(fact(`pctconv:dec2pc:${id}`, () => {
      const p = pick(pool);
      return { q: `${dec(p, 2)} = ?${NBSP}%`, a: p, prompt: 'Skriv som prosent', distractors: [p / 10 | 0, p * 10, 100 - p, p + 10, p - 5].filter((x) => x > 0),
        explain: `${dec(p, 2)} = ${p}/100 = ${p} %`, hint: 'Flytt kommaet to plasser til høyre', check: { t: 'pctconv', mode: 'dec2pc', p } };
    }));
  }
  if (modes.includes('pc2dec')) for (const [id, pool] of [['lo', [5, 10, 15, 20, 25, 30, 35, 40, 45]], ['hi', [50, 55, 60, 65, 70, 75, 80, 90, 95]], ['small', [1, 2, 3, 4, 6, 7, 8, 9]]]) {
    out.push(fact(`pctconv:pc2dec:${id}`, () => {
      const p = pick(pool);
      return { q: `${PC(p)} = ?`, a: dec(p, 2, true), answerType: 'decimal', prompt: 'Skriv som desimaltall', distractors: [dec(p, 1, true), dec(p, 3, true), dec(p * 10, 2, true), String(p)],
        explain: `${PC(p)} = ${p}/100 = ${dec(p, 2, true)}`, hint: 'Prosent er hundredeler: del på 100 (flytt kommaet to plasser til venstre)', check: { t: 'pctconv', mode: 'pc2dec', p } };
    }, { answerType: 'decimal' }));
  }
  if (modes.includes('pc2frac')) {
    const sets = { s: [[50, 1, 2], [25, 1, 4], [75, 3, 4], [20, 1, 5], [40, 2, 5], [60, 3, 5], [80, 4, 5]], t: [[10, 1, 10], [30, 3, 10], [70, 7, 10], [90, 9, 10]] };
    for (const id of ['s', 't']) out.push(fact(`pctconv:pc2frac:${id}`, () => {
      const [p, n, d] = pick(sets[id]);
      return { q: `${PC(p)} = ?/${d}`, a: n, prompt: 'Skriv som brøk', distractors: [d, n + 1, n - 1, p, d - n].filter((x) => x > 0), explain: `${PC(p)} = ${p}/100 = ${n}/${d}`,
        hint: 'Skriv som hundredeler, og forkort', check: { t: 'pctconv', mode: 'pc2frac', p, n, d } };
    }));
  }
  return out;
}

/* ---- pctpart: what percent is a part of a whole ---- */
function pctPartFacts() {
  return [['w50', [50]], ['w20', [20, 10]], ['w25', [25]], ['w200', [200, 40]]].map(([id, ws]) => fact(`pctpart:${id}`, () => {
    for (let i = 0; i < 200; i++) {
      const w = pick(ws), p = ri(4, 96);
      if ((w * p) % 100 !== 0) continue;
      const part = w * p / 100;
      return { q: `${part} av ${w} = ?${NBSP}%`, a: p, prompt: 'Hvor mange prosent?', distractors: [100 - p, part, p + 10, p - 10, w - part].filter((x) => x > 0),
        explain: `${part}/${w} = ${p}/100 = ${p} %`, hint: 'Gjør nevneren til 100', check: { t: 'calc', expr: `${part} : ${w} · 100`, nums: [part, w] } };
    }
    return null;
  }));
}

/* ---- fracadd2: add/subtract fractions with different denominators ---- */
const lcm = (a, b) => (a * b) / gcd(a, b);
function fracAdd2Facts(g) {
  const kinds = g.kinds || ['mult'];
  const ops = g.ops || ['add', 'sub'];
  const out = [];
  for (const kind of kinds) for (const op of ops) for (const d1 of [2, 3, 4, 5]) {
    const sampler = () => {
      for (let i = 0; i < 300; i++) {
        let dA = d1, dB;
        if (kind === 'mult') dB = d1 * ri(2, Math.floor(10 / d1));
        else { dB = ri(d1 + 1, 9); if (dB % d1 === 0) continue; }
        const x = ri(1, dA - 1), y = ri(1, dB - 1), D = lcm(dA, dB);
        let [fa, fb, na, nb2] = [dA, dB, x, y];
        if (chance(0.5)) [fa, fb, na, nb2] = [dB, dA, y, x];
        const xs = na * (D / fa), ys = nb2 * (D / fb), r = op === 'add' ? xs + ys : xs - ys;
        if (r <= 0 || r >= D || gcd(r, D) !== 1) continue;
        const sym = op === 'add' ? '+' : MINUS;
        return { q: `${na}/${fa} ${sym} ${nb2}/${fb}`, a: `${r}/${D}`, answerType: 'fraction', prompt: 'Regn ut',
          distractors: [`${r}/${fa + fb}`, op === 'add' ? `${na + nb2}/${fa + fb}` : `${Math.abs(na - nb2) || 1}/${Math.abs(fa - fb) || 2}`, `${r + 1}/${D}`, `${r - 1}/${D}`, `${r}/${D + 1}`],
          explain: `Felles nevner er ${D}: ${xs}/${D} ${sym} ${ys}/${D} = ${r}/${D}`, hint: `Utvid brøkene så nevnerne blir like (${D}). Regn så bare med tellerne`,
          check: { t: 'fracadd2', na, fa, nb: nb2, fb, op } };
      }
      return null;
    };
    out.push(patternFact(`fracadd2:${kind}:${op}:${d1}`, sampler, { answerType: 'fraction' }));
  }
  return compact(out);
}

/* ---- fracmixed: mixed numbers and improper fractions (integer answers) ---- */
function fracMixedFacts(g) {
  const modes = g.modes || ['impr', 'whole', 'rest'];
  const out = [];
  for (const mode of modes) for (const [band, dl, dh] of [['s', 2, 4], ['l', 5, 10]]) {
    out.push(fact(`fracmix:${mode}:${band}`, () => {
      const d = ri(dl, dh), w = ri(1, 5), n = ri(1, d - 1), top = w * d + n;
      if (mode === 'impr') return { q: `${w} og ${n}/${d} = ?/${d}`, a: top, prompt: 'Hva er telleren?', distractors: [w + n, w * n, n, w * d, top + d, top - 1],
        explain: `${w} hele = ${w * d}/${d}, og ${w * d} + ${n} = ${top}. Altså ${top}/${d}`, hint: `Hvor mange ${d}-deler er ${w} hele? Legg til ${n} til`, check: { t: 'fracmix', mode, w, n, d, top } };
      if (mode === 'whole') return { q: `${top}/${d}`, a: w, prompt: 'Hvor mange hele er det i brøken?', distractors: [n, w + 1, w - 1, d, top - d].filter((x) => x > 0),
        explain: `${top} : ${d} = ${w} (rest ${n}), så det er ${w} hele og ${n}/${d} til`, hint: `Hvor mange ganger går ${d} opp i ${top}?`, check: { t: 'fracmix', mode, w, n, d, top } };
      return { q: `${top}/${d} = ${w} og ?/${d}`, a: n, prompt: 'Hva mangler?', distractors: [d - n, w, n + 1, n - 1, top - d].filter((x) => x > 0),
        explain: `${top} − ${w * d} = ${n}, så ${top}/${d} = ${w} og ${n}/${d}`, hint: `${w} hele er ${w * d}/${d}. Hvor mange deler er til overs?`, check: { t: 'fracmix', mode, w, n, d, top } };
    }));
  }
  return out;
}

/* ---- fracsimp: reduce to lowest terms ---- */
function fracSimpFacts(g) {
  const ks = g.ks || [2, 3, 4, 5, 6, 8];
  const bases = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [3, 7], [2, 7], [5, 8], [3, 8], [4, 9], [2, 9], [7, 9]];
  return ks.map((k) => fact(`fracsimp:k${k}`, () => {
    const [n, d] = pick(bases.filter(([, dd]) => dd * k <= 72));
    return { q: `${n * k}/${d * k}`, a: `${n}/${d}`, answerType: 'fraction', prompt: 'Forkort så mye du kan', distractors: [`${n + 1}/${d}`, `${n}/${d + 1}`, `${d - n}/${d}`, `${n * k}/${d * k + k}`],
      explain: `Del teller og nevner med ${k}: ${n * k}/${d * k} = ${n}/${d}`, hint: 'Finn et tall som går opp i både telleren og nevneren', check: { t: 'fracsimp', n, d, k } };
  }, { answerType: 'fraction' }));
}

/* ---- fracmul: whole x fraction, fraction x fraction ---- */
function fracMulFacts(g) {
  const modes = g.modes || ['whole', 'frac'];
  const out = [];
  const red = (n, d) => { const k = gcd(n, d); return [n / k, d / k]; };
  if (modes.includes('whole')) for (const [band, dl, dh] of [['s', 2, 5], ['l', 6, 10]]) for (const [kb, kl, kh] of [['a', 2, 3], ['b', 4, 6]]) {
    const sampler = () => {
      for (let i = 0; i < 200; i++) {
        const d = ri(dl, dh), n = ri(1, d - 1), k = ri(kl, kh), top = k * n;
        if (top % d === 0) continue;
        const [r, D] = red(top, d);
        return { q: `${k} ${DOT} ${n}/${d}`, a: `${r}/${D}`, answerType: 'fraction', accept: top !== r ? [`${top}/${d}`] : undefined, prompt: 'Regn ut (forkort hvis du kan)',
          distractors: [`${n}/${d * k}`, `${top}/${d * k}`, `${top + 1}/${d}`, `${n + k}/${d}`, `${r}/${D + 1}`],
          explain: `${k} · ${n}/${d} = ${top}/${d}` + (top !== r ? ` = ${r}/${D}` : ''), hint: `Gang telleren: ${k} · ${n} = ${top}. Nevneren blir den samme`, check: { t: 'fracmul', a1: k, d1: 1, a2: n, d2: d } };
      }
      return null;
    };
    out.push(patternFact(`fracmul:whole:${band}${kb}`, sampler, { answerType: 'fraction' }));
  }
  if (modes.includes('frac')) for (const [id, dl, dh, unit] of [['unit', 2, 6, true], ['s', 2, 5, false], ['m', 3, 7, false], ['l', 5, 10, false]]) {
    const sampler = () => {
      for (let i = 0; i < 200; i++) {
        const d1 = ri(dl, dh), d2 = ri(dl, dh), n1 = unit ? 1 : ri(1, d1 - 1), n2 = unit ? 1 : ri(1, d2 - 1);
        const top = n1 * n2, bot = d1 * d2, [r, D] = red(top, bot);
        if (D === 1 || (!unit && top === 1 && chance(0.5))) continue;
        return { q: `${n1}/${d1} ${DOT} ${n2}/${d2}`, a: `${r}/${D}`, answerType: 'fraction', accept: top !== r ? [`${top}/${bot}`] : undefined, prompt: 'Regn ut (forkort hvis du kan)',
          distractors: [`${n1 + n2}/${d1 + d2}`, `${top}/${d1 + d2}`, `${n1 * n2 + 1}/${bot}`, `${top}/${bot + 1}`, `${r}/${D + 1}`],
          explain: `Teller · teller: ${n1} · ${n2} = ${top}. Nevner · nevner: ${d1} · ${d2} = ${bot}` + (top !== r ? `. ${top}/${bot} = ${r}/${D}` : ''),
          hint: 'Gang teller med teller og nevner med nevner', check: { t: 'fracmul', a1: n1, d1, a2: n2, d2 } };
      }
      return null;
    };
    out.push(patternFact(`fracmul:frac:${id}`, sampler, { answerType: 'fraction' }));
  }
  return compact(out);
}

/* ------------------------------------------------------------------ registry */

const TYPES = {
  seq: seqFacts,
  neighbor: neighborFacts,
  compare: compareFacts,
  place: placeFacts,
  add: (g) => addSubFacts(g, 'add'),
  sub: (g) => addSubFacts(g, 'sub'),
  bond: bondFacts,
  double: doubleFacts,
  mul: mulFacts,
  div: divFacts,
  divrem: divremFacts,
  mul10: mul10Facts,
  multens: multensFacts,
  mulbig: mulbigFacts,
  divbig: divbigFacts,
  round: roundFacts,
  estimate: estimateFacts,
  eq: eqFacts,
  order: orderFacts,
  fracname: fracNameFacts,
  fracof: fracOfFacts,
  fraceq: fracEqFacts,
  fracadd: fracAddFacts,
  fracdec: fracDecFacts,
  decplace: decPlaceFacts,
  decop: decOpFacts,
  decmul: decMulFacts,
  percent: percentFacts,
  neg: negFacts,
  money: moneyFacts,
  parity: parityFacts,
  story: storyFacts,
  count: countFacts,
  cmpsmall: cmpSmallFacts,
  coinsum: coinSumFacts,
  bonds: bondsFacts,
  groupmul: groupMulFacts,
  decline: decLineFacts,
  decmul2: decMul2Facts,
  decdiv2: decDiv2Facts,
  negops: negOpsFacts,
  pctconv: pctConvFacts,
  pctpart: pctPartFacts,
  fracadd2: fracAdd2Facts,
  fracmixed: fracMixedFacts,
  fracsimp: fracSimpFacts,
  fracmul: fracMulFacts,
};

/** All supported generator type names. */
export const GEN_TYPES = Object.keys(TYPES);

/**
 * factsFor(gen) -> Fact[] ordered from introductory to hardest (deterministic order).
 * Throws on an unknown gen.type.
 */
export function factsFor(gen) {
  const fn = gen && TYPES[gen.type];
  if (!fn) throw new Error(`Unknown generator type: ${gen && gen.type}`);
  const seen = new Set();
  return fn(gen).filter((f) => {
    if (seen.has(f.id)) return false;
    seen.add(f.id);
    return true;
  });
}
