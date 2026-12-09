// Canvas rendering of the adventure map (dynamic layer). The static landscape (ground, scenery, barriers) is
// pre-rendered into cached tiles by terrain.js; this file draws trails, fog, nodes, gates, chests, the player.
//
// const r = createRenderer(layout, content);
// r.draw(ctx, cam, size, vs, t) -> { pending }   pending = terrain tiles are still being built (redraw soon)
//   cam  = { x, y, scale }          world point at the viewport centre + zoom (css px per world unit)
//   size = { w, h, dpr }            viewport in css px
//   vs   = { regions: {id: regionStatus}, legs: {legId: legStatus}, stations: {id: stationStatus},
//            chests: {id: {earned, claimed}}, suggested: Set<sid>, playerAt: nodeId|null, avatar: '🙂',
//            selectedId: nodeId|null }
//   t    = time in ms (animations)

import { createTerrain, lscape } from './terrain.js';

const FONT = '"Trebuchet MS", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const EMOJI_FONT = (px, bold = false) => `${bold ? 'bold ' : ''}${px}px ${FONT}`;
const TAU = Math.PI * 2;

export const NODE_R = { station: 30, guard: 40, hub: 40, gate: 62, chest: 32 };
// nodes grow a little when zoomed out so they stay tappable
export const sizeK = (scale) => Math.max(1, Math.min(2.1, Math.pow(1.1 / Math.max(0.05, scale), 0.62)));

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

