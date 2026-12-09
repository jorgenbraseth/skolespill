# Skolespill v2 – technical plan (phases 0–2)

Product plan (Norwegian): `docs/PLAN-laeringsmotor.md`. This file pins the architecture, data
formats, interfaces, file ownership and acceptance criteria so several agents can build in parallel.
Open questions for Jørgen: `docs/OPEN-QUESTIONS.md` (append, never delete).

Scope: phase 0 (foundation), phase 1 (full learning loop in math), phase 2 (math content 1.–7. trinn).
Phases 3+ (sync/login, Norwegian/English, full motivation layer) are NOT built now, but the data
model must be sync-ready (see §5).

Constraints (from CLAUDE.md, unchanged): static PWA, plain ES modules, no build step, no
dependencies, relative paths only, offline, Norwegian bokmål UI, code/comments in English,
tablet first, must work on phone landscape (568×320), simple for 6–7-year-olds, no ads/tracking.

## 0. Overview

```
content/index.json            subjects + list of region files
content/matte/trinn-N.json    one region (= one trinn) of the adventure map
js/content/generators.js      gen specs -> ordered fact lists (pure)
js/content/loader.js          loads index + regions, builds station/fact registries (pure-ish: fetch)
js/engine/leitner.js          per-fact spaced repetition (pure)
js/engine/progress.js         unlock rules: stations, levels, gates, chests, daily (pure)
js/engine/mission.js          mission source handed to games (pure)
js/engine/answer.js           answer normalisation/checking (pure)
js/storage.js                 v2 profiles + learner state, migration, export/import, merge
js/map/layout.js              content -> world coordinates (pure)
js/map/render.js              canvas drawing of the map
js/map/mapView.js             map screen component (pan/zoom/tap, station dialog)
js/games/kit.js               shared canvas helpers (existing, extended)
js/games/whack.js             Slå-en-fakta (existing, adapted to contract v2)
js/games/balloons.js          Ballong-pop (existing, adapted)
js/games/calm.js              NEW "Rolig modus" (level 1, long items, hints/visuals)
js/games/rocket.js            NEW "Skriv-svaret" rakett (typed answers, level 3)
js/games/keypad.js            NEW on-canvas number keypad (used by calm + rocket)
js/games/visuals.js           NEW drawing of visual hints (number line, arrays, base-10, fractions)
js/games/index.js             game registry
js/app.js                     screens + wiring
index.html, css/style.css, sw.js, manifest.webmanifest
tests/*.test.mjs              node --test unit tests (pure modules)
tests/e2e/smoke.py            playwright end-to-end smoke test
```

Removed: arcade screen, "Velg oppgaver" set picker, per-set 3-star results, set download UI
(`js/offline.js` deleted; all content is precached by the service worker), target mode
("Finn tallet") is removed from the games for now (see OPEN-QUESTIONS). Old `sets/` files stay in
the repo but are not referenced (norsk/engelsk/samfunnsfag parked; matte replaced).

## 1. Content format

### 1.1 `content/index.json`
```json
{
  "version": 2,
  "subjects": {
    "matte": { "name": "Matte", "emoji": "🔢", "gem": "safir", "gemEmoji": "🔷", "color": "#3d8bff" }
  },
  "regions": [
    { "id": "matte-1", "subject": "matte", "grade": 1, "file": "matte/trinn-1.json" }
  ]
}
```
Regions of one subject are ordered by grade; region N+1 lies behind region N's gate.

