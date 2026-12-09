// Static landscape of the map: smooth ground colours, scenery (forests, lakes, mountains, ...) and the
// barrier at every gate (river / cliff / hedge / castle wall / ice wall / portal line). Pure drawing
// helpers + a lazily filled cache of pre-rendered terrain tiles (TILE x TILE world units).
//
// const terrain = createTerrain(layout);
// terrain.drawTiles(ctx, view, scale, dpr, budgetMs) -> { pending }   (ctx already has the world transform)
// terrain.groundAt(x, y) -> [r, g, b]

import { makeTrailIndex, TRUNK_W } from './layout.js';

const TILE = 512;
const TAU = Math.PI * 2;
const TIERS = [0.3, 0.55, 0.9, 1.3, 1.8];
const PIXEL_BUDGET = 22e6;   // total pixels in cached tiles (~88 MB)
const GAP_HALF = 100;        // half width of the opening in a barrier (the gate stands there)

// colour: a = dark / low noise, b = light / high noise
export const LAND = {
  eng:     { a: [104, 184, 84],  b: [160, 216, 104], dirt: '#dcbc80', trees: 'round', forest: 0.56, lakes: 2, big: ['hill', 3], animals: ['🐑', '🐇', '🦆', '🐄', '🦋'], flowers: true },
  skog:    { a: [44, 118, 70],   b: [84, 160, 92],   dirt: '#b99a62', trees: 'pine',  forest: 0.40, lakes: 1, big: ['hill', 2], animals: ['🦊', '🦌', '🐿️', '🦉', '🐗'], flowers: false },
  fjell:   { a: [122, 150, 112], b: [176, 190, 170], dirt: '#c2b9a8', trees: 'pine',  forest: 0.70, lakes: 1, big: ['mount', 5], animals: ['🐐', '🦅', '🐐'], flowers: false },
  grotte:  { a: [56, 44, 94],    b: [100, 78, 146],  dirt: '#9a86c0', trees: 'crystal', forest: 0.60, lakes: 2, big: ['stalag', 5], animals: ['🦇', '🕷️', '🦇'], flowers: false },
  vulkan:  { a: [92, 46, 38],    b: [150, 82, 54],   dirt: '#7a5040', trees: 'dead',  forest: 0.74, lakes: 2, big: ['volcano', 3], animals: ['🦎', '🔥'], flowers: false },
  is:      { a: [176, 216, 238], b: [230, 246, 254], dirt: '#f4fafd', trees: 'snowpine', forest: 0.52, lakes: 2, big: ['iceberg', 4], animals: ['🐧', '🦭', '🐧', '🦊'], flowers: false },
  rom:     { a: [28, 22, 82],    b: [68, 48, 142],   dirt: '#9088d0', trees: 'none',  forest: 2, lakes: 2, big: ['planet', 4], animals: ['👽', '🛸', '☄️'], flowers: false },
  default: { a: [100, 150, 200], b: [150, 196, 228], dirt: '#d6c08a', trees: 'round', forest: 0.7, lakes: 1, big: ['hill', 2], animals: ['🦋'], flowers: true },
};
const COMING = [58, 64, 120];
export const lscape = (k) => LAND[k] || LAND.default;

function hash32(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;
const mix = (c1, c2, t) => [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)];
const rgb = (c, f = 1, a = 1) => `rgba(${clamp(Math.round(c[0] * f), 0, 255)},${clamp(Math.round(c[1] * f), 0, 255)},${clamp(Math.round(c[2] * f), 0, 255)},${a})`;

function lat(a, b) { let n = (Math.imul(a, 374761393) + Math.imul(b, 668265263)) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = smooth(x - xi), fy = smooth(y - yi);
  return lerp(lerp(lat(xi, yi), lat(xi + 1, yi), fx), lerp(lat(xi, yi + 1), lat(xi + 1, yi + 1), fx), fy);
}
const fbm = (x, y) => vnoise(x / 900, y / 900) * 0.55 + vnoise(x / 300, y / 300) * 0.3 + vnoise(x / 100, y / 100) * 0.15;

function blob(ctx, cx, cy, rx, ry, seed, n = 16, jit = 0.16) {
  const r = rng(seed);
  const pts = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU, k = 1 + (r() - 0.5) * 2 * jit; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  ctx.beginPath();
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  ctx.moveTo(m0[0], m0[1]);
  for (let i = 0; i < n; i++) { const m = mid(pts[i], pts[(i + 1) % n]); ctx.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]); }
  ctx.closePath();
}
function shadow(ctx, x, y, rx, ry, a = 0.22) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill(); }

