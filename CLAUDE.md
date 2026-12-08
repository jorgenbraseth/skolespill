# Skolespill – CLAUDE.md

Arcade of learning games for primary school kids (1.–7. trinn), hosted at
**https://jorgenbraseth.github.io/skolespill/** (GitHub Pages from `main`; later to move to
`skolespill.braseth.family` by re-adding `CNAME` + Cloudflare DNS, see README). **All paths must stay
relative** so the same files work at a root and a sub-path (no `/foo` URLs; JS uses
`new URL(..., import.meta.url)`, `sw.js` uses `self.registration.scope`). 100 % static, offline-capable PWA.

## Working rules (from Jørgen – always follow)

- **Plan with Opus, implement with subagents.** When asked to do something in this
  repo, do the first planning yourself on Opus (architecture, interfaces, file
  ownership, acceptance criteria), write it to `docs/` when it's non-trivial, then
  spawn subagents with suitable model(s) to implement. Typical split: Sonnet for
  feature implementation, Haiku for mechanical work (content/data files, renames).
  Give each subagent clear file ownership so parallel agents don't collide, and
  review/test their output before reporting back.
- One game at a time. A new game must work with *every* problem set (games and
  content are decoupled).

## Product principles (from Jørgen)

- **All user-facing language is Norwegian (bokmål)**, except the English content
  inside English lessons.
- **Lean into gamification**: scores, stars, records, achievements, streaks and other
  positive reinforcement that motivates kids to keep playing. Feedback is encouraging,
  never shaming; mistakes show the correct answer so they become learning moments.
- **Absolutely no monetization or ads** – no purchases, no ad SDKs, no tracking or
  third-party analytics.

## UI principles (from Jørgen)

- **Tablet is the main surface** (iPad portrait + landscape, touch), and desktop
  (mouse/keyboard) should also work well.
- **All games and all UI must work on a phone in landscape** (down to ~568×320 css px,
  e.g. iPhone SE). Design every game and screen for that short viewport: compact top
  bar, no essential content below the fold, readable labels, thumb-reachable controls,
  safe-area insets respected. Phone portrait is nice-to-have; where a game is cramped in
  portrait, show a friendly "Snu telefonen 🔄" hint rather than a broken layout.
- **Simple enough for 6–7-year-olds**: few choices per screen, big tap targets,
  icons/emoji alongside short words (assume weak reading skills), one obvious next
  action, no hidden gestures, no text-heavy instructions. Show controls visually
  (e.g. animated hand "dra for å flytte – trykk for å skyte") at game start.

## Tech

- Plain JavaScript ES modules, **no build step, no dependencies**. GitHub Pages
  serves the repo root as-is (`.nojekyll` disables Jekyll). Don't introduce npm packages or bundlers without asking.
- UI text in **Norwegian bokmål** (kids are the users); code, comments and docs in English.
- Must work with touch (iPad/phone portrait + landscape) and keyboard.
- No external fonts/CDNs – everything must work offline.

## Layout

See `docs/ARCHITECTURE.md` for interfaces (problem-set format, question source,
game module contract, storage keys, service worker).

## Local dev

```
python3 -m http.server 8000   # then open http://localhost:8000
```
Bump `CACHE_VERSION` in `sw.js` whenever shell files change.
