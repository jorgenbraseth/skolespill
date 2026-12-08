# Skolespill

An arcade of small learning games for Norwegian primary school kids (1.–7. trinn).
It is a static, offline-capable PWA: plain JavaScript ES modules, no build step, no
dependencies, no external fonts or CDNs. The UI is in Norwegian bokmål. Hosted at
<https://jorgenbraseth.github.io/skolespill/> (GitHub Pages; planned move to
<https://skolespill.braseth.family>).

Games and problem sets are decoupled: every game works with every problem set.
See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full interfaces.

## Local development

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

The app is base-path agnostic: it works at a domain root and under a sub-path (e.g.
`/skolespill/`). **All paths must stay relative** (HTML/manifest/CSS use relative URLs; JS
resolves against `import.meta.url`; `sw.js` derives its base from its registration scope). Service workers only work on `localhost` or HTTPS, not `file://`.

When any shell file changes (HTML, CSS, JS, icons, manifest), bump `CACHE_VERSION` in
`sw.js` so installed copies pick up the update, and add new shell files to its
precache list.

## Adding a problem set

1. Create `sets/<subject>/<id>.json`, either with `items` (question/answer pairs) or a
   `generator` (`add`, `subtract`, `multiply`, `divide`):

   ```json
   { "id": "engelsk-verb-fortid", "title": "Uregelrette verb – fortid", "subject": "engelsk",
     "grades": [5, 6, 7], "prompt": "Hva er fortid av",
     "items": [ { "q": "go", "a": "went", "wrong": ["goed", "gone"] } ] }
   ```
2. Register it in `sets/index.json` (`id`, `file` relative to `sets/`, `title`,
   `subject`, `grades`). New subjects go in the `subjects` map.

Keep answers short (12 characters or fewer). Full format: `docs/ARCHITECTURE.md`, sections 1–2.

## Adding a game

1. Create `js/games/<id>.js` exporting `meta` (`id`, `name`, `emoji`, `description`) and
   `start(canvas, { source, sound, roundLength, onEnd })` returning `{ stop, pause, resume }`
   (contract: `docs/ARCHITECTURE.md`, section 3).
2. Add it to the `games` array in `js/games/index.js`.
3. Add the file to the precache list in `sw.js` and bump `CACHE_VERSION`.

The app draws a pause and a quit button in the top-right corner of the play screen, so keep
that corner (about 120 x 64 px) free of HUD elements.

## Deploying (GitHub Pages)

The site is served straight from the root of `main` – no build step.

1. Repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
2. Currently served at <https://jorgenbraseth.github.io/skolespill/> (no `CNAME` file).

Moving to `skolespill.braseth.family` later:

1. Re-add a `CNAME` file in the repo root with the content `skolespill.braseth.family`.
2. In Cloudflare DNS for `braseth.family`, add `CNAME skolespill → jorgenbraseth.github.io`
   with the proxy **off** (grey cloud, "DNS only") so GitHub can issue the HTTPS certificate.
3. In Settings → Pages, tick **Enforce HTTPS** once the certificate is ready.

No code changes are needed, since all paths are relative.

Every push to `main` deploys. Bump `CACHE_VERSION` in `sw.js` when shell files change so
installed/offline copies pick up the update. GitHub Pages can't set custom headers, so the
CSP lives in a `<meta>` tag in `index.html`.

## Offline

The service worker precaches the app shell. Problem sets can be downloaded per set (or all at
once) from the "Velg oppgaver" screen and are stored in the `skolespill-sets` cache.
Profiles and progress live in `localStorage` (keys prefixed `skolespill.`).