// ---------------------------------------------------------------------------------------------------------
export function createTerrain(layout) {
  const ncols = layout.columns;
  const trailIdx = makeTrailIndex(layout);
  const legById = new Map(layout.legs.map((l) => [l.id, l]));
  const colLegs = [];
  for (let c = 0; c < ncols; c++) colLegs.push(layout.legs.filter((l) => l.column === c).sort((a, b) => a.y0 - b.y0));   // top first
  const nodesByLeg = new Map();
  for (const n of layout.nodes) if (n.legId) (nodesByLeg.get(n.legId) || nodesByLeg.set(n.legId, []).get(n.legId)).push(n);

  const BW = 520;   // width of the colour blend across a leg boundary
  function colourOf(land, n) { const L = lscape(land); return mix(L.a, L.b, smooth((n - 0.28) * 2.6)); }
  function groundAt(x, y) {
    const col = clamp(Math.floor(x / TRUNK_W), 0, ncols - 1);
    const legs = colLegs[col];
    const n = fbm(x, y);
    if (!legs.length) return colourOf('default', n);
    const yp = y + (vnoise(x / 380, y / 380) - 0.5) * 380;
    let li = legs.findIndex((l) => yp >= l.y0 && yp < l.y1);
    if (li < 0) li = yp < legs[0].y0 ? -1 : legs.length - 1;
    if (li < 0) {   // above the last leg: "kommer snart"
      const d = legs[0].y0 - yp;
      return mix(colourOf(legs[0].landscape, n), COMING, smooth(0.5 + d / 500));
    }
    const L = legs[li];
    let c = colourOf(L.landscape, n);
    const dTop = yp - L.y0, dBot = L.y1 - yp;
    if (dTop < BW) {
      const above = legs[li - 1];
      const other = above ? colourOf(above.landscape, n) : COMING;
      c = mix(c, other, 0.5 * smooth(1 - dTop / BW));
    } else if (dBot < BW && legs[li + 1]) {
      c = mix(c, colourOf(legs[li + 1].landscape, n), 0.5 * smooth(1 - dBot / BW));
    }
    return c;
  }

  // ----- barrier line at the top of every leg (the gate sits in its opening) -----
  const barrierY = (leg, gate, x) => { const ph = hash32(leg.id) % 628 / 100; return gate.y + 26 * (Math.sin(x / 300 + ph) - Math.sin(gate.x / 300 + ph)); };

  // ----- scenery generation per leg (lazy) -----
  const legItems = new Map();
  const tileItems = new Map();
  const tkey = (tx, ty) => tx * 4096 + ty;
  function register(it) {
    const r = it.r;
    const x0 = Math.floor((it.x0 ?? it.x - r) / TILE), x1 = Math.floor((it.x1 ?? it.x + r) / TILE);
    const y0 = Math.floor((it.y0 ?? it.y - r * 1.4) / TILE), y1 = Math.floor((it.y1 ?? it.y + r * 0.5) / TILE);
    for (let tx = x0; tx <= x1; tx++) for (let ty = y0; ty <= y1; ty++) {
      const k = tkey(tx, ty);
      let a = tileItems.get(k); if (!a) tileItems.set(k, a = []);
      a.push(it);
    }
  }
  function genLeg(leg) {
    if (legItems.has(leg.id)) return;
    const L = lscape(leg.landscape);
    const rand = rng(hash32(leg.id + '/scenery'));
    const items = [];
    const nodes = [...(nodesByLeg.get(leg.id) || [])];
    const gateNode = layout.nodeById.get(leg.gateId);
    const entryNode = layout.nodeById.get(leg.entryId);
    if (entryNode && !nodes.includes(entryNode)) nodes.push(entryNode);
    const big = [];   // placed big things {x,y,r}
    const barrierBottom = leg.y1, barrierTop = gateNode.y;
    const blocked = (x, y, r) => {
      if (trailIdx.dist(x, y, r + 90) < r + 66) return true;
      if (Math.abs(y - barrierTop) < 120 + r || (Math.abs(y - barrierBottom) < 120 + r && barrierBottom < layout.height - 600)) return true;
      for (const n of nodes) {
        const dx = Math.abs(n.x - x), dy = y - n.y;
        const wide = n.kind === 'gate' ? 230 : n.kind === 'hub' ? 190 : n.kind === 'chest' ? 120 : 100;
        const up = n.kind === 'gate' ? 170 : 80, down = n.kind === 'chest' ? 100 : n.kind === 'gate' ? 130 : 120;
        if (dx < wide + r * 0.4 && dy > -up - r * 0.4 && dy < down + r * 0.6) return true;
      }
      for (const b of big) if (Math.hypot(b.x - x, b.y - y) < b.r + r) return true;
      return false;
    };
    const push = (it) => { it.r = it.r || it.s * 0.6; items.push(it); };
    const y0 = leg.y0 + 40, y1 = leg.y1 - 40;
    const rx = (m = 0) => leg.x0 + m + rand() * (TRUNK_W - 2 * m);
    const ry = () => y0 + rand() * (y1 - y0);

    // lakes
    const lakeKind = L === LAND.vulkan ? 'lava' : L === LAND.grotte ? 'glow' : L === LAND.is ? 'frozen' : L === LAND.rom ? 'crater' : 'water';
    let lakes = 0;
    for (let a = 0; a < 40 && lakes < L.lakes; a++) {
      const x = rx(160), y = ry(), s = 130 + rand() * 120, ryy = s * (0.55 + rand() * 0.25);
      if (blocked(x, y, s * 1.1)) continue;
      big.push({ x, y, r: s * 1.25 });
      push({ k: 'lake', lake: lakeKind, x, y, rx: s, ry: ryy, seed: Math.floor(rand() * 1e6), layer: 0, z: y, r: s * 1.3 });
      lakes++;
    }
    // big features
    const [bigKind, bigN] = L.big;
    let nb = 0;
    for (let a = 0; a < 120 && nb < bigN * 1.6; a++) {
      const sz = bigKind === 'hill' ? 190 + rand() * 170 : bigKind === 'planet' ? 90 + rand() * 90 : 130 + rand() * 120;
      const x = rx(60), y = ry();
      const rr = bigKind === 'hill' ? sz * 0.55 : sz * 0.55;
      if (blocked(x, y, rr)) continue;
      big.push({ x, y, r: rr });
      push({ k: bigKind, x, y, s: sz, v: rand(), layer: bigKind === 'hill' || bigKind === 'planet' ? 0 : 1, z: y, r: sz * 0.7 });
      nb++;
    }
    // trees in forest clusters + sparse scatter
    const tk = L.trees;
    const CELL = 66;
    for (let gy = y0; gy < y1; gy += CELL) for (let gx = leg.x0; gx < leg.x1; gx += CELL) {
      const x = gx + rand() * CELL, y = gy + rand() * CELL;
      const f = fbm(x + 1700, y - 900);
      const inForest = tk !== 'none' && f > L.forest * 0.88 - 0.0 && vnoise(x / 260 + 7, y / 260) > 0.38;
      const r1 = rand(), r2 = rand();
      if (inForest) {
        if (r1 < 0.8) {
          const s = 66 + r2 * 46;
          if (!blocked(x, y, s * 0.3)) push({ k: 'tree', tk, x, y, s, v: rand(), layer: 1, z: y, r: s * 0.55 });
        }
      } else if (r1 < 0.07 && tk !== 'none') {
        const s = 60 + r2 * 40;
        if (!blocked(x, y, s * 0.3)) push({ k: 'tree', tk, x, y, s, v: rand(), layer: 1, z: y, r: s * 0.55 });
      } else if (r1 < 0.12) {
        const s = 22 + r2 * 26;
        if (!blocked(x, y, s * 0.6)) push({ k: 'rock', x, y, s, v: rand(), layer: 1, z: y, r: s });
      } else if (r1 < 0.24 && L.flowers) {
        if (!blocked(x, y, 40)) push({ k: 'flowers', x, y, s: 30 + r2 * 24, v: rand(), layer: 0, z: y, r: 50 });
      } else if (r1 < 0.26 && (tk === 'round' || tk === 'pine')) {
        if (!blocked(x, y, 30)) push({ k: 'bush', x, y, s: 34 + r2 * 20, v: rand(), layer: 1, z: y, r: 34 });
      } else if (r1 < 0.30 && L === LAND.rom) {
        push({ k: 'star', x, y, s: 6 + r2 * 10, v: rand(), layer: 0, z: y, r: 14 });
      } else if (r1 < 0.28 && L === LAND.grotte) {
        if (!blocked(x, y, 40)) push({ k: 'crystal', x, y, s: 30 + r2 * 30, v: rand(), layer: 1, z: y, r: 40 });
      } else if (r1 < 0.52) {
        if (!blocked(x, y, 30)) push({ k: 'tuft', x, y, s: 18 + r2 * 14, v: rand(), layer: 0, z: y, r: 30 });
      }
    }
    if (L === LAND.rom) for (let i = 0; i < 90; i++) push({ k: 'star', x: rx(), y: ry(), s: 4 + rand() * 7, v: rand(), layer: 0, z: 0, r: 14 });
    if (L === LAND.vulkan) for (let i = 0; i < 14; i++) { const x = rx(100), y = ry(); if (!blocked(x, y, 60)) push({ k: 'lavacrack', x, y, s: 60 + rand() * 80, v: rand(), layer: 0, z: y, r: 120 }); }
    // animals, sparsely
    for (let i = 0, placed = 0; i < 30 && placed < 4; i++) {
      const x = rx(100), y = ry();
      if (blocked(x, y, 40)) continue;
      push({ k: 'animal', ch: L.animals[Math.floor(rand() * L.animals.length)], x, y, s: 38, layer: 1, z: y, r: 40 });
      placed++;
    }
    // the barrier across the whole width, with an opening at the gate
    const style = gateNode.gateStyle || 'hedge';
    const bandTop = Math.min(barrierTop, ...[0].map(() => barrierTop)) - 220;
    items.push({ k: 'barrier', style, leg, gx: gateNode.x, gy: gateNode.y, x: (leg.x0 + leg.x1) / 2, y: gateNode.y, x0: leg.x0 - 40, x1: leg.x1 + 40,
                 y0: gateNode.y - 230, y1: gateNode.y + 180, layer: 1, z: gateNode.y, r: TRUNK_W, seed: hash32(leg.id + 'b') });
    void bandTop;
    legItems.set(leg.id, items);
    for (const it of items) register(it);
  }

  // ----- drawing of single items -----
  const LAYER_FN = {};
  function treeColours(L, v) {
    if (L === 'snowpine') return [[36, 96, 86], [60, 134, 120]];
    if (L === 'pine') return v < 0.3 ? [[28, 88, 58], [52, 128, 80]] : [[34, 104, 66], [62, 146, 88]];
    if (v < 0.18) return [[214, 116, 40], [240, 160, 60]];   // autumn
    return v < 0.6 ? [[52, 140, 62], [96, 186, 84]] : [[40, 120, 56], [80, 164, 74]];
  }
  function drawTree(ctx, it, res) {
    const { x, y, s, v, tk } = it;
    if (tk === 'pine' || tk === 'snowpine') {
      const [dk, lt] = treeColours(tk, v);
      shadow(ctx, x + s * 0.08, y, s * 0.3, s * 0.08);
      ctx.fillStyle = '#5a3b1f'; ctx.fillRect(x - s * 0.04, y - s * 0.16, s * 0.08, s * 0.16);
      for (let i = 0; i < 3; i++) {
        const yb = y - s * 0.1 - i * s * 0.25, w = s * 0.34 * (1 - i * 0.18), top = yb - s * 0.4;
        ctx.fillStyle = rgb(dk); ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x + w, yb); ctx.lineTo(x - w, yb); ctx.closePath(); ctx.fill();
        ctx.fillStyle = rgb(lt); ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x - w, yb); ctx.lineTo(x - w * 0.1, yb); ctx.closePath(); ctx.fill();
        if (tk === 'snowpine') { ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x + w * 0.55, top + (yb - top) * 0.55); ctx.lineTo(x - w * 0.55, top + (yb - top) * 0.55); ctx.closePath(); ctx.fill(); }
      }
    } else if (tk === 'round') {
      const [dk, lt] = treeColours('round', v);
      shadow(ctx, x + s * 0.1, y, s * 0.32, s * 0.09);
      ctx.fillStyle = '#6b4526'; ctx.fillRect(x - s * 0.05, y - s * 0.3, s * 0.1, s * 0.3);
      const cs = [[-0.2, -0.5, 0.24], [0.2, -0.5, 0.24], [0, -0.68, 0.27], [0, -0.45, 0.26]];
      ctx.fillStyle = rgb(dk); for (const c of cs) { ctx.beginPath(); ctx.arc(x + c[0] * s, y + c[1] * s, c[2] * s, 0, TAU); ctx.fill(); }
      ctx.fillStyle = rgb(lt); for (const c of cs) { ctx.beginPath(); ctx.arc(x + c[0] * s - s * 0.05, y + c[1] * s - s * 0.06, c[2] * s * 0.62, 0, TAU); ctx.fill(); }
    } else if (tk === 'dead') {
      shadow(ctx, x, y, s * 0.2, s * 0.06, 0.3);
      ctx.strokeStyle = '#2a1a16'; ctx.lineCap = 'round'; ctx.lineWidth = s * 0.07;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * 0.03, y - s * 0.55); ctx.moveTo(x + s * 0.02, y - s * 0.3); ctx.lineTo(x + s * 0.2, y - s * 0.5); ctx.moveTo(x + s * 0.03, y - s * 0.42); ctx.lineTo(x - s * 0.18, y - s * 0.62); ctx.stroke();
    } else if (tk === 'crystal') {
      drawCrystal(ctx, { x, y, s: s * 0.7, v });
    }
  }
  function drawCrystal(ctx, it) {
    const { x, y, s, v } = it;
    const hue = v < 0.33 ? [160, 110, 255] : v < 0.66 ? [90, 220, 235] : [255, 120, 200];
    shadow(ctx, x, y, s * 0.4, s * 0.1, 0.3);
    const g = ctx.createRadialGradient(x, y - s * 0.3, 2, x, y - s * 0.3, s * 0.9); g.addColorStop(0, rgb(hue, 1, 0.35)); g.addColorStop(1, rgb(hue, 1, 0)); ctx.fillStyle = g; ctx.fillRect(x - s, y - s * 1.3, s * 2, s * 1.6);
    const sp = [[-0.28, 0.55, 0.12], [0, 1, 0.16], [0.26, 0.7, 0.12]];
    for (const p of sp) {
      const bx = x + p[0] * s, h = p[1] * s, w = p[2] * s;
      ctx.fillStyle = rgb(hue, 0.7); ctx.beginPath(); ctx.moveTo(bx, y - h); ctx.lineTo(bx + w, y); ctx.lineTo(bx - w, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgb(hue, 1.2); ctx.beginPath(); ctx.moveTo(bx, y - h); ctx.lineTo(bx - w, y); ctx.lineTo(bx, y); ctx.closePath(); ctx.fill();
    }
  }
  function drawRock(ctx, it) {
    const { x, y, s, v } = it;
    shadow(ctx, x + s * 0.1, y + s * 0.1, s * 0.9, s * 0.28);
    const r = rng(Math.floor(v * 1e6));
    ctx.beginPath();
    for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU, k = 0.8 + r() * 0.35; const px = x + Math.cos(a) * s * k, py = y - s * 0.4 + Math.sin(a) * s * 0.6 * k; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
    ctx.closePath(); ctx.fillStyle = '#8b8f99'; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); ctx.ellipse(x - s * 0.25, y - s * 0.7, s * 0.4, s * 0.2, -0.4, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.ellipse(x + s * 0.35, y - s * 0.15, s * 0.4, s * 0.22, 0, 0, TAU); ctx.fill();
  }
  function drawBush(ctx, it) {
    const { x, y, s, v } = it;
    shadow(ctx, x, y, s * 0.55, s * 0.15);
    ctx.fillStyle = '#2f7a3c'; for (const c of [[-0.25, -0.25, 0.3], [0.25, -0.25, 0.3], [0, -0.4, 0.34]]) { ctx.beginPath(); ctx.arc(x + c[0] * s, y + c[1] * s, c[2] * s, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#58b05a'; for (const c of [[-0.3, -0.32, 0.18], [0.05, -0.5, 0.2]]) { ctx.beginPath(); ctx.arc(x + c[0] * s, y + c[1] * s, c[2] * s, 0, TAU); ctx.fill(); }
    if (v > 0.5) { ctx.fillStyle = '#e8443c'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(x + Math.cos(i * 1.7 + v * 5) * s * 0.3, y - s * 0.3 + Math.sin(i * 2.3) * s * 0.2, s * 0.05, 0, TAU); ctx.fill(); } }
  }
  function drawFlowers(ctx, it) {
    const { x, y, s, v } = it;
    const cols = ['#ff6fa8', '#fff27a', '#ffffff', '#ff9a4a', '#b78cff'];
    const r = rng(Math.floor(v * 1e6));
    const c1 = cols[Math.floor(v * 5)], c2 = cols[Math.floor(r() * 5)];
    for (let i = 0; i < 8; i++) {
      const px = x + (r() - 0.5) * s * 1.6, py = y + (r() - 0.5) * s * 0.8;
      ctx.strokeStyle = 'rgba(40,110,40,0.7)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(px, py + 5); ctx.lineTo(px, py); ctx.stroke();
      ctx.fillStyle = i % 2 ? c1 : c2; ctx.beginPath(); ctx.arc(px, py - 1, 3.4, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(px, py - 1, 1.2, 0, TAU); ctx.fill();
    }
  }
  function drawTuft(ctx, it, land) {
    const { x, y, s, v } = it;
    ctx.strokeStyle = land === 'is' ? 'rgba(255,255,255,0.7)' : land === 'rom' ? 'rgba(170,150,255,0.5)' : 'rgba(30,90,40,0.45)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = -2; i <= 2; i++) { ctx.moveTo(x + i * s * 0.18, y); ctx.quadraticCurveTo(x + i * s * 0.3, y - s * 0.4, x + i * s * 0.34 + (v - 0.5) * 8, y - s * (0.7 - Math.abs(i) * 0.12)); }
    ctx.stroke();
  }
  function drawMount(ctx, it, land) {
    const { x, y, s, v } = it;
    const pal = land === 'vulkan' ? [[112, 76, 74], [64, 42, 46]] : land === 'is' ? [[236, 248, 255], [160, 196, 224]] : [[168, 176, 198], [112, 122, 152]];
    shadow(ctx, x + s * 0.1, y, s * 0.75, s * 0.14, 0.2);
    const peaks = [[0, 1, 0.62], [-0.55, 0.6, 0.4], [0.5, 0.55, 0.38]];
    peaks.sort((a, b) => a[1] - b[1]);
    for (const p of peaks) {
      const px = x + p[0] * s, h = p[1] * s * (0.9 + v * 0.2), w = p[2] * s;
      const ax = px + (v - 0.5) * 14, ay = y - h;
      ctx.fillStyle = rgb(pal[0]); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(px - w, y); ctx.lineTo(px + w * 0.05, y); ctx.lineTo(ax + w * 0.12, ay + h * 0.45); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgb(pal[1]); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(px + w * 0.05, y); ctx.lineTo(px + w, y); ctx.closePath(); ctx.fill();
      if (land !== 'vulkan') {
        ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax - h * 0.2, ay + h * 0.3); ctx.lineTo(ax - h * 0.06, ay + h * 0.25); ctx.lineTo(ax + h * 0.04, ay + h * 0.36); ctx.lineTo(ax + h * 0.1, ay + h * 0.26); ctx.lineTo(ax + h * 0.2, ay + h * 0.3); ctx.closePath(); ctx.fill();
      }
    }
  }
  function drawHill(ctx, it, land) {
    const { x, y, s } = it;
    const base = land === 'skog' ? [40, 112, 66] : land === 'eng' ? [110, 190, 88] : [120, 160, 140];
    const g = ctx.createRadialGradient(x - s * 0.15, y - s * 0.3, s * 0.05, x, y - s * 0.1, s * 0.75);
    g.addColorStop(0, rgb(base, 1.25, 0.9)); g.addColorStop(0.7, rgb(base, 1.0, 0.7)); g.addColorStop(1, rgb(base, 0.85, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - s * 0.12, s * 0.78, s * 0.42, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.beginPath(); ctx.ellipse(x + s * 0.2, y + s * 0.05, s * 0.55, s * 0.18, 0, 0, TAU); ctx.fill();
  }
  function drawLake(ctx, it) {
    const { x, y, rx, ry, seed, lake } = it;
    const pal = {
      water: { shore: 'rgba(238,224,170,0.9)', top: '#6cc4f0', bot: '#2f86c8', hi: 'rgba(255,255,255,0.45)' },
      lava: { shore: 'rgba(30,14,12,0.9)', top: '#ffd24a', bot: '#e8431c', hi: 'rgba(255,240,160,0.6)' },
      glow: { shore: 'rgba(30,20,60,0.85)', top: '#9ff2e8', bot: '#3f9ad0', hi: 'rgba(255,255,255,0.5)' },
      frozen: { shore: 'rgba(255,255,255,0.95)', top: '#e6f7ff', bot: '#9fd4f0', hi: 'rgba(255,255,255,0.8)' },
      crater: { shore: 'rgba(120,100,200,0.7)', top: '#1b1050', bot: '#06031c', hi: 'rgba(160,140,255,0.3)' },
    }[lake];
    if (lake === 'lava' || lake === 'glow') { const g = ctx.createRadialGradient(x, y, 10, x, y, rx * 1.9); g.addColorStop(0, lake === 'lava' ? 'rgba(255,140,40,0.4)' : 'rgba(110,230,230,0.35)'); g.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = g; ctx.fillRect(x - rx * 2, y - rx * 2, rx * 4, rx * 4); }
    blob(ctx, x, y + 6, rx * 1.16, ry * 1.2, seed); ctx.fillStyle = pal.shore; ctx.fill();
    const g = ctx.createLinearGradient(0, y - ry, 0, y + ry); g.addColorStop(0, pal.top); g.addColorStop(1, pal.bot);
    blob(ctx, x, y, rx, ry, seed); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = pal.hi; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const a = rx * (0.15 + i * 0.12), yy = y - ry * 0.35 + i * ry * 0.28; ctx.beginPath(); ctx.moveTo(x - a, yy); ctx.quadraticCurveTo(x - a * 0.5, yy - 5, x - a * 0.1, yy); ctx.stroke(); }
    if (lake === 'water') {   // reeds + lily pads
      ctx.strokeStyle = '#3d8f45'; ctx.lineWidth = 2.5;
      const r = rng(seed);
      for (let i = 0; i < 9; i++) { const a = r() * TAU, px = x + Math.cos(a) * rx * 1.08, py = y + Math.sin(a) * ry * 1.1; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 2, py - 18 - r() * 10); ctx.stroke(); ctx.fillStyle = '#7a5230'; ctx.fillRect(px, py - 26, 4, 9); }
      ctx.fillStyle = '#4fae56'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(x + (r() - 0.5) * rx, y + (r() - 0.2) * ry * 0.8, 11, 6, 0, 0, TAU); ctx.fill(); }
    }
  }
  function drawVolcano(ctx, it) {
    const { x, y, s } = it;
    shadow(ctx, x, y, s * 0.8, s * 0.14, 0.3);
    ctx.fillStyle = '#4a2a2a'; ctx.beginPath(); ctx.moveTo(x - s * 0.7, y); ctx.lineTo(x - s * 0.18, y - s * 0.9); ctx.lineTo(x + s * 0.18, y - s * 0.9); ctx.lineTo(x + s * 0.7, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6c3d38'; ctx.beginPath(); ctx.moveTo(x - s * 0.7, y); ctx.lineTo(x - s * 0.18, y - s * 0.9); ctx.lineTo(x, y - s * 0.9); ctx.lineTo(x - s * 0.05, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ff7a1e'; ctx.beginPath(); ctx.ellipse(x, y - s * 0.9, s * 0.2, s * 0.06, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#ff9a2e'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + s * 0.02, y - s * 0.88); ctx.quadraticCurveTo(x + s * 0.2, y - s * 0.5, x + s * 0.12, y - s * 0.1); ctx.stroke();
    const g = ctx.createRadialGradient(x, y - s * 0.95, 4, x, y - s * 0.95, s * 0.5); g.addColorStop(0, 'rgba(255,170,60,0.55)'); g.addColorStop(1, 'rgba(255,170,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - s * 0.5, y - s * 1.45, s, s * 1);
  }
  function drawLavaCrack(ctx, it) {
    const { x, y, s, v } = it;
    ctx.strokeStyle = 'rgba(255,150,40,0.35)'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const r = rng(Math.floor(v * 1e6)); const pts = []; let px = x - s, py = y;
    for (let i = 0; i < 6; i++) { px += s / 3; py += (r() - 0.5) * 36; pts.push([px, py]); }
    for (const [w, c] of [[9, 'rgba(255,120,30,0.3)'], [4, 'rgba(255,210,90,0.9)']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x - s, y); for (const p of pts) ctx.lineTo(p[0], p[1]); ctx.stroke(); }
  }
  function drawIceberg(ctx, it) {
    const { x, y, s, v } = it;
    shadow(ctx, x, y, s * 0.6, s * 0.12, 0.18);
    ctx.fillStyle = '#bfe6f8'; ctx.beginPath(); ctx.moveTo(x - s * 0.5, y); ctx.lineTo(x - s * 0.3, y - s * 0.55); ctx.lineTo(x - s * 0.05, y - s * 0.4); ctx.lineTo(x + s * 0.12, y - s * 0.85); ctx.lineTo(x + s * 0.4, y - s * 0.3); ctx.lineTo(x + s * 0.55, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#eaf9ff'; ctx.beginPath(); ctx.moveTo(x - s * 0.5, y); ctx.lineTo(x - s * 0.3, y - s * 0.55); ctx.lineTo(x - s * 0.05, y - s * 0.4); ctx.lineTo(x + s * 0.12, y - s * 0.85); ctx.lineTo(x + s * 0.04, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(80,150,200,0.25)'; ctx.beginPath(); ctx.moveTo(x + s * 0.12, y - s * 0.85); ctx.lineTo(x + s * 0.4, y - s * 0.3); ctx.lineTo(x + s * 0.55, y); ctx.lineTo(x + s * 0.2, y); ctx.closePath(); ctx.fill();
  }
  function drawStalag(ctx, it) {
    const { x, y, s, v } = it;
    shadow(ctx, x, y, s * 0.4, s * 0.1, 0.3);
    for (const [dx, h, w, c] of [[-0.25, 0.55, 0.18, [88, 70, 128]], [0.22, 0.7, 0.2, [74, 58, 112]], [0, 1, 0.26, [104, 84, 148]]]) {
      ctx.fillStyle = rgb(c); ctx.beginPath(); ctx.moveTo(x + dx * s, y - h * s); ctx.lineTo(x + dx * s + w * s, y); ctx.lineTo(x + dx * s - w * s, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgb(c, 1.35); ctx.beginPath(); ctx.moveTo(x + dx * s, y - h * s); ctx.lineTo(x + dx * s - w * s, y); ctx.lineTo(x + dx * s, y); ctx.closePath(); ctx.fill();
    }
  }
  function drawPlanet(ctx, it) {
    const { x, y, s, v } = it;
    const cols = [[255, 150, 90], [90, 190, 230], [190, 120, 240], [120, 220, 150]];
    const c = cols[Math.floor(v * 4) % 4];
    const g = ctx.createRadialGradient(x, y, s * 0.3, x, y, s * 1.5); g.addColorStop(0, rgb(c, 1, 0.22)); g.addColorStop(1, rgb(c, 1, 0)); ctx.fillStyle = g; ctx.fillRect(x - s * 1.5, y - s * 1.5, s * 3, s * 3);
    const gr = ctx.createRadialGradient(x - s * 0.3, y - s * 0.3, s * 0.1, x, y, s * 0.6); gr.addColorStop(0, rgb(c, 1.35)); gr.addColorStop(1, rgb(c, 0.55));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, s * 0.5, 0, TAU); ctx.fill();
    if (v > 0.4) { ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x, y, s * 0.85, s * 0.2, -0.35, 0, TAU); ctx.stroke(); }
  }
  function drawStar(ctx, it) {
    const { x, y, s, v } = it;
    ctx.fillStyle = `rgba(255,255,${200 + Math.floor(v * 55)},${0.5 + v * 0.4})`;
    ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.22, y - s * 0.22); ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.22, y + s * 0.22); ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.22, y + s * 0.22); ctx.lineTo(x - s, y); ctx.lineTo(x - s * 0.22, y - s * 0.22); ctx.closePath(); ctx.fill();
  }
  function drawAnimal(ctx, it) {
    shadow(ctx, it.x, it.y + 8, 18, 5, 0.22); ctx.fillStyle = '#fff';
    ctx.font = `${it.s}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(it.ch, it.x, it.y + 8);
  }

  // ----- barriers -----
  function drawBarrier(ctx, it, tileX0, tileX1) {
    const { leg, gx, gy, style } = it;
    const gate = { x: gx, y: gy };
    const xa = Math.max(it.x0, tileX0 - 90), xb = Math.min(it.x1, tileX1 + 90);
    const by = (x) => barrierY(leg, gate, x);
    const r = rng(it.seed);
    const STEP = 34;
    const first = Math.floor(xa / STEP) * STEP;
    const hv = (i) => lat(i, it.seed & 0xffff);
    const inGap = (x, pad = 0) => Math.abs(x - gx) < GAP_HALF + pad;
    if (style === 'bridge') {
      // a river with soft banks
      const path = () => { ctx.beginPath(); for (let x = xa; x <= xb + 20; x += 24) { const y = by(x) + 18 * Math.sin(x / 130); if (x === xa) ctx.moveTo(x, y); else ctx.lineTo(x, y); } };
      ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
      path(); ctx.strokeStyle = 'rgba(90,70,40,0.35)'; ctx.lineWidth = 250; ctx.stroke();
      path(); ctx.strokeStyle = '#d9c694'; ctx.lineWidth = 222; ctx.stroke();
      path(); ctx.strokeStyle = '#3f93d2'; ctx.lineWidth = 190; ctx.stroke();
      path(); ctx.strokeStyle = '#5fb2e6'; ctx.lineWidth = 120; ctx.stroke();
      path(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; ctx.setLineDash([36, 54]); ctx.stroke(); ctx.setLineDash([]);
      return;
    }
    for (let x = first; x <= xb; x += STEP) {
      if (inGap(x, 8)) continue;
      const j = hv(Math.round(x / STEP));
      const y = by(x) + (j - 0.5) * 16;
      if (style === 'hedge') {
        const s = 46 + j * 22;
        shadow(ctx, x, y + s * 0.35, s * 0.8, s * 0.22, 0.25);
        ctx.fillStyle = '#2e7a3c'; ctx.beginPath(); ctx.arc(x, y - s * 0.2, s * 0.62, 0, TAU); ctx.fill();
        ctx.fillStyle = '#4aa650'; ctx.beginPath(); ctx.arc(x - s * 0.15, y - s * 0.38, s * 0.4, 0, TAU); ctx.fill();
        if (j > 0.7) { ctx.fillStyle = '#ff7aa8'; ctx.beginPath(); ctx.arc(x + s * 0.2, y - s * 0.3, 4, 0, TAU); ctx.fill(); }
      } else if (style === 'cliff') {
        const h = 80 + j * 60, w = STEP + 12;
        ctx.fillStyle = '#6d6f7c'; ctx.fillRect(x - w / 2, y - h, w, h + 14);
        ctx.fillStyle = '#9a9cab'; ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x + w / 2, y - h); ctx.lineTo(x + w / 2 + 4, y - h - 14); ctx.lineTo(x - w / 2 - 4, y - h - 16 - j * 8); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(x + w * 0.1, y - h, w * 0.4, h + 14);
        ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w / 4, y - h * 0.7); ctx.lineTo(x - w / 5, y - h * 0.2); ctx.stroke();
        if (j > 0.55) { ctx.fillStyle = '#4a9a4a'; ctx.beginPath(); ctx.ellipse(x, y - h - 12, w * 0.5, 9, 0, 0, TAU); ctx.fill(); }
      } else if (style === 'castle') {
        const h = 92, w = STEP + 2;
        ctx.fillStyle = '#b9b2a4'; ctx.fillRect(x - w / 2, y - h, w, h + 10);
        ctx.fillStyle = '#d3ccbd'; ctx.fillRect(x - w / 2, y - h, w, 14);
        ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(x + 2, y - h + 14, w / 2, h - 4);
        if (Math.round(x / STEP) % 2 === 0) { ctx.fillStyle = '#d3ccbd'; ctx.fillRect(x - w / 2, y - h - 14, w - 4, 16); }
        ctx.strokeStyle = 'rgba(80,70,60,0.25)'; ctx.lineWidth = 1.5; ctx.strokeRect(x - w / 2, y - h * 0.6, w, h * 0.3);
        if (Math.round(x / STEP) % 14 === 0) {   // tower
          ctx.fillStyle = '#a49c8c'; ctx.fillRect(x - 38, y - 190, 76, 200); ctx.fillStyle = '#c9c1b0'; ctx.fillRect(x - 38, y - 190, 30, 200);
          ctx.fillStyle = '#c0453a'; ctx.beginPath(); ctx.moveTo(x - 50, y - 188); ctx.lineTo(x, y - 262); ctx.lineTo(x + 50, y - 188); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#2a2340'; ctx.fillRect(x - 6, y - 150, 12, 26);
        }
      } else if (style === 'ice') {
        const h = 70 + j * 90;
        ctx.fillStyle = '#9fd6f2'; ctx.beginPath(); ctx.moveTo(x - 22, y + 8); ctx.lineTo(x - 6, y - h); ctx.lineTo(x + 24, y + 8); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#e6f8ff'; ctx.beginPath(); ctx.moveTo(x - 22, y + 8); ctx.lineTo(x - 6, y - h); ctx.lineTo(x + 2, y + 8); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(x - 24, y + 4, 52, 8);
      } else if (style === 'portal') {
        if (Math.round(x / STEP) % 3 === 0) {
          const h = 70 + j * 40;
          ctx.fillStyle = '#4a3f8e'; ctx.fillRect(x - 11, y - h, 22, h + 8); ctx.fillStyle = '#7d70e0'; ctx.fillRect(x - 11, y - h, 9, h + 8);
          ctx.fillStyle = '#9ff2ff'; ctx.beginPath(); ctx.arc(x, y - h - 6, 7, 0, TAU); ctx.fill();
        }
        const g = ctx.createLinearGradient(0, y - 90, 0, y + 20); g.addColorStop(0, 'rgba(120,200,255,0)'); g.addColorStop(0.7, 'rgba(160,140,255,0.35)'); g.addColorStop(1, 'rgba(160,140,255,0)');
        ctx.fillStyle = g; ctx.fillRect(x - STEP / 2, y - 90, STEP, 110);
      } else {
        ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x - 5, y - 60, 10, 66);
      }
    }
    // pillars/side posts flanking the opening are drawn dynamically with the gate itself
    void r;
  }

  const DRAW = { pine: null };
  function drawItem(ctx, it, land, res, tx0, tx1) {
    switch (it.k) {
      case 'tree': return drawTree(ctx, it, res);
      case 'rock': return drawRock(ctx, it);
      case 'bush': return drawBush(ctx, it);
      case 'flowers': return drawFlowers(ctx, it);
      case 'tuft': return drawTuft(ctx, it, land);
      case 'mount': return drawMount(ctx, it, land);
      case 'hill': return drawHill(ctx, it, land);
      case 'lake': return drawLake(ctx, it);
      case 'volcano': return drawVolcano(ctx, it);
      case 'lavacrack': return drawLavaCrack(ctx, it);
      case 'iceberg': return drawIceberg(ctx, it);
      case 'stalag': return drawStalag(ctx, it);
      case 'crystal': return drawCrystal(ctx, it);
      case 'planet': return drawPlanet(ctx, it);
      case 'star': return drawStar(ctx, it);
      case 'animal': return drawAnimal(ctx, it);
      case 'barrier': return drawBarrier(ctx, it, tx0, tx1);
      default:
    }
  }
  void DRAW; void LAYER_FN;

  // ----- tiles -----
  const tiles = new Map();   // key -> { canvas, res, tx, ty, used }
  let usedPixels = 0, tick = 0;
  const groundCanvas = document.createElement('canvas');
  const N = 64, CELLPX = TILE / N;
  groundCanvas.width = N + 2; groundCanvas.height = N + 2;
  const gctx = groundCanvas.getContext('2d');

  function legsForTile(tx, ty) {
    const y0 = ty * TILE - 320, y1 = (ty + 1) * TILE + 420;
    const out = [];
    for (const l of layout.legs) if (l.y1 >= y0 && l.y0 <= y1 && l.x1 > tx * TILE - 100 && l.x0 < (tx + 1) * TILE + 100) out.push(l);
    return out;
  }
  function renderTile(tile) {
    const { tx, ty, res } = tile;
    const x0 = tx * TILE, y0 = ty * TILE;
    const c = tile.canvas; const px = Math.ceil(TILE * res);
    c.width = px; c.height = px;
    const ctx = c.getContext('2d');
    ctx.setTransform(px / TILE, 0, 0, px / TILE, -x0 * px / TILE, -y0 * px / TILE);
    // ground
    const img = gctx.createImageData(N + 2, N + 2);
    for (let j = 0; j < N + 2; j++) for (let i = 0; i < N + 2; i++) {
      const g = groundAt(x0 + (i - 0.5) * CELLPX, y0 + (j - 0.5) * CELLPX);
      const o = (j * (N + 2) + i) * 4; img.data[o] = g[0]; img.data[o + 1] = g[1]; img.data[o + 2] = g[2]; img.data[o + 3] = 255;
    }
    gctx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(groundCanvas, 1, 1, N, N, x0, y0, TILE, TILE);
    // scenery
    const legs = legsForTile(tx, ty);
    for (const l of legs) genLeg(l);
    const items = tileItems.get(tkey(tx, ty)) || [];
    const sorted = items.slice().sort((a, b) => (a.layer - b.layer) || (a.z - b.z));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const it of sorted) {
      if (res < 0.45 && (it.k === 'tuft' || it.k === 'flowers' || it.k === 'star' || it.k === 'rock')) continue;
      const leg = it.leg || legs.find((l) => it.y >= l.y0 && it.y < l.y1) || legs[0];
      drawItem(ctx, it, leg ? leg.landscape : 'default', res, x0, x0 + TILE);
    }
  }
  const tierFor = (want) => TIERS.find((t) => t >= want - 0.01) || TIERS[TIERS.length - 1];
  function evict(keep) {
    while (usedPixels > PIXEL_BUDGET) {
      let oldest = null, ok = null;
      for (const [k, t] of tiles) if (!keep.has(k) && (!oldest || t.used < oldest.used)) { oldest = t; ok = k; }
      if (!oldest) break;
      usedPixels -= oldest.canvas.width * oldest.canvas.height; tiles.delete(ok);
    }
  }

  // draw the tiles covering view = { x0, y0, x1, y1 } (world units)
  function drawTiles(ctx, view, scale, dpr, budgetMs = 10) {
    tick++;
    const res = tierFor(Math.min(dpr * scale, 1.8));
    const t0 = performance.now();
    const ta = Math.floor(view.x0 / TILE), tb = Math.floor(view.x1 / TILE), tc = Math.floor(view.y0 / TILE), td = Math.floor(view.y1 / TILE);
    const list = [];
    for (let ty = tc; ty <= td; ty++) for (let tx = ta; tx <= tb; tx++) list.push([tx, ty]);
    const cx = (view.x0 + view.x1) / 2 / TILE - 0.5, cy = (view.y0 + view.y1) / 2 / TILE - 0.5;
    list.sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy));
    const keep = new Set();
    let pending = false;
    const getTile = (tx, ty, r, build) => {
      const key = `${tx},${ty},${r}`;
      let t = tiles.get(key);
      if (!t && build) {
        t = { canvas: document.createElement('canvas'), res: r, tx, ty, used: tick };
        renderTile(t);
        tiles.set(key, t); usedPixels += t.canvas.width * t.canvas.height;
      }
      if (t) t.used = tick;
      return t;
    };
    ctx.imageSmoothingEnabled = true;
    for (const [tx, ty] of list) {
      if (tx < 0 || tx * TILE >= layout.width || ty < 0 || ty * TILE >= layout.height) continue;
      const canBuild = performance.now() - t0 < budgetMs || tiles.size === 0;
      let t = getTile(tx, ty, res, canBuild);
      keep.add(`${tx},${ty},${res}`);
      if (!t) {
        pending = true;
        for (const r of TIERS) { t = tiles.get(`${tx},${ty},${r}`); if (t) { t.used = tick; keep.add(`${tx},${ty},${r}`); break; } }
      }
      if (t) ctx.drawImage(t.canvas, tx * TILE, ty * TILE, TILE, TILE);
      else { const g = groundAt(tx * TILE + TILE / 2, ty * TILE + TILE / 2); ctx.fillStyle = rgb(g); ctx.fillRect(tx * TILE, ty * TILE, TILE + 1, TILE + 1); }
    }
    // prefetch one ring around the view while there is time
    if (!pending && performance.now() - t0 < budgetMs * 0.5) {
      outer: for (let ty = tc - 1; ty <= td + 1; ty++) for (let tx = ta - 1; tx <= tb + 1; tx++) {
        if (tx >= ta && tx <= tb && ty >= tc && ty <= td) continue;
        if (tx < 0 || tx * TILE >= layout.width || ty < 0 || ty * TILE >= layout.height) continue;
        keep.add(`${tx},${ty},${res}`);
        if (!tiles.has(`${tx},${ty},${res}`)) { getTile(tx, ty, res, true); pending = true; break outer; }
      }
    }
    evict(keep);
    return { pending };
  }
  return { drawTiles, groundAt, trailIdx };
}
