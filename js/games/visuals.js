// visuals.js - draws the "visual hints" of an Item (docs/PLAN-v2-tech.md §1.3) on a canvas.
//
//   drawVisual(ctx, visual, rect, opts)   rect = { x, y, w, h } in the caller's (logical) coordinates
//       visual: {type:'numberline', from, to, start, jumps[]} | {type:'array', rows, cols}
//             | {type:'groups', groups, size} | {type:'base10', value} | {type:'fraction', num, den}
//             | {type:'dots', n} | {type:'money', kr}
//       opts:  minFont (smallest label size, logical px, default 12), card (default true: soft white
//              card behind the drawing so it is readable on any background), style ('pie'|'bar' for
//              fractions; default: pie unless the rect is very wide)
//   Also exports a few small drawing utilities shared by calm.js / rocket.js:
//   wrapLines(ctx, text, maxW) -> string[]   (needs ctx.font set)
//   fitWrapped(ctx, text, { maxW, maxH, maxFont, minFont, maxLines, weight }) -> { size, lines, lineH }
//   drawGem(ctx, cx, cy, r, color, glow)
//   MONEY_PARTS(kr) -> denominations used (greedy)

import { FONT, roundRect, clamp } from './kit.js';

const INK = '#2b2d55';
const C = {
  blue: '#3d8bff', blueDark: '#2459b8', orange: '#ff9f2e', orangeDark: '#c06a00', green: '#35c76a',
  greenDark: '#1f8a45', pink: '#ff6fa5', yellow: '#ffd34d', purple: '#8e6bff', red: '#ff5c6c',
  grid: 'rgba(43,45,85,0.18)',
};

// ------------------------------------------------------------------- text utils
export function wrapLines(ctx, text, maxW) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (cur && ctx.measureText(t).width > maxW) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Largest font (<= maxFont) at which the text wraps into <= maxLines lines inside maxW x maxH. */
export function fitWrapped(ctx, text, { maxW, maxH = 1e9, maxFont = 40, minFont = 14, maxLines = 3, weight = 'bold', lineK = 1.22, hardMin = 0 } = {}) {
  let size = maxFont, lines = [];
  const floor = Math.min(minFont, hardMin || minFont);
  for (; size >= floor; size -= 1) {
    ctx.font = `${weight} ${size}px ${FONT}`;
    lines = wrapLines(ctx, text, maxW);
    const wide = lines.some((l) => ctx.measureText(l).width > maxW);   // a single word that is too long
    if (lines.length <= maxLines && lines.length * size * lineK <= maxH && !wide) break;
  }
  size = Math.max(size, floor);
  ctx.font = `${weight} ${size}px ${FONT}`;
  lines = wrapLines(ctx, text, maxW);
  return { size, lines, lineH: size * lineK };
}

export function drawGem(ctx, cx, cy, r, color = '#3d8bff', glow = 0) {
  ctx.save();
  if (glow > 0) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.55, cy - r * 0.8); ctx.lineTo(cx + r * 0.55, cy - r * 0.8);
  ctx.lineTo(cx + r, cy - r * 0.1); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r, cy - r * 0.1);
  ctx.closePath();
  const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  g.addColorStop(0, '#d9ecff'); g.addColorStop(0.45, color); g.addColorStop(1, '#16307a');
  ctx.fillStyle = g; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = Math.max(1, r * 0.1); ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.55, cy - r * 0.8); ctx.lineTo(cx - r * 0.2, cy - r * 0.1); ctx.lineTo(cx, cy + r);
  ctx.moveTo(cx + r * 0.55, cy - r * 0.8); ctx.lineTo(cx + r * 0.2, cy - r * 0.1); ctx.lineTo(cx, cy + r);
  ctx.moveTo(cx - r, cy - r * 0.1); ctx.lineTo(cx + r, cy - r * 0.1);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = Math.max(1, r * 0.07); ctx.stroke();
  ctx.restore();
}