### 1.2 Region file `content/matte/trinn-N.json`
```json
{
  "id": "matte-3", "subject": "matte", "grade": 3,
  "title": "Fjellriket", "landscape": "fjell",
  "aims": ["Short Norwegian paraphrase of each MAT01-06 aim after 3. trinn that this region covers"],
  "branches": [
    {
      "id": "matte-3-gange", "title": "Gangetabellen", "emoji": "✖️",
      "stations": [
        { "id": "matte-3-gange-2", "kind": "skill", "title": "2-gangen", "emoji": "2️⃣",
          "prompt": "Regn ut", "gen": { "type": "mul", "a": [2, 2], "b": [1, 10] }, "aim": 2 },
        { "id": "matte-3-gange-blandet-1", "kind": "mix", "title": "Blandet 2, 5 og 10", "emoji": "🎲",
          "from": ["matte-3-gange-2", "matte-3-gange-5", "matte-3-gange-10"] }
      ]
    }
  ],
  "guard": { "id": "matte-3-vokter", "title": "Portvokteren", "emoji": "🐲" },
  "gate":  { "id": "matte-3-port", "title": "Fjellporten", "need": 40 },
  "chests": [ { "id": "matte-3-kiste-1", "at": 10, "reward": "🦜", "name": "Papegøye" } ]
}
```
Rules (validated by `tests/content.test.mjs`):
- Station ids globally unique, kebab-case, prefixed with region id.
- `kind`: `skill` (has `gen`), `mix` (has `from`: ≥2 skill station ids in the same region).
  The region `guard` is an implicit mix of ALL skill stations in the region; it is placed on the
  map just before the gate.
- 20–25 stations per region (skills + mixes, guard not counted), 3–6 branches, a mix station
  roughly every 4–5 stations of a branch.
- `aim` (optional) = 1-based index into `aims`.
- `gate.need` ≈ 60–70 % of the region's gem total (3 × (stations + guard)); validator enforces
  `need <= 0.7 * total`. The last region has a gate too (leads to "Kommer snart" fog).
- `chests`: 3–5 per region, `at` = number of gems in this region, ascending, last one ≤ need.
- Every skill station must yield ≥ 4 distinct facts.

### 1.3 Generators (`js/content/generators.js`)
```js
export function factsFor(gen) // -> Fact[] ordered from introductory to hardest; deterministic order
// Fact = { id: string, make(): Item }      id = stable, globally meaningful, e.g. "mul:7x8"
// Item = {
//   q: string,                 // shown question, e.g. "7 · 8" (≤ 40 chars unless long: true)
//   a: string,                 // canonical answer, e.g. "56", "3,5", "3/4", "<"
//   answerType: 'int'|'decimal'|'fraction'|'choice',   // 'choice' = only multiple choice possible
//   choices?: string[],        // fixed option set for 'choice' (e.g. ['<','>','='])
//   distractors?: string[],    // plausible wrong answers (engine fills up with numeric near-misses)
//   explain: string,           // e.g. "7 · 8 = 56" or a short strategy hint "Dobbel av 4 · 7 = 28"
//   hint?: string,             // optional short strategy hint shown in calm mode before answering
//   visual?: Visual|null,
//   prompt?: string,           // overrides station prompt
//   long?: boolean,            // text task (word problem): calm game only
// }
// Visual = {type:'numberline', from, to, start, jumps:[n...]} | {type:'array', rows, cols}
//        | {type:'groups', groups, size} | {type:'base10', value} | {type:'fraction', num, den}
//        | {type:'dots', n} | {type:'money', kr}
```
Same mathematical fact ⇒ same id across stations (the 7-gangen station and a mix share
"mul:7x8"), so Leitner state is shared. Randomised patterns (big number spaces) use a pattern id
(e.g. "add3:carry-tens") and `make()` returns a fresh random instance each call.
Norwegian notation: `·` multiply, `:` divide, `−` minus (U+2212), decimal comma, `=`/`<`/`>`.
Answers ≤ 12 chars. Unknown `gen.type` throws.

### 1.4 Loader (`js/content/loader.js`)
```js
export async function loadContent(baseUrl) // -> Content
// Content = { index, regions: Region[] (ordered), stations: Map<id, StationInfo>,
//             facts: Map<factId, { fact, stationIds: string[] }> }
// StationInfo = { id, kind: 'skill'|'mix'|'guard', title, emoji, prompt, regionId, branchId,
//                 indexInBranch, factIds: string[] (ordered), long: boolean, answerType }
export function buildContent(index, regionJsons)   // pure, used by tests
```
`answerType` of a station = the answerType of its first fact; `long` true if any fact is long.

