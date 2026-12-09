/**
 * progress.js - learner state and unlock rules (pure, no DOM). All time-dependent functions take `now` (ms).
 *
 * Learner state (persisted by storage.js):
 *   { v: 2, facts: {factId: rec}, stations: {sid: {g:[b,b,b], p:{1:n,2:n,3:n}, u}}, events: [], chests: [claimedChestIds],
 *     records: {'sid:level:gameId': bestScore}, settings: {daily: 3, u?}, playerAt: sid|null, u: lastModifiedMs }
 *   `settings.u` / `u` are modified-timestamps used by storage.mergeStates ("newer wins"); setSettings/
 *   completeMission/applyMissionResult maintain them.
 *
 * Exports:
 *   emptyState() -> state
 *   normalizeState(raw) -> state            never throws, repairs/fills fields (unknown input => emptyState())
 *   regionStatus(state, content, regionId, profileGrade) -> { open, gems, gemTotal, gateNeed, gateOpen }
 *        (gems/gemTotal = whole region; gateNeed/gateOpen = the last leg's gate = region.gate)
 *   legStatus(state, content, legId, profileGrade) -> { open, gems, gemTotal, gateNeed, gateOpen, last }
 *        leg gems = gems of the leg's stations (+ the guard for the last leg). Leg k>0 is open iff the region is open and
 *        (leg k-1's gate is open or region.grade < profileGrade). A gate is open iff gems >= need or region.grade < profileGrade.
 *   stationStatus(state, content, sid, profileGrade, now = Date.now())
 *        -> { open, gems:[b,b,b], levelOpen:[b,b,b], partial:{1,2,3}, dueCount }
 *        (partial[level] is 0 once that level's gem is earned)
 *   chestStatus(state, content, regionId) -> [{...chest, earned, claimed}]
 *   claimChest(state, chestId, now) -> state'
 *   newlyEarnedChests(content, before, after) -> chest[]   (earned in `after`, not in `before`, with regionId)
 *   dueFacts(state, content, now) -> factId[]               (seen facts known to content, due <= now, most overdue first)
 *   suggestDaily(state, content, profileGrade, now) -> [{sid, level, kind:'gem'|'refresh'}]  (<= settings.daily entries)
 *   todayDone(state, now) -> number         finished (completed or capped) non-record missions, local day
 *   weekDays(state, now) -> number          distinct local days this ISO week (Mon..Sun) with a finished mission
 *   completeMission(state, {sid, level, kind, completed, capped?, correctSoFar, now, id?}) -> state'
 *        gem kind: sets the gem when completed, partial p[level]=max(p, correctSoFar) (never reset); records event
 *        {id,t,type:'mission',sid,level,kind,completed,n, capped?:true}. `capped` is an addition to the spec so that
 *        "finished but not completed" can be told apart from "quit midway" for todayDone/weekDays.
 *   applyMissionResult(state, mission, result, now) -> { state, gemEarned, newBest }
 *        merges mission.stateDelta().facts, calls completeMission, sets playerAt (gem/record kinds), and for
 *        kind 'record' stores records[`${sid}:${level}:${result.gameId||'game'}`] = max(score). result = the game's
 *        onEnd result, ideally with `gameId` added by the app.
 *   setSettings(state, patch, now) -> state'
 *   setPlayerAt(state, sid, now) -> state'
 *   hasGem(state, sid, level) -> boolean
 *   localDayKey(ms) -> 'YYYY-MM-DD' (local time)
 */

const LEVELS = 3;
const MS_PER_DAY = 86400000;

export function emptyState() {
  return { v: 2, facts: {}, stations: {}, events: [], chests: [], records: {}, settings: { daily: 3 }, playerAt: null, u: 0 };
}

const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
const num = (x, d = 0) => (Number.isFinite(Number(x)) && x !== null && x !== '' ? Number(x) : d);

