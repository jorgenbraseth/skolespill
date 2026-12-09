// Map layout (v3): content -> world coordinates. Pure and deterministic (no DOM, no Math.random).
//
// World: x grows right, y grows DOWN (canvas coordinates). The start is at the BOTTOM, so the adventure
// climbs upwards. Each subject is one "trunk" (column) TRUNK_W world units wide; all trunks share the same
// bottom line (the shared start). A second subject becomes a second column to the right of the first (world
// width grows by TRUNK_W) and a shared 'start' hub (id 'start') with edges to every column's first hub is
// added as soon as there is more than one column. Coordinates of column 0 never change when columns are added.
//
// One continuous landscape per column. Every region (= one trinn) is split into LEGS (etapper), stacked upwards.
// A leg starts at its entry node (the region hub for leg 0, otherwise the previous leg's gate), fans out into one
// winding trail per branch and rejoins at the leg's gate. The last leg of a region rejoins at the guard first
// and then continues to the region gate. The route's centre line meanders left and right across the wide
// column, so the world is wider than a screen and the child pans sideways too.
//
// Content: a region either has `legs: [{ id, title, landscape, branches, gate? }]` (the last leg uses
// region.gate) or the old shape (`branches` only = one leg with region.gate).
//
// layoutMap(content) -> { width, height, columns, regions, legs, nodes, edges, trails, nodeById }
//   regions: [{ id, subject, column, index, x0, x1, y0 (top = region gate), y1 (bottom), landscape, title }]
//   legs:    [{ id, regionId, index, last, x0, x1, y0 (top = its gate), y1 (bottom), landscape, title,
//               gateId, entryId, column }]
//   nodes:   [{ id, kind: 'hub'|'station'|'guard'|'gate'|'chest', x, y, regionId, branchId, legId, subject, column,
//               title, emoji, index }]  gate nodes also have gateStyle and last (true = region gate)
//   edges:   [[fromId, toId]]   (chests have no edges)
//   trails:  [{ a, b, legId, pts: [[x, y], ...] }]   smooth polyline for edges[i] (same order as edges)
//
// makeTrailIndex(layout) -> { dist(x, y, max) }  distance from a point to the nearest trail (<= max, else max).

export const TRUNK_W = 2600;      // width of one subject column
export const MIN_DIST = 140;      // guaranteed minimum distance between any two nodes
export const SPACING = 200;       // typical distance between stations along a trail
export const TOP_PAD = 1500;      // room above the last region for the "Kommer snart" fog
export const SIDE_MARGIN = 110;   // nodes stay this far from the column edge
export const GATE_STYLES = ['bridge', 'cliff', 'hedge', 'castle', 'ice', 'portal'];

const TAU = Math.PI * 2;
const STEP_Y = 135;               // vertical progress per station on the longest branch
const CLEAR_GATE = 260;           // stations keep this arc distance from a gate (below it)
const CLEAR_AFTER = 230;          // ... and above it (first stations of the next leg)
const CLEAR_OTHER = 190;          // hub / guard
const RAMP = 430;                 // length over which branches fan out / rejoin
const WOB = 80;                   // sideways wobble of each trail
const HUB_GAP = 330;              // region gate -> next hub
const HUB_BASE = 240;             // world bottom -> first hub
const GUARD_GATE = 300;           // guard -> region gate
const CHEST_CLEAR = 160;          // chests keep this far from every trail

