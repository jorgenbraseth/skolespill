// Canvas rendering of the adventure map. Pure drawing: all game state arrives as a "view state".
//
// const r = createRenderer(layout, content);
// r.draw(ctx, cam, size, vs, t)
//   cam  = { x, y, scale }          world point at the viewport centre + zoom (css px per world unit)
//   size = { w, h, dpr }            viewport in css px
//   vs   = { regions: {id: regionStatus}, stations: {id: stationStatus}, chests: {id: {earned, claimed}},
//            suggested: Set<sid>, playerAt: nodeId|null, avatar: '🙂', selectedId: nodeId|null }
//   t    = time in ms (animations)

const FONT = '"Trebuchet MS", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const EMOJI_FONT = (px, bold = false) => `${bold ? 'bold ' : ''}${px}px ${FONT}`;

export const NODE_R = { station: 32, guard: 42, hub: 40, gate: 46, chest: 30 };

const LANDSCAPES = {
  eng:    { bottom: '#7bd66a', top: '#bfeca0', decor: ['🌳', '🌼', '🌷', '🐑', '🦋', '🌻', '🐞'], dens: 1 },
  skog:   { bottom: '#2f8a57', top: '#60b57a', decor: ['🌲', '🌲', '🍄', '🦊', '🌿', '🦉', '🌳'], dens: 1.2 },
  fjell:  { bottom: '#8a9bb8', top: '#dfe8f5', decor: ['⛰️', '🏔️', '🪨', '🐐', '❄️', '🦅'], dens: 0.9 },
  grotte: { bottom: '#3a2d63', top: '#6a4f9c', decor: ['💎', '🦇', '🕸️', '🪨', '✨', '🍄'], dens: 1 },
  vulkan: { bottom: '#8a2d1c', top: '#e8662a', decor: ['🌋', '🔥', '🪨', '💥', '🦎'], dens: 0.9 },
  is:     { bottom: '#7cc4ee', top: '#d8f3ff', decor: ['❄️', '⛄', '🧊', '🐧', '🏔️', '🦭'], dens: 1 },
  rom:    { bottom: '#1b1458', top: '#4b2fa0', decor: ['⭐', '🪐', '🚀', '🌙', '☄️', '👽', '✨'], dens: 1.1 },
  default:{ bottom: '#4f86d8', top: '#8fc0f2', decor: ['🌿', '☁️', '✨', '🌸', '🪨'], dens: 0.9 },
};
const lscape = (k) => LANDSCAPES[k] || LANDSCAPES.default;

function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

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