export function normalizeState(raw) {
  const out = emptyState();
  if (!isObj(raw)) return out;
  if (isObj(raw.facts)) {
    for (const [id, r] of Object.entries(raw.facts)) {
      if (!isObj(r)) continue;
      out.facts[id] = { b: Math.min(5, Math.max(0, num(r.b))), d: num(r.d), s: num(r.s), c: num(r.c), w: num(r.w), ms: num(r.ms), u: num(r.u) };
    }
  }
  if (isObj(raw.stations)) {
    for (const [sid, s] of Object.entries(raw.stations)) {
      if (!isObj(s)) continue;
      const g = [0, 1, 2].map((i) => !!(Array.isArray(s.g) && s.g[i]));
      const p = {};
      for (let l = 1; l <= LEVELS; l++) p[l] = Math.max(0, num(isObj(s.p) ? s.p[l] : 0));
      out.stations[sid] = { g, p, u: num(s.u) };
    }
  }
  if (Array.isArray(raw.events)) {
    out.events = raw.events.filter((e) => isObj(e) && e.id != null && Number.isFinite(Number(e.t))).map((e) => ({ ...e, t: Number(e.t) }));
  }
  out.events.sort((x, y) => x.t - y.t || (String(x.id) < String(y.id) ? -1 : String(x.id) > String(y.id) ? 1 : 0));
  if (Array.isArray(raw.chests)) out.chests = [...new Set(raw.chests.filter((c) => typeof c === 'string'))].sort();
  if (isObj(raw.records)) {
    for (const [k, v] of Object.entries(raw.records)) if (Number.isFinite(Number(v))) out.records[k] = Number(v);
  }
  if (isObj(raw.settings)) {
    const daily = Math.round(num(raw.settings.daily, 3));
    out.settings = { ...raw.settings, daily: Math.min(5, Math.max(1, daily)) };
    if (raw.settings.u != null) out.settings.u = num(raw.settings.u);
  }
  out.playerAt = typeof raw.playerAt === 'string' ? raw.playerAt : null;
  out.u = num(raw.u);
  return out;
}

// ---------------------------------------------------------------- content index (cached per content object)

const indexCache = new WeakMap();

function indexOf(content) {
  let ix = indexCache.get(content);
  if (ix) return ix;
  const regions = new Map();
  const legs = new Map();
  const prevRegion = new Map();
  const lastBySubject = new Map();
  for (const r of content.regions) {
    const rawLegs = r.legs && r.legs.length ? r.legs : [{ id: `${r.id}-e1`, branches: r.branches, gate: r.gate }];
    const legInfos = rawLegs.map((l, i) => {
      const last = i === rawLegs.length - 1;
      const branches = (l.branches || []).map((b) => ({ id: b.id, ids: b.stations.map((s) => s.id) }));
      const ids = branches.flatMap((b) => b.ids);
      if (last && r.guard) ids.push(r.guard.id);
      return { id: l.id, index: i, last, branches, stationIds: ids, gate: last ? (r.gate || l.gate) : l.gate };
    });
    legInfos.forEach((l) => legs.set(l.id, { ...l, regionId: r.id }));
    const branches = legInfos.flatMap((l) => l.branches);
    const ids = legInfos.flatMap((l) => l.stationIds);
    regions.set(r.id, { region: r, legs: legInfos, branches, stationIds: ids });
    prevRegion.set(r.id, lastBySubject.get(r.subject) || null);
    lastBySubject.set(r.subject, r);
  }
  ix = { regions, legs, prevRegion };
  indexCache.set(content, ix);
  return ix;
}

function gemsOf(state, sid) {
  const s = state.stations && state.stations[sid];
  return [0, 1, 2].map((i) => !!(s && s.g && s.g[i]));
}

export function hasGem(state, sid, level) {
  return gemsOf(state, sid)[level - 1] === true;
}

function regionGems(state, content, regionId) {
  const info = indexOf(content).regions.get(regionId);
  let n = 0;
  for (const sid of info.stationIds) for (const g of gemsOf(state, sid)) if (g) n++;
  return n;
}

function legGems(state, leg) {
  let n = 0;
  for (const sid of leg.stationIds) for (const g of gemsOf(state, sid)) if (g) n++;
  return n;
}

function legGateOpenOf(state, leg, region, grade) {
  return region.grade < grade || legGems(state, leg) >= ((leg.gate && leg.gate.need) || 0);
}

function regionOpenOf(state, content, region, grade) {
  const prev = indexOf(content).prevRegion.get(region.id);
  if (!prev) return true;
  if (region.grade <= grade) return true;
  return gateOpenOf(state, content, prev, grade);
}