const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
function hash32(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function subjectOrder(content) {
  const order = [];
  const declared = content.index && content.index.subjects ? Object.keys(content.index.subjects) : [];
  const used = new Set((content.regions || []).map((r) => r.subject));
  for (const s of declared) if (used.has(s)) order.push(s);
  for (const r of content.regions || []) if (!order.includes(r.subject)) order.push(r.subject);
  return order;
}

// Normalise a region to a list of legs (new `legs` format or old `branches` format).
export function regionLegs(region) {
  const src = Array.isArray(region.legs) && region.legs.length
    ? region.legs
    : [{ id: `${region.id}-e1`, title: region.title, landscape: region.landscape, branches: region.branches || [] }];
  return src.map((lg, i) => {
    const last = i === src.length - 1;
    const g = (last ? (region.gate || lg.gate) : lg.gate) || {};
    const fallbackId = last ? `${region.id}-port` : `${lg.id || `${region.id}-e${i + 1}`}-port`;
    return {
      id: lg.id || `${region.id}-e${i + 1}`, index: i, last, title: lg.title || '',
      landscape: lg.landscape || region.landscape || 'default',
      branches: (lg.branches || []).filter((b) => b && (b.stations || []).length),
      gate: { id: g.id || fallbackId, title: g.title || (last ? 'Porten' : 'Veiporten'), style: g.style || (last ? 'castle' : GATE_STYLES[i % 3]) },
    };
  });
}

// centre line of the route (u = height above the world bottom)
function centreX(center, col, u) {
  return center + 400 * Math.sin((u / 3900) * TAU + col * 1.3 + 0.5) + 120 * Math.sin((u / 1700) * TAU + 1.1 + col);
}

function catmull(p0, p1, p2, p3, n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    const t = i / n, t2 = t * t, t3 = t2 * t;
    out.push([
      0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
      0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
    ]);
  }
  return out;
}

