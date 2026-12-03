# Skolespill – Architecture (v1)

Static PWA, plain ES modules, no build step. Served from repo root on GitHub Pages (`main` branch, `/`), currently at a sub-path (`/skolespill/`), later at a domain root. **All paths must be relative / base-path agnostic** (JS: `new URL('../sets/x', import.meta.url)`; sw.js: base from `self.registration.scope`).

```
index.html              app shell (all screens as <section>s)
manifest.webmanifest    PWA manifest
sw.js                   service worker (scope = its own directory)
(CNAME)  .nojekyll      GitHub Pages custom domain (re-add when moving) / disable Jekyll
icons/icon.svg          app icon
css/style.css
js/app.js               screens, routing, wiring (entry point, type=module)
js/storage.js           profiles + progress (localStorage)
js/offline.js           download/remove problem sets for offline, online status
js/sound.js             tiny WebAudio sfx + mute
js/questions.js         problem set -> question source (incl. math generators)
js/games/index.js       game registry
js/games/invaders.js    game #1
sets/index.json         catalogue of problem sets
sets/<subject>/<id>.json
```

## 1. Problem sets

`sets/index.json`:
```json
{
  "version": 1,
  "subjects": {
    "matte":       { "name": "Matte",        "emoji": "🔢" },
    "norsk":       { "name": "Norsk",        "emoji": "📖" },
    "engelsk":     { "name": "Engelsk",      "emoji": "🇬🇧" },
    "samfunnsfag": { "name": "Samfunnsfag",  "emoji": "🌍" }
  },
  "sets": [
    { "id": "matte-gange-6-9", "file": "matte/gange-6-9.json",
      "title": "Gangetabellen 6–9", "subject": "matte", "grades": [4, 5] }
  ]
}
```
`file` is relative to `sets/`. `grades` = list of trinn (1–7) the set suits.

A set file has the same `id`, `title`, `subject`, `grades`, an optional `prompt`
(shown above every question, e.g. "Hva heter dette på engelsk?") and **either**
`generator` **or** `items`:

```json
{ "id": "matte-gange-6-9", "title": "Gangetabellen 6–9", "subject": "matte",
  "grades": [4,5], "prompt": "Regn ut",
  "generator": { "type": "multiply", "a": [6, 9], "b": [1, 10] } }
```
Generator types (ranges inclusive `[min,max]`):
- `add`      `{a, b, maxResult?}`        q: `"7 + 5"`  a: `"12"`
- `subtract` `{a, b}` (ensure result ≥ 0) q: `"12 − 5"` a: `"7"`
- `multiply` `{a, b}`                    q: `"6 · 7"`  a: `"42"`
- `divide`   `{divisor, quotient}`       q: `"42 : 6"` a: `"7"`
(Norwegian notation: `·` for multiplication, `:` for division, `−` minus sign.)

```json
{ "id": "engelsk-verb-fortid", "title": "Uregelrette verb – fortid", "subject": "engelsk",
  "grades": [5,6,7], "prompt": "Hva er fortid av",
  "items": [ { "q": "go", "a": "went", "wrong": ["goed", "gone"] } ] }
```
Item fields: `q` (question text), `a` (correct answer), optional `wrong` (hand-picked
plausible wrong answers, used first), optional `prompt` (overrides set prompt).
Keep answers short (≤ 12 chars) – they're drawn on small sprites.

## 2. Question source (`js/questions.js`)

```js
export function createQuestionSource(set, { options = 4 } = {})
// returns { next(): Question }
// Question = { prompt: string|null, q: string, a: string,
//              options: string[]   // length === options (or fewer if impossible), shuffled, includes a, all unique
//              explain: string }   // e.g. "6 · 7 = 42" (generator) or "go → went" (items)
```
- Items: iterate a shuffled deck, reshuffle when empty, never same q twice in a row.
- Distractors for items: `wrong` first (shuffled), then answers of other items in the set.
- Distractors for numbers: plausible near-misses (±1, ±2, ±10, swapped digits,
  neighbouring table facts like a·(b±1)), non-negative, unique, ≠ answer;
  fallback random nearby numbers.
- Generators avoid repeating any of the last 5 questions.

### Target mode (`createTargetSource`)

```js
export function createTargetSource(set, { correctRatio = 0.4 } = {})
// null for item sets; for generator sets:
// { kind: 'target', prompt: 'Finn alle som blir',
//   newTarget() -> { target: string },      // picks a target; also called implicitly by first next()
//   next() -> { label, value, correct, explain },   // label "3 · 4", value "12", explain "3 · 4 = 12"
//   remainingDistinct() -> number,          // distinct correct puzzles not yet shown for this target
//   setActive(labels: string[]) }           // labels on screen now; next() never returns one of them
```
- All puzzles of the generator's ranges are enumerated (same notation as createQuestionSource,
  `maxResult` respected, subtraction never negative, divisions exact) and grouped by answer.
- Targets have >= 3 distinct puzzles (non-trivial ones preferred; results 0/1 and ×0/×1/+0/:1
  puzzles are avoided when alternatives exist); never the same target twice in a row.
- ~`correctRatio` of `next()` calls return a correct puzzle (answer == current target; each correct
  puzzle is shown once before any repeats). The rest are near-misses (answer within a few of the
  target, neighbouring table facts), never answer == target.
- `createQuestionSource` is unchanged and is still created alongside.

## 3. Game module contract (`js/games/*.js`)