export function createRenderer(layout, content) {
  const subjects = (content.index && content.index.subjects) || {};
  const regionInfo = new Map(layout.regions.map((r) => [r.id, r]));
  const lastRegionOfCol = new Map();
  for (const r of layout.regions) {
    const cur = lastRegionOfCol.get(r.column);
    if (!cur || r.index > cur.index) lastRegionOfCol.set(r.column, r);
  }
  const subjOf = (n) => subjects[n.subject] || {};

  // ----- static decor, deterministic per region -----
  const decor = [];
  for (const reg of layout.regions) {
    const ls = lscape(reg.landscape);
    const rand = rng(hashStr(reg.id));
    const count = Math.round(((reg.y1 - reg.y0) / 55) * ls.dens);
    const nodes = layout.nodes.filter((n) => n.regionId === reg.id);
    for (let i = 0; i < count; i++) {
      const x = reg.x0 + 20 + rand() * (reg.x1 - reg.x0 - 40);
      const y = reg.y0 + 30 + rand() * (reg.y1 - reg.y0 - 60);
      const sz = 22 + rand() * 26;
      const ch = ls.decor[Math.floor(rand() * ls.decor.length)];
      // keep decor away from nodes so it never hides a button
      if (nodes.some((n) => Math.hypot(n.x - x, n.y - y) < 78)) continue;
      decor.push({ x, y, sz, ch, a: 0.5 + rand() * 0.4, regionId: reg.id });
    }
  }
  // fog blobs per region
  const fogBlobs = new Map();
  for (const reg of layout.regions) {
    const rand = rng(hashStr('fog' + reg.id));
    const arr = [];
    const n = Math.round((reg.y1 - reg.y0) / 90);
    for (let i = 0; i < n; i++) arr.push({ x: reg.x0 + rand() * (reg.x1 - reg.x0), y: reg.y0 + rand() * (reg.y1 - reg.y0), r: 90 + rand() * 90, ph: rand() * 6.28 });
    fogBlobs.set(reg.id, arr);
  }
  // curved paths: each edge gets a deterministic bend
  const curves = layout.edges.map(([a, b]) => {
    const A = layout.nodeById.get(a), B = layout.nodeById.get(b);
    const rand = rng(hashStr(a + '>' + b));
    const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
    const dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy) || 1;
    const bend = (rand() - 0.5) * Math.min(60, len * 0.4);
    return { a, b, A, B, cx: mx + (-dy / len) * bend, cy: my + (dx / len) * bend };
  });

  function nodeOpen(n, vs) {
    if (n.kind === 'station' || n.kind === 'guard') { const s = vs.stations[n.id]; return !!(s && s.open); }
    const rs = n.regionId ? vs.regions[n.regionId] : null;
    if (n.kind === 'hub') return n.id === 'start' ? true : !!(rs && rs.open);
    if (n.kind === 'gate') return !!(rs && rs.open);
    return true;
  }

  function drawBands(ctx, view) {
    const bands = [];
    for (const reg of layout.regions) {
      if (reg.y1 < view.y0 || reg.y0 > view.y1 || reg.x1 < view.x0 || reg.x0 > view.x1) continue;
      const ls = lscape(reg.landscape);
      const g = ctx.createLinearGradient(0, reg.y1, 0, reg.y0);
      g.addColorStop(0, ls.bottom); g.addColorStop(1, ls.top);
      ctx.fillStyle = g; ctx.fillRect(reg.x0, reg.y0, reg.x1 - reg.x0, reg.y1 - reg.y0 + 1);
      bands.push(reg);
    }
    // soft blend between stacked bands
    for (const reg of bands) {
      const above = layout.regions.find((r) => r.column === reg.column && r.index === reg.index + 1);
      if (!above) continue;
      const g = ctx.createLinearGradient(0, reg.y0 - 70, 0, reg.y0 + 70);
      g.addColorStop(0, lscape(above.landscape).bottom); g.addColorStop(1, lscape(reg.landscape).top);
      ctx.globalAlpha = 0.9; ctx.fillStyle = g; ctx.fillRect(reg.x0, reg.y0 - 70, reg.x1 - reg.x0, 140); ctx.globalAlpha = 1;
    }
  }

  function drawDecor(ctx, view, scale) {
    for (const d of decor) {
      if (d.x < view.x0 - 40 || d.x > view.x1 + 40 || d.y < view.y0 - 40 || d.y > view.y1 + 40) continue;
      emoji(ctx, d.ch, d.x, d.y, d.sz, d.a);
    }
  }

  function drawComingSoon(ctx, view, t) {
    for (const [, reg] of lastRegionOfCol) {
      if (reg.y0 > view.y1 + 400 || reg.x1 < view.x0 || reg.x0 > view.x1) continue;
      const top = 0, h = reg.y0 + 60;
      const g = ctx.createLinearGradient(0, reg.y0 - 160, 0, top);
      g.addColorStop(0, 'rgba(175,190,225,0.55)'); g.addColorStop(0.45, 'rgba(120,130,190,0.85)'); g.addColorStop(1, '#2a2f6e');
      ctx.fillStyle = g; ctx.fillRect(reg.x0, top, reg.x1 - reg.x0, h - 160 + 160);
      const rand = rng(hashStr('cs' + reg.id));
      for (let i = 0; i < 14; i++) {
        const x = reg.x0 + rand() * (reg.x1 - reg.x0), y = rand() * (reg.y0 - 20) + 10;
        emoji(ctx, rand() > 0.5 ? '☁️' : '✨', x + Math.sin(t / 2000 + i) * 8, y, 40 + rand() * 40, 0.55);
      }
      const cx = (reg.x0 + reg.x1) / 2, cy = Math.max(120, reg.y0 - 150);
      emoji(ctx, '🌫️', cx, cy - 56, 64);
      pill(ctx, 'Kommer snart', cx, cy + 10, 34, { bg: 'rgba(15,20,70,0.8)', pad: 20 });
    }
  }

  function drawEdges(ctx, view, vs, scale) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const c of curves) {
      const { A, B } = c;
      if (Math.max(A.x, B.x) < view.x0 - 60 || Math.min(A.x, B.x) > view.x1 + 60 || Math.max(A.y, B.y) < view.y0 - 60 || Math.min(A.y, B.y) > view.y1 + 60) continue;
      const open = nodeOpen(B, vs) && (B.kind !== 'hub' || true);
      const gateOpen = A.kind === 'gate' ? !!(vs.regions[A.regionId] && vs.regions[A.regionId].gateOpen) : true;
      const solid = open && gateOpen;
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.quadraticCurveTo(c.cx, c.cy, B.x, B.y);
      if (solid) {
        ctx.setLineDash([]); ctx.strokeStyle = 'rgba(70,40,10,0.45)'; ctx.lineWidth = 17; ctx.stroke();
        ctx.strokeStyle = '#f6e2a8'; ctx.lineWidth = 11; ctx.stroke();
      } else {
        ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 8; ctx.setLineDash([1, 17]); ctx.stroke(); ctx.setLineDash([]);
      }
    }
  }

  function gemRow(ctx, x, y, gems, gemCh, color, px) {
    const gap = px + 3;
    for (let i = 0; i < 3; i++) {
      const gx = x + (i - 1) * gap;
      if (gems && gems[i]) { emoji(ctx, gemCh, gx, y, px + 4); }
      else { ctx.beginPath(); ctx.arc(gx, y, px * 0.42, 0, 6.2832); ctx.fillStyle = 'rgba(10,15,60,0.55)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.stroke(); }
    }
  }

  function drawStation(ctx, n, vs, scale, t) {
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
    // glow for completed
    if (done) { ctx.beginPath(); ctx.arc(n.x, n.y, r + 9, 0, 6.2832); ctx.fillStyle = 'rgba(255,210,63,0.35)'; ctx.fill(); }
    // shadow
    ctx.beginPath(); ctx.ellipse(n.x, n.y + r * 0.95, r * 0.9, r * 0.28, 0, 0, 6.2832); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill();
    ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 6.2832);
    ctx.fillStyle = locked ? '#a4abcb' : '#fffaf0'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = ring; ctx.stroke();
    if (mix && !locked) { ctx.beginPath(); ctx.arc(n.x, n.y, r - 7, 0, 6.2832); ctx.lineWidth = 2; ctx.setLineDash([4, 5]); ctx.strokeStyle = ring; ctx.stroke(); ctx.setLineDash([]); }
    emoji(ctx, n.emoji || '⭐', n.x, n.y, isGuard ? 44 : 34, locked ? 0.4 : 1);
    if (locked) {
      ctx.beginPath(); ctx.arc(n.x + r * 0.72, n.y - r * 0.72, 14, 0, 6.2832); ctx.fillStyle = '#39406f'; ctx.fill();
      emoji(ctx, '🔒', n.x + r * 0.72, n.y - r * 0.72, 17);
    }
    if (st.dueCount > 0 && !locked) {
      ctx.beginPath(); ctx.arc(n.x - r * 0.75, n.y - r * 0.75, 15, 0, 6.2832); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = '#8a5cff'; ctx.stroke();
      ctx.save(); ctx.translate(n.x - r * 0.75, n.y - r * 0.75); ctx.rotate(t / 700); emoji(ctx, '🌀', 0, 0, 20); ctx.restore();
    }
    // gem slots
    if (scale >= 0.4) gemRow(ctx, n.x, n.y + r + 11, st.gems, gemCh, color, 14);
    if (scale >= 0.85) pill(ctx, n.title, n.x, n.y + r + 33, 12, { bg: locked ? 'rgba(40,45,90,0.7)' : 'rgba(15,20,70,0.85)', pad: 8 });
  }

  function drawHub(ctx, n, vs, scale) {
    const rs = n.regionId ? vs.regions[n.regionId] : null;
    const r = NODE_R.hub;
    ctx.beginPath(); ctx.ellipse(n.x, n.y + r * 0.9, r, r * 0.3, 0, 0, 6.2832); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill();
    ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 6.2832); ctx.fillStyle = '#fff3c9'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = '#d9822b'; ctx.stroke();
    emoji(ctx, n.emoji, n.x, n.y, 40);
    const sj = subjOf(n);
    const label = n.id === 'start' ? 'Start' : n.title + (rs ? `  ${rs.gems}/${rs.gemTotal} ${sj.gemEmoji || '🔷'}` : '');
    pill(ctx, label, n.x, n.y + r + 24, 17, { bg: 'rgba(15,20,70,0.88)', pad: 12 });
  }

  function drawGate(ctx, n, vs, t) {
    const rs = vs.regions[n.regionId] || { gems: 0, gateNeed: 0, gateOpen: false, open: false };
    const sj = subjOf(n);
    const w = 76, h = 74, x = n.x - w / 2, y = n.y - h / 2;
    const open = !!rs.gateOpen;
    if (!rs.open || !open) { // glow so it can be seen through fog
      const gg = ctx.createRadialGradient(n.x, n.y, 10, n.x, n.y, 100);
      gg.addColorStop(0, 'rgba(255,230,120,0.55)'); gg.addColorStop(1, 'rgba(255,230,120,0)');
      ctx.fillStyle = gg; ctx.fillRect(n.x - 100, n.y - 100, 200, 200);
    }
    ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + w / 2); ctx.arc(n.x, y + w / 2, w / 2, Math.PI, 0); ctx.lineTo(x + w, y + h); ctx.closePath();
    ctx.fillStyle = open ? '#fff6b0' : '#7b5a3a'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = open ? '#ffc400' : '#4a3320'; ctx.stroke();
    if (open) {
      const g = ctx.createRadialGradient(n.x, n.y + 6, 4, n.x, n.y + 6, 44);
      g.addColorStop(0, '#ffffff'); g.addColorStop(1, 'rgba(255,230,120,0)'); ctx.fillStyle = g; ctx.fill();
      emoji(ctx, '✨', n.x + Math.sin(t / 400) * 4, n.y - 4, 34);
    } else {
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath(); ctx.moveTo(n.x, y + 8); ctx.lineTo(n.x, y + h); ctx.stroke();
      emoji(ctx, '🔒', n.x, n.y + 2, 32);
    }
    const label = open ? `Åpen ✓` : `${rs.gems} / ${rs.gateNeed} ${sj.gemEmoji || '🔷'}`;
    pill(ctx, label, n.x, y - 28, 19, { bg: open ? '#2e9d4f' : 'rgba(15,20,70,0.92)', stroke: open ? '#b8ffcb' : '#ffd23f', pad: 12 });
  }

  function drawChest(ctx, n, vs, t, fogged) {
    const cs = vs.chests[n.id] || { earned: false, claimed: false };
    const bob = cs.earned && !cs.claimed ? Math.abs(Math.sin(t / 260)) * 9 : 0;
    const y = n.y - bob;
    const glowA = cs.claimed ? 0.0 : cs.earned ? 0.75 + 0.25 * Math.sin(t / 220) : 0.5 + 0.18 * Math.sin(t / 600 + n.x);
    if (glowA > 0) {
      const R = cs.earned ? 100 : fogged ? 88 : 72;
      const gg = ctx.createRadialGradient(n.x, n.y, 4, n.x, n.y, R);
      gg.addColorStop(0, `rgba(255,225,100,${glowA})`); gg.addColorStop(1, 'rgba(255,225,100,0)');
      ctx.fillStyle = gg; ctx.fillRect(n.x - R, n.y - R, R * 2, R * 2);
    }
    ctx.beginPath(); ctx.ellipse(n.x, n.y + 26, 26, 8, 0, 0, 6.2832); ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fill();
    if (cs.claimed) {
      ctx.beginPath(); ctx.arc(n.x, n.y, 28, 0, 6.2832); ctx.fillStyle = '#fff3c9'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#ffc400'; ctx.stroke();
      emoji(ctx, n.emoji || '🎁', n.x, n.y, 34);
    } else {
      emoji(ctx, '🎁', n.x, y, cs.earned ? 56 : 48, cs.earned ? 1 : 0.92);
      if (cs.earned) {
        for (let i = 0; i < 3; i++) { const a = t / 500 + i * 2.1; emoji(ctx, '✨', n.x + Math.cos(a) * 36, y + Math.sin(a) * 30, 18); }
        pill(ctx, 'Trykk!', n.x, n.y - 46 - bob, 15, { bg: '#ff4fb8', pad: 10 });
      }
    }
  }

  function drawFog(ctx, reg, t) {
    const g = ctx.createLinearGradient(0, reg.y1, 0, reg.y0);
    g.addColorStop(0, 'rgba(120,135,190,0)'); g.addColorStop(0.1, 'rgba(120,135,190,0.62)'); g.addColorStop(1, 'rgba(160,175,215,0.7)');
    ctx.fillStyle = g; ctx.fillRect(reg.x0, reg.y0, reg.x1 - reg.x0, reg.y1 - reg.y0);
    for (const b of fogBlobs.get(reg.id) || []) {
      const x = b.x + Math.sin(t / 3500 + b.ph) * 18;
      const rg = ctx.createRadialGradient(x, b.y, 0, x, b.y, b.r);
      rg.addColorStop(0, 'rgba(235,240,255,0.55)'); rg.addColorStop(1, 'rgba(235,240,255,0)');
      ctx.fillStyle = rg; ctx.fillRect(x - b.r, b.y - b.r, b.r * 2, b.r * 2);
    }
  }

  function draw(ctx, cam, size, vs, t) {
    const { w, h, dpr } = size;
    const s = cam.scale;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#0b1030'; ctx.fillRect(0, 0, w, h);
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * (w / 2 - cam.x * s), dpr * (h / 2 - cam.y * s));
    const view = { x0: cam.x - w / 2 / s, x1: cam.x + w / 2 / s, y0: cam.y - h / 2 / s, y1: cam.y + h / 2 / s };
    const inView = (n, m = 90) => n.x > view.x0 - m && n.x < view.x1 + m && n.y > view.y0 - m && n.y < view.y1 + m;
    ctx.save();
    drawBands(ctx, view);
    drawDecor(ctx, view, s);
    drawComingSoon(ctx, view, t);
    drawEdges(ctx, view, vs, s);
    // nodes under the fog
    for (const n of layout.nodes) {
      if (!inView(n)) continue;
      if (n.kind === 'station' || n.kind === 'guard') drawStation(ctx, n, vs, s, t);
      else if (n.kind === 'hub') drawHub(ctx, n, vs, s);
    }
    // fog over unopened regions, then glowing gate + chests on top of it
    const foggedIds = new Set();
    for (const reg of layout.regions) {
      const rs = vs.regions[reg.id];
      if (rs && !rs.open) {
        foggedIds.add(reg.id);
        if (reg.y1 >= view.y0 && reg.y0 <= view.y1 && reg.x1 >= view.x0 && reg.x0 <= view.x1) drawFog(ctx, reg, t);
      }
    }
    for (const n of layout.nodes) {
      if (!inView(n, 130)) continue;
      if (n.kind === 'gate') drawGate(ctx, n, vs, t);
      else if (n.kind === 'chest') drawChest(ctx, n, vs, t, foggedIds.has(n.regionId));
    }
    // suggested rings (today's missions)
    for (const n of layout.nodes) {
      if (!vs.suggested || !vs.suggested.has(n.id) || !inView(n)) continue;
      const r = NODE_R[n.kind] + 9 + Math.sin(t / 280) * 4;
      ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 6.2832); ctx.lineWidth = 5; ctx.strokeStyle = `rgba(255,210,63,${0.65 + 0.3 * Math.sin(t / 280)})`; ctx.stroke();
    }
    // selection
    const sel = vs.selectedId && layout.nodeById.get(vs.selectedId);
    if (sel) { ctx.beginPath(); ctx.arc(sel.x, sel.y, NODE_R[sel.kind] + 7, 0, 6.2832); ctx.lineWidth = 5; ctx.strokeStyle = '#35e0ff'; ctx.stroke(); }
    // player
    const pn = vs.playerAt && layout.nodeById.get(vs.playerAt);
    if (pn) {
      const px = pn.x - NODE_R[pn.kind] - 24, py = pn.y - 8 + Math.sin(t / 380) * 4;
      ctx.beginPath(); ctx.ellipse(px, pn.y + 24, 20, 6, 0, 0, 6.2832); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill();
      ctx.beginPath(); ctx.arc(px, py, 24, 0, 6.2832); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#ff4fb8'; ctx.stroke();
      emoji(ctx, vs.avatar || '🙂', px, py, 30);
    }
    ctx.restore();
  }

  return { draw, nodeOpen };
}
