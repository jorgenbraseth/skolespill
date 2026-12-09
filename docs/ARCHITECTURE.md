# Skolespill – Architecture (v2)

Static PWA, plain ES modules, no build step, no dependencies. Served from the repo root on GitHub Pages
(sub-path `/skolespill/` now, domain root later). **All paths are relative** (JS: `new URL(..., import.meta.url)`;
`sw.js`: base from `self.registration.scope`). The full spec and rationale: `docs/PLAN-v2-tech.md` (tech),
`docs/PLAN-laeringsmotor.md` (product, Norwegian).

```
index.html, css/style.css, manifest.webmanifest, sw.js, icons/
content/index.json            subjects + region list
content/matte/trinn-N.json    one region (= one trinn) of the adventure map
js/content/generators.js      gen specs -> ordered fact lists (pure)
js/content/loader.js          loadContent() -> { index, regions, stations, facts }
js/engine/leitner.js          per-fact spaced repetition (pure)
js/engine/answer.js           answer normalisation, option building
js/engine/progress.js         unlock rules, gems, chests, daily suggestions, applyMissionResult (pure)
js/engine/mission.js          createMission(): the question source games consume (pure)
js/storage.js                 profiles + learner state (localStorage "skolespill2."), export/import/merge
js/map/{layout,terrain,render,mapView}.js + map.css   adventure map (v3: legs, landscape tiles; see docs/PLAN-map-v3.md)
js/games/{kit,visuals,keypad}.js              shared canvas helpers
js/games/{whack,balloons,calm,rocket}.js      the games
js/games/index.js             registry `games` + chooseGame() (which game runs a mission)
js/sound.js                   tiny WebAudio sfx + mute
js/app.js                     screens, routing, wiring
tools/sw-files.mjs            prints/validates the service-worker precache list
tests/*.test.mjs              node unit tests; tests/e2e/smoke.py playwright end-to-end
```

## Data flow

1. `app.js` loads content (`loadContent`), profile (`storage`), learner state (`storage.loadState`).
2. The map (`createMapView`) shows regions/stations from `progress.*Status(state, content, ...)`. Tapping a level
   calls `onStartMission({ sid, level, gameId, replay })`.
3. `startMission` → `createMission({content,state,sid,level,kind})` → `chooseGame(...)` → `games[id].start(canvas,
   { mission, sound, mode, onEnd })`. `kind` is `gem` (earn a gem), `refresh` (due facts) or `record`
   (replaying an earned level, `mode: 'record'`).
4. When the game ends (or the child quits midway) the app calls `applyMissionResult(state, mission,
   { ...result, gameId }, now)`, saves the state, and shows the result screen (gem fly-in, capped message, daily
   goal, new chests).

## Game contract (v2)

```js
export const meta = { id, name, emoji, description, inputs: ['choice'] | ['type'] | [...], long: bool };
export function start(canvas, { mission, sound, mode: 'mission'|'record', onEnd })
  // -> { stop(), pause(), resume(), debugAnswer(correct) }
// onEnd({ completed, capped, correct, wrong, asked, score, bestCombo, ms }) exactly once
```
Mission mode has no hearts/game over; record mode keeps three hearts. Each game shows its own intro gate (first tap
starts). The app overlays pause/quit buttons in the top-right corner (keep ~120×64 px free). Sound names: `click`,
`shoot`, `good`, `bad`, `levelup`, `gameover`, `win`. See `js/engine/mission.js` for the mission object.

Which game runs (`chooseGame`): L1 → calm; L2 → child's pick of whack/balloons (calm for long text tasks); L3 → rocket
for typed numeric answers, the pick for choice answers, calm for long text or stations with choice facts; refresh →
calm if a due fact is long else the pick; record → same rule as its level. Arcade shells (whack, balloons, rocket,
calm) work with all content; subject-specific games declare supported item types via `meta.inputs` / `meta.long`.

## Screens (`js/app.js`, Norwegian UI)

`loading`, `profiles` (Hvem spiller?, badge "bare på denne enheten", import), `map` (top bar: player, daily lights,
"🗓️ N dager denne uka", ⚙️, 🔊; daily suggestion chips; iOS "add to Home Screen" hint), `play`, `result`, `settings`
(behind an adult lock: hold 2 s + "12 · 13"; daily 1–5, trinn 1–7, edit player, export/import `.json`, "Vanskelige
nå", delete). Routing uses the History API (`#kart`, `#spillere`, `#spill`, `#resultat`, `#innstillinger`); Back during
play asks to quit. Quitting midway still stores facts and partial progress. With `?test=1`, `window.__skolespill`
exposes `mission`, `gameId`, `screen`, `state`, `profile`, `map`, `content` and `answerCurrent(correct)`.

## Storage (`js/storage.js`, prefix `skolespill2.`)

`profiles`, `currentProfile`, `state.<profileId>` (learner state: facts/Leitner, stations gems+partial, events, chests,
records, settings `{daily, game}`, playerAt), `muted`, `pwaHintDismissed`. Old v1 `skolespill.` profiles are migrated
once (progress dropped). Export/import is a JSON file; importing merges (`mergeStates`: commutative + idempotent).

## Offline (`sw.js`)

Everything is precached (shell, all `js/**`, `content/index.json`, every region file) into
`skolespill-shell-<CACHE_VERSION>`; fetches are stale-while-revalidate; old shell caches and the v1 `skolespill-sets`
cache are deleted on activate. The list is explicit in `sw.js` (`PRECACHE`); `node tools/sw-files.mjs` prints the
expected list, `--check` validates it, and `tests/sw.test.mjs` fails when a file is missing. Bump `CACHE_VERSION` on
every change to precached files.

## Tests

`/opt/node22/bin/node --test tests/*.test.mjs` (pure modules, content validation, storage merge, layout, sw list,
game choice) and `python3 tests/e2e/smoke.py [ipad|phone|portrait] [--shots DIR]` (playwright; plays the whole loop at
1024×768, 568×320 and 768×1024, fails on any console/page error).