// -------------------------------------------------------------------- entry
export function drawVisual(ctx, visual, rect, opts = {}) {
  if (!visual || !rect || rect.w < 10 || rect.h < 10) return;
  const o = { minFont: 12, card: true, ...opts };
  ctx.save();
  if (o.card) {
    roundRect(ctx, rect.x, rect.y, rect.w, rect.h, Math.min(16, rect.h / 4));
    ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(61,139,255,0.35)'; ctx.stroke();
  }
  const pad = Math.max(6, Math.min(rect.w, rect.h) * 0.06);
  const r = { x: rect.x + pad, y: rect.y + pad, w: rect.w - 2 * pad, h: rect.h - 2 * pad };
  ctx.beginPath(); ctx.rect(rect.x, rect.y, rect.w, rect.h); ctx.clip();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  switch (visual.type) {
    case 'numberline': numberline(ctx, visual, r, o); break;
    case 'array': dotArray(ctx, visual, r, o); break;
    case 'groups': groups(ctx, visual, r, o); break;
    case 'base10': base10(ctx, visual, r, o); break;
    case 'fraction': fraction(ctx, visual, r, o); break;
    case 'dots': dots(ctx, visual, r, o); break;
    case 'money': money(ctx, visual, r, o); break;
    default: break;
  }
  ctx.restore();
}

const font = (ctx, px, weight = 'bold') => { ctx.font = `${weight} ${Math.round(px)}px ${FONT}`; };

function dot(ctx, x, y, r, fill, stroke) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.lineWidth = Math.max(1, r * 0.18); ctx.strokeStyle = stroke; ctx.stroke(); }
}

// --------------------------------------------------------------- number line
const NICE = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000];

function numberline(ctx, v, r, o) {
  const jumps = v.jumps || [];
  let from = v.from, to = v.to;
  if (!(to > from)) to = from + 10;
  const span = to - from;
  const labelPx = clamp(r.h * 0.17, o.minFont, 22);
  font(ctx, labelPx);
  const maxLabelW = Math.max(ctx.measureText(String(to)).width, ctx.measureText(String(from)).width) + 10;
  // tick step: keep ticks >= 7 px apart; label step: keep labels apart
  let tick = NICE.find((s) => span / s <= Math.max(10, r.w / 9)) || NICE[NICE.length - 1];
  if (span <= 20) tick = 1;
  let label = tick;
  while (label < span && (span / label) * maxLabelW > r.w) label = NICE.find((s) => s > label && s % tick === 0) || label * 2;
  const margin = maxLabelW / 2 + 4, x0 = r.x + margin, x1 = r.x + r.w - margin, y = r.y + r.h * 0.66;
  const X = (n) => x0 + ((n - from) / span) * (x1 - x0);
  // jump arcs
  let pos = v.start ?? from;
  let lastRight = -1e9, lastLevel = 0;
  const arcH = Math.min(r.h * 0.4, (x1 - x0) * 0.25);
  jumps.forEach((j, i) => {
    const a = X(pos), b = X(pos + j), mx = (a + b) / 2, w = Math.abs(b - a);
    const h = Math.min(arcH, Math.max(r.h * 0.14, w * 0.5));
    const up = j >= 0;
    ctx.beginPath();
    ctx.moveTo(a, y - 4);
    ctx.bezierCurveTo(a, y - 4 - h * 1.25, b, y - 4 - h * 1.25, b, y - 4);
    ctx.strokeStyle = [C.orange, C.pink, C.purple][i % 3]; ctx.lineWidth = 3.5; ctx.stroke();
    // arrow head at b
    const dir = up ? 1 : -1;
    ctx.beginPath(); ctx.moveTo(b, y - 3); ctx.lineTo(b - dir * 8, y - 12); ctx.lineTo(b - dir * 1, y - 14);
    ctx.fillStyle = [C.orange, C.pink, C.purple][i % 3]; ctx.fill();
    font(ctx, labelPx);
    ctx.fillStyle = INK;
    const txt = (j >= 0 ? '+' : '−') + Math.abs(j), tw = ctx.measureText(txt).width;
    const level = mx - tw / 2 < lastRight + 4 ? (lastLevel + 1) % 3 : 0;
    ctx.fillText(txt, mx, y - 4 - h * 0.95 - labelPx * 0.45 - level * labelPx * 1.05);
    lastRight = mx + tw / 2; lastLevel = level;
    pos += j;
  });
  // axis
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x0 - 8, y); ctx.lineTo(x1 + 8, y); ctx.stroke();
  const first = Math.ceil(from / tick) * tick;
  for (let n = first; n <= to + 1e-9; n += tick) {
    const major = n % label === 0 || n === from || n === to;
    ctx.lineWidth = major ? 3 : 1.6;
    ctx.beginPath(); ctx.moveTo(X(n), y - (major ? 9 : 5)); ctx.lineTo(X(n), y + (major ? 9 : 5)); ctx.stroke();
    if (n % label === 0 || n === from || n === to) {
      font(ctx, labelPx); ctx.fillStyle = INK; ctx.fillText(String(n).replace('-', '−'), X(n), y + 12 + labelPx * 0.7);
    }
  }
  if (v.start != null) dot(ctx, X(v.start), y, 7, C.blue, '#fff');
  if (jumps.length) dot(ctx, X(pos), y, 7, C.green, '#fff');
}

