# Plan: tap games – Slå-en-fakta & Ballong-pop

Two new games that follow the game module contract (ARCHITECTURE.md §3) and work with
every problem set. Both are "tap the right answer" games – the simplest possible controls,
aimed at the youngest players (6–7) but fun for older kids via speed, combos and streaks.

Build order: **(1) shared kit + Slå-en-fakta**, then **(2) Ballong-pop** on top of the kit.
`invaders.js` is NOT refactored onto the kit now (may happen later).

## 1. Shared kit – `js/games/kit.js`

Extract/re-implement the generic parts proven in `invaders.js` so new games stay small.
Pure helpers, no game rules. Proposed API (implementer may refine, but keep it documented
in a JSDoc header at the top of the file):

- `createStage(canvas, { onResize })` → `{ ctx, W, H, scale, compact, portraitCramped,
  safe:{l,r,t,b}, shellBtn:{w,h} (logical), toLogical(clientX, clientY), destroy() }`.
  Same sizing rules as invaders: logical W 800 (landscape), 640 (landscape css width < 700),
  480 (portrait); H = W·aspect clamped [320, 1100]; DPR-crisp; letterbox-free; `compact`
  when landscape and H < 470. Reads safe-area insets via a hidden probe element.
- `createLoop(update(dt), draw())` → `{ start(), stop(), pause(), resume(), paused }` with
  RAF, dt clamped to 0.05, auto-pause on `visibilitychange`.
