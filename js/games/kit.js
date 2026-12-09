// kit.js - shared building blocks for the "tap the right answer" games (whack.js, balloons.js, ...).
//
// Pure helpers, no game rules. Everything draws in *logical* coordinates (see createStage); only
// stage.toLogical() converts from client/screen coordinates. UI strings are Norwegian bokmål.
//
// ---------------------------------------------------------------------------------------------
// API
//
//   Constants     FONT, SHELL_BTN_W, SHELL_BTN_H (css px reserved top-right for the shell's ⏸/✕),
//                 MIN_LABEL_CSS (16: answer labels never render smaller than this, in css px),
//                 GREEN, RED, GOLD
//   Utilities     rand(a,b), randInt(a,b), clamp(v,lo,hi), shuffle(arr) (copy), pick(arr)
//
//   createStage(canvas, { onResize }) -> stage
//       Sizes the canvas to its parent (css px x devicePixelRatio), keeps it sized (ResizeObserver +
//       window resize) and maps a logical coordinate space onto it without letterboxing.
//       stage fields (mutable, refreshed on every resize - read them each frame, don't cache):
//         ctx, canvas, W, H            logical size (W 800 landscape / 640 landscape css width<700 /
//                                      480 portrait; H = W*aspect clamped [320,1100])
//         scale, offX, offY            logical -> css px: cssX = offX + x*scale
//         cssW, cssH                   canvas css size
//         compact                      landscape and H < 470 (short phones): use denser layouts
//         portrait, portraitCramped    portrait / portrait and css width < 400 (=> rotate hint)
//         hudH                         height of the top HUD band (58 compact, 112 otherwise)
//         safe {l,r,t,b}               logical px kept free at the edges (notch insets, wide screens)
//         shellBtn {w,h}               logical size of the top-right area owned by the shell buttons
//         minFont                      logical font size equal to MIN_LABEL_CSS css px
//       stage.begin(bgColor)           clear + push the logical transform + clip to the logical area
//       stage.end()                    pop it (call after drawing everything)
//       stage.toLogical(clientX, clientY) -> {x,y}
//       stage.on(target, type, fn, opts) add a listener that destroy() removes automatically
//       stage.destroy()                remove listeners/observer/probe, restore canvas styles
//
//   createLoop(update(dt), draw()) -> { start(), stop(), pause(), resume(), paused }
//       RAF loop, dt clamped to 0.05 s. draw() runs every frame (also while paused so overlays
//       render); update() only when not paused. Auto-pauses when the tab becomes hidden.
//
//   createGate(stage, { onChange }) -> gate
//       The full-screen gate shown before play: "Snu telefonen" (portrait phones, until "Spill
//       likevel") then the how-to-play intro (until the first tap/key). Owns inputMode.
//       gate.mode            'rotate' | 'intro' | null (null = playing; freeze your game while set)
//       gate.inputMode       'touch' | 'key' (follows the latest input)
//       gate.pointerDown(e)  -> true if consumed (dismisses/acts); call first in your pointerdown
//       gate.keyDown(e)      -> true if consumed (never let a gate-dismissing key act as a game key)
//       gate.noteInput(kind) 'touch' | 'key' | 'mouse' - record the input type
//       gate.refresh()       re-evaluate after resize (done automatically via the stage)
//       gate.draw(ctx, t, introOpts)  draws the active gate (introOpts -> drawTapIntro)
//
//   Drawing helpers (all take ctx; stage-aware ones also take the stage)
//       fitFont(ctx, text, maxPx, minPx, maxWidth, weight='bold') -> px   (also sets ctx.font)
//       roundRect(ctx, x, y, w, h, r)                       path only
//       drawHeart(ctx, x, y, w, on)                         canvas heart, (x,y) = top-left
//       drawAnswerLabel(ctx, stage, text, cx, cy, { maxW, h, font, color, fill, textColor,
//                       state: 'normal'|'correct'|'dim'|'wrong' }) -> {x,y,w,h}
//           rounded box with bold centred text (default white on dark), font fitted to maxW but
//           never below MIN_LABEL_CSS css px. Pass `font` (logical px) to force one shared size.
//       fitLabelFont(ctx, stage, labels, maxFont, maxW) -> px   shared font that fits all labels
//       drawHud(ctx, stage, { prompt, question, lives, maxLives=3, score, progress:{n,total},
//                             combo, theme:{bg,line} })
//           top-left hearts + score + progress, centred prompt + question; the top-right is left free
//           for the shell buttons. Also draws the combo badge (below the HUD, top-left) if given.
//       drawComboBadge(ctx, stage, combo, x, y)             flame + ×N + progress bar (multiplier>1)
//       drawMissionHud(ctx, stage, { prompt, question, progress:{correct,goal}, score, combo, gemColor,
//                                    lives, maxLives=3, theme:{bg,line} })
//           HUD for contract-v2 games (used by whack, balloons, calm, rocket). Same band (stage.hudH),
//           centred prompt + question and free top-right (shell buttons) as drawHud, but the top-left
//           shows a mission progress bar with a gem icon (`correct/goal`; `correct` may be fractional
//           for smooth animation; gemColor = css colour of the gem, default blue) instead of hearts,
//           then the score; the combo badge goes below the band. If `lives` is given (record mode)
//           hearts are drawn too (bar moves down on tall HUDs; on the compact 58 px band the bar is
//           replaced by a gem + "correct/goal" text next to the score). Omit `question` for no centre.
//           Fits 568x320 phones (compact) and tablets. Returns nothing.
//       drawGem(ctx, cx, cy, size, color='#3d8bff', sparkle=0)   vector gem (diamond), centred
//       drawBanner(ctx, stage, text, color, t)              big pop-in text, t = remaining 0..1
//       drawPanel(ctx, stage, lines:[{text,size,color}], cy, { border })   dark panel with text
//       drawPauseOverlay(ctx, stage)
//       drawRotateHint(ctx, stage, t) -> button rect {x,y,w,h} ("Spill likevel")
//       drawTapIntro(ctx, stage, t, { goal, demo(ctx,cx,cy,size,t), inputMode, keyHint, bg })
//           animated hand taps demo target (a ✓ appears), goal text, pulsing "▶ Trykk for å starte".
//       drawHand(ctx, x, y, press, scale, tilt=0) / drawCheck(ctx, cx, cy, r) / drawKeyCap(ctx, text, cx, cy, size)
//       hitRect(p, rect) -> boolean (point-in-rect for logical points)
//
//   Effects
//       createParticles() -> { burst(x,y,color|colors[],n=24,{speed,gravity,size,life,shape}),
//                              update(dt), draw(ctx), clear() }   shape: 'square'|'circle'|'star'
//       createPopups()    -> { add(x,y,text,color,{size,life}), update(dt), draw(ctx), clear() }
//
//   Gamification
//       createCombo() -> { hit() -> multiplier, miss(), multiplier, streak, best, progress, reset() }
//           multiplier 1 -> 2 at 3 in a row, 3 at 6, 4 at 10. progress = 0..1 toward the next step.
//       scoreFor({ base=100, speedBonus=0..1, multiplier=1 }) -> round((base + base*speedBonus)*multiplier)

