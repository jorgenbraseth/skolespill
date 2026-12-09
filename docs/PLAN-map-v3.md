# Map v3 – a big landscape with gates along the way

*December 2026. Request from Jørgen (verbatim intent): the map should be much bigger and more
zoomed in; it should not look like a board-game board but like a landscape you move around in;
gates should not only lead to the next trinn but also appear along the way; and there should be
about three times as many nodes per trinn.*

## Decisions

1. **Legs (etapper) with gates along the way.** Each region (= one trinn) is split into **3 legs**.
   Every leg ends with a gate. Legs 1 and 2 end with a *leg gate*; leg 3 ends with the guard
   (Portvokteren) and the *region gate* (the existing `region.gate`, to the next trinn).
2. **3× nodes.** Each trinn goes from ~25 to **~70–80 stations** (≈ 24–26 per leg), so ~225 gems per
   trinn. The extra stations are *real, finer-grained skills* (e.g. one station per times table and
   then "7-gangen 1–5" / "7-gangen 6–10" / "7-gangen hopp", smaller number ranges, one strategy per
   station), more mix stations (≈ every 4th station) and a few "challenge" stations at the end of a
   branch. Missions stay the same size (~3–4 min).
3. **Gate rule.** A leg gate needs ≈ 60 % of the gems available in *that leg* (3 per station, guard
   included in leg 3). A leg's stations open only when the previous leg's gate is open (or the
   region is below the child's grade, as today: everything below the child's trinn is open).
4. **Landscape, not a board.** One continuous world without rectangular bands: terrain colours blend
   softly between landscapes, the route winds left and right (the world is wider than the screen,
   so the child pans sideways as well as up), trails are dirt roads, and the scenery has real
   features (forests as clusters, lakes, rivers, hills/mountains, cliffs). Each gate sits where the
   landscape forces you through it: a bridge over a river, a gap in a cliff/wall, a gate in a hedge
   that spans the whole valley.
5. **Bigger and more zoomed in.** Stations sit ~180–220 world units apart (was 120). The default
   camera shows only the nearby part of the trail (about 6–10 stations on a tablet), centred on
   the player. Zooming out is allowed but capped so that at most about one leg fits on screen —
   the map should feel like a place to explore, not an overview board.

## Data format (content/matte/trinn-N.json)

```jsonc
{
  "id": "matte-3", "subject": "matte", "grade": 3, "title": "Fjellriket", "landscape": "fjell",
  "aims": [ ... ],
  "legs": [
    {
      "id": "matte-3-e1",                 // leg id
      "title": "Ved foten av fjellet",    // shown on the leg gate sheet
      "landscape": "eng",                 // optional per-leg landscape (blends inside the region)
      "branches": [ { "id": "...", "title": "...", "emoji": "...", "stations": [ ... ] } ],
      "gate": { "id": "matte-3-e1-port", "title": "Steinbrua", "need": 45, "style": "bridge" }
    },
    { "id": "matte-3-e2", ..., "gate": { ..., "style": "cliff" } },
    { "id": "matte-3-e3", ..., "branches": [ ... ] }          // leg 3: NO gate field
  ],
  "guard": { "id": "matte-3-vokter", ... },                   // as today, belongs to the last leg
  "gate":  { "id": "matte-3-port", "title": "Fjellporten", "need": 45, "style": "castle" }, // last leg's gate
  "chests": [ { "id": "matte-3-kiste-1", "at": 10, "reward": "🦜", "name": "Papegøye" }, ... ]
}
```

- Station objects are unchanged (`kind: skill|mix`, `gen`, `from`, `aim`, …). A mix station's
  `from` may reference skill stations from **earlier legs of the same region** too.
- **Keep existing station ids** wherever the old station still exists (children's gems are stored
  by station id). New ids follow `matte-N-<branch>-<name>`.
- `gate.need` of the last leg counts gems in leg 3 (incl. guard). `chests[].at` keeps counting gems
  in the **whole region**; use ~9 chests per region (≈ 3 per leg).
- `gate.style`: `bridge` | `cliff` | `hedge` | `castle` | `ice` | `portal` (renderer picks visuals;
  unknown → generic gate).
- Back-compat: a region without `legs` is treated as one leg made of `branches`.

## Engine interface (owned by the engine agent)

`buildContent` (loader.js) normalises every region to have `legs` and also sets the flattened
`region.branches` (each branch gets `leg: <legIndex>`, `legId`) so old call-sites keep working.
StationInfo gets `legId` and `legIndex`. Region-level `gate` stays.

progress.js:

- `legStatus(state, content, legId, profileGrade) -> { open, gems, gemTotal, gateNeed, gateOpen, last }`
  (`last` = true for the region's last leg, whose gate is `region.gate`).
- `regionStatus(...)` unchanged in shape; `gateOpen` = last leg's gate open; `gems/gemTotal` = whole region.
- A station is open iff its region is open, its leg is open, and (first in branch or predecessor has
  a gem). Guard opens when leg 3 is open. Leg k>0 is open iff leg k-1's gate is open, or the region's
  grade is below the profile grade.
- Mission "new" frontier must respect leg openness (it already goes through stationStatus).

## Layout/render interface (owned by the map agent)

`layoutMap(content)` keeps its return shape and adds `legs: [{ id, regionId, index, x0,x1,y0,y1, landscape }]`.
Node kinds: `hub`, `station`, `guard`, `gate` (now one per leg; node has `legId`, `gateStyle`,
`last`), `chest`. View state gets `vs.legs: {legId: legStatus}`; gate nodes read their status from
`vs.legs[n.legId]`. The bottom sheet for a leg gate says how many gems are needed in this leg.

## Ownership

| Agent | Files |
|---|---|
| Engine | `js/content/loader.js`, `js/engine/progress.js`, `js/engine/mission.js`, `tests/engine-*.test.mjs`, `tests/content.test.mjs`, `tests/helpers/*` |
| Map | `js/map/*`, `tests/layout.test.mjs`, `docs/test-map.html` |
| Content (one per trinn group) | `content/matte/trinn-N.json` only |
| Lead (Opus) | this doc, `sw.js`, `docs/ARCHITECTURE.md`, `docs/OPEN-QUESTIONS.md`, integration, review, push |
