// Skolespill service worker: precaches the whole app (shell + all JS + all content) so it works fully offline.
// Bump CACHE_VERSION whenever any precached file changes. Regenerate the list with `node tools/sw-files.mjs`
// (tests/sw.test.mjs fails when a file is missing from it).
const CACHE_VERSION = 'v12';
const SHELL_CACHE = 'skolespill-shell-' + CACHE_VERSION;

// Base path of the app (works at a domain root and under a sub-path like /skolespill/).
const BASE = new URL('./', self.registration.scope).href;

// Relative to BASE.
const PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'js/map/map.css',
  'icons/icon.svg',
  'icons/icon-maskable.svg',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'js/app.js',
  'js/content/generators.js',
  'js/content/loader.js',
  'js/engine/answer.js',
  'js/engine/leitner.js',
  'js/engine/mission.js',
  'js/engine/progress.js',
  'js/games/balloons.js',
  'js/games/calm.js',
  'js/games/index.js',
  'js/games/keypad.js',
  'js/games/kit.js',
  'js/games/rocket.js',
  'js/games/visuals.js',
  'js/games/whack.js',
  'js/map/layout.js',
  'js/map/mapView.js',
  'js/map/render.js',
  'js/map/terrain.js',
  'js/sound.js',
  'js/storage.js',
  'content/index.json',
  'content/matte/trinn-1.json',
  'content/matte/trinn-2.json',
  'content/matte/trinn-3.json',
  'content/matte/trinn-4.json',
  'content/matte/trinn-5.json',
  'content/matte/trinn-6.json',
  'content/matte/trinn-7.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    // Fetch each file fresh (bypass the HTTP cache). One failure must not leave a half-cached app silently:
    // we still install, and the stale-while-revalidate fetch handler fills gaps when online.
    await Promise.all(PRECACHE.map(async (rel) => {
      const url = new URL(rel, BASE).href;
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res.ok) await cache.put(url, res);
      } catch (_) { /* offline or missing: skip */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Drop old shell versions and the v1 "skolespill-sets" download cache.
    await Promise.all(keys
      .filter((k) => (k.startsWith('skolespill-shell-') && k !== SHELL_CACHE) || k === 'skolespill-sets')
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.href === BASE + 'sw.js') return;
  event.respondWith(shellResponse(req, event));
});

// Stale-while-revalidate.
async function shellResponse(req, event) {
  const cache = await caches.open(SHELL_CACHE);
  const isNav = req.mode === 'navigate';
  const key = isNav ? BASE + 'index.html' : req;
  const cached = await cache.match(key, { ignoreSearch: true });

  const refresh = fetch(req).then((res) => {
    if (res.ok && res.type === 'basic') cache.put(key, res.clone());
    return res;
  });

  if (cached) {
    event.waitUntil(refresh.catch(() => {}));
    return cached;
  }
  try {
    return await refresh;
  } catch (err) {
    if (isNav) {
      const fallback = await cache.match(BASE);
      if (fallback) return fallback;
    }
    return new Response('Frakoblet', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
}