// -------------------------------------------------------------------- array
function dotArray(ctx, v, r, o) {
  const rows = Math.max(1, v.rows | 0), cols = Math.max(1, v.cols | 0);
  const cell = Math.min(r.w / cols, r.h / rows, 60);
  const gw = cell * cols, gh = cell * rows, gx = r.x + (r.w - gw) / 2, gy = r.y + (r.h - gh) / 2;
  roundRect(ctx, gx - 3, gy - 3, gw + 6, gh + 6, Math.min(12, cell * 0.3));
  ctx.fillStyle = 'rgba(61,139,255,0.10)'; ctx.fill();
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) dot(ctx, gx + (j + 0.5) * cell, gy + (i + 0.5) * cell, cell * 0.36, i % 2 ? C.blue : C.blueDark);
  }
}

// ------------------------------------------------------------------- groups
function groups(ctx, v, r, o) {
  const g = Math.max(1, v.groups | 0), size = Math.max(0, v.size | 0);
  // choose columns that give the biggest circles
  let best = null;
  for (let cols = 1; cols <= g; cols++) {
    const rows = Math.ceil(g / cols), d = Math.min(r.w / cols, r.h / rows);
    if (!best || d > best.d + 0.01) best = { cols, rows, d };
  }
  const d = Math.min(best.d, 150), cw = r.w / best.cols, ch = r.h / best.rows;
  const colors = [C.blue, C.orange, C.green, C.pink, C.purple];
  for (let k = 0; k < g; k++) {
    const row = Math.floor(k / best.cols), inRow = Math.min(best.cols, g - row * best.cols);
    const offX = (best.cols - inRow) * cw / 2;
    const cx = r.x + offX + (k % best.cols + 0.5) * cw, cy = r.y + (row + 0.5) * ch;
    const rad = d * 0.46;
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,211,77,0.35)'; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = '#e0a800'; ctx.stroke();
    const dc = Math.ceil(Math.sqrt(size)), dr = Math.ceil(size / dc), step = Math.min((rad * 1.5) / dc, (rad * 1.5) / dr);
    for (let i = 0; i < size; i++) {
      const rr = Math.floor(i / dc), inR = Math.min(dc, size - rr * dc);
      const px = cx + (i % dc - (inR - 1) / 2) * step, py = cy + (rr - (dr - 1) / 2) * step;
      dot(ctx, px, py, step * 0.36, colors[k % colors.length]);
    }
  }
}

