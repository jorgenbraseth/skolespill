// Game registry + the rule that decides which game runs a mission (docs/PLAN-v2-tech.md section 3).
// Each entry is a module namespace exporting meta + start(canvas, { mission, sound, mode, onEnd }).
import * as whack from './whack.js';
import * as balloons from './balloons.js';
import * as calm from './calm.js';
import * as rocket from './rocket.js';
import { dueFacts } from '../engine/progress.js';

export const games = { whack, balloons, calm, rocket };

/** The two arcade shells a child can pick between (level 2, fast level 3 choice questions, refresh). */
export const PICKABLE = ['whack', 'balloons'];

const choiceCache = new WeakMap(); // content -> Map<sid, boolean>

/** True when any fact of the station is a fixed-choice item (rocket cannot show those: calm can). */
function hasChoiceFacts(content, sid) {
  let m = choiceCache.get(content);
  if (!m) { m = new Map(); choiceCache.set(content, m); }
  if (m.has(sid)) return m.get(sid);
  let res = false;
  const st = content.stations.get(sid);
  for (const id of (st ? st.factIds : [])) {
    try {
      const e = content.facts.get(id);
      if (e && e.fact.make().answerType === 'choice') { res = true; break; }
    } catch (_) { /* ignore broken fact */ }
  }
  m.set(sid, res);
  return res;
}

function anyLongDue(content, state, now) {
  for (const id of dueFacts(state, content, now)) {
    try { if (content.facts.get(id).fact.make().long) return true; } catch (_) { /* ignore */ }
  }
  return false;
}

/**
 * Which game runs this mission? Returns a key of `games`.
 *   L1 -> calm; L2 -> the child's pick (calm for long text tasks); L3 -> rocket for typed numeric answers,
 *   the child's pick (fast) for choice answers, calm for long text; refresh -> calm if a due fact is long, else the pick;
 *   record -> same rule as its level.
 * `pick` is 'whack' | 'balloons' (anything else = whack).
 */
export function chooseGame({ content, state, mission, pick, now = Date.now() }) {
  const p = PICKABLE.includes(pick) ? pick : 'whack';
  if (mission.kind === 'refresh') return anyLongDue(content, state, now) ? 'calm' : p;
  if (mission.long) return 'calm';
  if (mission.level === 1) return 'calm';
  if (mission.level === 2) return p;
  if (mission.input === 'type') return hasChoiceFacts(content, mission.sid) ? 'calm' : 'rocket';
  return p;
}
