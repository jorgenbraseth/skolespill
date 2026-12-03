# Plan: "Finn tallet" target mode for tap games

Idea from Jørgen: instead of a new question for every hit, show ONE target answer
(e.g. **12**) and let the moles/balloons carry *different puzzles* (`3 · 4`, `7 + 5`,
`2 · 6`, `9 + 4` …). Kids hit every one whose answer is the target. The screen can be
busy (many moles up, many balloons in the sky) and the task stays stable, so kids can
focus on calculating instead of re-reading.

## Scope (v1)

- Applies to **Slå-en-fakta** and **Ballong-pop** when the chosen set is a **math
  generator set** (`set.generator`). Item sets (norsk/engelsk/samfunnsfag) keep the
  current one-question-at-a-time mode for now.
- Svar-Invaders is unchanged.

## Round rules

- A round = **10 correct hits** (`targetRound`, default 10).
- The target changes after **5 correct hits** (so normally 2 targets per round) – only
  then; the source reshuffles its correct deck, so repeated puzzles are fine. A target
  change gets a big friendly banner: "Nytt tall: 24!".
- Mix: ~40 % of spawned puzzles are correct (equal the target), the rest are near-misses
  (answer = target ±1, ±2, a neighbouring table fact, …). Never two identical puzzles on
  screen at once.
- **Correct hit** → points (× combo), counts toward the 10.
- **Wrong hit** → lose a heart (3 hearts), combo resets, show briefly why:
  "7 + 6 = 13" in red near the hit, so it becomes a learning moment.
- **Correct puzzle escapes** (mole ducks / balloon leaves the top) → no heart lost, but
  the combo resets and a small "Den var riktig: 3 · 4 = 12" hint shows. Count as `missed`.
- Level/speed ramps with hits (e.g. every 3 correct hits), not per question.

## HUD

Big target in the HUD centre: prompt "Finn alle som blir" (small) + the number (huge,
e.g. in a glowing circle). Progress shows hits: "4/10" with little filled dots. Hearts,
score, combo as now.

## Interfaces

`js/questions.js` – new export:

```js
export function createTargetSource(set, { correctRatio = 0.4 } = {})
// only for generator sets; returns null for item sets
// {
//   kind: 'target',
//   prompt: 'Finn alle som blir',
//   newTarget(): { target: string },          // picks a target with >= 3 distinct puzzles
//   next(): { label: string,                   // e.g. "3 · 4"
//             value: string,                   // its answer, e.g. "12"
//             correct: boolean,                // value === current target
//             explain: string },               // "3 · 4 = 12"
//   remainingDistinct(): number,               // distinct correct puzzles not yet shown for this target
//   setActive(labels: string[]): void          // labels currently on screen, to avoid duplicates
// }
```
Implemented notes: multiplication puzzles include the commuted form (6·4 and 4·6);
targets need ≥ 3 non-trivial puzzles, but sets with fewer than 6 such targets also allow
2-puzzle targets (so gange-6-9 covers e.g. 56 = 7·8 = 8·7).

Targets must be chosen so the generator's ranges actually produce ≥ 3 distinct correct
puzzles (e.g. for `multiply a[6,9] b[1,10]`: 24 → 6·4, 8·3, 4·6? only if a/b ranges allow;
commuted forms count as distinct puzzles only when both are within range). Implement by
enumerating all puzzles of the generator's ranges (they are small: ≤ ~2 500) and grouping
by answer.

Game options (contract §3 addition): `start(canvas, { source, targetSource, sound,
roundLength, targetRound = 10, onEnd })`. If `targetSource` is non-null the game runs in
target mode, otherwise classic mode. The app (`js/app.js`) creates
`targetSource = createTargetSource(set)` and passes both; games that don't support it
(invaders) ignore it.

Result in target mode: `questions = targetRound`, `correct = correct hits`,
`wrong = wrong hits`, `missed = escaped correct puzzles`,
`firstTry = max(0, correct − wrong)`, `completed = targetRound hits with hearts left`,
plus `bestCombo`. (So the existing star formula keeps working.)

## Work split

1. questions.js `createTargetSource` + app.js wiring + ARCHITECTURE.md update (Sonnet).
2. In parallel after (1): whack.js target mode (Sonnet) and balloons.js target mode
   (Sonnet). Shared HUD bits (target circle, hit dots) go into kit.js as new exports by
   the whack agent; the balloons agent waits for / reuses them or draws its own if not
   there yet – coordinate via additive exports only.