// ------------------------------------------------------------------- base 10
function base10(ctx, v, r, o) {
  const value = Math.max(0, Math.floor(v.value));
  if (value >= 10000) { font(ctx, clamp(r.h * 0.3, o.minFont, 40)); ctx.fillStyle = INK; ctx.fillText(String(value), r.x + r.w / 2, r.y + r.h / 2); return; }
  const th = Math.floor(value / 1000), h = Math.floor((value % 1000) / 100), t = Math.floor((value % 100) / 10), u = value % 10;
  // layout in units (1 unit = one little cube). hundreds: 10x10 square, tens: 1x10 rod, ones: 1x1.
  const gap = 1.2;
  const onesCols = Math.ceil(u / 5);
  let best = null;
  for (const hRows of [1, 2, 3]) {
    const hCols = Math.ceil((h + th * 10) / hRows);
    const hW = hCols ? hCols * (10 + gap) : 0, hH = hCols ? hRows * (10 + gap) - gap : 0;
    const tW = t * (1 + gap * 0.5), oW = onesCols * (1 + gap * 0.5);
    const parts = [hW, tW, oW].filter((x) => x > 0).length;
    const totalW = hW + tW + oW + Math.max(0, parts - 1) * 2 - (hCols ? gap : 0);
    const totalH = Math.max(hH, t ? 10 : 0, u ? Math.min(5, u) : 0, 1);
    const k = Math.min(r.w / Math.max(totalW, 1), r.h / totalH);
    if (!best || k > best.k + 1e-6) best = { k, hRows, hCols, hW, tW, oW, totalW, totalH };
  }
  const k = Math.min(best.k, 14);
  let x = r.x + (r.w - best.totalW * k) / 2;
  const cy = r.y + r.h / 2;
  const showLines = k >= 4;
  // hundreds (and thousands drawn as hundreds blocks x10 - rare)
  const blocks = h + th * 10;
  for (let b = 0; b < blocks; b++) {
    const col = Math.floor(b / best.hRows), row = b % best.hRows;
    const bx = x + col * (10 + gap) * k, by = cy - (best.hRows * (10 + gap) - gap) * k / 2 + row * (10 + gap) * k;
    roundRect(ctx, bx, by, 10 * k, 10 * k, k * 0.6);
    ctx.fillStyle = '#9ec8ff'; ctx.fill(); ctx.lineWidth = Math.max(1.5, k * 0.25); ctx.strokeStyle = C.blueDark; ctx.stroke();
    if (showLines) {
      ctx.strokeStyle = 'rgba(36,89,184,0.35)'; ctx.lineWidth = 1;
      for (let i = 1; i < 10; i++) {
        ctx.beginPath(); ctx.moveTo(bx + i * k, by); ctx.lineTo(bx + i * k, by + 10 * k);
        ctx.moveTo(bx, by + i * k); ctx.lineTo(bx + 10 * k, by + i * k); ctx.stroke();
      }
    }
  }
  if (blocks) x += best.hW * k + 2 * k - gap * k;
  // tens
  for (let i = 0; i < t; i++) {
    const bx = x + i * (1 + gap * 0.5) * k, by = cy - 5 * k;
    roundRect(ctx, bx, by, k, 10 * k, k * 0.3);
    ctx.fillStyle = '#ffd98a'; ctx.fill(); ctx.lineWidth = Math.max(1.2, k * 0.2); ctx.strokeStyle = C.orangeDark; ctx.stroke();
    if (k >= 5) {
      ctx.strokeStyle = 'rgba(192,106,0,0.45)'; ctx.lineWidth = 1;
      for (let j = 1; j < 10; j++) { ctx.beginPath(); ctx.moveTo(bx, by + j * k); ctx.lineTo(bx + k, by + j * k); ctx.stroke(); }
    }
  }
  if (t) x += best.tW * k + 2 * k;
  // ones
  for (let i = 0; i < u; i++) {
    const col = Math.floor(i / 5), row = i % 5, n = Math.min(5, u - col * 5);
    const bx = x + col * (1 + gap * 0.5) * k, by = cy - (n * k) / 2 + row * k;
    roundRect(ctx, bx, by, k * 0.95, k * 0.95, k * 0.2);
    ctx.fillStyle = '#8ee6a8'; ctx.fill(); ctx.lineWidth = Math.max(1, k * 0.18); ctx.strokeStyle = C.greenDark; ctx.stroke();
  }
}

