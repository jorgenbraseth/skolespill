// Map screen component: canvas (pan / zoom / tap) + DOM bottom sheet.
//
// const view = createMapView(container, { content, getState, getProfile, onStartMission,
//                                         onOpenChest, progress? });
// view.refresh()            recompute statuses from getState() and redraw (call after every state change)
// view.focus(id, animate)   centre a node id (station, hub, gate, chest, or a region id -> its hub)
// view.destroy()            remove all listeners/DOM
// view.select(id)          open the sheet for a node as if tapped (also used by tests)
// view.closeSheet()
//
// onStartMission({ sid, level: 1|2|3, gameId: 'whack'|'balloons'|null, replay: boolean })
//   gameId is only set for level 2 (child's pick); null = app decides. replay = the level's gem is
//   already earned (record mode, no new gem).
// onOpenChest(chest)   chest = { id, at, reward, name, earned: true, claimed: false, ... }

import { layoutMap } from './layout.js';
import { createRenderer } from './render.js';

const MIN_SCALE = 0.32, MAX_SCALE = 2.2;
const GOALS = { 1: 10, 2: 15, 3: 15 };
const LEVELS = [
  { n: 1, icon: '💎', name: 'Utforsk' },
  { n: 2, icon: '💎💎', name: 'Øv' },
  { n: 3, icon: '💎💎💎', name: 'Mester' },
];
const GAMES = [{ id: 'whack', label: '🔨 Slå-en-fakta' }, { id: 'balloons', label: '🎈 Ballong-pop' }];
const HIT_MIN_CSS = 30;   // minimum hit radius in css px (>= 48 px target diameter incl. disc)

