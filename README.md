# Skolespill

An adventure map of small learning games (matte first) for Norwegian primary school kids (1.–7. trinn): earn gems per
station, open chests, daily missions with spaced repetition.
It is a static, offline-capable PWA: plain JavaScript ES modules, no build step, no
dependencies, no external fonts or CDNs. The UI is in Norwegian bokmål. Hosted at
<https://jorgenbraseth.github.io/skolespill/> (GitHub Pages; planned move to
<https://skolespill.braseth.family>).

Arcade game shells work with all content.
See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full interfaces.

## Local development

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

The app is base-path agnostic: it works at a domain root and under a sub-path (e.g.
`/skolespill/`). **All paths must stay relative** (HTML/manifest/CSS use relative URLs; JS
resolves against `import.meta.url`; `sw.js` derives its base from its registration scope). Service workers only work on `localhost` or HTTPS, not `file://`.

When any precached file changes (HTML, CSS, JS, content, icons, manifest), bump `CACHE_VERSION` in
`sw.js` so installed copies pick up the update; new files must be in its `PRECACHE` list (`node tools/sw-files.mjs`).

## Content and games

- Content is an adventure map per trinn: `content/index.json` lists regions, `content/matte/trinn-N.json` holds
  branches/stations (generator specs, see `docs/PLAN-v2-tech.md` section 1 and `js/content/generators.js`).
  Adding a region file means adding it to `content/index.json` and regenerating the precache list
  (`node tools/sw-files.mjs`, paste into `sw.js`, bump `CACHE_VERSION`).
- Games live in `js/games/<id>.js` (contract: `docs/ARCHITECTURE.md`); register them in `js/games/index.js` and
  teach `chooseGame` when to use them. The app overlays pause/quit in the top-right corner (keep ~120x64 px free).

## Tests

```sh
/opt/node22/bin/node --test tests/*.test.mjs   # unit tests (node --test tests/ does not work in node 22)
python3 tests/e2e/smoke.py                     # playwright end-to-end at 1024x768, 568x320, 768x1024
```
Screenshots go to `/tmp/e2e/` (`--shots DIR` to change).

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

The service worker precaches the whole app (shell, all JS, all content) in `skolespill-shell-<version>`; nothing needs
downloading. Profiles and progress live in `localStorage` (prefix `skolespill2.`), exportable to a `.json` file from the
adult-locked settings screen.
