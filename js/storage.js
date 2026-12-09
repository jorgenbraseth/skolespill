/**
 * storage.js - v2 profiles + learner state (localStorage prefix "skolespill2.", in-memory fallback).
 * Importable in Node (guards `typeof window`). Old "skolespill." profiles are migrated once (progress dropped).
 *
 * Keys: profiles, currentProfile, state.<id>, muted, pwaHintDismissed, migrated
 *
 * Exports:
 *   getProfiles() -> Profile[]            Profile = { id: uuid, name, avatar, grade, createdAt, local: true }
 *   getProfile(id) -> Profile | null
 *   saveProfile(p) -> Profile             insert/update (missing id => new uuid); normalises name/avatar/grade
 *   deleteProfile(id)                     also removes its state and clears currentProfile if it was current
 *   getCurrentProfile() -> Profile | null
 *   setCurrentProfile(id | null)
 *   loadState(pid) -> state               always a valid, normalised v2 state (emptyState() when missing/corrupt)
 *   saveState(pid, state)
 *   exportProfile(pid) -> string          JSON { app:'skolespill', v:2, exportedAt, profile, state }
 *   importProfile(json) -> pid            merges into the existing profile when the id exists; throws Error('Ugyldig fil')
 *   mergeStates(a, b, { now } = {}) -> state   commutative + idempotent; gems OR, partial max, facts newest `u`,
 *                                         events union by id (pruned > 400 days), chests union, records max,
 *                                         settings/playerAt from the newer side (settings.u / state.u)
 *   isMuted() / setMuted(bool)
 *   isPwaHintDismissed() / dismissPwaHint()
 *   requestPersist() -> Promise<boolean>  navigator.storage.persist(); never throws
 *   newId() -> uuid string
 *   _useBackend(localStorageLike | null)  test hook: install a fake backend (null = re-detect), clears memory fallback
 */

import { emptyState, normalizeState } from './engine/progress.js';

const PREFIX = 'skolespill2.';
const OLD_PREFIX = 'skolespill.';
const EVENT_MAX_AGE_MS = 400 * 86400000;

let backend; // localStorage-like or null (=> memory)
let detected = false;
const mem = new Map();
const memKeys = new Set(); // keys that failed to persist and live in memory only

function getBackend() {
  if (detected) return backend;
  detected = true;
  backend = null;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const ls = window.localStorage;
      ls.setItem(PREFIX + 'probe', '1');
      ls.removeItem(PREFIX + 'probe');
      backend = ls;
    }
  } catch (_) { backend = null; }
  return backend;
}

export function _useBackend(ls) {
  mem.clear();
  memKeys.clear();
  if (ls) { backend = ls; detected = true; } else { backend = null; detected = false; }
}

function rawGet(fullKey) {
  try {
    if (memKeys.has(fullKey) || !getBackend()) return mem.has(fullKey) ? mem.get(fullKey) : null;
    return getBackend().getItem(fullKey);
  } catch (_) { return null; }
}

function rawSet(fullKey, value) {
  const b = getBackend();
  if (b) {
    try { b.setItem(fullKey, value); memKeys.delete(fullKey); mem.delete(fullKey); return; } catch (_) { /* quota: fall through */ }
    memKeys.add(fullKey);
  }
  mem.set(fullKey, value);
}

function rawRemove(fullKey) {
  try { const b = getBackend(); if (b) b.removeItem(fullKey); } catch (_) { /* ignore */ }
  mem.delete(fullKey);
  memKeys.delete(fullKey);
}

function read(key, fallback, prefix = PREFIX) {
  try {
    const raw = rawGet(prefix + key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch (_) { return fallback; }
}

const write = (key, value) => rawSet(PREFIX + key, JSON.stringify(value));

export function newId() {
  const c = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
  if (c && typeof c.randomUUID === 'function') return c.randomUUID();
  const hex = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * 16).toString(16)).join('');
  return `${hex(8)}-${hex(4)}-4${hex(3)}-${'89ab'[Math.floor(Math.random() * 4)]}${hex(3)}-${hex(12)}`;
}

// ---------------------------------------------------------------- migration from v1

function migrateOnce() {
  if (rawGet(PREFIX + 'migrated') != null) return;
  rawSet(PREFIX + 'migrated', '1');
  const old = read('profiles', [], OLD_PREFIX);
  if (!Array.isArray(old) || !old.length) return;
  const existing = read('profiles', []);
  if (Array.isArray(existing) && existing.length) return;
  const oldCurrent = read('currentProfile', null, OLD_PREFIX);
  const now = Date.now();
  let current = null;
  const list = old.filter((p) => p && typeof p === 'object').map((p) => {
    const np = cleanProfile({ name: p.name, avatar: p.avatar, grade: p.grade }, newId(), now);
    if (p.id === oldCurrent) current = np.id;
    return np;
  });
  write('profiles', list);
  if (current) write('currentProfile', current);
  if (rawGet(OLD_PREFIX + 'muted') === '1') rawSet(PREFIX + 'muted', '1');
}

// ---------------------------------------------------------------- profiles

function cleanProfile(p, id, now) {
  return {
    id,
    name: String(p.name || '').trim().slice(0, 20),
    avatar: p.avatar || '🦊',
    grade: Math.min(7, Math.max(1, Math.round(Number(p.grade)) || 1)),
    createdAt: Number.isFinite(Number(p.createdAt)) && p.createdAt ? Number(p.createdAt) : now,
    local: p.local === false ? false : true,
  };
}

export function getProfiles() {
  migrateOnce();
  const list = read('profiles', []);
  return Array.isArray(list) ? list.filter((p) => p && typeof p.id === 'string') : [];
}

export function getProfile(id) {
  return getProfiles().find((p) => p.id === id) || null;
}