// ---------------------------------------------------------------- constants
export const FONT = '"Trebuchet MS", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
export const SHELL_BTN_W = 125, SHELL_BTN_H = 64;
export const MIN_LABEL_CSS = 16;
export const GREEN = '#5dff8a', RED = '#ff5c6c', GOLD = '#ffe14d';

const W_LANDSCAPE = 800, W_PORTRAIT = 480, W_PHONE = 640;
const MIN_H = 320, MAX_H = 1100, COMPACT_H = 470, PORTRAIT_CRAMPED = 400;

// ---------------------------------------------------------------- utilities
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const rand = (a, b) => a + Math.random() * (b - a);
export const randInt = (a, b) => Math.floor(rand(a, b + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const hitRect = (p, r) => !!r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;

// -------------------------------------------------------------------- stage
export function createStage(canvas, { onResize } = {}) {
  const parent = canvas.parentElement || document.body;
  const ctx = canvas.getContext('2d');
  const listeners = [];
  const prevTouchAction = canvas.style.touchAction;
  canvas.style.touchAction = 'none';
  canvas.style.userSelect = 'none';
  canvas.style.display = 'block';

  // measures env(safe-area-inset-*) in css px
  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;' +
    'padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';
  document.body.appendChild(probe);

  const stage = {
    ctx, canvas, W: W_LANDSCAPE, H: 600, scale: 1, offX: 0, offY: 0, cssW: 1, cssH: 1,
    compact: false, portrait: false, portraitCramped: false, hudH: 112,
    safe: { l: 14, r: 14, t: 0, b: 0 }, shellBtn: { w: SHELL_BTN_W, h: SHELL_BTN_H }, minFont: MIN_LABEL_CSS,
    begin(bg = '#000') {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, stage.cssW, stage.cssH);
      ctx.save();
      ctx.translate(stage.offX, stage.offY);
      ctx.scale(stage.scale, stage.scale);
      ctx.beginPath(); ctx.rect(0, 0, stage.W, stage.H); ctx.clip();
    },
    end() { ctx.restore(); },
    toLogical(clientX, clientY) {
      const r = canvas.getBoundingClientRect();
      return { x: (clientX - r.left - stage.offX) / stage.scale, y: (clientY - r.top - stage.offY) / stage.scale };
    },
    on(target, type, fn, opts) {
      target.addEventListener(type, fn, opts);
      listeners.push([target, type, fn, opts]);
    },
    destroy() {
      for (const [t, type, fn, opts] of listeners) t.removeEventListener(type, fn, opts);
      listeners.length = 0;
      if (ro) ro.disconnect();
      probe.remove();
      canvas.style.touchAction = prevTouchAction;
    },
  };

  function resize() {
    const pw = Math.max(1, parent.clientWidth), ph = Math.max(1, parent.clientHeight);
    const dpr = window.devicePixelRatio || 1;
    const W = ph > pw ? W_PORTRAIT : (pw < 700 ? W_PHONE : W_LANDSCAPE);
    const H = clamp(Math.round(W * ph / pw), MIN_H, MAX_H);
    stage.W = W; stage.H = H;
    stage.portrait = ph > pw;
    stage.portraitCramped = stage.portrait && pw < PORTRAIT_CRAMPED;
    stage.compact = pw >= ph && H < COMPACT_H;
    stage.hudH = stage.compact ? 58 : 112;
    stage.scale = Math.min(pw / W, ph / H);
    stage.offX = (pw - W * stage.scale) / 2;
    stage.offY = (ph - H * stage.scale) / 2;
    stage.cssW = pw; stage.cssH = ph;
    canvas.style.width = pw + 'px';
    canvas.style.height = ph + 'px';
    canvas.width = Math.round(pw * dpr);
    canvas.height = Math.round(ph * dpr);
    ctx.setTransform(canvas.width / pw, 0, 0, canvas.height / ph, 0, 0);
    const cs = getComputedStyle(probe);
    const px = (k) => parseFloat(cs[k]) || 0;
    const wide = pw / ph > 1.9 ? 20 : 0, base = stage.compact ? 10 : 14;
    stage.safe = {
      l: Math.max(base, Math.max(px('paddingLeft'), wide) / stage.scale),
      r: Math.max(base, Math.max(px('paddingRight'), wide) / stage.scale),
      t: px('paddingTop') / stage.scale, b: px('paddingBottom') / stage.scale,
    };
    stage.shellBtn = { w: SHELL_BTN_W / stage.scale, h: SHELL_BTN_H / stage.scale };
    stage.minFont = Math.ceil(MIN_LABEL_CSS / stage.scale);
    if (onResize) onResize(stage);
  }
  stage.on(window, 'resize', resize);
  let ro = null;
  if (typeof ResizeObserver !== 'undefined') { ro = new ResizeObserver(resize); ro.observe(parent); }
  resize();
  return stage;
}

// --------------------------------------------------------------------- loop
export function createLoop(update, draw) {
  let raf = 0, last = 0, running = false;
  const loop = { paused: false };
  function frame(ts) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = clamp((ts - (last || ts)) / 1000, 0, 0.05);
    last = ts;
    if (!loop.paused) update(dt);
    draw();
  }
  const onVis = () => { if (document.hidden) loop.pause(); };
  loop.start = () => {
    if (running) return;
    running = true; last = 0;
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(frame);
  };
  loop.stop = () => {
    running = false;
    cancelAnimationFrame(raf);
    document.removeEventListener('visibilitychange', onVis);
  };
  loop.pause = () => { loop.paused = true; };
  loop.resume = () => { if (loop.paused) { loop.paused = false; last = 0; } };
  return loop;
}