// The region gate = the last leg's gate.
function gateOpenOf(state, content, region, grade) {
  const legs = indexOf(content).regions.get(region.id).legs;
  return legGateOpenOf(state, legs[legs.length - 1], region, grade);
}

function legOpenOf(state, content, leg, region, grade) {
  if (!regionOpenOf(state, content, region, grade)) return false;
  if (leg.index === 0 || region.grade < grade) return true;
  const legs = indexOf(content).regions.get(region.id).legs;
  return legGateOpenOf(state, legs[leg.index - 1], region, grade);
}

export function legStatus(state, content, legId, profileGrade) {
  const leg = indexOf(content).legs.get(legId);
  if (!leg) throw new Error('Unknown leg ' + legId);
  const region = indexOf(content).regions.get(leg.regionId).region;
  const gems = legGems(state, leg);
  return {
    open: legOpenOf(state, content, leg, region, profileGrade),
    gems,
    gemTotal: 3 * leg.stationIds.length,
    gateNeed: (leg.gate && leg.gate.need) || 0,
    gateOpen: legGateOpenOf(state, leg, region, profileGrade),
    last: leg.last,
  };
}

export function regionStatus(state, content, regionId, profileGrade) {
  const info = indexOf(content).regions.get(regionId);
  if (!info) throw new Error('Unknown region ' + regionId);
  const r = info.region;
  const gems = regionGems(state, content, regionId);
  return {
    open: regionOpenOf(state, content, r, profileGrade),
    gems,
    gemTotal: 3 * info.stationIds.length,
    gateNeed: r.gate.need,
    gateOpen: gateOpenOf(state, content, r, profileGrade),
  };
}

function stationOpenOf(state, content, st, grade) {
  const ix = indexOf(content);
  const info = ix.regions.get(st.regionId);
  const leg = info.legs[st.kind === 'guard' ? info.legs.length - 1 : (st.legIndex || 0)];
  if (!legOpenOf(state, content, leg, info.region, grade)) return false;
  if (st.kind === 'guard') return true;
  if (st.indexInBranch === 0) return true;
  const branch = leg.branches.find((b) => b.id === st.branchId);
  const prevId = branch && branch.ids[st.indexInBranch - 1];
  return !!prevId && gemsOf(state, prevId).some(Boolean);
}

export function stationStatus(state, content, sid, profileGrade, now = Date.now()) {
  const st = content.stations.get(sid);
  if (!st) throw new Error('Unknown station ' + sid);
  const gems = gemsOf(state, sid);
  const open = stationOpenOf(state, content, st, profileGrade) || gems.some(Boolean);
  const levelOpen = [open, open && gems[0], open && gems[1]];
  const rec = state.stations && state.stations[sid];
  const partial = {};
  for (let l = 1; l <= LEVELS; l++) partial[l] = gems[l - 1] ? 0 : Math.max(0, (rec && rec.p && rec.p[l]) || 0);
  let dueCount = 0;
  for (const fid of st.factIds) {
    const f = state.facts && state.facts[fid];
    if (f && f.s > 0 && f.d <= now) dueCount++;
  }
  return { open, gems, levelOpen, partial, dueCount };
}

export function chestStatus(state, content, regionId) {
  const info = indexOf(content).regions.get(regionId);
  if (!info) throw new Error('Unknown region ' + regionId);
  const gems = regionGems(state, content, regionId);
  const claimed = new Set(state.chests || []);
  return (info.region.chests || []).map((c) => ({ ...c, earned: gems >= c.at, claimed: claimed.has(c.id) }));
}

export function claimChest(state, chestId, now) {
  if ((state.chests || []).includes(chestId)) return state;
  return { ...state, chests: [...(state.chests || []), chestId], u: Math.max(state.u || 0, now) };
}

export function newlyEarnedChests(content, before, after) {
  const out = [];
  for (const r of content.regions) {
    const was = new Map(chestStatus(before, content, r.id).map((c) => [c.id, c.earned]));
    for (const c of chestStatus(after, content, r.id)) if (c.earned && !was.get(c.id)) out.push({ ...c, regionId: r.id });
  }
  return out;
}

export function dueFacts(state, content, now) {
  const out = [];
  for (const [id, r] of Object.entries(state.facts || {})) {
    if (r && r.s > 0 && r.d <= now && content.facts.has(id)) out.push(id);
  }
  out.sort((x, y) => state.facts[x].d - state.facts[y].d || (x < y ? -1 : 1));
  return out;
}