## 2. Engine (pure, no DOM, all take `now` = ms timestamp for testability)

### 2.1 Leitner (`js/engine/leitner.js`)
Per fact record `{ b: box 0..5, d: due ms, s: seen, c: correct, w: wrong, ms: last response ms, u: updatedAt }`.
Intervals (days) by box: `[0, 1, 3, 7, 14, 30]`. `record(rec, correct, ms, now)` → new rec:
correct ⇒ `b = min(5, b+1)`, wrong ⇒ `b = 1`; `d = now + interval[b]`. Only the FIRST answer
to a presented question is recorded. `isDue(rec, now)`, `isNew(rec)` (`!rec || rec.s === 0`).

### 2.2 Progress / unlock rules (`js/engine/progress.js`)
Learner state (from storage): `{ v: 2, facts: {}, stations: { [sid]: { g: [bool,bool,bool], p: {1:n,2:n,3:n}, u } }, events: [], chests: [], records: {}, settings: { daily: 3 }, playerAt: null }`.
```js
regionStatus(state, content, regionId, profileGrade) -> { open, gems, gemTotal, gateNeed, gateOpen }
stationStatus(state, content, sid, profileGrade) -> { open, gems: [b,b,b], levelOpen: [b,b,b], partial: {1,2,3}, dueCount }
chestStatus(state, content, regionId) -> [{ ...chest, earned: bool, claimed: bool }]
dueFacts(state, content, now) -> factId[]   // seen facts with due <= now
suggestDaily(state, content, profileGrade, now) -> [{ sid, level, kind: 'gem'|'refresh' }] (length = settings.daily)
todayDone(state, now) -> number             // missions finished (completed or capped) today, local day
weekDays(state, now) -> number              // distinct local days this ISO week with ≥1 finished mission
completeMission(state, { sid, level, kind, completed, correctSoFar, now, id }) -> state'  // gems, partial, events
```
Rules:
- Region open: first region of a subject always; region of grade ≤ profileGrade open (start point
  by grade, and their gates count as open); otherwise open iff previous region's gate is open.
- Gate open iff gems in region ≥ `gate.need` OR region.grade < profileGrade.
- Station open iff region open AND (first in branch OR previous station in branch has ≥1 gem).
  Guard station open iff region open.
- Levels: level 1 open when station open; level k+1 open when level k gem earned.
- Gems are monotonic (never removed). Chest earned when region gems ≥ `at`.
- `suggestDaily`: 1) a refresh mission if ≥ 5 due facts; 2) "continue": the open station with
  gems where the next level is open and not done, most recently played first; 3) "new": the next
  open station without gems in the current region (lowest open region with unearned gems),
  branch-round-robin; fill remaining slots with more of 2/3; never the same (sid, level) twice.
- Mission ids are random; events: `{ id, t, type: 'mission', sid, level, kind, completed, n }`.

### 2.3 Mission source (`js/engine/mission.js`) — the object games consume
```js
createMission({ content, state, sid, level, kind: 'gem'|'refresh'|'record', now, rng = Math.random }) -> Mission
Mission = {
  title, prompt,                 // station title, default prompt
  level, kind,
  goal,                          // first-try-correct answers needed: L1 10, L2 15, L3 15, refresh 10, record 20
  input: 'choice'|'type',        // L3 + numeric answerType => 'type'
  hints: boolean,                // L1 only
  speed: 'calm'|'normal'|'fast', // L1 calm, L2 normal, L3 fast
  next(): Question,
  answer(question, given: string, ms: number): { correct, correctAnswer, explain },
  progress(): { correct, goal, asked, wrong },
  isDone(): boolean,             // correct >= goal
  isCapped(): boolean,           // asked >= 2 * goal && !isDone()
  stateDelta(): { facts: {...updated fact records} }   // caller merges into state
}
Question = { id, factId, prompt, q, a, options: string[], answerType, explain, hint, visual, isNew, long }
```
- Resumes partial progress: `correct` starts at `state.stations[sid].p[level] || 0` (gem kinds).
- `options`: 4 for choice (3 if fewer available), always contains `a`, unique, shuffled; for
  fixed-choice items use `choices`. Distractors: item distractors first, then numeric near-misses
  (reuse `numericDistractors` logic from old `js/questions.js`, moved into `js/engine/answer.js`).
