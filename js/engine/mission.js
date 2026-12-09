/**
 * mission.js - the mission source games consume (pure; all randomness from `rng`).
 *
 * createMission({ content, state, sid, level, kind = 'gem', now = Date.now(), rng = Math.random }) -> Mission
 *   kind: 'gem' | 'refresh' | 'record'. For 'refresh' `sid`/`level` only name a representative station
 *   (questions are due facts from anywhere). level 1..3.
 *
 * Mission = {
 *   sid, kind, level, title, prompt,
 *   long, answerType,              // station-level info (for the app's game choice)
 *   goal,                          // first-try-correct answers: L1 10, L2 15, L3 15, refresh 10, record 20
 *   input: 'choice'|'type',        // 'type' iff level 3 and station answerType is not 'choice'. NOTE: individual
 *                                  //   questions can still have answerType 'choice' (mix stations): use q.answerType
 *   hints: boolean,                // level 1 gem/record
 *   speed: 'calm'|'normal'|'fast', // L1 calm, L2 normal, L3 fast, refresh normal
 *   next() -> Question,
 *   answer(question, given, ms, now?) -> { correct, correctAnswer, explain, first }
 *       `first` = this was the first answer to the question (only that one is counted/recorded). `now` defaults to
 *       the wall clock (creation `now` + elapsed real time).
 *   progress() -> { correct, goal, asked, wrong },   // correct starts at the saved partial progress (gem kind)
 *   isDone(), isCapped(),                           // correct >= goal / asked >= 2*goal && !isDone()
 *   stateDelta() -> { facts: {factId: rec} }        // updated fact records; merge via progress.applyMissionResult
 * }
 * Question = { id, factId, prompt, q, a, options, answerType, explain, hint, visual, isNew, long }
 *
 * Selection (see docs/PLAN-v2-tech.md 2.3): learn pool 70 % / review (due, anywhere) 20 % / easy (box>=3) 10 %;
 * recent accuracy (last 10 first answers, needs >= 4) < 0.7 => review+easy 40 % and seen facts only;
 * L1 learn pool = weak seen facts (box<2) + new facts in order, max 4 active (5 if accuracy > 0.9, no new facts
 * if < 0.7). Wrong facts return after 2-4 other questions. Never the same fact twice in a row.
 */

import { record as leitnerRecord, isDue, boxOf, isNew } from './leitner.js';
import { isCorrect, buildOptions } from './answer.js';

const GOALS = { 1: 10, 2: 15, 3: 15 };
const SPEEDS = { 1: 'calm', 2: 'normal', 3: 'fast' };
const MIN_ANSWERS_FOR_ADAPT = 4;

