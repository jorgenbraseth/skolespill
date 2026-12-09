/** Fake localStorage. `failWrites` makes setItem throw (quota simulation). */
export function createFakeLocalStorage() {
  const m = new Map();
  const ls = {
    failWrites: false,
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem(k, v) { if (ls.failWrites) throw new Error('QuotaExceededError'); m.set(k, String(v)); },
    removeItem: (k) => void m.delete(k),
    key: (i) => [...m.keys()][i] ?? null,
    get length() { return m.size; },
    _map: m,
  };
  return ls;
}
