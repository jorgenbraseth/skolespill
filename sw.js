// Skolespill service worker. Bump CACHE_VERSION whenever shell files change.
const CACHE_VERSION = 'v8';
const SHELL_CACHE = 'skolespill-shell-' + CACHE_VERSION;
const SETS_CACHE = 'skolespill-sets'; // not versioned: holds user-downloaded problem sets

// Base path of the app (works at a domain root and under a sub-path like /skolespill/).
const BASE = new URL('./', self.registration.scope).href;

// Relative to BASE.
const SHELL_FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'js/app.js',
  'js/storage.js',
  'js/offline.js',
  'js/sound.js',
  'js/questions.js',
  'js/games/index.js',
  'js/games/invaders.js',
  'js/games/kit.js',
  'js/games/whack.js',
  'js/games/balloons.js',
  'icons/icon.svg',
  'icons/icon-maskable.svg',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'sets/index.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    // Add one by one so a single missing file doesn't abort the whole install.
    await Promise.all(SHELL_FILES.map(async (rel) => {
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
    await Promise.all(keys
      .filter((k) => k.startsWith('skolespill-shell-') && k !== SHELL_CACHE)
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

const isSetFile = (url) => url.href.startsWith(BASE + 'sets/') && url.href !== BASE + 'sets/index.json';

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.href === BASE + 'sw.js') return;

  if (isSetFile(url)) {
    event.respondWith(setFileResponse(req));
    return;
  }
  event.respondWith(shellResponse(req, event));
});

// Set files: network first, fall back to the sets cache; refresh cached copy when present.
async function setFileResponse(req) {
  const cache = await caches.open(SETS_CACHE);
  const key = new Request(new URL(req.url).origin + new URL(req.url).pathname);
  try {
    const res = await fetch(req);
    if (res.ok && await cache.match(key)) await cache.put(key, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(key);
    if (hit) return hit;
    return new Response('{"error":"offline"}', {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

// Shell: stale-while-revalidate.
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