- `answer()` checks via `answer.js` (`normalize`: trim, "." → ",", "−"/"-" equivalent, strip
  spaces, fractions compared exactly as written in lowest terms unless item says otherwise).
  First answer to a question counts (Leitner + goal); later answers to the same question just
  return the result. `correct` (goal counter) increments only on first-try correct.
- Selection per `next()` (station facts F, ordered):
  - pool "learn": in L1, the seen-but-weak facts (b<2) plus new facts in order, max 4 active weak
    facts at once (5 if recent accuracy > 0.9, frozen if < 0.7); in L2/L3 all of F weighted by
    `6 - b` (+3 if due); `kind:'mix'/'guard'` = union of from-stations' facts.
  - ~20 % "review": due facts from anywhere (fallback: learn pool); ~10 % "easy": b ≥ 3 facts
    (fallback: learn pool). If recent accuracy (last 10 first answers) < 0.7 raise review+easy
    to 40 % and only use already-seen facts.
  - A wrongly answered fact is re-asked after 2–4 other questions. Never the same factId twice
    in a row. Refresh missions: only due facts (then weakest seen facts as fallback).
- Pure: all randomness from `rng`.

### 2.4 Answer helpers (`js/engine/answer.js`)
`normalize(s)`, `isCorrect(item, given)`, `numericDistractors(answer, count, extra)`,
`buildOptions(item, n, rng)`.

## 3. Games – contract v2

```js
export const meta = { id, name, emoji, description, inputs: ['choice'] | ['type'] | ['choice','type'], long: bool }
export function start(canvas, { mission, sound, mode: 'mission'|'record', onEnd }) -> { stop(), pause(), resume() }
// onEnd(result) exactly once:
// result = { completed: bool (mission.isDone()), capped: bool, correct, wrong, asked, score, bestCombo, ms }
```
- `mode: 'mission'`: NO hearts, NO game over. Ends when `mission.isDone()` or `mission.isCapped()`
  (show friendly banner "Bra jobba! Vi tar resten neste gang 💪" when capped, "Oppdrag klart! 💎"
  when done). HUD shows progress `correct/goal` as a bar with a gem icon, score + combo stay.
- `mode: 'record'` (replaying an earned level): existing 3-heart behaviour, ends at 0 hearts or
  when `mission.isDone()`; score counts for records.
- Wrong answer: always show the correct answer + `explain` (as today), never shaming. Sound
  `bad` is soft. Speed comes from `mission.speed` (calm/normal/fast).
- Each answer → `mission.answer(q, given, ms)`.
- Everything else from ARCHITECTURE §3 holds (sizing, listeners cleaned in stop(), keyboard,
  top-right 120×64 kept free, phone landscape).

Which game runs (decided by app):
- L1 → `calm` (choice, hints + visual).
- L2 → child picks `whack` or `balloons` (choice); if station `long` → `calm` (choice, no hints).
- L3 → if answerType numeric and not long → `rocket` (typed); if `choice` → whack/balloons with
  speed fast; if long → `calm` with `input: 'type'`.
- refresh → `calm` if any long fact else child's pick of whack/balloons.
- record → same game as that level.

### 3.1 `calm.js` – "Rolig modus" 🧘
One question at a time, big text, big buttons (choice) or keypad (type), no timer, no lives.
Hint button "💡 Hjelp" (when `mission.hints`) shows `hint` text and `visual` drawn by
`visuals.js`. Auto-shows visual for new facts (`isNew`). After answering: green check / gentle
red + correct answer + explain + visual, "Neste ➜" button (auto-advance after 1.2 s when correct).
Progress bar with gem. Supports `long` text (wraps, up to ~3 lines) for word problems.