export function saveProfile(p) {
  const list = getProfiles();
  const id = p.id || newId();
  const i = list.findIndex((x) => x.id === id);
  const profile = cleanProfile({ createdAt: i >= 0 ? list[i].createdAt : undefined, local: i >= 0 ? list[i].local : true, ...p }, id, Date.now());
  if (i >= 0) list[i] = profile; else list.push(profile);
  write('profiles', list);
  return profile;
}

export function deleteProfile(id) {
  write('profiles', getProfiles().filter((p) => p.id !== id));
  rawRemove(PREFIX + 'state.' + id);
  if (read('currentProfile', null) === id) rawRemove(PREFIX + 'currentProfile');
}

export function getCurrentProfile() {
  const id = read('currentProfile', null);
  return getProfiles().find((p) => p.id === id) || null;
}

export function setCurrentProfile(id) {
  if (id == null) rawRemove(PREFIX + 'currentProfile'); else write('currentProfile', id);
}

// ---------------------------------------------------------------- state

export function loadState(pid) {
  return normalizeState(read('state.' + pid, null));
}

export function saveState(pid, state) {
  write('state.' + pid, normalizeState(state));
}

function pruneEvents(events, now) {
  return events.filter((e) => e.t >= now - EVENT_MAX_AGE_MS);
}

const cmpStr = (x, y) => (x < y ? -1 : x > y ? 1 : 0);
const stable = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x)
  ? Object.keys(x).sort().reduce((o, key) => { o[key] = x[key]; return o; }, {}) : x));

/** Deterministic "which record wins" ordering: by u, then by content. */
function newerRec(x, y) {
  if (!x) return y;
  if (!y) return x;
  if (x.u !== y.u) return x.u > y.u ? x : y;
  return cmpStr(stable(x), stable(y)) >= 0 ? x : y;
}

export function mergeStates(a, b, { now = Date.now() } = {}) {
  const A = normalizeState(a), B = normalizeState(b);
  const out = emptyState();
  for (const id of new Set([...Object.keys(A.facts), ...Object.keys(B.facts)])) out.facts[id] = newerRec(A.facts[id], B.facts[id]);
  for (const sid of new Set([...Object.keys(A.stations), ...Object.keys(B.stations)])) {
    const x = A.stations[sid], y = B.stations[sid];
    if (!x || !y) { out.stations[sid] = JSON.parse(JSON.stringify(x || y)); continue; }
    out.stations[sid] = {
      g: [0, 1, 2].map((i) => x.g[i] || y.g[i]),
      p: { 1: Math.max(x.p[1], y.p[1]), 2: Math.max(x.p[2], y.p[2]), 3: Math.max(x.p[3], y.p[3]) },
      u: Math.max(x.u, y.u),
    };
  }
  const ev = new Map();
  for (const e of [...A.events, ...B.events]) {
    const k = String(e.id);
    const prev = ev.get(k);
    ev.set(k, !prev || cmpStr(stable(e), stable(prev)) > 0 ? e : prev);
  }
  out.events = pruneEvents([...ev.values()], now).sort((x, y) => x.t - y.t || cmpStr(String(x.id), String(y.id)));
  out.chests = [...new Set([...A.chests, ...B.chests])].sort();
  for (const k of new Set([...Object.keys(A.records), ...Object.keys(B.records)])) {
    out.records[k] = Math.max(A.records[k] || 0, B.records[k] || 0);
  }
  const su = (s) => s.settings.u || 0;
  const settingsWinner = su(A) !== su(B) ? (su(A) > su(B) ? A : B) : (cmpStr(stable(A.settings), stable(B.settings)) >= 0 ? A : B);
  out.settings = JSON.parse(JSON.stringify(settingsWinner.settings));
  const stateWinner = A.u !== B.u ? (A.u > B.u ? A : B) : (cmpStr(stable(A.playerAt), stable(B.playerAt)) >= 0 ? A : B);
  out.playerAt = stateWinner.playerAt;
  out.u = Math.max(A.u, B.u);
  return out;
}

// ---------------------------------------------------------------- export / import

export function exportProfile(pid) {
  const profile = getProfile(pid);
  if (!profile) throw new Error('Unknown profile');
  return JSON.stringify({ app: 'skolespill', v: 2, exportedAt: Date.now(), profile, state: loadState(pid) });
}

export function importProfile(json) {
  let data;
  try { data = JSON.parse(json); } catch (_) { throw new Error('Ugyldig fil'); }
  if (!data || data.app !== 'skolespill' || !data.profile || typeof data.profile.id !== 'string' || !data.profile.id
      || !data.state || typeof data.state !== 'object' || data.state.v !== 2) {
    throw new Error('Ugyldig fil');
  }
  const existing = getProfile(data.profile.id);
  const incoming = normalizeState(data.state);
  if (existing) {
    saveState(existing.id, mergeStates(loadState(existing.id), incoming));
    return existing.id;
  }
  const p = saveProfile({ ...data.profile, id: data.profile.id });
  saveState(p.id, incoming);
  return p.id;
}

// ---------------------------------------------------------------- flags

export function isMuted() { return rawGet(PREFIX + 'muted') === '1'; }

export function setMuted(m) {
  if (m) rawSet(PREFIX + 'muted', '1'); else rawRemove(PREFIX + 'muted');
}

export function isPwaHintDismissed() { return rawGet(PREFIX + 'pwaHintDismissed') === '1'; }

export function dismissPwaHint() { rawSet(PREFIX + 'pwaHintDismissed', '1'); }

export async function requestPersist() {
  try {
    if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.persist === 'function') {
      return !!(await navigator.storage.persist());
    }
  } catch (_) { /* ignore */ }
  return false;
}