function rrect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function emoji(ctx, ch, x, y, px, alpha = 1) {
  if (alpha !== 1) ctx.globalAlpha *= alpha;
  ctx.font = EMOJI_FONT(px); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(ch, x, y + px * 0.06);
  if (alpha !== 1) ctx.globalAlpha /= alpha;
}
function pill(ctx, text, x, y, px, { bg = 'rgba(15,20,70,0.85)', fg = '#fff', pad = 9, stroke = null } = {}) {
  ctx.font = EMOJI_FONT(px, true);
  const w = ctx.measureText(text).width + pad * 2, h = px + 9;
  rrect(ctx, x - w / 2, y - h / 2, w, h, h / 2);
  ctx.fillStyle = bg; ctx.fill();
  if (stroke) { ctx.lineWidth = 2; ctx.strokeStyle = stroke; ctx.stroke(); }
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
}
function lighten(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => clamp(Math.round(v + (255 - v) * f), 0, 255));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export function createRenderer(layout, content) {
  const subjects = (content.index && content.index.subjects) || {};
  const terrain = createTerrain(layout);
  const legById = new Map(layout.legs.map((l) => [l.id, l]));
  const subjOf = (n) => subjects[n.subject] || {};
  const colLegs = [];
  for (let c = 0; c < layout.columns; c++) colLegs.push(layout.legs.filter((l) => l.column === c).sort((a, b) => b.y0 - a.y0));   // bottom first
  const trails = layout.trails.map((t) => {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const [x, y] of t.pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return { ...t, x0: x0 - 40, x1: x1 + 40, y0: y0 - 40, y1: y1 + 40, A: layout.nodeById.get(t.a), B: layout.nodeById.get(t.b) };
  });

  const legStat = (vs, legId) => (vs.legs && vs.legs[legId]) || null;
  function legOpen(vs, leg) {
    const ls = legStat(vs, leg.id);
    if (ls) return !!ls.open;
    const rs = vs.regions[leg.regionId];
    return !!(rs && rs.open && leg.index === 0);
  }
  function nodeOpen(n, vs) {
    if (n.kind === 'station' || n.kind === 'guard') { const s = vs.stations[n.id]; return !!(s && s.open); }
    if (n.kind === 'hub') { if (n.id === 'start') return true; const rs = vs.regions[n.regionId]; return !!(rs && rs.open); }
    if (n.kind === 'gate') { const l = legById.get(n.legId); return l ? legOpen(vs, l) : true; }
    return true;
  }

  // ----- trails (dirt roads) -----
  const pathOf = (t) => { const p = new Path2D(); p.moveTo(t.pts[0][0], t.pts[0][1]); for (let i = 1; i < t.pts.length; i++) p.lineTo(t.pts[i][0], t.pts[i][1]); return p; };
  for (const t of trails) t.path = pathOf(t);

  function drawTrails(ctx, view, vs) {
    const groups = { locked: [], open: [], walked: [] };
    for (const t of trails) {
      if (t.x1 < view.x0 || t.x0 > view.x1 || t.y1 < view.y0 || t.y0 > view.y1) continue;
      const B = t.B;
      let cls = nodeOpen(B, vs) ? 'open' : 'locked';
      if (B.kind === 'gate' && cls === 'open') { const ls = legStat(vs, B.legId); if (ls && !ls.gateOpen && !B.last) cls = 'open'; }
      if (cls === 'open' && (B.kind === 'station' || B.kind === 'guard')) { const s = vs.stations[B.id]; if (s && s.gems && s.gems.some(Boolean)) cls = 'walked'; }
      if (cls !== 'locked' && t.A.kind === 'gate' && !(vs.stations[B.id] && vs.stations[B.id].open) && B.kind !== 'hub') cls = 'locked';
      groups[cls].push(t);
    }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const byLand = (list, fn) => {
      const m = new Map();
      for (const t of list) { const lg = legById.get(t.legId) || (t.A && legById.get(t.A.legId)); const k = lg ? lg.landscape : 'default'; (m.get(k) || m.set(k, []).get(k)).push(t); }
      for (const [k, arr] of m) fn(k, arr);
    };
    const stroke = (arr, w, style) => { ctx.lineWidth = w; ctx.strokeStyle = style; for (const t of arr) ctx.stroke(t.path); };
    for (const cls of ['locked', 'open', 'walked']) {
      const k = cls === 'locked' ? 0.82 : 1;
      byLand(groups[cls], (land, arr) => {
        const dirt = lscape(land).dirt;
        ctx.globalAlpha = cls === 'locked' ? 0.7 : 1;
        stroke(arr, 74 * k, 'rgba(40,25,5,0.07)');
        stroke(arr, 62 * k, 'rgba(40,25,5,0.13)');
        stroke(arr, 52 * k, 'rgba(40,25,5,0.2)');
        stroke(arr, 44 * k, cls === 'walked' ? lighten(dirt, 0.28) : dirt);
        stroke(arr, 24 * k, cls === 'walked' ? lighten(dirt, 0.5) : lighten(dirt, 0.22));
        ctx.globalAlpha = 1;
      });
    }
  }

  // ----- fog over locked legs -----
  function fogRuns(vs) {
    const runs = [];
    for (let c = 0; c < colLegs.length; c++) {
      let cur = null;
      for (const leg of colLegs[c]) {   // bottom first
        if (!legOpen(vs, leg)) {
          if (!cur) { cur = { x0: leg.x0, x1: leg.x1, yb: leg.y1, yt: leg.y0, landscape: leg.landscape }; runs.push(cur); } else cur.yt = leg.y0;
        } else cur = null;
      }
    }
    return runs;
  }
  function drawFog(ctx, view, runs, t) {
    for (const r of runs) {
      const top = Math.max(r.yt, view.y0 - 10), bot = Math.min(r.yb, view.y1 + 10);
      if (bot <= top || r.x1 < view.x0 || r.x0 > view.x1) continue;
      const len = r.yb - r.yt;
      const g = ctx.createLinearGradient(0, r.yb, 0, r.yt);
      g.addColorStop(0, 'rgba(196,208,238,0)');
      g.addColorStop(Math.min(0.4, 650 / len), 'rgba(196,208,238,0.34)');
      g.addColorStop(1, 'rgba(176,190,228,0.5)');
      ctx.fillStyle = g; ctx.fillRect(Math.max(r.x0, view.x0 - 5), top, Math.min(r.x1, view.x1 + 5) - Math.max(r.x0, view.x0 - 5), bot - top);
      // drifting puffs
      const CELL = 330;
      for (let gy = Math.floor(top / CELL); gy <= Math.floor(bot / CELL); gy++) for (let gx = Math.floor(Math.max(r.x0, view.x0) / CELL); gx <= Math.floor(Math.min(r.x1, view.x1) / CELL); gx++) {
        const h = hashStr(`${gx},${gy}`);
        if ((h & 3) === 0) continue;
        const x = gx * CELL + ((h >> 3) % CELL) + Math.sin(t / 4200 + h % 7) * 24, y = gy * CELL + ((h >> 12) % CELL);
        if (y > r.yb - 180 || y < r.yt) continue;
        const rad = 130 + (h % 90);
        const rg = ctx.createRadialGradient(x, y, 0, x, y, rad);
        rg.addColorStop(0, 'rgba(240,244,255,0.5)'); rg.addColorStop(1, 'rgba(240,244,255,0)');
        ctx.fillStyle = rg; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
    }
  }
  function drawComingSoon(ctx, view, t) {
    for (let c = 0; c < colLegs.length; c++) {
      const legs = colLegs[c];
      if (!legs.length) continue;
      const top = legs[legs.length - 1];
      if (top.y0 - 200 > view.y1 || top.x1 < view.x0 || top.x0 > view.x1) continue;
      const g = ctx.createLinearGradient(0, top.y0 + 60, 0, 0);
      g.addColorStop(0, 'rgba(150,160,215,0)'); g.addColorStop(0.18, 'rgba(120,130,200,0.8)'); g.addColorStop(1, '#2a2f6e');
      ctx.fillStyle = g; ctx.fillRect(top.x0, 0, top.x1 - top.x0, top.y0 + 60);
      const cx = (top.x0 + top.x1) / 2;
      ctx.fillStyle = '#fff';
      for (let i = 0; i < 16; i++) {
        const h = hashStr('cs' + c + i);
        const x = top.x0 + (h % (top.x1 - top.x0)), y = 200 + ((h >> 8) % Math.max(300, top.y0 - 400));
        emoji(ctx, i % 3 ? '☁️' : '✨', x + Math.sin(t / 2200 + i) * 14, y, 80 + (h % 60), 0.5);
      }
      const cy = Math.max(300, top.y0 - 560);
      emoji(ctx, '🌫️', cx, cy - 90, 110);
      pill(ctx, 'Kommer snart', cx, cy + 20, 56, { bg: 'rgba(15,20,70,0.82)', pad: 34 });
    }
  }

  // ----- nodes -----
  function gemRow(ctx, y, gems, gemCh) {
    for (let i = 0; i < 3; i++) {
      const gx = (i - 1) * 19;
      if (gems && gems[i]) emoji(ctx, gemCh, gx, y, 19);
      else { ctx.beginPath(); ctx.arc(gx, y, 6.5, 0, TAU); ctx.fillStyle = 'rgba(10,15,60,0.55)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.stroke(); }
    }
  }
  function drawStation(ctx, n, vs, k, t) {
    const st = vs.stations[n.id] || { open: false, gems: [false, false, false], dueCount: 0 };
    const sj = subjOf(n);
    const color = sj.color || '#3d8bff';
    const gemCh = sj.gemEmoji || '🔷';
    const isGuard = n.kind === 'guard';
    const r = NODE_R[n.kind];
    const done = st.gems && st.gems.every(Boolean);
    const locked = !st.open;
    const info = content.stations && content.stations.get ? content.stations.get(n.id) : null;
    const mix = !isGuard && (info ? info.kind === 'mix' : /blandet|mix/i.test(n.id));
    const ring = locked ? '#59608f' : done ? '#ffc400' : isGuard ? '#ff5a4d' : mix ? '#ff4fb8' : color;
    ctx.save(); ctx.translate(n.x, n.y); ctx.scale(k, k);
    if (done) { ctx.beginPath(); ctx.arc(0, 0, r + 10, 0, TAU); ctx.fillStyle = 'rgba(255,210,63,0.4)'; ctx.fill(); }
    ctx.beginPath(); ctx.ellipse(0, r * 0.95, r * 0.95, r * 0.3, 0, 0, TAU); ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU);
    ctx.fillStyle = locked ? '#a4abcb' : '#fffaf0'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = ring; ctx.stroke();
    if (mix && !locked) { ctx.beginPath(); ctx.arc(0, 0, r - 7, 0, TAU); ctx.lineWidth = 2; ctx.setLineDash([4, 5]); ctx.strokeStyle = ring; ctx.stroke(); ctx.setLineDash([]); }
    emoji(ctx, n.emoji || '⭐', 0, 0, isGuard ? 44 : 33, locked ? 0.42 : 1);
    if (locked) {
      ctx.beginPath(); ctx.arc(r * 0.72, -r * 0.72, 14, 0, TAU); ctx.fillStyle = '#39406f'; ctx.fill();
      emoji(ctx, '🔒', r * 0.72, -r * 0.72, 17);
    }
    if (st.dueCount > 0 && !locked) {
      ctx.beginPath(); ctx.arc(-r * 0.75, -r * 0.75, 15, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = '#8a5cff'; ctx.stroke();
      ctx.save(); ctx.translate(-r * 0.75, -r * 0.75); ctx.rotate(t / 700); emoji(ctx, '🌀', 0, 0, 20); ctx.restore();
    }
    gemRow(ctx, r + 14, st.gems, gemCh);
    ctx.restore();
  }
  function drawLabel(ctx, n, vs, k) {
    const st = vs.stations[n.id];
    if (!st || !st.open) return;
    const r = NODE_R[n.kind];
    ctx.save(); ctx.translate(n.x, n.y); ctx.scale(k, k);
    pill(ctx, n.title, 0, r + 39, 15, { bg: 'rgba(15,20,70,0.82)', pad: 9 });
    ctx.restore();
  }
  function drawHub(ctx, n, vs, k) {
    const rs = n.regionId ? vs.regions[n.regionId] : null;
    const r = NODE_R.hub;
    ctx.save(); ctx.translate(n.x, n.y); ctx.scale(k, k);
    ctx.beginPath(); ctx.ellipse(0, r * 0.9, r, r * 0.3, 0, 0, TAU); ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = '#fff3c9'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = '#d9822b'; ctx.stroke();
    emoji(ctx, n.emoji, 0, 0, 42);
    const sj = subjOf(n);
    const label = n.id === 'start' ? 'Start' : n.title + (rs ? `  ${rs.gems}/${rs.gemTotal} ${sj.gemEmoji || '🔷'}` : '');
    pill(ctx, label, 0, r + 28, 20, { bg: 'rgba(15,20,70,0.88)', pad: 13 });
    ctx.restore();
  }

  // gate structures, local coordinates (gate at 0,0, opening 200 wide)
  function arch(ctx, open, pal, t, wood) {
    // pillars
    ctx.fillStyle = pal.dark; ctx.fillRect(-92, -90, 44, 138); ctx.fillRect(48, -90, 44, 138);
    ctx.fillStyle = pal.light; ctx.fillRect(-92, -90, 18, 138); ctx.fillRect(48, -90, 18, 138);
    ctx.fillStyle = pal.cap; rrect(ctx, -100, -104, 60, 22, 6); ctx.fill(); rrect(ctx, 40, -104, 60, 22, 6); ctx.fill();
    // opening + door
    ctx.beginPath(); ctx.moveTo(-48, 48); ctx.lineTo(-48, -52); ctx.arc(0, -52, 48, Math.PI, 0); ctx.lineTo(48, 48); ctx.closePath();
    if (open) {
      const g = ctx.createRadialGradient(0, -10, 6, 0, -10, 80); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#fff3a8'); g.addColorStop(1, 'rgba(255,214,90,0.7)');
      ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = 7; ctx.strokeStyle = '#ffc400'; ctx.stroke();
      emoji(ctx, '✨', Math.sin(t / 500) * 12, -26 + Math.cos(t / 450) * 6, 38);
    } else {
      ctx.fillStyle = wood; ctx.fill();
      ctx.save(); ctx.clip();
      ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 3;
      for (let x = -36; x <= 36; x += 24) { ctx.beginPath(); ctx.moveTo(x, -110); ctx.lineTo(x, 60); ctx.stroke(); }
      ctx.fillStyle = 'rgba(30,25,30,0.55)'; ctx.fillRect(-60, -34, 120, 10); ctx.fillRect(-60, 8, 120, 10);
      ctx.restore();
      ctx.lineWidth = 7; ctx.strokeStyle = pal.cap; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -8, 17, 0, TAU); ctx.fillStyle = '#2a2340'; ctx.fill();
      emoji(ctx, '🔒', 0, -8, 22);
    }
  }
  const PAL = {
    cliff: { dark: '#6d6f7c', light: '#9a9cab', cap: '#8a8c9c', wood: '#7a5230' },
    castle: { dark: '#a49c8c', light: '#cfc7b6', cap: '#bdb5a4', wood: '#6a4524' },
    hedge: { dark: '#2e7a3c', light: '#58b05a', cap: '#3f9a4a', wood: '#8a5a2c' },
    ice: { dark: '#7fc0e4', light: '#e6f8ff', cap: '#b6e4f8', wood: '#b5e0f5' },
  };
  function drawGateShape(ctx, style, open, t) {
    if (style === 'bridge') {
      ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(-58, -78, 126, 172);
      ctx.fillStyle = '#9b6b3a'; ctx.fillRect(-60, -96, 120, 188);
      ctx.strokeStyle = '#6e4724'; ctx.lineWidth = 3;
      for (let y = -90; y < 92; y += 16) { ctx.beginPath(); ctx.moveTo(-60, y); ctx.lineTo(60, y); ctx.stroke(); }
      ctx.fillStyle = '#c28a52'; ctx.fillRect(-60, -96, 12, 188);
      ctx.fillStyle = '#5b3a1e'; ctx.fillRect(-70, -100, 12, 196); ctx.fillRect(58, -100, 12, 196);
      for (const y of [-100, -50, 0, 50, 92]) { ctx.fillStyle = '#7a5230'; ctx.fillRect(-76, y - 6, 24, 14); ctx.fillRect(52, y - 6, 24, 14); }
      if (open) emoji(ctx, '✨', Math.sin(t / 500) * 14, Math.cos(t / 450) * 8, 40);
      else {
        ctx.fillStyle = '#e8e2d4'; ctx.fillRect(-72, -14, 144, 22);
        ctx.fillStyle = '#d63a3a'; for (let x = -72; x < 72; x += 36) ctx.fillRect(x, -14, 18, 22);
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.strokeRect(-72, -14, 144, 22);
        ctx.beginPath(); ctx.arc(0, -3, 20, 0, TAU); ctx.fillStyle = '#2a2340'; ctx.fill(); emoji(ctx, '🔒', 0, -3, 26);
      }
    } else if (style === 'portal') {
      const R = 74;
      const g = ctx.createRadialGradient(0, -10, 6, 0, -10, R);
      if (open) { g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, 'rgba(150,230,255,0.95)'); g.addColorStop(1, 'rgba(160,120,255,0.8)'); }
      else { g.addColorStop(0, '#1a1040'); g.addColorStop(1, '#3a2a70'); }
      ctx.beginPath(); ctx.ellipse(0, -10, R * 0.8, R, 0, 0, TAU); ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = 12; ctx.strokeStyle = open ? '#9ff2ff' : '#6a5ac0'; ctx.stroke();
      ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.setLineDash([10, 16]); ctx.lineDashOffset = -t / 40; ctx.beginPath(); ctx.ellipse(0, -10, R * 0.8 + 12, R + 12, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      if (open) emoji(ctx, '✨', Math.sin(t / 400) * 14, -10, 40); else emoji(ctx, '🔒', 0, -10, 34);
    } else {
      const p = PAL[style] || PAL.hedge;
      if (style === 'castle') {   // towers
        for (const sx of [-1, 1]) {
          ctx.fillStyle = '#a49c8c'; ctx.fillRect(sx * 112 - 28, -150, 56, 190); ctx.fillStyle = '#cfc7b6'; ctx.fillRect(sx * 112 - 28, -150, 20, 190);
          ctx.fillStyle = '#c0453a'; ctx.beginPath(); ctx.moveTo(sx * 112 - 38, -148); ctx.lineTo(sx * 112, -216); ctx.lineTo(sx * 112 + 38, -148); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#2a2340'; ctx.fillRect(sx * 112 - 5, -100, 10, 24);
        }
      }
      arch(ctx, open, p, t, p.wood);
    }
  }
  function drawGate(ctx, n, vs, k, t) {
    const ls = legStat(vs, n.legId) || (vs.regions[n.regionId] ? { gems: vs.regions[n.regionId].gems, gateNeed: vs.regions[n.regionId].gateNeed, gateOpen: vs.regions[n.regionId].gateOpen } : { gems: 0, gateNeed: 0, gateOpen: false });
    const sj = subjOf(n);
    const open = !!ls.gateOpen;
    ctx.save(); ctx.translate(n.x, n.y); ctx.scale(k * 0.86, k * 0.86);
    // beacon so the gate can be found through the fog / from far away
    const pulse = 0.5 + 0.12 * Math.sin(t / 700);
    const R = open ? 150 : 190;
    const gg = ctx.createRadialGradient(0, -10, 14, 0, -10, R);
    gg.addColorStop(0, open ? `rgba(160,255,190,${pulse})` : `rgba(255,226,120,${pulse + 0.1})`); gg.addColorStop(1, 'rgba(255,226,120,0)');
    ctx.fillStyle = gg; ctx.fillRect(-R, -R - 10, R * 2, R * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(0, 52, 120, 22, 0, 0, TAU); ctx.fill();
    drawGateShape(ctx, n.gateStyle || (n.last ? 'castle' : 'hedge'), open, t);
    const label = open ? 'Åpen ✓' : `${ls.gems} / ${ls.gateNeed} ${sj.gemEmoji || '🔷'}`;
    pill(ctx, label, 0, 96, 22, { bg: open ? '#2e9d4f' : 'rgba(15,20,70,0.92)', stroke: open ? '#b8ffcb' : '#ffd23f', pad: 14 });
    ctx.restore();
  }
  function drawChest(ctx, n, vs, k, t, fogged) {
    const cs = vs.chests[n.id] || { earned: false, claimed: false };
    const bob = cs.earned && !cs.claimed ? Math.abs(Math.sin(t / 260)) * 9 : 0;
    ctx.save(); ctx.translate(n.x, n.y); ctx.scale(k, k);
    // little clearing
    const cl = ctx.createRadialGradient(0, 8, 10, 0, 8, 86); cl.addColorStop(0, 'rgba(255,240,190,0.55)'); cl.addColorStop(1, 'rgba(255,240,190,0)');
    ctx.fillStyle = cl; ctx.fillRect(-90, -80, 180, 180);
    const glowA = cs.claimed ? 0 : cs.earned ? 0.75 + 0.25 * Math.sin(t / 220) : 0.5 + 0.18 * Math.sin(t / 600 + n.x);
    if (glowA > 0) {
      const R = cs.earned ? 110 : fogged ? 100 : 80;
      const gg = ctx.createRadialGradient(0, 0, 4, 0, 0, R);
      gg.addColorStop(0, `rgba(255,225,100,${glowA})`); gg.addColorStop(1, 'rgba(255,225,100,0)');
      ctx.fillStyle = gg; ctx.fillRect(-R, -R, R * 2, R * 2);
    }
    ctx.beginPath(); ctx.ellipse(0, 26, 26, 8, 0, 0, TAU); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill();
    if (cs.claimed) {
      ctx.beginPath(); ctx.arc(0, 0, 28, 0, TAU); ctx.fillStyle = '#fff3c9'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#ffc400'; ctx.stroke();
      emoji(ctx, n.emoji || '🎁', 0, 0, 34);
    } else {
      emoji(ctx, '🎁', 0, -bob, cs.earned ? 56 : 48, cs.earned ? 1 : 0.95);
      if (cs.earned) {
        for (let i = 0; i < 3; i++) { const a = t / 500 + i * 2.1; emoji(ctx, '✨', Math.cos(a) * 38, -bob + Math.sin(a) * 30, 18); }
        pill(ctx, 'Trykk!', 0, -48 - bob, 16, { bg: '#ff4fb8', pad: 10 });
      }
    }
    ctx.restore();
  }

  function draw(ctx, cam, size, vs, t) {
    const { w, h, dpr } = size;
    const s = cam.scale;
    const k = sizeK(s);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#2a2f6e'; ctx.fillRect(0, 0, w, h);
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * (w / 2 - cam.x * s), dpr * (h / 2 - cam.y * s));
    const view = { x0: cam.x - w / 2 / s, x1: cam.x + w / 2 / s, y0: cam.y - h / 2 / s, y1: cam.y + h / 2 / s };
    const inView = (n, m = 120) => n.x > view.x0 - m && n.x < view.x1 + m && n.y > view.y0 - m && n.y < view.y1 + m;
    ctx.save();
    const res = terrain.drawTiles(ctx, view, s, dpr, 11);
    drawComingSoon(ctx, view, t);
    drawTrails(ctx, view, vs);
    // stations (they stay under the fog when their leg is locked)
    const vis = layout.nodes.filter((n) => inView(n, 160));
    for (const n of vis) if (n.kind === 'station' || n.kind === 'guard') drawStation(ctx, n, vs, k, t);
    const runs = fogRuns(vs);
    drawFog(ctx, view, runs, t);
    const fogged = (n) => { const l = legById.get(n.legId); return l ? !legOpen(vs, l) : false; };
    for (const n of vis) {
      if (n.kind === 'hub') drawHub(ctx, n, vs, k);
      else if (n.kind === 'gate') drawGate(ctx, n, vs, k, t);
      else if (n.kind === 'chest') drawChest(ctx, n, vs, k, t, fogged(n));
    }
    // suggested rings (today's missions)
    for (const n of vis) {
      if (!vs.suggested || !vs.suggested.has(n.id)) continue;
      const r = (NODE_R[n.kind] + 9 + Math.sin(t / 280) * 4) * k;
      ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, TAU); ctx.lineWidth = 5 * Math.sqrt(k); ctx.strokeStyle = `rgba(255,210,63,${0.65 + 0.3 * Math.sin(t / 280)})`; ctx.stroke();
    }
    const sel = vs.selectedId && layout.nodeById.get(vs.selectedId);
    if (sel) { ctx.beginPath(); ctx.arc(sel.x, sel.y, (sel.kind === 'gate' ? 80 : NODE_R[sel.kind] + 7) * k, 0, TAU); ctx.lineWidth = 5 * Math.sqrt(k); ctx.strokeStyle = '#35e0ff'; ctx.stroke(); }
    // player avatar
    const pn = vs.playerAt && layout.nodeById.get(vs.playerAt);
    if (pn) {
      const px = pn.x - (NODE_R[pn.kind === 'gate' ? 'station' : pn.kind] + 30) * k, py = pn.y - 10 + Math.sin(t / 380) * 4;
      ctx.save(); ctx.translate(px, py); ctx.scale(k, k);
      ctx.beginPath(); ctx.ellipse(0, 34, 22, 7, 0, 0, TAU); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, 25, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#ff4fb8'; ctx.stroke();
      emoji(ctx, vs.avatar || '🙂', 0, 0, 31);
      ctx.restore();
    }
    // labels last, only when zoomed in enough to read
    for (const n of vis) {
      if (n.kind !== 'station' && n.kind !== 'guard') continue;
      if (s >= 0.85 || n.id === vs.playerAt || n.id === vs.selectedId) drawLabel(ctx, n, vs, k);
    }
    ctx.restore();
    return res;
  }

  return { draw, nodeOpen, terrain };
}