### 3.2 `rocket.js` – "Skriv-svaret" 🚀
A rocket flies up through space; each correct typed answer boosts it (altitude + stars), a wrong
answer shows the correct answer and a small wobble (no damage). Speed affects a gentle "fuel"
gauge only for score bonus (no fail state in mission mode). On-canvas keypad (`keypad.js`): digits
0–9, backspace, OK; adds "," for decimal and "/" for fraction answers; physical keyboard works too.

### 3.3 `keypad.js`, `visuals.js`
`createKeypad(stage, { keys, onKey })` → `{ layout(rect), draw(ctx), hit(p) }`;
`drawVisual(ctx, visual, rect)` for every Visual type in §1.3 (must fit any rect, readable).

## 4. Map (`js/map/`)

- Vertical world, bottom = start. Each region is a horizontal band ~ (stations/branch + 2) rows
  high, background color/decor by `landscape` (eng, skog, fjell, grotte, vulkan, is, rom …;
  unknown → default). Region hub at bottom centre; branches fan out as winding paths upwards;
  the guard sits above them, the gate on top leads to the next region's hub.
- `layout.js`: `layoutMap(content) -> { width, height, regions: [{ id, y0, y1, landscape }],
  nodes: [{ id, kind: 'hub'|'station'|'guard'|'gate'|'chest', x, y, regionId, branchId }],
  edges: [[fromId, toId]] }` deterministic, no overlaps (min distance ≥ 90 world px).