// ------------------------------------------------------------- text / shapes
export function fitFont(ctx, text, maxPx, minPx, maxWidth, weight = 'bold') {
  let size = maxPx;
  ctx.font = `${weight} ${size}px ${FONT}`;
  const w = ctx.measureText(text).width;
  if (w > maxWidth) size = Math.max(minPx, Math.floor(size * maxWidth / w));
  ctx.font = `${weight} ${size}px ${FONT}`;
  return size;
}

export function roundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawHeart(ctx, x, y, w, on) {
  const h = w * 0.9;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + h);
  ctx.bezierCurveTo(x - w * 0.1, y + h * 0.55, x + w * 0.02, y - h * 0.1, x + w / 2, y + h * 0.28);
  ctx.bezierCurveTo(x + w * 0.98, y - h * 0.1, x + w * 1.1, y + h * 0.55, x + w / 2, y + h);
  ctx.closePath();
  ctx.fillStyle = on ? '#ff4d6d' : '#3a3a55';
  ctx.fill();
  if (on) {
    ctx.strokeStyle = '#ffd0d9'; ctx.lineWidth = Math.max(1, w * 0.08); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x + w * 0.3, y + h * 0.32, w * 0.17, Math.PI * 1.1, Math.PI * 1.55); ctx.stroke();
  }
}

/** One shared font (logical px) so that every label fits maxW, never below MIN_LABEL_CSS css px. */
export function fitLabelFont(ctx, stage, labels, maxFont, maxW) {
  const minFont = Math.min(maxFont, stage.minFont);
  let font = maxFont;
  for (const l of labels) font = Math.min(font, fitFont(ctx, String(l), maxFont, minFont, maxW));
  return font;
}