// ---------------------------------------------------------------- current region

// Region whose grade == profile grade; above the highest region -> the highest; otherwise the
// highest region with grade <= profile grade (or the first region).
function gradeRegionId(content, profileGrade) {
  const regs = content.regions;
  if (!regs.length) return null;
  const g = Number(profileGrade);
  if (!Number.isFinite(g)) return regs[0].id;
  const exact = regs.find((r) => r.grade === g);
  if (exact) return exact.id;
  let best = regs[0];
  for (const r of regs) if (r.grade <= g) best = r;
  return best.id;
}

// The child's current region: the region of state.playerAt if set, else the grade-matching region.
export function currentRegionId(state, content, profileGrade) {
  const at = state && state.playerAt;
  const st = at && content.stations.get(at);
  if (st && st.regionId) return st.regionId;
  return gradeRegionId(content, profileGrade);
}

// ---------------------------------------------------------------- daily

export function suggestDaily(state, content, profileGrade, now) {
  const want = Math.max(1, Math.min(5, Math.round((state.settings && state.settings.daily) || 3)));
  const out = [];
  const used = new Set();
  const add = (sid, level, kind) => {
    const key = sid + ':' + level;
    if (out.length >= want || used.has(key)) return false;
    used.add(key);
    out.push({ sid, level, kind });
    return true;
  };

  // 1) refresh when >= 5 facts are due
  const due = dueFacts(state, content, now);
  if (due.length >= 5) {
    const count = new Map();
    for (const fid of due) {
      for (const sid of content.facts.get(fid).stationIds) {
        const st = content.stations.get(sid);
        if (!st || st.kind === 'guard') continue;
        count.set(sid, (count.get(sid) || 0) + 1);
      }
    }
    const ranked = [...count.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
    const open = ranked.find(([sid]) => stationStatus(state, content, sid, profileGrade, now).open);
    if (open) add(open[0], 2, 'refresh');
  }

  // 2) continue: started stations whose next level is open and not yet earned (most recently played first)
  const cont = [];
  // 3) new: stations without gems, the frontier of each branch in the current region (see currentRegionId)
  let newCands = [];
  const newByRegion = new Map();
  const ix = indexOf(content);
  for (const region of content.regions) {
    const info = ix.regions.get(region.id);
    if (!regionOpenOf(state, content, region, profileGrade)) continue;
    const regionNew = [];
    const branchGems = (b) => b.ids.reduce((n, sid) => n + gemsOf(state, sid).filter(Boolean).length, 0);
    const branches = info.branches.slice().sort((a, b) => branchGems(a) - branchGems(b));
    for (const b of info.branches) {
      for (const sid of b.ids) {
        const g = gemsOf(state, sid);
        if (g.some(Boolean) && !g.every(Boolean)) cont.push({ sid, level: g.indexOf(false) + 1 });
      }
    }
    const guardId = region.guard && region.guard.id;
    if (guardId) {
      const g = gemsOf(state, guardId);
      if (g.some(Boolean) && !g.every(Boolean)) cont.push({ sid: guardId, level: g.indexOf(false) + 1 });
    }
    // frontier = first station without any gem whose predecessor has a gem (i.e. open)
    for (const b of branches) {
      const sid = b.ids.find((id) => !gemsOf(state, id).some(Boolean));
      if (sid && stationStatus(state, content, sid, profileGrade, now).open) regionNew.push({ sid, level: 1 });
    }
    if (!regionNew.length && guardId && !gemsOf(state, guardId).some(Boolean) && stationStatus(state, content, guardId, profileGrade, now).open) regionNew.push({ sid: guardId, level: 1 });
    newByRegion.set(region.id, regionNew);
  }
  // "new" comes from the current region first, then higher open regions, then lower ones (nearest first)
  {
    const regs = content.regions;
    const cur = Math.max(0, regs.findIndex((r) => r.id === gradeRegionId(content, profileGrade)));
    const order = [...regs.slice(cur), ...regs.slice(0, cur).reverse()];
    for (const r of order) {
      const c = newByRegion.get(r.id);
      if (c && c.length) { newCands = c; break; }
    }
  }
  cont.sort((a, b) => {
    const ua = (state.stations[a.sid] && state.stations[a.sid].u) || 0;
    const ub = (state.stations[b.sid] && state.stations[b.sid].u) || 0;
    return ub - ua || (a.sid < b.sid ? -1 : 1);
  });

  const ci = { i: 0 }, ni = { i: 0 };
  const takeCont = () => { while (ci.i < cont.length) { const c = cont[ci.i++]; if (add(c.sid, c.level, 'gem')) return true; } return false; };
  const takeNew = () => { while (ni.i < newCands.length) { const c = newCands[ni.i++]; if (add(c.sid, c.level, 'gem')) return true; } return false; };
  takeCont();
  takeNew();
  while (out.length < want) {
    const a = takeCont(), b = out.length < want ? takeNew() : false;
    if (!a && !b) break;
  }
  return out;
}

// ---------------------------------------------------------------- local-day helpers

export function localDayKey(ms) {
  const d = new Date(ms);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function finishedEvents(state) {
  return (state.events || []).filter((e) => e.type === 'mission' && e.kind !== 'record' && (e.completed || e.capped));
}

export function todayDone(state, now) {
  const key = localDayKey(now);
  return finishedEvents(state).filter((e) => localDayKey(e.t) === key).length;
}

export function weekDays(state, now) {
  const d = new Date(now);
  const dow = (d.getDay() + 6) % 7; // Monday = 0
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dow).getTime();
  const end = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dow + 7).getTime();
  const days = new Set();
  for (const e of finishedEvents(state)) if (e.t >= start && e.t < end) days.add(localDayKey(e.t));
  return days.size;
}