export function createMission({ content, state, sid, level, kind = 'gem', now = Date.now(), rng = Math.random }) {
  const st = content.stations.get(sid);
  if (!st) throw new Error('Unknown station ' + sid);
  if (![1, 2, 3].includes(level)) throw new Error('Bad level ' + level);
  if (!['gem', 'refresh', 'record'].includes(kind)) throw new Error('Bad mission kind ' + kind);

  const goal = kind === 'record' ? 20 : kind === 'refresh' ? 10 : GOALS[level];
  const speed = kind === 'refresh' ? 'normal' : SPEEDS[level];
  const input = kind !== 'refresh' && level === 3 && st.answerType !== 'choice' ? 'type' : 'choice';
  const hints = kind !== 'refresh' && level === 1;

  const F = st.factIds.filter((id) => content.facts.has(id));
  if (!F.length) throw new Error('Station has no facts: ' + sid);
  const baseFacts = (state && state.facts) || {};
  const overlay = new Map(); // fact records updated during this mission
  const getRec = (id) => overlay.get(id) || baseFacts[id] || null;
  const wallStart = Date.now();
  const nowEff = () => now + (Date.now() - wallStart);

  const savedPartial = kind === 'gem' ? ((state && state.stations && state.stations[sid] && state.stations[sid].p) || {})[level] || 0 : 0;
  let correct = Math.min(Math.max(0, Math.floor(savedPartial)), goal - 1);
  let asked = 0, wrong = 0, served = 0, qCounter = 0;
  let lastFactId = null;
  const recent = []; // first-answer booleans
  const retry = []; // { factId, at }
  const entries = new Map(); // question id -> { q, item, factId, index, result }

  const accuracy = () => {
    if (recent.length < MIN_ANSWERS_FOR_ADAPT) return null;
    const last = recent.slice(-10);
    return last.filter(Boolean).length / last.length;
  };
  const okId = (id) => id !== lastFactId;
  const pickUniform = (ids) => ids[Math.floor(rng() * ids.length)];
  const pickWeighted = (ids, w) => {
    const ws = ids.map(w);
    let r = rng() * ws.reduce((s, x) => s + x, 0);
    for (let i = 0; i < ids.length; i++) { r -= ws[i]; if (r < 0) return ids[i]; }
    return ids[ids.length - 1];
  };
  const seen = (id) => !isNew(getRec(id));
  const dueNow = (id) => { const r = getRec(id); return isDue(r, nowEff()); };
  const allKnownIds = () => {
    const ids = new Set(Object.keys(baseFacts));
    for (const k of overlay.keys()) ids.add(k);
    return [...ids].filter((id) => content.facts.has(id)).sort();
  };

  const weightMain = (id) => (seen(id) ? 6 - boxOf(getRec(id)) + (dueNow(id) ? 3 : 0) : 9);

  function learnCandidates(acc) {
    const struggling = acc !== null && acc < 0.7;
    if (level === 1) {
      const weak = F.filter((id) => seen(id) && boxOf(getRec(id)) < 2);
      const fresh = F.filter((id) => !seen(id));
      const max = acc !== null && acc > 0.9 ? 5 : 4;
      let pool = weak.slice();
      if (!struggling) for (const id of fresh) { if (pool.length >= max) break; pool.push(id); }
      else if (!pool.length) {
        pool = F.filter(seen);
        if (!pool.length && fresh.length) pool = [fresh[0]];
      }
      pool = pool.filter(okId);
      if (pool.length) return { ids: pool, w: (id) => (seen(id) && boxOf(getRec(id)) >= 1 ? 1 : 2) };
    } else {
      let ids = F.filter(okId);
      if (struggling) { const s = ids.filter(seen); if (s.length) ids = s; }
      if (ids.length) return { ids, w: weightMain };
    }
    const ids = F.filter(okId);
    return { ids: ids.length ? ids : F, w: weightMain };
  }

  const pickLearn = (acc) => { const c = learnCandidates(acc); return pickWeighted(c.ids, c.w); };

  function pickReview() {
    const ids = allKnownIds().filter((id) => okId(id) && dueNow(id));
    return ids.length ? pickUniform(ids) : null;
  }

  function pickEasy() {
    let ids = F.filter((id) => okId(id) && boxOf(getRec(id)) >= 3 && seen(id));
    if (!ids.length) ids = allKnownIds().filter((id) => okId(id) && boxOf(getRec(id)) >= 3 && seen(id));
    return ids.length ? pickUniform(ids) : null;
  }

  function pickRefresh() {
    const known = allKnownIds().filter((id) => seen(id) && okId(id));
    const due = known.filter(dueNow);
    if (due.length) return pickWeighted(due, (id) => 6 - boxOf(getRec(id)));
    if (known.length) return pickWeighted(known, (id) => 6 - boxOf(getRec(id)));
    return pickLearn(null);
  }

  function chooseFact() {
    const ri = retry.findIndex((r) => r.at <= served && okId(r.factId));
    if (ri >= 0) return retry.splice(ri, 1)[0].factId;
    if (kind === 'refresh') return pickRefresh();
    const acc = accuracy();
    const struggling = acc !== null && acc < 0.7;
    const reviewP = struggling ? 0.4 * (2 / 3) : 0.2;
    const easyP = struggling ? 0.4 / 3 : 0.1;
    const r = rng();
    let id = null;
    if (r < reviewP) id = pickReview();
    else if (r < reviewP + easyP) id = pickEasy();
    return id || pickLearn(acc);
  }

  const mission = {
    sid, kind, level, goal, input, hints, speed,
    title: kind === 'refresh' ? 'Oppfriskning 🌀' : st.title,
    prompt: st.prompt,
    long: !!st.long,
    answerType: st.answerType,

    next() {
      const factId = chooseFact();
      const entry = content.facts.get(factId);
      const item = entry.fact.make();
      const owner = F.includes(factId) ? st : content.stations.get(entry.stationIds[0]) || st;
      const q = {
        id: 'q' + ++qCounter,
        factId,
        prompt: item.prompt || owner.prompt || st.prompt,
        q: item.q,
        a: String(item.a),
        options: buildOptions(item, 4, rng),
        answerType: item.answerType,
        explain: item.explain,
        hint: item.hint || null,
        visual: item.visual || null,
        isNew: isNew(getRec(factId)),
        long: !!item.long,
      };
      entries.set(q.id, { q, item, factId, index: served, result: null });
      served++;
      lastFactId = factId;
      return q;
    },

    answer(question, given, ms, at) {
      const e = entries.get(question && question.id);
      if (!e) throw new Error('Unknown question');
      const ok = isCorrect(e.item, given);
      const res = { correct: ok, correctAnswer: e.q.a, explain: e.q.explain };
      if (e.result) return { ...res, first: false };
      e.result = res;
      asked++;
      if (ok) correct++; else wrong++;
      recent.push(ok);
      overlay.set(e.factId, leitnerRecord(getRec(e.factId), ok, ms, at != null ? at : nowEff()));
      if (!ok) retry.push({ factId: e.factId, at: e.index + 1 + 2 + Math.floor(rng() * 3) });
      return { ...res, first: true };
    },

    progress: () => ({ correct, goal, asked, wrong }),
    isDone: () => correct >= goal,
    isCapped: () => asked >= 2 * goal && correct < goal,
    stateDelta() {
      const facts = {};
      for (const [id, rec] of overlay) facts[id] = rec;
      return { facts };
    },
  };
  return mission;
}