function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function createMapView(container, opts) {
  const { content, getState, getProfile, onStartMission, onOpenChest } = opts;
  let progress = opts.progress || null;
  let destroyed = false;
  let userMoved = false; // set once the player pans/zooms/focuses; until then the late progress load may re-run focusStart
  if (!progress) {
    import('../engine/progress.js').then((m) => { progress = m; if (!destroyed) { refresh(); if (!userMoved) focusStart(false); } })
      .catch((e) => console.warn('map: progress module unavailable', e));
  }

  const layout = layoutMap(content);
  const renderer = createRenderer(layout, content);
  const subjects = (content.index && content.index.subjects) || {};
  const regionOf = new Map(content.regions.map((r) => [r.id, r]));

  // ---------- DOM ----------
  container.classList.add('sm-root');
  if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
  container.tabIndex = 0;
  const canvas = document.createElement('canvas');
  canvas.className = 'sm-canvas';
  const ctx = canvas.getContext('2d');
  const zoomBox = document.createElement('div');
  zoomBox.className = 'sm-zoom';
  zoomBox.innerHTML = '<button type="button" class="sm-btn" data-z="in" aria-label="Zoom inn">＋</button>' +
    '<button type="button" class="sm-btn" data-z="out" aria-label="Zoom ut">－</button>' +
    '<button type="button" class="sm-btn" data-z="me" aria-label="Finn meg">📍</button>';
  const sheet = document.createElement('div');
  sheet.className = 'sm-sheet';
  sheet.hidden = true;
  sheet.setAttribute('role', 'dialog');
  container.append(canvas, zoomBox, sheet);

  // ---------- state ----------
  let W = 300, H = 300, dpr = 1;
  const cam = { x: layout.width / 2, y: layout.height - 400, scale: 0.9 };
  let vs = { regions: {}, stations: {}, chests: {}, suggested: new Set(), playerAt: null, avatar: '🙂', selectedId: null };
  let dirty = true, raf = 0, lastDraw = 0, anim = null, fling = null;
  let sheetNode = null;      // node id the sheet shows
  let sheetState = {};       // transient sheet UI state (expanded level 2 picker)

  const nodeById = layout.nodeById;
  const stationList = layout.nodes.filter((n) => n.kind === 'station' || n.kind === 'guard');

  // ---------- status ----------
  function currentHub() {
    // hub of the child's current region (progress.currentRegionId); fallback: first region
    const profile = (getProfile && getProfile()) || {};
    let id = null;
    if (progress && typeof progress.currentRegionId === 'function') {
      try { id = progress.currentRegionId(getState() || {}, content, profile.grade); } catch (e) { id = null; }
    }
    if (!id || !layout.regions.some((r) => r.id === id)) id = layout.regions.length ? layout.regions[0].id : null;
    return id ? `${id}-hub` : null;
  }

  function computeStatus() {
    const profile = (getProfile && getProfile()) || {};
    const state = getState();
    const grade = profile.grade;
    const now = Date.now();
    const next = { regions: {}, stations: {}, chests: {}, suggested: new Set(), playerAt: null, avatar: profile.avatar || '🙂', selectedId: vs.selectedId };
    if (!progress) {
      // not loaded yet: draw everything locked except the first region's hub
      for (const reg of layout.regions) next.regions[reg.id] = { open: reg.index === 0, gems: 0, gemTotal: 0, gateNeed: (regionOf.get(reg.id).gate || {}).need || 0, gateOpen: false };
      vs = next; vs.playerAt = currentHub(); return;
    }
    for (const reg of layout.regions) {
      next.regions[reg.id] = progress.regionStatus(state, content, reg.id, grade);
      for (const c of progress.chestStatus(state, content, reg.id) || []) next.chests[c.id] = c;
    }
    for (const n of stationList) next.stations[n.id] = progress.stationStatus(state, content, n.id, grade);
    try { for (const s of progress.suggestDaily(state, content, grade, now) || []) next.suggested.add(s.sid); } catch (e) { /* optional */ }
    vs = next;
    vs.playerAt = (state && state.playerAt && nodeById.has(state.playerAt)) ? state.playerAt : currentHub();
  }

  // ---------- sizing / camera ----------
  function resize() {
    const r = container.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    clampCam(); dirty = true;
  }
  function minScale() { const fit = W / layout.width; return Math.max(MIN_SCALE, fit <= 0.6 ? fit : 0.5); }   // never show empty space beside a narrow world
  function clampCam() {
    cam.scale = clamp(cam.scale, minScale(), MAX_SCALE);
    const hw = W / 2 / cam.scale, hh = H / 2 / cam.scale;
    const padX = 0, padY = 0;
    cam.x = layout.width <= hw * 2 - padX * 2 ? layout.width / 2 : clamp(cam.x, hw - padX, layout.width - hw + padX);
    cam.y = layout.height <= hh * 2 - padY * 2 ? layout.height / 2 : clamp(cam.y, hh - padY, layout.height - hh + padY);
  }
  const toWorld = (sx, sy) => ({ x: cam.x + (sx - W / 2) / cam.scale, y: cam.y + (sy - H / 2) / cam.scale });
  function zoomAt(sx, sy, factor) {
    const before = toWorld(sx, sy);
    cam.scale = clamp(cam.scale * factor, minScale(), MAX_SCALE);
    cam.x = before.x - (sx - W / 2) / cam.scale; cam.y = before.y - (sy - H / 2) / cam.scale;
    clampCam(); dirty = true;
  }
  function freeArea() {   // visible part of the canvas not covered by the sheet
    const sh = sheet.hidden ? 0 : sheet.offsetHeight;
    const ch = container.querySelector('.chips');   // daily suggestion chips overlay the top of the map
    const top = ch && ch.offsetHeight ? Math.min(ch.offsetTop + ch.offsetHeight + 4, H * 0.3) : 0;
    return { top, h: Math.max(80, H - sh - top) };
  }
  function animateTo(x, y, scale, ms = 550) {
    const from = { x: cam.x, y: cam.y, scale: cam.scale };
    const to = { x, y, scale: scale == null ? cam.scale : clamp(scale, minScale(), MAX_SCALE) };
    fling = null;
    anim = { from, to, t0: performance.now(), ms };
    dirty = true;
  }
  function focus(id, animate = true, scale) {
    const key = regionOf.has(id) ? `${id}-hub` : id;
    const n = nodeById.get(key);
    if (!n) return;
    const sc = scale || cam.scale;
    const fa = freeArea();
    const x = n.x, y = n.y + (H / 2 - (fa.top + fa.h / 2)) / sc;   // place node in the middle of the free area
    if (animate) animateTo(x, y, sc); else { cam.x = x; cam.y = y; cam.scale = clamp(sc, minScale(), MAX_SCALE); clampCam(); dirty = true; }
  }

  // Initial view: the player's hub plus the first rows of stations above it, below the chips.
  function focusStart(animate) {
    const hub = nodeById.get(vs.playerAt) || nodeById.get(currentHub());
    if (!hub) return;
    const near = layout.nodes.filter((n) => (n.kind === 'station' || n.kind === 'hub') && n.y >= hub.y - 300 && n.y <= hub.y + 40 && Math.abs(n.x - hub.x) <= 560);
    let x0 = hub.x, x1 = hub.x, y0 = hub.y, y1 = hub.y;
    for (const n of near) { x0 = Math.min(x0, n.x); x1 = Math.max(x1, n.x); y0 = Math.min(y0, n.y); y1 = Math.max(y1, n.y); }
    const fa = freeArea();
    const bw = x1 - x0 + 190, bh = y1 - y0 + 190;   // margins for discs, labels and the avatar
    const sc = clamp(Math.min((W - 130) / bw, fa.h / bh), minScale(), 1);
    cam.scale = sc;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + 30;
    cam.x = cx; cam.y = cy + (H / 2 - (fa.top + fa.h / 2)) / sc;
    clampCam(); dirty = true;
  }

  // ---------- drawing loop ----------
  function frame(ts) {
    raf = requestAnimationFrame(frame);
    if (destroyed) return;
    if (anim) {
      const k = clamp((performance.now() - anim.t0) / anim.ms, 0, 1);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      cam.x = anim.from.x + (anim.to.x - anim.from.x) * e; cam.y = anim.from.y + (anim.to.y - anim.from.y) * e;
      cam.scale = anim.from.scale + (anim.to.scale - anim.from.scale) * e;
      clampCam(); dirty = true;
      if (k >= 1) anim = null;
    }
    if (fling) {
      fling.vx *= 0.92; fling.vy *= 0.92;
      cam.x -= fling.vx / cam.scale; cam.y -= fling.vy / cam.scale; clampCam(); dirty = true;
      if (Math.hypot(fling.vx, fling.vy) < 0.3) fling = null;
    }
    if (document.hidden) return;
    // idle animation (pulses) at ~30fps, interaction at full rate
    if (!dirty && ts - lastDraw < 60) return;
    dirty = false; lastDraw = ts;
    renderer.draw(ctx, cam, { w: W, h: H, dpr }, vs, ts);
  }

  // ---------- input ----------
  const pointers = new Map();
  let gesture = null;   // { type: 'pan'|'pinch', ... }
  let downInfo = null;  // for tap detection

  function hitTest(sx, sy) {
    const w = toWorld(sx, sy);
    const reach = Math.max(HIT_MIN_CSS / cam.scale, 0) ;
    let best = null, bestD = Infinity;
    for (const n of layout.nodes) {
      const r = (n.kind === 'gate' ? 46 : n.kind === 'chest' ? 34 : n.kind === 'guard' ? 44 : 36);
      const d = Math.hypot(n.x - w.x, n.y - w.y);
      const limit = Math.max(r, reach) + (n.kind === 'gate' ? 0 : 6);
      if (d <= limit && d / limit < bestD) { best = n; bestD = d / limit; }
    }
    return best;
  }
  const local = (e) => { const r = container.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

  function onPointerDown(e) {
    if (e.target !== canvas) return;
    canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
    const p = local(e);
    pointers.set(e.pointerId, { ...p, sx: p.x, sy: p.y });
    anim = null; fling = null;
    if (pointers.size === 1) {
      gesture = { type: 'pan', moved: false, last: { ...p }, v: { x: 0, y: 0 }, lastT: e.timeStamp };
      downInfo = { x: p.x, y: p.y, t: e.timeStamp };
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      gesture = { type: 'pinch', moved: true, d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, s0: cam.scale };
      downInfo = null;
    }
    container.focus({ preventScroll: true });
  }
  function onPointerMove(e) {
    const pt = pointers.get(e.pointerId);
    if (!pt) return;
    const p = local(e);
    pt.x = p.x; pt.y = p.y;
    if (!gesture) return;
    if (gesture.type === 'pan' && pointers.size === 1) {
      if (!gesture.moved && Math.hypot(p.x - downInfo.x, p.y - downInfo.y) > 8) gesture.moved = true;
      if (gesture.moved) {
        const dx = p.x - gesture.last.x, dy = p.y - gesture.last.y;
        cam.x -= dx / cam.scale; cam.y -= dy / cam.scale;
        const dt = Math.max(1, e.timeStamp - gesture.lastT);
        gesture.v = { x: gesture.v.x * 0.5 + (dx / dt * 16) * 0.5, y: gesture.v.y * 0.5 + (dy / dt * 16) * 0.5 };
        gesture.lastT = e.timeStamp;
        clampCam(); dirty = true;
      }
      gesture.last = { x: p.x, y: p.y };
    } else if (gesture.type === 'pinch' && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      const before = toWorld(mx, my);
      cam.scale = clamp(gesture.s0 * d / gesture.d0, minScale(), MAX_SCALE);
      cam.x = before.x - (mx - W / 2) / cam.scale; cam.y = before.y - (my - H / 2) / cam.scale;
      clampCam(); dirty = true;
    }
  }
  function onPointerUp(e) {
    const pt = pointers.get(e.pointerId);
    if (!pt) return;
    pointers.delete(e.pointerId);
    if (e.type === 'pointercancel') { gesture = null; downInfo = null; return; }
    if (gesture && gesture.type === 'pan' && pointers.size === 0) {
      if (!gesture.moved && downInfo && e.timeStamp - downInfo.t < 700) {
        handleTap(pt.x, pt.y);
      } else if (gesture.moved && Math.hypot(gesture.v.x, gesture.v.y) > 2 && e.timeStamp - gesture.lastT < 80) {
        fling = { vx: gesture.v.x, vy: gesture.v.y };
      }
      gesture = null;
    } else if (pointers.size < 2) {
      // pinch ended: continue as pan with the remaining finger, without tap
      gesture = pointers.size === 1 ? { type: 'pan', moved: true, last: { ...[...pointers.values()][0] }, v: { x: 0, y: 0 }, lastT: e.timeStamp } : null;
      downInfo = null;
    }
  }
  function onWheel(e) {
    e.preventDefault();
    const p = local(e);
    zoomAt(p.x, p.y, Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)));
  }
  function onKey(e) {
    if (e.key === 'Escape') { if (!sheet.hidden) { closeSheet(); e.stopPropagation(); } return; }
    const step = 80 / cam.scale;
    if (e.target !== container && e.target !== canvas) return;
    if (e.key === 'ArrowUp') cam.y -= step; else if (e.key === 'ArrowDown') cam.y += step;
    else if (e.key === 'ArrowLeft') cam.x -= step; else if (e.key === 'ArrowRight') cam.x += step;
    else if (e.key === '+' || e.key === '=') zoomAt(W / 2, H / 2, 1.25);
    else if (e.key === '-') zoomAt(W / 2, H / 2, 0.8);
    else return;
    e.preventDefault(); clampCam(); dirty = true;
  }
  function onZoomClick(e) {
    const b = e.target.closest('[data-z]');
    if (!b) return;
    const z = b.dataset.z;
    if (z === 'me') { focus(vs.playerAt || currentHub(), true, Math.max(cam.scale, 0.8)); return; }
    const f = z === 'in' ? 1.35 : 1 / 1.35;
    const sc = clamp(cam.scale * f, minScale(), MAX_SCALE);
    animateTo(cam.x, cam.y, sc, 220);
  }

  // ---------- tap handling & sheet ----------
  function handleTap(sx, sy) {
    const n = hitTest(sx, sy);
    if (!n) { closeSheet(); return; }
    selectNode(n);
  }
  function selectNode(n) {
    if (n.kind === 'chest') {
      const cs = vs.chests[n.id];
      if (cs && cs.earned && !cs.claimed) { closeSheet(); onOpenChest && onOpenChest(cs); return; }
    }
    sheetNode = n.id; sheetState = {};
    vs.selectedId = n.id;
    renderSheet();
    focus(n.id, true);
  }
  function closeSheet() {
    if (sheet.hidden && !vs.selectedId) return;
    sheet.hidden = true; sheetNode = null; vs.selectedId = null; dirty = true;
    container.classList.remove('sm-sheet-open');
  }

  function gemEmoji(n) { const sj = subjects[n.subject] || {}; return sj.gemEmoji || '🔷'; }
  function bestRecord(sid, level) {
    const recs = (getState() && getState().records) || {};
    let best = 0;
    for (const k of Object.keys(recs)) {
      if (!k.startsWith(`${sid}:${level}:`)) continue;
      const v = recs[k]; const sc = typeof v === 'number' ? v : (v && (v.score ?? v.best)) || 0;
      if (sc > best) best = sc;
    }
    return best;
  }
  function prevStationTitle(n) {
    const reg = regionOf.get(n.regionId);
    if (!reg) return null;
    for (const b of reg.branches || []) {
      const i = (b.stations || []).findIndex((s) => s.id === n.id);
      if (i > 0) return b.stations[i - 1].title;
    }
    return null;
  }

  function header(emojiCh, title, sub) {
    return `<div class="sm-head"><div class="sm-emoji" aria-hidden="true">${esc(emojiCh)}</div>` +
      `<div class="sm-title"><h2>${esc(title)}</h2>${sub ? `<p>${sub}</p>` : ''}</div>` +
      `<button type="button" class="sm-close" data-act="close" aria-label="Lukk">✕</button></div>`;
  }

  function renderSheet() {
    const n = sheetNode && nodeById.get(sheetNode);
    if (!n) { sheet.hidden = true; return; }
    const gem = gemEmoji(n);
    let html = '';
    sheet.className = 'sm-sheet';
    if (n.kind === 'station' || n.kind === 'guard') {
      const st = vs.stations[n.id] || { open: false, gems: [false, false, false], levelOpen: [true, false, false], partial: {} };
      sheet.setAttribute('aria-label', n.title);
      if (!st.open) {
        const prev = prevStationTitle(n);
        const rs = vs.regions[n.regionId];
        const msg = rs && !rs.open ? 'Åpne porten før dette området først 🙂'
          : n.kind === 'guard' ? 'Åpne området først 🙂' : `Ta en ${gem} på forrige stasjon først 🙂`;
        html = header(n.emoji, n.title, '🔒') + `<p class="sm-msg">${msg}</p>` +
          (prev && rs && rs.open ? `<p class="sm-sub">Forrige: ${esc(prev)}</p>` : '');
      } else {
        const cards = LEVELS.map((L, i) => {
          const done = !!st.gems[i], open = !!(st.levelOpen ? st.levelOpen[i] : (i === 0 || st.gems[i - 1]));
          const part = (st.partial && st.partial[L.n]) || 0;
          const rec = bestRecord(n.id, L.n);
          let status, cls;
          if (done) { status = 'Ferdig ✓'; cls = 'done'; }
          else if (!open) { status = '🔒'; cls = 'locked'; }
          else if (part > 0) { status = `${part}/${GOALS[L.n]}`; cls = 'open partial'; }
          else { status = 'Start'; cls = 'open'; }
          return `<button type="button" class="sm-card ${cls}" data-act="level" data-level="${L.n}" ${open || done ? '' : 'aria-disabled="true"'}>` +
            `<span class="sm-card-gem">${L.icon}</span><span class="sm-card-name">${L.name}</span>` +
            `<span class="sm-card-status">${status}</span>` +
            (rec ? `<span class="sm-card-rec">🏆 ${rec}</span>` : '') + `</button>`;
        }).join('');
        const picker = sheetState.pickLevel === 2
          ? `<div class="sm-pick"><span>Velg spill:</span>${GAMES.map((g) => `<button type="button" class="sm-game" data-act="game" data-game="${g.id}">${g.label}</button>`).join('')}</div>` : '';
        html = header(n.emoji, n.title, st.gems.filter(Boolean).length ? st.gems.map((g) => (g ? gem : '⚪')).join(' ') : '') +
          `<div class="sm-cards">${cards}</div>${picker}`;
      }
    } else if (n.kind === 'gate') {
      const rs = vs.regions[n.regionId] || {};
      const reg = regionOf.get(n.regionId) || {};
      sheet.setAttribute('aria-label', n.title);
      const need = rs.gateNeed || 0, have = rs.gems || 0;
      const last = layout.regions.filter((r) => r.column === n.column).slice(-1)[0];
      const isLast = last && last.id === n.regionId;
      if (rs.gateOpen) html = header('🚪', n.title, '✨') + `<p class="sm-msg">Porten er åpen! 🎉${isLast ? ' Mer kommer snart 🌫️' : ''}</p>`;
      else html = header('🚪', n.title, '🔒') + `<p class="sm-msg">Samle ${need} ${gem} for å åpne porten – du har ${have}</p>` + bar(have, need);
    } else if (n.kind === 'chest') {
      const cs = vs.chests[n.id] || {};
      const reg = regionOf.get(n.regionId) || {};
      const rs = vs.regions[n.regionId] || {};
      if (cs.claimed) html = header(n.emoji, n.title || 'Skatt', '') + `<p class="sm-msg">Du fant ${esc(n.emoji)} ${esc(n.title)}! 🎉</p>`;
      else html = header('🎁', 'Skattekiste', '') + `<p class="sm-msg">Samle ${cs.at ?? '?'} ${gem} i ${esc(reg.title || 'området')} – du har ${rs.gems || 0}</p>` + bar(rs.gems || 0, cs.at || 1);
    } else { // hub
      const rs = vs.regions[n.regionId];
      if (n.id === 'start' || !rs) html = header(n.emoji, n.title, '');
      else {
        html = header(n.emoji, n.title, rs.open ? '' : '🔒') +
          `<p class="sm-msg">${rs.open ? `${rs.gems} / ${rs.gemTotal} ${gem}` : 'Åpne porten før dette området først 🙂'}</p>` + (rs.open ? bar(rs.gems, rs.gemTotal) : '');
      }
    }
    sheet.innerHTML = html;
    sheet.hidden = false;
    container.classList.add('sm-sheet-open');
    dirty = true;
  }
  function bar(have, need) {
    const pct = Math.max(0, Math.min(100, Math.round((have / Math.max(1, need)) * 100)));
    return `<div class="sm-bar"><div style="width:${pct}%"></div></div>`;
  }

  function onSheetClick(e) {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'close') { closeSheet(); return; }
    const n = nodeById.get(sheetNode);
    if (!n) return;
    const st = vs.stations[n.id];
    if (act === 'level' && st) {
      const level = Number(b.dataset.level);
      const done = !!st.gems[level - 1];
      const open = st.levelOpen ? st.levelOpen[level - 1] : (level === 1 || st.gems[level - 2]);
      if (!open && !done) return;
      if (level === 2) { sheetState.pickLevel = 2; renderSheet(); focus(n.id, false); return; }
      closeSheet();
      onStartMission && onStartMission({ sid: n.id, level, gameId: null, replay: done });
    } else if (act === 'game' && st) {
      const done = !!st.gems[1];
      closeSheet();
      onStartMission && onStartMission({ sid: n.id, level: 2, gameId: b.dataset.game, replay: done });
    }
  }

  // ---------- refresh ----------
  function refresh() {
    if (destroyed) return;
    const keepSel = vs.selectedId;
    computeStatus();
    vs.selectedId = keepSel;
    if (sheetNode && !sheet.hidden) renderSheet();
    dirty = true;
  }

  // ---------- wire up ----------
  canvas.addEventListener('pointerdown', () => { userMoved = true; });
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('wheel', () => { userMoved = true; }, { passive: true });
  canvas.addEventListener('wheel', onWheel, { passive: false });
  container.addEventListener('keydown', onKey);
  zoomBox.addEventListener('click', onZoomClick);
  sheet.addEventListener('click', onSheetClick);
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { resize(); }) : null;
  if (ro) ro.observe(container); else window.addEventListener('resize', resize);
  const onVis = () => { dirty = true; };
  document.addEventListener('visibilitychange', onVis);

  resize();
  computeStatus();
  focusStart(false);
  raf = requestAnimationFrame(frame);

  function destroy() {
    destroyed = true;
    cancelAnimationFrame(raf);
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointercancel', onPointerUp);
    canvas.removeEventListener('wheel', onWheel);
    container.removeEventListener('keydown', onKey);
    zoomBox.removeEventListener('click', onZoomClick);
    sheet.removeEventListener('click', onSheetClick);
    if (ro) ro.disconnect(); else window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVis);
    canvas.remove(); zoomBox.remove(); sheet.remove();
    container.classList.remove('sm-root', 'sm-sheet-open');
  }

  function select(id) { const n = nodeById.get(id); if (n) selectNode(n); }
  return { refresh, focus, focusStart, destroy, closeSheet, select, get camera() { return { ...cam }; }, get layout() { return layout; } };
}