// ---------------------------------------------------------------- mutations (immutable)

function randomId() {
  const c = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
  if (c && c.randomUUID) return c.randomUUID();
  return 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

export function completeMission(state, { sid, level, kind = 'gem', completed = false, capped = false, correctSoFar = 0, now, id }) {
  const next = { ...state, stations: { ...state.stations }, events: [...(state.events || [])], u: Math.max(state.u || 0, now) };
  if (kind === 'gem') {
    const prev = state.stations[sid] || { g: [false, false, false], p: { 1: 0, 2: 0, 3: 0 }, u: 0 };
    const g = prev.g.slice();
    if (completed) g[level - 1] = true;
    const p = { 1: 0, 2: 0, 3: 0, ...prev.p };
    p[level] = Math.max(p[level] || 0, Math.round(correctSoFar) || 0);
    next.stations[sid] = { g, p, u: now };
  }
  const ev = { id: id || randomId(), t: now, type: 'mission', sid, level, kind, completed: !!completed, n: correctSoFar };
  if (capped && !completed) ev.capped = true;
  next.events.push(ev);
  return next;
}

export function setSettings(state, patch, now) {
  const merged = { ...state.settings, ...patch, u: now };
  if (merged.daily != null) merged.daily = Math.min(5, Math.max(1, Math.round(Number(merged.daily)) || 3));
  return { ...state, settings: merged, u: Math.max(state.u || 0, now) };
}

export function setPlayerAt(state, sid, now) {
  return { ...state, playerAt: sid, u: Math.max(state.u || 0, now) };
}

export function applyMissionResult(state, mission, result, now) {
  const res = result || {};
  const delta = (mission.stateDelta && mission.stateDelta().facts) || {};
  let next = { ...state, facts: { ...state.facts, ...delta }, records: { ...state.records } };
  const completed = res.completed != null ? !!res.completed : mission.isDone();
  const capped = res.capped != null ? !!res.capped : mission.isCapped();
  const had = mission.kind === 'gem' ? hasGem(state, mission.sid, mission.level) : false;
  next = completeMission(next, {
    sid: mission.sid, level: mission.level, kind: mission.kind, completed, capped,
    correctSoFar: mission.progress().correct, now,
  });
  let newBest = false;
  if (mission.kind === 'record' && Number.isFinite(res.score) && res.score > 0) {
    const key = `${mission.sid}:${mission.level}:${res.gameId || 'game'}`;
    const prev = next.records[key] || 0;
    if (res.score > prev) { next.records[key] = res.score; newBest = true; }
  }
  if (mission.kind === 'gem' || mission.kind === 'record') next.playerAt = mission.sid;
  return { state: next, gemEarned: mission.kind === 'gem' && completed && !had, newBest };
}
