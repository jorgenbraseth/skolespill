// Download / remove problem sets for offline use. Sets live in the "skolespill-sets" cache,
// which the service worker also reads and (network-first) refreshes.
import { getDownloaded, setDownloaded } from './storage.js';

const SETS_CACHE = 'skolespill-sets';

export const canCache = () => typeof caches !== 'undefined' && !!caches.open;
// Absolute URL resolved against this module, so it works at any base path and matches sw.js cache keys.
const setUrl = (entry) => new URL('../sets/' + entry.file, import.meta.url).href;
export const isOnline = () => navigator.onLine !== false;

export async function downloadSet(entry) {
  if (!canCache()) throw new Error('Cache API not available');
  const res = await fetch(setUrl(entry), { cache: 'reload' });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  // Make sure it's valid JSON before we promise it is "saved".
  await res.clone().json();
  const cache = await caches.open(SETS_CACHE);
  await cache.put(setUrl(entry), res);
  setDownloaded([...getDownloaded(), entry.id]);
}

export async function removeSet(entry) {
  if (canCache()) {
    try {
      const cache = await caches.open(SETS_CACHE);
      await cache.delete(setUrl(entry));
    } catch (_) { /* ignore */ }
  }
  setDownloaded(getDownloaded().filter((id) => id !== entry.id));
}

/** Download several sets; resolves with { ok, failed } and reports progress via onProgress(done, total). */
export async function downloadAll(entries, onProgress) {
  const todo = entries.filter((e) => !getDownloaded().includes(e.id));
  let done = 0, ok = 0, failed = 0;
  for (const e of todo) {
    try { await downloadSet(e); ok++; } catch (_) { failed++; }
    done++;
    if (onProgress) onProgress(done, todo.length);
  }
  return { ok, failed };
}

export function isDownloaded(entry) {
  return getDownloaded().includes(entry.id);
}

export function isAvailable(entry) {
  return isOnline() || isDownloaded(entry);
}

/** Drop ids from storage whose cached file has disappeared (e.g. browser cleared the cache). */
export async function syncDownloaded(entries) {
  const ids = getDownloaded();
  if (!ids.length) return;
  if (!canCache()) { setDownloaded([]); return; }
  try {
    const cache = await caches.open(SETS_CACHE);
    const keep = [];
    for (const id of ids) {
      const entry = entries.find((e) => e.id === id);
      if (entry && await cache.match(setUrl(entry))) keep.push(id);
    }
    if (keep.length !== ids.length) setDownloaded(keep);
  } catch (_) { /* leave as is */ }
}

export function onStatusChange(cb) {
  const fn = () => cb(isOnline());
  window.addEventListener('online', fn);
  window.addEventListener('offline', fn);
  return () => {
    window.removeEventListener('online', fn);
    window.removeEventListener('offline', fn);
  };
}