export function layoutMap(content) {
  const subjects = subjectOrder(content);
  const ncols = Math.max(1, subjects.length);
  const width = ncols * TRUNK_W;
  const nodesU = [];   // nodes with u = height above the world bottom
  const edges = [];
  const trailsU = [];  // [{ a, b, legId, pts:[[x,u]] }] in u space, same order as edges
  const regionsU = [];
  const legsU = [];
  const nodeU = new Map();
  let maxU = 0;
  const addEdge = (a, b, legId, pts) => { edges.push([a, b]); trailsU.push({ a, b, legId, pts }); };

  subjects.forEach((subject, col) => {
    const cx0 = col * TRUNK_W;
    const center = cx0 + TRUNK_W / 2;
    const regions = (content.regions || []).filter((r) => r.subject === subject);
    const startLift = ncols > 1 ? 170 : 0;
    let prevGate = null;       // node of the previous region's gate
    let u0 = 0;

    regions.forEach((region, ri) => {
      const legs = regionLegs(region);
      const add = (n) => {
        const node = { regionId: region.id, branchId: null, legId: null, subject, column: col, title: '', emoji: '', index: 0, ...n };
        nodesU.push(node); nodeU.set(node.id, node); return node;
      };
      const clampX = (x) => Math.max(cx0 + SIDE_MARGIN, Math.min(cx0 + TRUNK_W - SIDE_MARGIN, x));

      const hubU = prevGate ? prevGate.u + HUB_GAP : HUB_BASE + startLift;
      const hub = add({ id: `${region.id}-hub`, kind: 'hub', x: clampX(centreX(center, col, hubU - startLift)), u: hubU, legId: legs[0].id,
                        title: region.title || region.id, emoji: ri === 0 ? '🏠' : '🏕️' });
      if (prevGate) addEdge(prevGate.id, hub.id, legs[0].id, null);

      let entry = hub;
      const regionLegBounds = [];
      legs.forEach((lg, li) => {
        const bs = lg.branches;
        const B = bs.length;
        const nmax = Math.max(1, ...bs.map((b) => b.stations.length));
        const bodyH = Math.max(900, (nmax - 1) * STEP_Y + 560);
        const entryU = entry.u;
        const topU = entryU + bodyH;
        const laneSp = B > 1 ? Math.min(340, 1000 / (B - 1)) : 0;
        const seedBase = hash32(lg.id);

        // exit node: guard (last leg) or the leg gate
        let exit;
        let guardNode = null;
        if (lg.last) {
          const guard = region.guard || { id: `${region.id}-vokter`, title: 'Portvokteren', emoji: '🐲' };
          guardNode = add({ id: guard.id, kind: 'guard', x: clampX(centreX(center, col, topU - startLift)), u: topU, legId: lg.id,
                            title: guard.title || 'Portvokteren', emoji: guard.emoji || '🐲' });
          exit = guardNode;
        }
        const gateU = lg.last ? topU + GUARD_GATE : topU;
        const gate = add({ id: lg.gate.id, kind: 'gate', x: clampX(centreX(center, col, gateU - startLift)), u: gateU, legId: lg.id,
                           title: lg.gate.title, emoji: '🚪', gateStyle: lg.gate.style, last: lg.last });
        if (!lg.last) exit = gate;

        const legPts = [];     // all trail points of this leg (for chest placement)
        const chains = [];     // [{ ids:[entry, ...stations, exit], branchId }]
        const stationNodes = [];

        bs.forEach((br, b) => {
          const lane = (b - (B - 1) / 2) * laneSp;
          const rand = rng(seedBase + b * 977);
          const ph = rand() * TAU, wl = 560 + rand() * 260;
          // dense centre polyline of this branch from entry to exit
          const dense = [];
          const SEG = 120;
          for (let k = 0; k <= SEG; k++) {
            const s = k / SEG, u = entryU + (exit.u - entryU) * s;
            const dEnd = Math.min(u - entryU, exit.u - u);
            const prof = smooth(dEnd / RAMP);
            const x = (k === 0 ? entry.x : k === SEG ? exit.x : centreX(center, col, u - startLift) + (lane + WOB * Math.sin(((u - startLift) / wl) * TAU + ph)) * prof);
            dense.push([clampX(x), u]);
          }
          let L = 0;
          const cum = [0];
          for (let k = 1; k < dense.length; k++) { L += Math.hypot(dense[k][0] - dense[k - 1][0], dense[k][1] - dense[k - 1][1]); cum.push(L); }
          const n = br.stations.length;
          const stagger = (((b * 0.37 + 0.13) % 1) - 0.5) * 0.5;   // -0.25..0.25 spacing units; staggers side-by-side branches
          const ids = [entry.id];
          const a0 = entry.kind === 'gate' ? CLEAR_AFTER : CLEAR_OTHER;
          const a1 = exit.kind === 'gate' ? CLEAR_GATE : CLEAR_OTHER;
          const Lu = Math.max(60, L - a0 - a1);
          br.stations.forEach((st, i) => {
            const frac = n > 1 ? Math.max(0, Math.min(1, (i + (i > 0 && i < n - 1 ? stagger : 0)) / (n - 1))) : 0.5;
            const target = a0 + Lu * frac;
            let k = 1;
            while (k < cum.length - 1 && cum[k] < target) k++;
            const f = (target - cum[k - 1]) / Math.max(1e-6, cum[k] - cum[k - 1]);
            const x = dense[k - 1][0] + (dense[k][0] - dense[k - 1][0]) * f;
            const u = dense[k - 1][1] + (dense[k][1] - dense[k - 1][1]) * f;
            const node = add({ id: st.id, kind: 'station', x, u, branchId: br.id, legId: lg.id, title: st.title || '', emoji: st.emoji || '', index: i });
            stationNodes.push(node);
            ids.push(st.id);
          });
          ids.push(exit.id);
          chains.push({ ids, branchId: br.id });
        });
        if (!chains.length) chains.push({ ids: [entry.id, exit.id], branchId: null });

        // push stations apart where two trails run close together (fixed nodes: hub, guard, gate, entry)
        relax(stationNodes, [...nodesU.filter((m) => m.kind !== 'station' && m.u > entryU - 400 && m.u < gateU + 400)]);

        // smooth trails through the final node positions (Catmull-Rom with straight phantom ends)
        for (const ch of chains) {
          const P = ch.ids.map((id) => { const m = nodeU.get(id); return [m.x, m.u]; });
          for (let i = 0; i < P.length - 1; i++) {
            const p0 = i > 0 ? P[i - 1] : [2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]];
            const p3 = i + 2 < P.length ? P[i + 2] : [2 * P[i + 1][0] - P[i][0], 2 * P[i + 1][1] - P[i][1]];
            const len = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]);
            const pts = [P[i], ...catmull(p0, P[i], P[i + 1], p3, Math.max(6, Math.round(len / 22)))];
            addEdge(ch.ids[i], ch.ids[i + 1], lg.id, pts);
            for (const q of pts) legPts.push(q);
          }
        }
        if (lg.last) {   // guard -> gate
          const a = guardNode, bnode = gate;
          const pts = [];
          for (let k = 0; k <= 8; k++) { const s = k / 8; pts.push([a.x + (bnode.x - a.x) * s + Math.sin(s * Math.PI) * 26, a.u + (bnode.u - a.u) * s]); }
          addEdge(a.id, bnode.id, lg.id, pts);
          for (const q of pts) legPts.push(q);
        }

        legsU.push({ id: lg.id, regionId: region.id, index: li, last: lg.last, column: col, x0: cx0, x1: cx0 + TRUNK_W, u0: li === 0 ? u0 : entryU, u1: gateU,
                     landscape: lg.landscape, title: lg.title, gateId: gate.id, entryId: entry.id, topU, legPts, lift: startLift, lowU: entryU, highU: topU });
        regionLegBounds.push(legsU[legsU.length - 1]);
        entry = gate;
      });

      // chests of this region: ~3 per leg, in nooks beside the trails
      const chests = region.chests || [];
      chests.forEach((ch, k) => {
        const li = Math.min(legs.length - 1, Math.floor((k * legs.length) / Math.max(1, chests.length)));
        const L = regionLegBounds[li];
        const inLeg = chests.map((_, j) => Math.min(legs.length - 1, Math.floor((j * legs.length) / chests.length))).filter((x) => x === li).length;
        const firstOfLeg = chests.findIndex((_, j) => Math.min(legs.length - 1, Math.floor((j * legs.length) / chests.length)) === li);
        const j = k - firstOfLeg;
        const frac = 0.16 + 0.68 * ((j + 0.5) / inLeg);
        const targetU = L.lowU + (L.highU - L.lowU) * frac;
        const side = (k + ri + col) % 2 === 0 ? -1 : 1;
        const p = findNook(L, targetU, side, cx0, center, nodesU);
        add2(nodesU, nodeU, { id: ch.id, kind: 'chest', x: p.x, u: p.u, regionId: region.id, branchId: null, legId: L.id, subject, column: col,
                              title: ch.name || '', emoji: ch.reward || '🎁', index: k });
      });

      const gateNode = nodeU.get(legs[legs.length - 1].gate.id);
      regionsU.push({ id: region.id, subject, column: col, index: ri, x0: cx0, x1: cx0 + TRUNK_W, u0, u1: gateNode.u,
                      landscape: region.landscape || legs[0].landscape || 'default', title: region.title || region.id });
      u0 = gateNode.u;
      prevGate = gateNode;
      maxU = Math.max(maxU, gateNode.u);
    });
  });

  if (ncols > 1) {
    add2(nodesU, nodeU, { id: 'start', kind: 'hub', x: width / 2, u: 80, regionId: null, branchId: null, legId: null,
                          subject: null, column: -1, title: 'Start', emoji: '🏁', index: 0 });
    for (const r of regionsU) if (r.index === 0) addEdge('start', `${r.id}-hub`, null, null);
  }

  const height = Math.ceil(maxU + TOP_PAD);
  const r1 = (v) => Math.round(v * 10) / 10;
  const nodes = nodesU.map(({ u, ...n }) => ({ ...n, x: r1(n.x), y: r1(height - u) }));
  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  // straight trails for edges without a computed polyline (gate -> hub, start -> hub)
  const trails = trailsU.map((t, i) => {
    let pts = t.pts;
    if (!pts) {
      const A = nodeById.get(t.a), B = nodeById.get(t.b);
      pts = [];
      for (let k = 0; k <= 8; k++) { const s = k / 8; pts.push([A.x + (B.x - A.x) * s + Math.sin(s * Math.PI) * 30, A.y + (B.y - A.y) * s]); }
      return { a: t.a, b: t.b, legId: t.legId, pts: pts.map(([x, y]) => [r1(x), r1(y)]) };
    }
    return { a: t.a, b: t.b, legId: t.legId, pts: pts.map(([x, u]) => [r1(x), r1(height - u)]) };
  });
  const regions = regionsU.map((r) => ({
    id: r.id, subject: r.subject, column: r.column, index: r.index, x0: r.x0, x1: r.x1,
    y0: height - r.u1, y1: height - r.u0, landscape: r.landscape, title: r.title,
  }));
  const legs = legsU.map((l) => ({
    id: l.id, regionId: l.regionId, index: l.index, last: l.last, column: l.column, x0: l.x0, x1: l.x1,
    y0: height - l.u1, y1: height - l.u0, landscape: l.landscape, title: l.title, gateId: l.gateId, entryId: l.entryId,
  }));
  return { width, height, columns: ncols, regions, legs, nodes, edges, trails, nodeById };
}