export function drawAnswerLabel(ctx, stage, text, cx, cy, o = {}) {
  const { maxW = 160, h = 46, color = '#ffffff', state = 'normal' } = o;
  const maxFont = Math.max(10, Math.min(h * 0.62, 32));
  const size = o.font || fitFont(ctx, text, maxFont, Math.min(maxFont, stage.minFont), maxW - 12);
  ctx.font = `bold ${size}px ${FONT}`;
  const tw = ctx.measureText(text).width;
  const w = clamp(Math.max(tw + 22, o.minW || 0), 30, maxW);
  const x = cx - w / 2, y = cy - h / 2;
  const correct = state === 'correct';
  ctx.save();
  if (state === 'dim') ctx.globalAlpha *= 0.4;
  roundRect(ctx, x, y, w, h, Math.min(12, h / 3));
  ctx.fillStyle = correct ? '#0b5d2a' : (o.fill || 'rgba(10,12,40,0.92)');
  ctx.fill();
  ctx.lineWidth = correct ? 4 : (o.lineWidth || 2.5);
  ctx.strokeStyle = correct ? GREEN : (state === 'wrong' ? RED : color);
  ctx.stroke();
  ctx.fillStyle = o.textColor || '#ffffff';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 1, w - 8);
  ctx.restore();
  return { x, y, w, h };
}

// ---------------------------------------------------------------------- HUD
export function drawComboBadge(ctx, stage, combo, x, y) {
  if (!combo || combo.multiplier < 2) return;
  const h = 26, w = 78;
  ctx.save();
  roundRect(ctx, x, y, w, h, 13);
  ctx.fillStyle = 'rgba(40,12,0,0.78)'; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = '#ff9a2e'; ctx.stroke();
  // flame
  const fx = x + 15, fy = y + h / 2 + 1, wob = Math.sin(performance.now() / 120) * 1.2;
  ctx.beginPath();
  ctx.moveTo(fx, fy + 9);
  ctx.bezierCurveTo(fx - 9, fy + 6, fx - 7, fy - 3, fx - 1, fy - 12 + wob);
  ctx.bezierCurveTo(fx + 1, fy - 5, fx + 4, fy - 5, fx + 5, fy - 2);
  ctx.bezierCurveTo(fx + 9, fy + 3, fx + 7, fy + 8, fx, fy + 9);
  ctx.fillStyle = '#ff7a1a'; ctx.fill();
  ctx.beginPath(); ctx.arc(fx, fy + 4, 4, 0, Math.PI * 2); ctx.fillStyle = '#ffe14d'; ctx.fill();
  ctx.fillStyle = '#ffd34d'; ctx.font = `bold 17px ${FONT}`;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(`×${combo.multiplier}`, x + 29, y + h / 2 + 1);
  // progress bar toward the next multiplier
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(x + 56, y + h / 2 - 3, 17, 6);
  ctx.fillStyle = '#ffd34d'; ctx.fillRect(x + 56, y + h / 2 - 3, 17 * clamp(combo.progress, 0, 1), 6);
  ctx.restore();
}

export function drawHud(ctx, stage, o = {}) {
  const { W, compact, hudH } = stage;
  const padL = stage.safe.l;
  const theme = o.theme || {};
  ctx.fillStyle = theme.bg || 'rgba(8,10,40,0.85)';
  ctx.fillRect(0, 0, W, hudH);
  ctx.fillStyle = theme.line || '#3b4cff';
  ctx.fillRect(0, hudH - 2, W, 2);
  const maxLives = o.maxLives || 3, lives = o.lives ?? maxLives;
  const hs = compact ? 28 : 36, hw = compact ? 23 : 30;
  for (let i = 0; i < maxLives; i++) drawHeart(ctx, padL + i * hs, compact ? 6 : 11, hw, i < lives);
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const sy = compact ? 41 : 92;
  ctx.fillStyle = GOLD;
  ctx.font = `bold ${compact ? 20 : 24}px ${FONT}`;
  const score = String(o.score ?? 0);
  ctx.fillText(score, padL, sy);
  const sw = ctx.measureText(score).width;
  if (o.progress) {
    ctx.fillStyle = '#9fb0ff';
    ctx.font = `bold ${compact ? 15 : 16}px ${FONT}`;
    ctx.fillText(`${Math.min(o.progress.n, o.progress.total)}/${o.progress.total}`, padL + sw + 12, sy + 1);
  }
  if (o.question != null) {
    ctx.textAlign = 'center';
    const side = Math.max(compact ? 120 : 130, stage.shellBtn.w + 8);
    if (o.prompt) {
      ctx.fillStyle = '#b9c4ff';
      fitFont(ctx, o.prompt, compact ? 15 : 18, 12, W - 2 * side);
      ctx.fillText(o.prompt, W / 2, compact ? 14 : 24);
    }
    ctx.fillStyle = '#ffffff';
    fitFont(ctx, o.question, compact ? 34 : 46, 22, W - 2 * side);
    ctx.fillText(o.question, W / 2, compact ? 40 : 62);
  }
  if (o.combo) drawComboBadge(ctx, stage, o.combo, padL, hudH + 6);
}