- `render.js`: draws background bands, decorations (emoji), paths (dotted when locked), station
  discs with emoji + 3 gem slots (filled gem = subject gemEmoji/color), lock 🔒 for closed,
  fog over regions that are not open (but chests/gate visible as glowing silhouettes "dit vil
  jeg!"), gate with "7 / 40 🔷", chests (closed/glowing/open), the player avatar standing at
  `state.playerAt` (or hub), pulsing ring on today's suggested stations, 🌀 markers on stations
  with due facts.
- `mapView.js`: `createMapView(container, { content, getState, getProfile, onStartMission,
  onOpenChest }) -> { refresh(), focus(id, animate), destroy() }`. Canvas fills container; drag
  to pan (pointer events), pinch + wheel + on-screen +/- to zoom (clamped), tap = select. Tapping
  a station opens a DOM bottom sheet (inside container): title, emoji, three level cards
  💎 Utforsk / 💎💎 Øv / 💎💎💎 Mester with state (done ✓ / open / 🔒), partial progress
  ("7/15"), record best score, and for L2 a game choice (🔨 / 🎈). Tapping a locked station shows
  a friendly "Ta en 💎 på forrige stasjon først". Gate tap shows need/have. Chest earned → tap →
  `onOpenChest(chest)`. Initial focus = player avatar.

## 5. Storage v2 (`js/storage.js`)

localStorage, prefix `skolespill2.` (old `skolespill.` keys are read once for migration, then
left alone). In-memory fallback as today.
- `profiles` → `[{ id: uuid, name, avatar, grade, createdAt, local: true }]`
- `currentProfile` → id
- `state.<id>` → learner state (§2.2) `{ v: 2, ... }`
- `muted`, `pwaHintDismissed`
API: `getProfiles, saveProfile, deleteProfile, getCurrentProfile, setCurrentProfile,
loadState(pid), saveState(pid, state), exportProfile(pid) -> json string,
importProfile(json) -> pid (merges if same id), mergeStates(a, b), isMuted, setMuted,
requestPersist()`.
Migration: old profiles (name, avatar, grade) → new uuid profiles, progress dropped.
`mergeStates`: gems OR-ed, partial = max, facts newest `u` wins, events union by id, chests
union, records max, settings from newer, playerAt from newer. Must be commutative + idempotent
(tested). Prune events older than 400 days.

## 6. App shell (`index.html`, `js/app.js`, `css/style.css`)

Screens: `profiles` (Hvem spiller? – create: name, avatar, grade; badge "📱 bare på denne
enheten"), `map` (home; top bar: profile avatar+name, daily lights "Dagens oppdrag ●●○",
"🗓️ 3 dager denne uka", ⚙️ settings, mute), `play` (canvas + pause/quit as today), `result`
(gem fly-in when a level was completed, partial message when capped, daily lights, "Dagens mål
nådd! ✅" celebration when the last daily mission finishes, buttons "🗺️ Kartet" / "▶ Neste
oppdrag"), `settings` behind adult lock (hold button 2 s + answer "12 · 13"): daily missions
1–5, grade 1–7, "Vanskelige nå" list (facts b≤1 & seen), export/import file, delete profile.
Daily suggestion chips on the map screen (tap = start that mission). PWA hint card on iOS Safari
when not standalone ("Legg Skolespill på Hjem-skjermen så forsvinner ikke kartet ditt"),
dismissible; `navigator.storage.persist()` on first profile creation. Records: best score per
`sid:level:gameId`. Free play outside missions = replaying earned levels (record mode).
Test hook: when URL has `?test=1`, `window.__skolespill = { mission, answerCurrent(correct:boolean) }`
lets the e2e test answer the current question in any game.

## 7. Service worker
Precache shell + all JS + `content/**` (explicit list). Bump `CACHE_VERSION`. Remove the sets
cache logic (keep deleting the old `skolespill-sets` cache on activate).

## 8. Tests
- `node --test tests/` must pass: content validation (all regions), generators (answers correct
  — recompute independently, distractors ≠ answer, ids unique per gen, ≥4 facts, lengths),
  leitner, progress rules, mission (goal counting, first-try rule, resume, cap, options, adaptivity
  statistics with seeded rng), answer normalisation, storage merge (commutative/idempotent, using
  a fake localStorage), layout (no overlaps, all stations placed).
- `python3 tests/e2e/smoke.py` (playwright, `executable_path='/usr/bin/google-chrome'` if bundled
  chromium missing): serves repo, creates profile, sees map, opens a station, plays an L1 mission
  to completion via the test hook, sees gem on map, plays L2 in whack and balloons, L3 rocket,
  checks no console errors, at 1024×768 and 568×320.

## 9. Work split (agents, file ownership)

| Agent | Model | Owns |
|---|---|---|
| A engine+storage | Sonnet | `js/engine/*`, `js/storage.js`, `tests/engine*.test.mjs`, `tests/storage.test.mjs`, `tests/helpers/*` |
| B content (3.–5.) | Sonnet | `js/content/*`, `content/**`, `tests/content*.test.mjs`, `tests/generators.test.mjs` |
| C map | Sonnet | `js/map/*`, `tests/layout.test.mjs`, `docs/test-map.html` |
| D1 arcade games v2 | Sonnet | `js/games/kit.js`, `js/games/whack.js`, `js/games/balloons.js` |
| D2 new games | Sonnet | `js/games/calm.js`, `js/games/rocket.js`, `js/games/keypad.js`, `js/games/visuals.js`, `docs/test-game.html` |
| E integration | Sonnet | `index.html`, `css/style.css`, `js/app.js`, `js/games/index.js`, `sw.js`, `manifest.webmanifest`, `tests/e2e/*`, README/ARCHITECTURE/CLAUDE.md updates, deleting `js/offline.js`/`js/questions.js` |
| B2 content (1.–2., 6.–7.) | Sonnet | `content/matte/trinn-{1,2,6,7}.json`, additions to generators (coordinate: append-only) |
| Review/integration/push | Opus | everything, final say |

Agents A–D2 run in parallel against this spec; E runs after them. Agents never edit files they
don't own; if they need something from another module they write it in their final report.