function add2(nodesU, nodeU, n) { nodesU.push(n); nodeU.set(n.id, n); }

// iterative separation: only stations move
function relax(movers, fixed) {
  const all = [...fixed, ...movers];
  const isMover = new Set(movers);
  for (let it = 0; it < 40; it++) {
    let moved = false;
    all.sort((a, b) => a.u - b.u);
    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length && all[j].u - all[i].u < MIN_DIST + 12; j++) {
        const a = all[i], b = all[j];
        const dx = b.x - a.x, du = b.u - a.u, d = Math.hypot(dx, du);
        if (d >= MIN_DIST + 6) continue;
        const ma = isMover.has(a), mb = isMover.has(b);
        if (!ma && !mb) continue;
        const need = MIN_DIST + 8 - d;
        let nx = dx, nu = du;
        if (d < 1e-3) { nx = 1; nu = 0; } else { nx /= d; nu /= d; }
        if (ma && mb) { a.x -= nx * need / 2; a.u -= nu * need / 2; b.x += nx * need / 2; b.u += nu * need / 2; }
        else if (ma) { a.x -= nx * need; a.u -= nu * need; } else { b.x += nx * need; b.u += nu * need; }
        moved = true;
      }
    }
    if (!moved) break;
  }
}

// chest in a nook: far from every trail of the leg and from other nodes, on the requested side if possible
function findNook(leg, targetU, side, cx0, center, nodesU) {
  const pts = leg.legPts;
  const near = nodesU.filter((m) => m.u > targetU - 700 && m.u < targetU + 700);
  const xs = [];
  for (let x = cx0 + SIDE_MARGIN + 30; x <= cx0 + TRUNK_W - SIDE_MARGIN - 30; x += 70) xs.push(x);
  let best = null, bestScore = -Infinity;
  for (let du = -260; du <= 260; du += 52) {
    const u = targetU + du;
    if (u < leg.lowU + 180 || u > leg.highU - 180) continue;
    const cxv = centreX(center, Math.round((center - TRUNK_W / 2) / TRUNK_W), u - leg.lift);
    for (const x of xs) {
      let dT = 400;
      for (const p of pts) { if (Math.abs(p[1] - u) > 400) continue; const d = Math.hypot(p[0] - x, p[1] - u); if (d < dT) dT = d; }
      let dN = 400;
      for (const m of near) { const d = Math.hypot(m.x - x, m.u - u); if (d < dN) dN = d; }
      if (dN < CHEST_CLEAR + 20) continue;
      const sideOk = (x - cxv) * side > 0 ? 0 : -140;
      const score = Math.min(dT, 260) - Math.abs(du) * 0.2 + sideOk - (dT < CHEST_CLEAR ? 1000 : 0);
      if (score > bestScore) { bestScore = score; best = { x, u }; }
    }
  }
  return best || { x: center + side * 600, u: targetU };
}