/** Vector gem (diamond) centred on (cx, cy); `size` = width. sparkle 0..1 adds a white glint. */
export function drawGem(ctx, cx, cy, size, color = '#3d8bff', sparkle = 0) {
  const w = size, h = size * 0.86, x = cx - w / 2, y = cy - h / 2;
  ctx.save();
  const pt = (u, v) => [x + u * w, y + v * h];
  const poly = (pts, fill) => {
    ctx.beginPath();
    pts.forEach(([u, v], i) => { const [px, py] = pt(u, v); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  };
  poly([[0.18, 0], [0.82, 0], [1, 0.34], [0.5, 1], [0, 0.34]], color);                 // body
  poly([[0.18, 0], [0.82, 0], [0.68, 0.34], [0.32, 0.34]], 'rgba(255,255,255,0.45)');  // crown
  poly([[0, 0.34], [0.32, 0.34], [0.5, 1]], 'rgba(0,0,40,0.18)');                      // left facet
  poly([[1, 0.34], [0.68, 0.34], [0.5, 1]], 'rgba(0,0,40,0.32)');                      // right facet
  ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(1, size * 0.07); ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath();
  [[0.18, 0], [0.82, 0], [1, 0.34], [0.5, 1], [0, 0.34]].forEach(([u, v], i) => { const [px, py] = pt(u, v); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
  ctx.closePath(); ctx.stroke();
  if (sparkle > 0) {
    ctx.globalAlpha = sparkle; ctx.fillStyle = '#ffffff';
    const [sx, sy] = pt(0.3, 0.15), r = size * 0.22 * sparkle;
    ctx.beginPath(); ctx.moveTo(sx, sy - r); ctx.lineTo(sx + r * 0.25, sy - r * 0.25); ctx.lineTo(sx + r, sy);
    ctx.lineTo(sx + r * 0.25, sy + r * 0.25); ctx.lineTo(sx, sy + r); ctx.lineTo(sx - r * 0.25, sy + r * 0.25);
    ctx.lineTo(sx - r, sy); ctx.lineTo(sx - r * 0.25, sy - r * 0.25); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

export function drawMissionHud(ctx, stage, o = {}) {
  const { W, compact, hudH } = stage;
  const padL = stage.safe.l;
  const theme = o.theme || {};
  const gemColor = o.gemColor || '#3d8bff';
  const goal = Math.max(1, o.progress ? o.progress.goal : 1);
  const have = clamp(o.progress ? o.progress.correct : 0, 0, goal);
  const hasLives = o.lives != null;
  ctx.fillStyle = theme.bg || 'rgba(8,10,40,0.85)';
  ctx.fillRect(0, 0, W, hudH);
  ctx.fillStyle = theme.line || '#3b4cff';
  ctx.fillRect(0, hudH - 2, W, 2);
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';

  const side = Math.max(compact ? 120 : 130, stage.shellBtn.w + 8);
  const leftMax = Math.max(100, side - padL - 8);           // the left column must not reach the centred question
  let barRowY, scoreY;
  if (hasLives) {
    const maxLives = o.maxLives || 3;
    const hs = compact ? 28 : 36, hw = compact ? 23 : 30;
    for (let i = 0; i < maxLives; i++) drawHeart(ctx, padL + i * hs, compact ? 6 : 8, hw, i < o.lives);
    barRowY = compact ? -1 : 62; scoreY = compact ? 41 : 93;
  } else {
    barRowY = compact ? 15 : 28; scoreY = compact ? 42 : 76;
  }
  const gs = compact ? 22 : 30;
  const text = `${Math.round(have + 1e-6 >= goal ? goal : Math.floor(have + 1e-6))}/${goal}`;
  if (barRowY >= 0) {
    drawGem(ctx, padL + gs / 2, barRowY, gs, gemColor);
    const bx = padL + gs + 6, bh = compact ? 11 : 16;
    ctx.font = `bold ${compact ? 13 : 16}px ${FONT}`;
    const tw = ctx.measureText(text).width;
    const bw = Math.max(36, leftMax - gs - 6 - tw - 8);
    roundRect(ctx, bx, barRowY - bh / 2, bw, bh, bh / 2);
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill();
    if (have > 0) {
      const fw = Math.max(bh, bw * have / goal);
      roundRect(ctx, bx, barRowY - bh / 2, fw, bh, bh / 2);
      const g = ctx.createLinearGradient(bx, 0, bx + bw, 0);
      g.addColorStop(0, gemColor); g.addColorStop(1, '#bfe4ff');
      ctx.fillStyle = g; ctx.fill();
    }
    ctx.fillStyle = '#d6e0ff'; ctx.textAlign = 'left';
    ctx.fillText(text, bx + bw + 6, barRowY + 1);
  }
  // score (and, when there is no bar row on the compact band, a gem + count next to it)
  ctx.textAlign = 'left';
  ctx.fillStyle = GOLD;
  ctx.font = `bold ${compact ? 20 : 24}px ${FONT}`;
  const score = String(o.score ?? 0);
  ctx.fillText(score, padL, scoreY);
  if (barRowY < 0) {
    const sw = ctx.measureText(score).width, gx = padL + sw + 12;
    drawGem(ctx, gx + 9, scoreY, 18, gemColor);
    ctx.fillStyle = '#d6e0ff'; ctx.font = `bold 15px ${FONT}`;
    ctx.fillText(text, gx + 22, scoreY + 1);
  }
  if (o.question != null) {
    ctx.textAlign = 'center';
    if (o.prompt) {
      ctx.fillStyle = '#b9c4ff';
      fitFont(ctx, o.prompt, compact ? 15 : 18, 12, W - 2 * side);
      ctx.fillText(o.prompt, W / 2, compact ? 14 : 24);
    }
    ctx.fillStyle = '#ffffff';
    fitFont(ctx, o.question, compact ? 34 : 46, 22, W - 2 * side);
    ctx.fillText(o.question, W / 2, compact ? 40 : 62);
  }
  if (o.combo) drawComboBadge(ctx, stage, o.combo, padL, hudH + 6);
}

// ------------------------------------------------------- banners and panels
export function drawBanner(ctx, stage, text, color, t) {
  const { W, H } = stage;
  ctx.save();
  ctx.globalAlpha = clamp(t * 3, 0, 1);
  ctx.fillStyle = color || GOLD; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  fitFont(ctx, text, 72, 24, W - 60);
  ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineJoin = 'round';
  ctx.strokeText(text, W / 2, H * 0.42);
  ctx.fillText(text, W / 2, H * 0.42);
  ctx.restore();
}

export function drawPanel(ctx, stage, lines, cy, o = {}) {
  const { W } = stage;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const sizes = lines.map((l) => fitFont(ctx, l.text, l.size, 18, W - 100));
  const total = sizes.reduce((s, v) => s + v * 1.35, 0);
  let widest = 0;
  lines.forEach((l, i) => {
    ctx.font = `bold ${sizes[i]}px ${FONT}`;
    widest = Math.max(widest, ctx.measureText(l.text).width);
  });
  const pw = Math.min(W - 40, widest + 60), ph = total + 36;
  roundRect(ctx, W / 2 - pw / 2, cy - ph / 2, pw, ph, 18);
  ctx.fillStyle = 'rgba(6,8,32,0.9)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = o.border || lines[0].color; ctx.stroke();
  let y = cy - total / 2;
  lines.forEach((l, i) => {
    ctx.font = `bold ${sizes[i]}px ${FONT}`;
    ctx.fillStyle = l.color;
    ctx.fillText(l.text, W / 2, y + sizes[i] * 0.68);
    y += sizes[i] * 1.35;
  });
}

export function drawPauseOverlay(ctx, stage) {
  const { W, H } = stage;
  ctx.fillStyle = 'rgba(4,5,24,0.78)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  fitFont(ctx, 'Pause – trykk for å fortsette', 40, 20, W - 60);
  ctx.fillText('Pause – trykk for å fortsette', W / 2, H / 2);
}

// ------------------------------------------------------------ intro pieces
/** Pointing hand drawn with shapes; (x, y) is the fingertip. press 0..1 lowers it. */
export function drawHand(ctx, x, y, press, sc = 1, tilt = 0) {
  ctx.save();
  ctx.translate(x, y - press * 10 * sc);
  ctx.rotate(tilt);
  ctx.scale(sc, sc);
  ctx.fillStyle = '#ffd9b3'; ctx.strokeStyle = '#c98a55'; ctx.lineWidth = 3;
  roundRect(ctx, -26, 36, 52, 54, 16); ctx.fill(); ctx.stroke();
  roundRect(ctx, -9, 0, 18, 56, 9); ctx.fill(); ctx.stroke();
  roundRect(ctx, -24, 40, 48, 40, 14); ctx.fillStyle = '#ffd9b3'; ctx.fill();
  ctx.restore();
}

export function drawCheck(ctx, cx, cy, r) {
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = GREEN; ctx.fill();
  ctx.strokeStyle = '#06361a'; ctx.lineWidth = r * 0.28; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.5, cy + r * 0.05); ctx.lineTo(cx - r * 0.1, cy + r * 0.45);
  ctx.lineTo(cx + r * 0.55, cy - r * 0.4); ctx.stroke();
  ctx.lineCap = 'butt';
}

export function drawKeyCap(ctx, text, cx, cy, size) {
  ctx.font = `bold ${size}px ${FONT}`;
  const w = Math.max(size * 1.3, ctx.measureText(text).width + size * 0.7), h = size * 1.4;
  roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 10);
  ctx.fillStyle = '#e8ecff'; ctx.fill();
  ctx.fillStyle = '#1a1d52'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 2);
  return w;
}

/**
 * Generic how-to-play overlay: a demo target (drawn by `demo`) gets tapped by an animated hand and
 * a green ✓ pops up; `goal` is the one-line instruction; pulsing "Trykk for å starte" at the bottom.
 */
export function drawTapIntro(ctx, stage, t, o = {}) {
  const { W, H, compact } = stage;
  const touch = (o.inputMode || 'touch') === 'touch';
  ctx.fillStyle = o.bg || 'rgba(4,5,24,0.97)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const cx = compact ? W * 0.27 : W / 2, cy = compact ? H * 0.46 : H * 0.3;
  const size = compact ? H * 0.34 : Math.min(H * 0.2, 130);
  const tx = compact ? W * 0.64 : W / 2, colW = compact ? W * 0.5 : W - 60;

  // 1.8 s cycle: hand glides in, presses, ✓ pops
  const T = (t % 1.8) / 1.8;
  const press = T > 0.45 && T < 0.7 ? Math.sin(((T - 0.45) / 0.25) * Math.PI) : 0;
  const glide = clamp(T / 0.4, 0, 1), ease = 1 - (1 - glide) * (1 - glide);
  const popped = T > 0.55;
  ctx.save();
  if (o.demo) o.demo(ctx, cx, cy, size, t, popped ? clamp((T - 0.55) / 0.15, 0, 1) : 0);
  else { ctx.beginPath(); ctx.arc(cx, cy, size / 2, 0, Math.PI * 2); ctx.fillStyle = '#ffd34d'; ctx.fill(); }
  ctx.restore();
  if (popped) drawCheck(ctx, cx + size * 0.5, cy - size * 0.38, compact ? 15 : 20);
  const hs = compact ? 0.62 : 0.9;
  const hx = cx + size * 0.3 + (1 - ease) * size * 0.8, hy = cy - size * 0.08 + (1 - ease) * size * 0.8;
  if (press > 0.05) {
    ctx.strokeStyle = `rgba(255,255,255,${0.7 * press})`; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(hx, hy, (14 + 22 * (1 - press)) * hs, 0, Math.PI * 2); ctx.stroke();
  }
  drawHand(ctx, hx, hy, press, hs, -0.35);

  ctx.fillStyle = '#ffffff';
  fitFont(ctx, o.goal || 'Trykk på riktig svar!', compact ? 32 : 42, 22, colW);
  ctx.fillText(o.goal || 'Trykk på riktig svar!', tx, compact ? H * 0.38 : H * 0.6);
  if (!touch) {
    const hint = o.keyHint || 'Klikk – eller trykk tallet';
    ctx.fillStyle = '#b9c4ff';
    fitFont(ctx, hint, compact ? 24 : 30, 18, colW, 'normal');
    ctx.fillText(hint, tx, compact ? H * 0.54 : H * 0.7);
  }
  ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5);
  ctx.fillStyle = GREEN;
  fitFont(ctx, '▶ Trykk for å starte', compact ? 26 : 30, 18, W - 40);
  ctx.fillText('▶ Trykk for å starte', W / 2, H - (compact ? 20 : 26));
  ctx.globalAlpha = 1;
}

/** "Snu telefonen" hint with a "Spill likevel" button; returns the button rect (logical). */
export function drawRotateHint(ctx, stage, t) {
  const { W, H } = stage;
  ctx.fillStyle = '#05061a'; ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.save();
  ctx.translate(W / 2, H * 0.24);
  ctx.rotate(Math.sin(t * 2.5) * 0.35);
  ctx.font = `90px ${FONT}`; ctx.fillStyle = '#ffffff';
  ctx.fillText('🔄', 0, 0);
  ctx.restore();
  ctx.fillStyle = '#ffffff';
  fitFont(ctx, 'Snu telefonen', 48, 22, W - 60);
  ctx.fillText('Snu telefonen', W / 2, H * 0.4);
  ctx.fillStyle = '#b9c4ff';
  fitFont(ctx, 'Spillet passer best liggende', 26, 16, W - 40, 'normal');
  ctx.fillText('Spillet passer best liggende', W / 2, H * 0.4 + 52);
  const bw = Math.min(300, W - 60), bh = 84, bx = W / 2 - bw / 2, by = H * 0.68 - bh / 2;
  roundRect(ctx, bx, by, bw, bh, 22);
  ctx.fillStyle = '#1f9d4d'; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = GREEN; ctx.stroke();
  ctx.fillStyle = '#ffffff';
  fitFont(ctx, 'Spill likevel', 38, 20, bw - 30);
  ctx.fillText('Spill likevel', W / 2, by + bh / 2 + 2);
  return { x: bx, y: by, w: bw, h: bh };
}

// --------------------------------------------------------------------- gate
export function createGate(stage, { onChange } = {}) {
  let playAnyway = false, button = null;
  const gate = {
    mode: 'intro',
    inputMode: (window.matchMedia && matchMedia('(pointer: coarse)').matches) ? 'touch' : 'key',
    noteInput(kind) { gate.inputMode = kind === 'touch' ? 'touch' : 'key'; },
    refresh() {
      if (gate.mode !== 'rotate' && gate.mode !== 'intro') return;
      gate.mode = stage.portraitCramped && !playAnyway ? 'rotate' : 'intro';
    },
    pointerDown(e) {
      if (!gate.mode) return false;
      if (gate.mode === 'rotate') {
        if (hitRect(stage.toLogical(e.clientX, e.clientY), button)) { playAnyway = true; gate.mode = 'intro'; }
      } else { gate.mode = null; if (onChange) onChange(null); }
      return true;
    },
    keyDown(e) {
      if (!gate.mode) return false;
      if (gate.mode === 'rotate') {
        if (e.key === 'Enter' || e.key === ' ') { playAnyway = true; gate.mode = 'intro'; }
      } else if (!/^(Shift|Control|Alt|Meta|CapsLock|F\d+)$/.test(e.key)) {
        gate.mode = null; if (onChange) onChange(null);
      }
      return true;
    },
    draw(ctx, t, introOpts = {}) {
      if (gate.mode === 'intro') drawTapIntro(ctx, stage, t, { ...introOpts, inputMode: gate.inputMode });
      else if (gate.mode === 'rotate') button = drawRotateHint(ctx, stage, t);
    },
  };
  return gate;
}

// ------------------------------------------------------------------ effects
export function createParticles() {
  let list = [];
  return {
    burst(x, y, color, n = 24, o = {}) {
      const colors = Array.isArray(color) ? color : [color];
      const { speed = 300, gravity = 260, size = 6, life = 1, shape = 'square' } = o;
      for (let i = 0; i < n; i++) {
        const ang = rand(0, Math.PI * 2), sp = rand(speed * 0.2, speed);
        list.push({
          x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - speed * 0.15, g: gravity,
          life: rand(life * 0.5, life), size: rand(size * 0.5, size * 1.2), shape,
          color: colors[Math.floor(Math.random() * colors.length)], rot: rand(0, 6), vr: rand(-6, 6),
        });
      }
    },
    update(dt) {
      for (const p of list) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; p.life -= dt; p.rot += p.vr * dt; }
      list = list.filter((p) => p.life > 0);
    },
    draw(ctx) {
      for (const p of list) {
        ctx.globalAlpha = clamp(p.life / 0.5, 0, 1);
        ctx.fillStyle = p.color;
        if (p.shape === 'square') ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        else if (p.shape === 'circle') { ctx.beginPath(); ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
        else {   // 5-point star
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const r = (i % 2 ? 0.45 : 1) * p.size, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
            ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          ctx.closePath(); ctx.fill(); ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
    },
    clear() { list = []; },
  };
}

export function createPopups() {
  let list = [];
  return {
    add(x, y, text, color = GREEN, o = {}) {
      const life = o.life || 1.1;
      list.push({ x, y, text, color, size: o.size || 30, t: life, life });
    },
    update(dt) {
      for (const p of list) { p.y -= 42 * dt; p.t -= dt; }
      list = list.filter((p) => p.t > 0);
    },
    draw(ctx) {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      for (const p of list) {
        const age = 1 - p.t / p.life, pop = 1 + 0.35 * Math.max(0, 1 - age * 6);
        ctx.globalAlpha = clamp(p.t * 2.5, 0, 1);
        ctx.font = `bold ${Math.round(p.size * pop)}px ${FONT}`;
        ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,0.5)';
        ctx.strokeText(p.text, p.x, p.y);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      }
      ctx.globalAlpha = 1;
    },
    clear() { list = []; },
  };
}

// ------------------------------------------------------------ gamification
export function createCombo() {
  const mult = (s) => (s >= 10 ? 4 : s >= 6 ? 3 : s >= 3 ? 2 : 1);
  const combo = {
    streak: 0, best: 0, multiplier: 1, progress: 0,
    hit() {
      combo.streak++;
      combo.best = Math.max(combo.best, combo.streak);
      combo.multiplier = mult(combo.streak);
      sync();
      return combo.multiplier;
    },
    miss() { combo.streak = 0; combo.multiplier = 1; sync(); },
    reset() { combo.miss(); combo.best = 0; },
  };
  function sync() {
    const s = combo.streak;
    const [lo, hi] = s >= 10 ? [10, 10] : s >= 6 ? [6, 10] : s >= 3 ? [3, 6] : [0, 3];
    combo.progress = hi === lo ? 1 : (s - lo) / (hi - lo);
  }
  return combo;
}

export function scoreFor({ base = 100, speedBonus = 0, multiplier = 1 } = {}) {
  return Math.round((base + base * clamp(speedBonus, 0, 1)) * multiplier);
}