// ----------------------------------------------------------------- fraction
function fraction(ctx, v, r, o) {
  const den = Math.max(1, v.den | 0), num = Math.max(0, v.num | 0);
  const wholes = Math.max(1, Math.ceil(num / den));
  const style = o.style || (r.w / Math.max(r.h, 1) > 2.6 || den > 12 ? 'bar' : 'pie');
  const colors = ['#ff9f2e', '#ffe0b0'];
  if (style === 'pie') {
    const d = Math.min(r.w / wholes, r.h, 220), rad = d * 0.46;
    for (let w = 0; w < wholes; w++) {
      const cx = r.x + (r.w - wholes * d) / 2 + (w + 0.5) * d, cy = r.y + r.h / 2;
      for (let i = 0; i < den; i++) {
        const a0 = -Math.PI / 2 + (i / den) * Math.PI * 2, a1 = -Math.PI / 2 + ((i + 1) / den) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, rad, a0, a1); ctx.closePath();
        ctx.fillStyle = w * den + i < num ? colors[0] : colors[1]; ctx.fill();
        ctx.lineWidth = 2.5; ctx.strokeStyle = C.orangeDark; ctx.stroke();
      }
      if (den === 1) { ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.lineWidth = 2.5; ctx.strokeStyle = C.orangeDark; ctx.stroke(); }
    }
  } else {
    const gapW = 10, bw = (r.w - (wholes - 1) * gapW) / wholes, bh = Math.min(r.h * 0.7, 70, bw);
    const by = r.y + (r.h - bh) / 2;
    for (let w = 0; w < wholes; w++) {
      const bx = r.x + w * (bw + gapW), pw = bw / den;
      for (let i = 0; i < den; i++) {
        ctx.fillStyle = w * den + i < num ? colors[0] : colors[1];
        ctx.fillRect(bx + i * pw, by, pw, bh);
        ctx.lineWidth = 2.5; ctx.strokeStyle = C.orangeDark; ctx.strokeRect(bx + i * pw, by, pw, bh);
      }
    }
  }
}

// --------------------------------------------------------------------- dots
function dots(ctx, v, r, o) {
  const n = Math.max(0, Math.floor(v.n));
  const frames = Math.max(1, Math.ceil(n / 10));
  // frames laid out in a grid; each frame = 2 rows x 5 cols
  let best = null;
  for (let cols = 1; cols <= frames; cols++) {
    const rows = Math.ceil(frames / cols);
    const cell = Math.min(r.w / (cols * 5 + (cols - 1) * 0.6), r.h / (rows * 2 + (rows - 1) * 0.6));
    if (!best || cell > best.cell) best = { cols, rows, cell };
  }
  const cell = Math.min(best.cell, 56), fw = cell * 5, fh = cell * 2, g = cell * 0.6;
  const totW = best.cols * fw + (best.cols - 1) * g, totH = best.rows * fh + (best.rows - 1) * g;
  const ox = r.x + (r.w - totW) / 2, oy = r.y + (r.h - totH) / 2;
  let placed = 0;
  for (let f = 0; f < frames; f++) {
    const fx = ox + (f % best.cols) * (fw + g), fy = oy + Math.floor(f / best.cols) * (fh + g);
    roundRect(ctx, fx, fy, fw, fh, cell * 0.15);
    ctx.fillStyle = 'rgba(61,139,255,0.10)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(36,89,184,0.55)'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(fx, fy + cell); ctx.lineTo(fx + fw, fy + cell); ctx.stroke();
    for (let i = 0; i < 10 && placed < n; i++, placed++) {
      const col = i % 5, row = Math.floor(i / 5);
      dot(ctx, fx + (col + 0.5) * cell, fy + (row + 0.5) * cell, cell * 0.36, row ? C.orange : C.red);
    }
  }
}