// Spatial index over the trail polylines (for scenery placement): dist(x, y, max) = distance to the nearest trail.
export function makeTrailIndex(layout, cell = 120) {
  const grid = new Map();
  const key = (cx, cy) => cx * 100003 + cy;
  for (const t of layout.trails) {
    for (let i = 0; i < t.pts.length - 1; i++) {
      const [x0, y0] = t.pts[i], [x1, y1] = t.pts[i + 1];
      const len = Math.hypot(x1 - x0, y1 - y0);
      const n = Math.max(1, Math.ceil(len / (cell / 2)));
      for (let k = 0; k <= n; k++) {
        const x = x0 + (x1 - x0) * k / n, y = y0 + (y1 - y0) * k / n;
        const kk = key(Math.floor(x / cell), Math.floor(y / cell));
        let arr = grid.get(kk); if (!arr) grid.set(kk, arr = []);
        arr.push(x, y);
      }
    }
  }
  return {
    dist(x, y, max = 300) {
      const r = Math.ceil(max / cell);
      const cx = Math.floor(x / cell), cy = Math.floor(y / cell);
      let best = max * max;
      for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) {
        const arr = grid.get(key(cx + i, cy + j));
        if (!arr) continue;
        for (let k = 0; k < arr.length; k += 2) { const dx = arr[k] - x, dy = arr[k + 1] - y, d = dx * dx + dy * dy; if (d < best) best = d; }
      }
      return Math.sqrt(best);
    },
  };
}
