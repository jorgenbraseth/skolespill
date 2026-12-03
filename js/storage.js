// Profiles, progress, downloaded-set list and mute flag (localStorage, prefix "skolespill.").
// Falls back to an in-memory store when localStorage is unavailable (private mode, blocked, ...).

const PREFIX = 'skolespill.';
const mem = new Map();
let backend = null;

function getBackend() {
  if (backend) return backend;
  try {
    const ls = window.localStorage;
    const probe = PREFIX + 'probe';
    ls.setItem(probe, '1');
    ls.removeItem(probe);
    backend = {
      get: (k) => ls.getItem(k),
      set: (k, v) => ls.setItem(k, v),
      remove: (k) => ls.removeItem(k),
    };
  } catch (_) {
    backend = {
      get: (k) => (mem.has(k) ? mem.get(k) : null),
      set: (k, v) => void mem.set(k, String(v)),
      remove: (k) => void mem.delete(k),
    };
  }
  return backend;
}

function read(key, fallback) {
  try {
    const raw = getBackend().get(PREFIX + key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch (_) {
    return fallback;
  }
}

function write(key, value) {
  try {
    getBackend().set(PREFIX + key, JSON.stringify(value));
  } catch (_) {
    // Quota exceeded or similar: switch to memory so the session keeps working.
    mem.set(PREFIX + key, JSON.stringify(value));
    backend = {
      get: (k) => (mem.has(k) ? mem.get(k) : null),
      set: (k, v) => void mem.set(k, String(v)),
      remove: (k) => void mem.delete(k),
    };
  }
}

function remove(key) {
  try {
    getBackend().remove(PREFIX + key);
  } catch (_) { /* ignore */ }
}

function newId() {
  return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export function getProfiles() {
  const list = read('profiles', []);
  return Array.isArray(list) ? list : [];
}

/** Insert or update a profile. Missing id => new id. Returns the stored profile. */
export function saveProfile(p) {
  const profile = {
    id: p.id || newId(),
    name: String(p.name || '').trim().slice(0, 20),
    avatar: p.avatar || '🦊',
    grade: Math.min(7, Math.max(1, Number(p.grade) || 1)),
  };
  const list = getProfiles();
  const i = list.findIndex((x) => x.id === profile.id);
  if (i >= 0) list[i] = profile; else list.push(profile);
  write('profiles', list);
  return profile;
}

export function deleteProfile(id) {
  write('profiles', getProfiles().filter((p) => p.id !== id));
  remove('progress.' + id);
  if (read('currentProfile', null) === id) remove('currentProfile');
}

export function getCurrentProfile() {
  const id = read('currentProfile', null);
  return getProfiles().find((p) => p.id === id) || null;
}

export function setCurrentProfile(id) {
  if (id == null) remove('currentProfile'); else write('currentProfile', id);
}

export function getProgress(pid) {
  const p = read('progress.' + pid, {});
  return p && typeof p === 'object' ? p : {};
}

/**
 * Record a finished round. Returns { newBest, firstPlay }.
 * newBest = score beat the previous best (and is > 0); firstPlay = no earlier result existed.
 */
export function recordResult(pid, gameId, setId, { score, stars }) {
  const progress = getProgress(pid);
  const key = gameId + ':' + setId;
  const prev = progress[key];
  const prevBest = prev ? Number(prev.best) || 0 : 0;
  const s = Number(score) || 0;
  progress[key] = {
    best: Math.max(prevBest, s),
    stars: Math.max(prev ? Number(prev.stars) || 0 : 0, Number(stars) || 0),
    plays: (prev ? Number(prev.plays) || 0 : 0) + 1,
  };
  write('progress.' + pid, progress);
  return { newBest: s > prevBest, firstPlay: !prev };
}

export function getDownloaded() {
  const d = read('downloaded', []);
  return Array.isArray(d) ? d : [];
}

export function setDownloaded(ids) {
  write('downloaded', Array.from(new Set(ids)));
}

export function isMuted() {
  try {
    return getBackend().get(PREFIX + 'muted') === '1';
  } catch (_) {
    return false;
  }
}

export function setMuted(m) {
  try {
    if (m) getBackend().set(PREFIX + 'muted', '1'); else getBackend().remove(PREFIX + 'muted');
  } catch (_) { /* ignore */ }
}