- Drawing helpers: `fitFont`, `roundRect`, `drawAnswerLabel(ctx, stage, text, cx, cy,
  { maxW, color, state })` (white bold text on dark rounded box, never < 16 css px),
  `drawHud(ctx, stage, { prompt, question, lives, maxLives, score, progress, combo })`
  (top-left hearts/score/progress, centered prompt+question, top-right kept free for the
  shell's ⏸/✕ – `SHELL_BTN_W/H` in css px), `drawBanner(ctx, stage, text, color, t)`,
  `drawPauseOverlay`, `drawRotateHint` ("Snu telefonen 🔄" + "Spill likevel" button,
  returns the button rect).
- `drawTapIntro(ctx, stage, t, { goal, demo })` – generic how-to-play overlay: animated
  hand tapping a target with a ✓, the goal text (e.g. "Trykk på riktig svar!"), pulsing
  "▶ Trykk for å starte". Keyboard variant text "Klikk – eller trykk tallet" when
  `(pointer: coarse)` is false.
- Effects: `createParticles()` → `{ burst(x, y, color, n, opts), update(dt), draw(ctx) }`;
  `createPopups()` → floating "+120" / "Kombo ×3!" texts.
- Gamification: `createCombo()` → `{ hit() → multiplier, miss(), multiplier, streak, best }`
  (multiplier 1 → 2 at 3 in a row, 3 at 6, 4 at 10; drawn in the HUD with a little flame
  🔥 meter). `scoreFor({ base = 100, speedBonus 0..1, multiplier })`.
- `rand`, `clamp`, `shuffle`, `pick`.

Result object: same as the contract, plus optional `bestCombo` (app may ignore it for now).

## 2. Slå-en-fakta (whack-a-mole) – `js/games/whack.js`

meta: `{ id: 'whack', name: 'Slå-en-fakta', emoji: '🔨', description: 'Slå føflekken med riktig svar!' }`
(Norwegian: muldvarp = mole. Use "muldvarp" in UI text, e.g. intro "Slå muldvarpen med riktig svar!".)

- Board: holes in a grid sized to the screen – 3×3 normally, 4×2 on compact landscape
  phones, 3×4 in portrait. Holes are drawn mounds/dirt ellipses; moles are drawn with
  canvas shapes (cute: round body, eyes, nose, little teeth), each carrying the answer on a
  sign/badge so the label is big and readable.
- Per question: moles pop up at random free holes over time (1–3 up at once, more with
  level). Each mole shows one of the question's options. The correct answer must be up at
  least every ~2.5 s. Moles stay up for a "show time" (start ~2.6 s, −0.2 s per level,
  min 1.2 s; first 3 questions 30 % longer), then duck.
- Tap/click a mole: hammer animation (drawn mallet swinging at the tap point) + bonk.
  - Correct → stars/particles, "+points" popup, combo up, sound 'good'; brief green
    `explain` reveal (~1 s) then next question. Score = 100 + speed bonus (faster after the
    question starts = more, up to +100) × combo multiplier.
  - Wrong → mole says "Au!" with a dizzy face and ducks, sound 'bad', lose a heart, combo
    resets, question continues.
  - Tapping an empty hole: nothing (no penalty – kids will mis-tap).
- Missed: if the correct mole has popped up and ducked unhit 3 times → lose a heart,
  sound 'bad', reveal "Riktig svar: <explain>" (~2 s), count `missed`, next question.
- 3 hearts, roundLength questions (default 20), level up every 5 questions with banner
  "Nivå 2!" + sound 'levelup'. End: 'win' if completed, 'gameover' if out of hearts; end
  banner ~1.5 s then `onEnd(result)` exactly once.
- Keyboard: digit keys map to holes in numpad layout (7 8 9 / 4 5 6 / 1 2 3 for 3×3;
  sensible mapping for other grids), with small hole numbers drawn only once a key has
  been used. P/Esc pause.
- Intro overlay via kit (`drawTapIntro`): hand tapping a mole with the right answer.

## 3. Ballong-pop – `js/games/balloons.js`

meta: `{ id: 'balloons', name: 'Ballong-pop', emoji: '🎈', description: 'Stikk hull på ballongen med riktig svar!' }`

- Balloons rise from below the bottom edge with varied speeds (start slow: ~40–70
  logical px/s, + per level) and a gentle sinusoidal sway + level-based wind. Drawn with
  canvas: glossy coloured balloon, highlight, knot and wavy string; the answer is written
  big on the balloon (balloon size adapts to label, min 16 css px text).
- Per question: keep 3–5 balloons on screen (fewer on compact screens), each with one
  option; the correct answer must always be on screen or about to enter. Balloons don't
  overlap badly (spawn in lanes / spread x).
- Tap/click:
  - Correct → POP with confetti burst, "+points" popup, combo up, sound 'good'; the other
    balloons float away quickly; green reveal (~1 s); next question.
  - Wrong → balloon pops sadly (grey puff, "pfff"), lose a heart, combo reset, sound 'bad';
    a replacement wrong balloon may spawn later.
- Missed: correct balloon escapes off the top → lose a heart, show "Riktig svar:" reveal,
  next question.
- Same hearts / round / levels / end / onEnd rules as Slå-en-fakta. Level-ups add wind
  and speed; first 3 questions gentler.
- Keyboard: when a key is used, show number badges 1–5 on balloons (left→right); digit
  pops that balloon. P/Esc pause.
- Calm, friendly palette (sky gradient with soft clouds) – this is the gentlest game.

## 4. Shared acceptance criteria (both games)

- Implements the contract exactly; `stop()` removes all listeners/RAF/observers.
- Works with every set in `sets/` (numbers and words up to 12 chars).
- Tablet (1024×768, 768×1024), desktop (1280×800 keyboard+mouse) and phone landscape
  (568×320, 844×390) all good; phone portrait < 400 css px wide → rotate hint via kit.
- Top-right corner free for shell buttons; safe areas respected; labels ≥ 16 css px.
- Norwegian UI text, English code/comments; relative paths only; no dependencies.
- Registered in `js/games/index.js`; the matching "Kommer snart" placeholder removed from
  `js/app.js`; new files added to the `sw.js` precache list and `CACHE_VERSION` bumped.
- Verified with Playwright (no console errors, screenshots reviewed by the implementer).