```js
export const meta = { id: 'invaders', name: 'Svar-Invaders', emoji: '👾',
                      description: 'Skyt romvesenet som har riktig svar!' };

export function start(canvas, {
  source,        // question source from createQuestionSource()
  sound,         // { play(name) }  names: 'shoot','good','bad','levelup','gameover','win'
  roundLength,   // number of questions in a round (default 20)
  onEnd,         // (result) => void, called exactly once
  targetSource,  // optional, createTargetSource() (null for item sets): non-null => target mode
  targetRound,   // correct hits per round in target mode (app passes 10)
}) // returns { stop(), pause(), resume() }

// result = { score, questions, correct, firstTry, wrong, missed, completed }
//   questions = questions presented, correct = questions solved by hitting the right answer,
//   firstTry = solved without any wrong hit, wrong = wrong hits, missed = questions lost
//   by enemies reaching the bottom, completed = true if roundLength reached with lives left.
```
- The game owns the canvas: it must size it to its parent element (CSS pixels ×
  devicePixelRatio), handle `resize`, and remove every listener/RAF in `stop()`.
- Input: keyboard (←/→ or A/D, Space to shoot, P/Esc pause) **and** pointer/touch
  (ship follows finger horizontally; tap/press shoots). Must be playable one-handed
  on a phone in portrait.
- `js/games/index.js`: `export const games = [invaders]` where each entry is the
  module namespace (`import * as invaders from './invaders.js'`).

Target mode (`targetSource != null`, supported by whack and balloons; invaders ignores it):
the game shows one target number (HUD via `drawTargetHud`) and puzzles whose `correct` is true must
be hit; the target changes after 5 correct hits or when `remainingDistinct() < 3`
(`drawTargetBanner` "Nytt tall: 24!"). A wrong hit costs a heart, an escaped correct puzzle only
resets the combo. The round ends at `targetRound` correct hits. Result in target mode:
`questions = targetRound`, `correct` = correct hits, `wrong` = wrong hits, `missed` = escaped correct
puzzles, `firstTry = max(0, correct − wrong)`, `completed` = targetRound hits reached with hearts left,
plus `bestCombo`. The star formula below is unchanged. See `docs/PLAN-target-mode.md`.

Stars are computed by the app, not the game:
`completed && firstTry/questions ≥ 0.9 → 3`, `completed && ≥ 0.7 → 2`, `completed → 1`, else 0.

## 4. Storage (`js/storage.js`, localStorage, prefix `skolespill.`)

- `skolespill.profiles` → `[{ id, name, avatar, grade }]` (avatar = emoji, grade 1–7)
- `skolespill.currentProfile` → id
- `skolespill.progress.<profileId>` → `{ "<gameId>:<setId>": { best, stars, plays } }`
- `skolespill.downloaded` → `[setId, ...]`
- `skolespill.muted` → `"1"` | absent

API: `getProfiles, saveProfile(p), deleteProfile(id), getCurrentProfile, setCurrentProfile(id),
getProgress(pid), recordResult(pid, gameId, setId, {score, stars}) -> {newBest:boolean},
getDownloaded, setDownloaded(ids), isMuted, setMuted(bool)`. All must tolerate
localStorage being unavailable (fall back to in-memory).

## 5. Offline (`sw.js`, `js/offline.js`)

- `sw.js`: `CACHE_VERSION` constant. On install, precache the app shell (all files
  above except set files) + `sets/index.json`. Cache `skolespill-shell-<v>` is
  stale-while-revalidate; old shell caches deleted on activate.
- Set files live in cache `skolespill-sets` (not versioned). Requests under `<base>/sets/` (except index.json):
  network-first, falling back to cache. When a fetched set is already in the sets cache,
  update the cached copy.
- `offline.js`: `downloadSet(entry)`, `removeSet(entry)`, `downloadAll(entries)`,
  `isAvailable(entry)` (online || downloaded), `onStatusChange(cb)`. Uses
  `caches.open('skolespill-sets')` directly from the page, and mirrors the id list in storage.
- `loadSet(entry)` lives in app.js: `fetch(new URL('../sets/' + entry.file, import.meta.url))` (the SW handles fallback).

## 6. Screens (app.js) – UI in Norwegian

1. **Hvem spiller?** – profile cards (avatar + name), "+ Ny spiller" (dialog: name,
   avatar emoji grid, trinn 1–7). Edit (✏️) / delete in dialog.
2. **Arkaden** – game cards from the registry (one for now, plus 2–3 greyed
   "Kommer snart" placeholders for flavour).
3. **Velg oppgaver** – subject tabs (Alle + subjects), set cards filtered to the
   profile's trinn (checkbox "Vis alle trinn"). Card: subject emoji, title,
   "3.–4. trinn", stars ★★☆, best score, offline toggle (⬇️ Last ned / ✅ Lagret).
   "Last ned alle" button. Offline banner when `!navigator.onLine`; sets not
   available offline are disabled.
4. **Spill** – full-viewport canvas, small ✕ (quit → confirm) and ⏸ buttons overlaid.
5. **Resultat** – stars earned (animated), score, "ny rekord!", correct/total,
   buttons "Spill igjen", "Andre oppgaver", "Arkaden".

Top bar: 🏠 (to arcade), title "Skolespill", current player avatar (tap → switch
player), 🔊/🔇 toggle. Bright, chunky, arcade-flavoured look; big tap targets (≥ 48px);
works from 360px wide phones to desktop.