// -------------------------------------------------------------------- money
const DENOMS = [1000, 500, 200, 100, 50, 20, 10, 5, 1];
const NOTE_COLOR = { 50: ['#bfe8a8', '#5a9a3a'], 100: ['#ffb3a6', '#c2523f'], 200: ['#ffd9a0', '#c27a1f'], 500: ['#d9c2f2', '#7d52b8'], 1000: ['#a8d4ff', '#2f6fc0'] };
const COIN_COLOR = { 1: ['#e6e8ee', '#8a8f9c'], 5: ['#e6e8ee', '#8a8f9c'], 10: ['#e6e8ee', '#8a8f9c'], 20: ['#ffd96a', '#b8860b'] };
const COIN_D = { 1: 0.78, 5: 0.9, 10: 0.84, 20: 1.0 };   // relative diameters

export function MONEY_PARTS(kr) {
  let left = Math.max(0, Math.floor(kr));
  const out = [];
  for (const d of DENOMS) { while (left >= d && out.length < 60) { out.push(d); left -= d; } }
  return out;
}

function money(ctx, v, r, o) {
  const parts = MONEY_PARTS(v.kr);
  if (!parts.length) return;
  // item sizes at unit scale s (coin 20 kr diameter = s); notes 2.4s x 1.25s
  const size = (d) => (d >= 50 ? { w: 2.4, h: 1.25 } : { w: COIN_D[d], h: COIN_D[d] });
  const place = (s) => {
    const gap = s * 0.18, pos = [];
    let x = 0, y = 0, rowH = 0, maxX = 0;
    for (const d of parts) {
      const z = size(d), w = z.w * s, h = z.h * s;
      if (x > 0 && x + w > r.w) { x = 0; y += rowH + gap; rowH = 0; }
      pos.push({ d, x, y, w, h }); x += w + gap; rowH = Math.max(rowH, h); maxX = Math.max(maxX, x - gap);
    }
    return { pos, w: maxX, h: y + rowH };
  };
  let lo = 4, hi = 120, best = place(lo);
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) / 2, p = place(mid);
    if (p.h <= r.h && p.w <= r.w) { lo = mid; best = p; } else hi = mid;
  }
  const ox = r.x + (r.w - best.w) / 2, oy = r.y + (r.h - best.h) / 2;
  const s = lo;
  for (const it of best.pos) {
    const x = ox + it.x, y = oy + it.y;
    if (it.d >= 50) {
      const [fill, edge] = NOTE_COLOR[it.d];
      roundRect(ctx, x, y, it.w, it.h, s * 0.12); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = Math.max(1.5, s * 0.05); ctx.strokeStyle = edge; ctx.stroke();
      roundRect(ctx, x + it.w * 0.05, y + it.h * 0.1, it.w * 0.9, it.h * 0.8, s * 0.08); ctx.lineWidth = 1; ctx.stroke();
      font(ctx, Math.max(8, Math.min(s * 0.5, it.w * 0.34)));
      ctx.fillStyle = INK; ctx.fillText(String(it.d), x + it.w / 2, y + it.h * 0.42);
      font(ctx, Math.max(7, s * 0.24)); ctx.fillText('kroner', x + it.w / 2, y + it.h * 0.75);
    } else {
      const [fill, edge] = COIN_COLOR[it.d], cx = x + it.w / 2, cy = y + it.h / 2, rad = it.w / 2;
      dot(ctx, cx, cy, rad, fill, edge);
      if (it.d !== 20) { ctx.beginPath(); ctx.arc(cx, cy, rad * 0.78, 0, Math.PI * 2); ctx.lineWidth = 1; ctx.strokeStyle = edge; ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(cx, cy, rad * 0.7, 0, Math.PI * 2); ctx.lineWidth = Math.max(1, s * 0.05); ctx.strokeStyle = '#d6e0ea'; ctx.stroke(); }
      font(ctx, Math.max(8, rad * 0.95)); ctx.fillStyle = INK; ctx.fillText(String(it.d), cx, cy + rad * 0.04);
    }
  }
}
