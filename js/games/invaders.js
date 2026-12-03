// invaders.js - "Svar-Invaders": Space Invaders where every alien carries an answer.
// Contract: see docs/ARCHITECTURE.md section 3. UI strings are Norwegian bokmål.

export const meta = {
  id: 'invaders',
  name: 'Svar-Invaders',
  emoji: '👾',
  description: 'Skyt romvesenet som har riktig svar!',
};

// ---------------------------------------------------------------- constants
const W_LANDSCAPE = 800, W_PORTRAIT = 480;   // logical width per orientation
const W_PHONE = 640;                 // logical width for narrow landscape phones (css width < 700)
const MIN_H = 320, MAX_H = 1100;     // logical height clamp
const COMPACT_H = 470;               // landscape + logical height below this => compact layout
let W = W_LANDSCAPE;                 // current logical width (set in resize)
// Layout values that differ between the normal and the compact (short landscape phone) layout.
let compact = false;
let HUD_H = 112;                     // top band height
const FONT = '"Trebuchet MS", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

const LIVES = 3;
const LEVEL_EVERY = 5;               // questions per level
const BASE_SPEED = 55, SPEED_PER_LEVEL = 12;     // px/s
const BASE_STEP = 22, STEP_PER_LEVEL = 2;        // px stepped down on edge
const DRIFT = 6;                     // px/s slow continuous descent (keeps rounds moving)
const EDGE_MARGIN = 10;
const MAX_SPACING = 170;

let PX = 4;                          // pixel size of sprites
let ALIEN_W = 11 * PX, ALIEN_H = 8 * PX;
let LABEL_GAP = 6, LABEL_H = 46;
let ALIEN_TOTAL_H = ALIEN_H + LABEL_GAP + LABEL_H;   // sprite + label box

let CANNON_W = 13 * PX, CANNON_H = 8 * PX;
let PLAYER_BOTTOM = 26;              // distance from canvas bottom to cannon bottom
function applyLayout(c) {
  compact = c;
  PX = c ? 3 : 4;
  ALIEN_W = 11 * PX; ALIEN_H = 8 * PX;
  LABEL_GAP = c ? 4 : 6; LABEL_H = c ? 40 : 46;
  ALIEN_TOTAL_H = ALIEN_H + LABEL_GAP + LABEL_H;
  CANNON_W = 13 * PX; CANNON_H = 8 * PX;
  PLAYER_BOTTOM = c ? 14 : 26;
  HUD_H = c ? 58 : 112;
}
const KEY_SPEED = 430;               // px/s ship speed with keyboard
const GLIDE_SPEED = 1500;            // px/s max speed gliding to pointer
const BULLET_SPEED = 760;

const SHELL_BTN_W = 125, SHELL_BTN_H = 64;   // css px reserved top-right for the shell's pause/close buttons
const MIN_LABEL_CSS = 16;            // answer labels never render smaller than this (css px)
const REF_TRAVEL = 400;              // formation travel (logical px) the base step/drift values were tuned for
const GENTLE_QUESTIONS = 3;          // first N questions of a round are slower...
const GENTLE_FACTOR = 0.7;           // ...at this fraction of normal formation speed
const PORTRAIT_CRAMPED = 400;        // css px: portrait and narrower than this => "Snu telefonen" hint
const INTRO_CYCLE = 4;               // s: one drag demo (first half) + one tap demo (second half)

const REVEAL_OK = 1.2, REVEAL_FAIL = 2.2, END_BANNER = 1.5, LEVEL_BANNER = 1.4;

const COLORS = ['#ff5ec4', '#ffd34d', '#5ee6ff', '#8cff6b', '#ff8a4d', '#b48cff'];
const GREEN = '#5dff8a', RED = '#ff5c6c';

// Pixel art (1 = filled). Two animation frames per design.
const ALIEN_DESIGNS = [
  [[
    '00100000100', '00010001000', '00111111100', '01101110110',
    '11111111111', '10111111101', '10100000101', '00011011000',
  ], [
    '00100000100', '10010001001', '10111111101', '11101110111',
    '11111111111', '01111111110', '00100000100', '01000000010',
  ]],
  [[
    '00011111000', '01111111110', '11111111111', '11100100111',
    '11111111111', '00111011100', '01100100110', '00110001100',
  ], [
    '00011111000', '01111111110', '11111111111', '11100100111',
    '11111111111', '00011011000', '00110110110', '11000000011',
  ]],
];
const CANNON = [
  '0000001000000', '0000011100000', '0000011100000', '0111111111110',
  '1111111111111', '1111111111111', '1111111111111', '1111111111111',
];
const HEART = ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'];

// ------------------------------------------------------------------ helpers
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const rand = (a, b) => a + Math.random() * (b - a);

/** Draw a bitmap with fillRect; colourFn(col,row) picks the colour. */
function drawBitmap(ctx, rows, x, y, px, colourFn) {
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r].length; c++) {
      if (rows[r][c] === '1') {
        ctx.fillStyle = colourFn(c, r);
        ctx.fillRect(x + c * px, y + r * px, px, px);
      }
    }
  }
}

/** Largest font size (<= maxPx, >= minPx) at which text fits maxWidth. */
function fitFont(ctx, text, maxPx, minPx, maxWidth, weight = 'bold') {
  let size = maxPx;
  ctx.font = `${weight} ${size}px ${FONT}`;
  const w = ctx.measureText(text).width;
  if (w > maxWidth) size = Math.max(minPx, Math.floor(size * maxWidth / w));
  ctx.font = `${weight} ${size}px ${FONT}`;
  return size;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// -------------------------------------------------------------------- start
export function start(canvas, { source, sound, roundLength = 20, onEnd } = {}) {
  const parent = canvas.parentElement || document.body;
  const ctx = canvas.getContext('2d');
  const play = (name) => { try { sound && sound.play(name); } catch (e) { /* ignore */ } };

  // ---- view (logical -> screen mapping)
  let H = 800, scale = 1, offX = 0, offY = 0, cssW = 1, cssH = 1;

  // ---- game state
  const state = {
    phase: 'play',          // 'play' | 'reveal' | 'end'
    gate: null,             // 'rotate' | 'intro' | null: full-screen message that freezes the game
    playAnyway: false,      // user pressed "Spill likevel" on the rotate hint
    paused: false,
    t: 0,                   // running time (s)
    score: 0, lives: LIVES,
    qIndex: 0,              // questions presented so far
    level: 1,
    stats: { questions: 0, correct: 0, firstTry: 0, wrong: 0, missed: 0 },
    q: null,                // current question
    formation: null,
    qWrongHit: false,
    startBottom: 0,
    reveal: null,           // { kind, text, timer, next }
    levelBanner: null,      // { text, t }
    endBanner: null,        // { text, sub, t }
    completed: false,
  };
  const player = { x: W / 2, target: null, fireQueued: false };
  const keys = { left: false, right: false };
  let bullet = null;
  let particles = [];
  let popups = [];
  let stars = Array.from({ length: 70 }, () => ({
    x: rand(0, W_LANDSCAPE), y: rand(0, MAX_H), z: rand(0.3, 1),
  }));
  // 'touch' or 'key': decides which how-to-play variant is shown; follows the latest input.
  let inputMode = (window.matchMedia && matchMedia('(pointer: coarse)').matches) ? 'touch' : 'key';
  let smallButton = null;   // {x,y,w,h} logical rect of the "Spill likevel" button
  let padL = 14, padR = 14; // logical px kept free at the left/right edge (notch, very wide screens)
  const probe = document.createElement('div');   // measures env(safe-area-inset-*) in css px
  probe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;' +
    'padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';
  document.body.appendChild(probe);
  let raf = 0, lastTs = 0, stopped = false, ended = false, pointerId = null;

  // ------------------------------------------------------------ layout/resize
  function resize() {
    const pw = Math.max(1, parent.clientWidth), ph = Math.max(1, parent.clientHeight);
    const dpr = window.devicePixelRatio || 1;
    W = ph > pw ? W_PORTRAIT : (pw < 700 ? W_PHONE : W_LANDSCAPE);
    H = clamp(Math.round(W * ph / pw), MIN_H, MAX_H);
    applyLayout(pw >= ph && H < COMPACT_H);
    scale = Math.min(pw / W, ph / H);
    offX = (pw - W * scale) / 2;
    offY = (ph - H * scale) / 2;
    cssW = pw; cssH = ph;
    canvas.style.width = pw + 'px';
    canvas.style.height = ph + 'px';
    canvas.width = Math.round(pw * dpr);
    canvas.height = Math.round(ph * dpr);
    ctx.setTransform(canvas.width / pw, 0, 0, canvas.height / ph, 0, 0);
    player.x = clamp(player.x, CANNON_W / 2, W - CANNON_W / 2);
    // side padding: notch insets, and at least ~20 css px on very wide aspect ratios
    const cs = getComputedStyle(probe);
    const insL = parseFloat(cs.paddingLeft) || 0, insR = parseFloat(cs.paddingRight) || 0;
    const wide = pw / ph > 1.9 ? 20 : 0, base = compact ? 10 : 14;
    padL = Math.max(base, (Math.max(insL, wide)) / scale);
    padR = Math.max(base, (Math.max(insR, wide)) / scale);
    const f = state.formation;
    if (f) {
      fitFormation(f);
      f.y = clamp(f.y, startY(), Math.max(startY(), dangerY() - ALIEN_TOTAL_H - 4));
      f.x = clamp(f.x, f.boxW / 2 + EDGE_MARGIN, W - f.boxW / 2 - EDGE_MARGIN);
    }
    updateGate(pw, ph);
  }
  /** Portrait phones get the "Snu telefonen" hint (until "Spill likevel"); otherwise the intro. */
  function updateGate(pw, ph) {
    if (state.gate !== 'rotate' && state.gate !== 'intro') return;
    const cramped = ph > pw && pw < PORTRAIT_CRAMPED && !state.playAnyway;
    state.gate = cramped ? 'rotate' : 'intro';
  }
  const startY = () => Math.max(HUD_H + (compact ? 12 : 34), SHELL_BTN_H / scale + 4);
  const wk = () => W / W_LANDSCAPE;   // speed factor so ship feels the same relative to width
  const playerY = () => H - PLAYER_BOTTOM - CANNON_H;
  const dangerY = () => playerY() - 14;

  // ---------------------------------------------------------------- questions
  function presentQuestion() {
    const q = source.next();
    state.q = q;
    state.qWrongHit = false;
    state.stats.questions++;
    const prevLevel = state.level;
    state.level = 1 + Math.floor(state.qIndex / LEVEL_EVERY);
    state.qIndex++;
    if (state.level > prevLevel) {
      play('levelup');
      state.levelBanner = { text: `Nivå ${state.level}!`, t: LEVEL_BANNER };
    }
    const n = q.options.length;
    const design = ALIEN_DESIGNS[(state.level - 1) % ALIEN_DESIGNS.length];
    const aliens = q.options.map((label, i) => ({
      i, label, alive: true, correct: label === q.a,
      off: 0,
      colour: COLORS[(i + state.level) % COLORS.length],
    }));
    state.formation = {
      x: W / 2, y: startY(), dir: Math.random() < 0.5 ? -1 : 1,
      spacing: 0, boxW: 0, aliens, font: 20, k: 1, design, frame: 0, frameT: 0,
    };
    fitFormation(state.formation);
    bullet = null;
    state.phase = 'play';
  }

  /** (Re)compute spacing, box width, label font and descent speed for the current layout. */
  function fitFormation(f) {
    const n = f.aliens.length;
    f.spacing = Math.min(MAX_SPACING, (W - 80) / n);
    f.boxW = Math.min(f.spacing - 10, 160);
    f.aliens.forEach((a, i) => { a.off = (i - (n - 1) / 2) * f.spacing; });
    // Shrink the font so the longest label fits its box, but never below MIN_LABEL_CSS on screen.
    const maxFont = compact ? 28 : 32;
    const minFont = Math.min(maxFont, Math.ceil(MIN_LABEL_CSS / scale));
    let font = maxFont;
    for (const a of f.aliens) font = Math.min(font, fitFont(ctx, a.label, maxFont, minFont, f.boxW - 10));
    f.font = font;
    state.startBottom = startY() + ALIEN_TOTAL_H;
    // Scale step + drift by the vertical travel so a question lasts about the same on any height.
    f.k = clamp((dangerY() - state.startBottom) / REF_TRAVEL, 0.25, 1.6);
  }

  function formationExtent(f) {
    const alive = f.aliens.filter((a) => a.alive);
    if (!alive.length) return null;
    return {
      left: f.x + Math.min(...alive.map((a) => a.off)) - f.boxW / 2,
      right: f.x + Math.max(...alive.map((a) => a.off)) + f.boxW / 2,
    };
  }

  function updateFormation(dt) {
    const f = state.formation;
    const level = state.level;
    const gentle = state.stats.questions <= GENTLE_QUESTIONS ? GENTLE_FACTOR : 1;
    const speed = (BASE_SPEED + SPEED_PER_LEVEL * (level - 1)) * gentle;
    f.x += f.dir * speed * dt;
    f.y += DRIFT * f.k * gentle * dt;
    f.frameT += dt;
    if (f.frameT > 0.5) { f.frameT = 0; f.frame ^= 1; }
    const ext = formationExtent(f);
    if (ext) {
      if (ext.left < EDGE_MARGIN && f.dir < 0) {
        f.x += EDGE_MARGIN - ext.left; f.dir = 1; f.y += (BASE_STEP + STEP_PER_LEVEL * (level - 1)) * f.k;
      } else if (ext.right > W - EDGE_MARGIN && f.dir > 0) {
        f.x -= ext.right - (W - EDGE_MARGIN); f.dir = -1; f.y += (BASE_STEP + STEP_PER_LEVEL * (level - 1)) * f.k;
      }
    }
    if (f.y + ALIEN_TOTAL_H >= dangerY()) onReachedBottom();
  }

  const alienX = (f, a) => f.x + a.off;
  const alienCentre = (f, a) => ({ x: alienX(f, a), y: f.y + ALIEN_H / 2 });

  // --------------------------------------------------------------- game events
  function loseHeart() {
    state.lives = Math.max(0, state.lives - 1);
  }

  function startReveal(kind, text) {
    state.phase = 'reveal';
    state.reveal = { kind, text, timer: kind === 'correct' ? REVEAL_OK : REVEAL_FAIL };
    bullet = null;
  }

  function onReachedBottom() {
    if (state.phase !== 'play') return;
    play('bad');
    loseHeart();
    state.stats.missed++;
    startReveal('missed', state.q.explain);
  }

  function hitAlien(a) {
    const f = state.formation;
    const c = alienCentre(f, a);
    bullet = null;
    a.alive = false;
    if (a.correct) {
      explode(c.x, c.y, [GREEN, '#d8ffe3', '#ffffff']);
      play('good');
      const span = dangerY() - state.startBottom;
      const high = clamp((dangerY() - (f.y + ALIEN_TOTAL_H)) / span, 0, 1);
      const bonus = Math.round(100 * high);
      state.score += 100 + bonus;
      popups.push({ x: c.x, y: c.y, text: `+${100 + bonus}`, t: 1, colour: GREEN });
      state.stats.correct++;
      if (!state.qWrongHit) state.stats.firstTry++;
      startReveal('correct', state.q.explain);
    } else {
      explode(c.x, c.y, [RED, '#ff9aa5', '#ffffff']);
      play('bad');
      loseHeart();
      state.stats.wrong++;
      state.qWrongHit = true;
      if (state.lives <= 0) {
        // Out of hearts: show the correct answer before the game-over banner.
        startReveal('dead', state.q.explain);
      }
    }
  }

  function afterReveal() {
    if (state.lives <= 0) return finishRound(false);
    if (state.stats.questions >= roundLength) return finishRound(true);
    presentQuestion();
  }

  function finishRound(completed) {
    state.completed = completed;
    state.phase = 'end';
    play(completed ? 'win' : 'gameover');
    state.endBanner = completed
      ? { text: 'Bra jobbet!', sub: `${state.score} poeng`, t: END_BANNER }
      : { text: 'Spillet er slutt', sub: `${state.score} poeng`, t: END_BANNER };
  }

  function callOnEnd() {
    if (ended || stopped) return;
    ended = true;
    const s = state.stats;
    onEnd && onEnd({
      score: state.score, questions: s.questions, correct: s.correct,
      firstTry: s.firstTry, wrong: s.wrong, missed: s.missed, completed: state.completed,
    });
  }

  function explode(x, y, colours) {
    for (let i = 0; i < 30; i++) {
      const ang = rand(0, Math.PI * 2), sp = rand(60, 320);
      particles.push({
        x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 40,
        life: rand(0.5, 1), max: 1, size: rand(3, 7),
        colour: colours[Math.floor(Math.random() * colours.length)],
      });
    }
  }

  // ------------------------------------------------------------------- input
  function shoot() {
    if (state.phase !== 'play' || state.paused || bullet) return false;
    bullet = { x: player.x, y: playerY() };
    play('shoot');
    return true;
  }

  function togglePause() {
    if (state.paused) resume(); else pause();
  }

  /** Handle input while a gate is up. Returns true if the event was consumed (never shoots). */
  function gateInput(kind, e) {
    if (!state.gate) return false;
    if (kind === 'pointer') {
      if (state.gate === 'rotate') {
        const p = toLogical(e.clientX, e.clientY), b = smallButton;
        if (b && p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) dismissSmall();
      } else dismissIntro();
    } else if (state.gate === 'rotate') {
      if (e.key === 'Enter' || e.key === ' ') dismissSmall();
    } else if (!/^(Shift|Control|Alt|Meta|CapsLock|F\d+)$/.test(e.key)) dismissIntro();
    return true;
  }
  function dismissSmall() { state.playAnyway = true; state.gate = 'intro'; }
  function dismissIntro() { state.gate = null; lastTs = 0; }

  function onKeyDown(e) {
    inputMode = 'key';
    if (gateInput('key', e)) { e.preventDefault(); return; }
    const k = e.key;
    let handled = true;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') { keys.left = true; player.target = null; }
    else if (k === 'ArrowRight' || k === 'd' || k === 'D') { keys.right = true; player.target = null; }
    else if (k === ' ' || k === 'Spacebar') {
      if (state.paused) resume(); else if (!e.repeat) shoot();
    } else if (k === 'p' || k === 'P' || k === 'Escape') {
      if (!e.repeat) togglePause();
    } else handled = false;
    if (handled) e.preventDefault();
  }
  function onKeyUp(e) {
    const k = e.key;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') keys.left = false;
    else if (k === 'ArrowRight' || k === 'd' || k === 'D') keys.right = false;
  }

  const toLogicalX = (clientX) => {
    const r = canvas.getBoundingClientRect();
    return clamp((clientX - r.left - offX) / scale, CANNON_W / 2, W - CANNON_W / 2);
  };
  const toLogical = (clientX, clientY) => {
    const r = canvas.getBoundingClientRect();
    return { x: (clientX - r.left - offX) / scale, y: (clientY - r.top - offY) / scale };
  };
  function onPointerDown(e) {
    e.preventDefault();
    inputMode = e.pointerType === 'mouse' ? 'key' : 'touch';
    if (gateInput('pointer', e)) return;
    if (state.paused) { resume(); return; }
    pointerId = e.pointerId;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    player.target = toLogicalX(e.clientX);
    player.fireQueued = true;     // fire once the ship has glided under the finger
  }
  function onPointerMove(e) {
    if (pointerId !== e.pointerId) return;
    e.preventDefault();
    player.target = toLogicalX(e.clientX);
  }
  function onPointerUp(e) {
    if (pointerId !== e.pointerId) return;
    pointerId = null;
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  }
  function onVisibility() { if (document.hidden) pause(); }
  const onContextMenu = (e) => e.preventDefault();

  // ------------------------------------------------------------------- update
  function updatePlayer(dt) {
    const dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (dir) {
      player.x += dir * KEY_SPEED * wk() * dt;
    } else if (player.target != null) {
      const d = player.target - player.x;
      const step = clamp(d * Math.min(1, dt * 14), -GLIDE_SPEED * wk() * dt, GLIDE_SPEED * wk() * dt);
      player.x += Math.abs(step) > Math.abs(d) ? d : step;
    }
    player.x = clamp(player.x, CANNON_W / 2, W - CANNON_W / 2);
    if (player.fireQueued) {
      const aligned = player.target == null || Math.abs(player.target - player.x) < 14;
      if (aligned || dir) { shoot(); player.fireQueued = false; }
      else if (bullet || state.phase !== 'play') player.fireQueued = false;
    }
  }

  function updateBullet(dt) {
    if (!bullet) return;
    bullet.y -= BULLET_SPEED * dt;
    if (bullet.y < HUD_H - 10) { bullet = null; return; }
    const f = state.formation;
    for (const a of f.aliens) {
      if (!a.alive) continue;
      const x = alienX(f, a), hw = f.boxW / 2 + 2;
      if (bullet.x > x - hw && bullet.x < x + hw &&
          bullet.y > f.y && bullet.y < f.y + ALIEN_TOTAL_H) {
        hitAlien(a);
        return;
      }
    }
  }

  function updateEffects(dt) {
    for (const p of particles) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.life -= dt;
    }
    particles = particles.filter((p) => p.life > 0);
    for (const p of popups) { p.y -= 40 * dt; p.t -= dt; }
    popups = popups.filter((p) => p.t > 0);
    for (const s of stars) {
      s.y += 14 * s.z * dt;
      if (s.y > MAX_H) { s.y = 0; s.x = rand(0, W_LANDSCAPE); }
    }
    if (state.levelBanner && (state.levelBanner.t -= dt) <= 0) state.levelBanner = null;
  }

  function update(dt) {
    state.t += dt;
    updateEffects(dt);
    if (state.gate) return;     // frozen behind the intro / small-screen message
    if (state.phase === 'end') {
      updatePlayer(dt);
      if ((state.endBanner.t -= dt) <= 0) callOnEnd();
      return;
    }
    updatePlayer(dt);
    if (state.phase === 'play') {
      updateFormation(dt);
      if (state.phase === 'play') updateBullet(dt);
    } else if (state.phase === 'reveal') {
      if ((state.reveal.timer -= dt) <= 0) afterReveal();
    }
  }

  // --------------------------------------------------------------------- draw
  function drawBackground() {
    ctx.fillStyle = '#05061a';
    ctx.fillRect(0, 0, cssW, cssH);
    ctx.save();
    ctx.translate(offX, offY);
    ctx.scale(scale, scale);
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0b0d33'); g.addColorStop(1, '#150a2e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (const s of stars) {
      if (s.y > H) continue;
      ctx.globalAlpha = 0.35 + 0.65 * s.z;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(s.x, s.y, s.z * 2.5, s.z * 2.5);
    }
    ctx.globalAlpha = 1;
  }

  function drawHud() {
    const { stats } = state;
    ctx.fillStyle = 'rgba(8,10,40,0.85)';
    ctx.fillRect(0, 0, W, HUD_H);
    ctx.fillStyle = '#3b4cff';
    ctx.fillRect(0, HUD_H - 2, W, 2);
    // hearts
    const hp = compact ? 3 : 4, hs = compact ? 28 : 36;
    for (let i = 0; i < LIVES; i++) {
      const on = i < state.lives;
      drawBitmap(ctx, HEART, padL + i * hs, compact ? 7 : 12, hp, () => (on ? '#ff4d6d' : '#3a3a55'));
    }
    // score + progress under the hearts (top-right is covered by the shell's buttons)
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffe14d';
    const sy = compact ? 41 : 92;
    ctx.font = `bold ${compact ? 20 : 24}px ${FONT}`;
    ctx.fillText(String(state.score), padL, sy);
    const sw = ctx.measureText(String(state.score)).width;
    ctx.fillStyle = '#9fb0ff';
    ctx.font = `bold ${compact ? 15 : 16}px ${FONT}`;
    ctx.fillText(`${Math.min(stats.questions, roundLength)}/${roundLength}`, padL + sw + 12, sy + 1);
    // prompt + question (kept clear of hearts/score on the left and the shell buttons on the right)
    const q = state.q;
    if (!q) return;
    ctx.textAlign = 'center';
    const side = Math.max(compact ? 120 : 130, SHELL_BTN_W / scale + 8);
    if (q.prompt) {
      ctx.fillStyle = '#b9c4ff';
      fitFont(ctx, q.prompt, compact ? 15 : 18, 12, W - 2 * side);
      ctx.fillText(q.prompt, W / 2, compact ? 14 : 24);
    }
    ctx.fillStyle = '#ffffff';
    fitFont(ctx, q.q, compact ? 34 : 46, 22, W - 2 * side);
    ctx.fillText(q.q, W / 2, compact ? 40 : 62);
  }

  function drawAlien(f, a) {
    const x = alienX(f, a);
    const wob = Math.sin(state.t * 3 + a.i * 1.3) * 2.5;
    const y = f.y + wob;
    const highlight = state.phase === 'reveal' && state.reveal.kind !== 'correct' && a.correct;
    const dim = state.phase === 'reveal' && !highlight;
    ctx.globalAlpha = dim ? 0.35 : 1;
    const pal = (c) => (c % 2 ? a.colour : shade(a.colour));
    drawBitmap(ctx, f.design[f.frame], x - ALIEN_W / 2, y, PX, pal);
    // label box
    const bx = x - f.boxW / 2, by = y + ALIEN_H + LABEL_GAP;
    roundRect(ctx, bx, by, f.boxW, LABEL_H, 10);
    ctx.fillStyle = highlight ? '#0b5d2a' : 'rgba(10,12,40,0.92)';
    ctx.fill();
    ctx.lineWidth = highlight ? 4 : 2;
    ctx.strokeStyle = highlight ? GREEN : a.colour;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `bold ${f.font}px ${FONT}`;
    ctx.fillText(a.label, x, by + LABEL_H / 2 + 1, f.boxW - 8);
    ctx.globalAlpha = 1;
  }
  function shade(hex) { // slightly darker variant for alternating columns
    const n = parseInt(hex.slice(1), 16);
    const f = (v) => Math.round(v * 0.72);
    return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
  }

  function drawPlayer() {
    const x = player.x - CANNON_W / 2, y = playerY();
    drawBitmap(ctx, CANNON, x, y, PX, (c, r) => (r < 3 ? '#fff27a' : '#5ee6ff'));
  }

  function drawField() {
    const f = state.formation;
    // danger line
    ctx.setLineDash([10, 10]);
    ctx.strokeStyle = 'rgba(255,92,108,0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, dangerY()); ctx.lineTo(W, dangerY()); ctx.stroke();
    ctx.setLineDash([]);
    if (f) for (const a of f.aliens) if (a.alive) drawAlien(f, a);
    if (bullet) {
      ctx.fillStyle = '#fff27a';
      ctx.fillRect(bullet.x - 2.5, bullet.y - 4, 5, 16);
      ctx.fillStyle = 'rgba(255,242,122,0.35)';
      ctx.fillRect(bullet.x - 4, bullet.y + 8, 8, 14);
    }
    if (state.phase !== 'end' || state.completed) drawPlayer();
    for (const p of particles) {
      ctx.globalAlpha = clamp(p.life / 0.6, 0, 1);
      ctx.fillStyle = p.colour;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    }
    ctx.globalAlpha = 1;
    for (const p of popups) {
      ctx.globalAlpha = clamp(p.t * 2, 0, 1);
      ctx.fillStyle = p.colour; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `bold 28px ${FONT}`;
      ctx.fillText(p.text, p.x, p.y);
    }
    ctx.globalAlpha = 1;
  }

  /** Dark rounded panel with centred text lines: [{text, size, colour}]. */
  function drawPanel(lines, cy) {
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
    ctx.fillStyle = 'rgba(6,8,32,0.88)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = lines[0].colour; ctx.stroke();
    let y = cy - total / 2;
    lines.forEach((l, i) => {
      ctx.font = `bold ${sizes[i]}px ${FONT}`;
      ctx.fillStyle = l.colour;
      ctx.fillText(l.text, W / 2, y + sizes[i] * 0.68);
      y += sizes[i] * 1.35;
    });
  }

  // ---- how-to-play intro (animated, almost no words)
  /** Simple pointing hand drawn with shapes; (x, y) is the fingertip. */
  function drawHand(x, y, press, sc = 1) {
    ctx.save();
    ctx.translate(x, y - press * 10 * sc);
    ctx.scale(sc, sc);
    ctx.fillStyle = '#ffd9b3'; ctx.strokeStyle = '#c98a55'; ctx.lineWidth = 3;
    roundRect(ctx, -26, 36, 52, 54, 16); ctx.fill(); ctx.stroke();      // palm
    roundRect(ctx, -9, 0, 18, 56, 9); ctx.fill(); ctx.stroke();         // index finger
    roundRect(ctx, -24, 40, 48, 40, 14); ctx.fillStyle = '#ffd9b3'; ctx.fill(); // hide overlap line
    ctx.restore();
  }

  function drawKey(text, cx, cy, size) {
    ctx.font = `bold ${size}px ${FONT}`;
    const w = Math.max(size * 1.3, ctx.measureText(text).width + size * 0.7), h = size * 1.4;
    roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 10);
    ctx.fillStyle = '#e8ecff'; ctx.fill();
    ctx.fillStyle = '#1a1d52'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 2);
    return w;
  }

  function drawCheck(cx, cy, r) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = GREEN; ctx.fill();
    ctx.strokeStyle = '#06361a'; ctx.lineWidth = r * 0.28; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.5, cy + r * 0.05); ctx.lineTo(cx - r * 0.1, cy + r * 0.45);
    ctx.lineTo(cx + r * 0.55, cy - r * 0.4); ctx.stroke();
    ctx.lineCap = 'butt';
  }

  function drawIntro() {
    const t = state.t, touch = inputMode === 'touch';
    ctx.fillStyle = 'rgba(4,5,24,0.97)';
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const T = t % INTRO_CYCLE, dragging = T < INTRO_CYCLE / 2;
    const tap = dragging ? 0 : Math.max(0, Math.sin(((T - INTRO_CYCLE / 2) / 1) * Math.PI));

    // Compact (short landscape phone): two columns - goal on the left, controls on the right.
    const cL = compact ? W * 0.27 : W / 2;        // pictogram column centre
    const cR = compact ? W * 0.73 : W / 2;        // controls column centre
    const colW = compact ? W * 0.44 : W - 60;

    // pictogram: bullet flying up into an alien, with a green check
    const ay = compact ? H * 0.16 : H * 0.07 + 14;
    drawBitmap(ctx, ALIEN_DESIGNS[0][0], cL - ALIEN_W / 2, ay, PX, (c) => (c % 2 ? COLORS[1] : shade(COLORS[1])));
    const bTravel = compact ? 46 : 60;
    const by = ay + ALIEN_H + bTravel + 10 - ((t % 1.2) / 1.2) * bTravel;
    ctx.fillStyle = '#fff27a'; ctx.fillRect(cL - 2.5, by, 5, 16);
    drawCheck(cL + ALIEN_W / 2 + 14, ay + 4, compact ? 16 : 20);
    ctx.fillStyle = '#ffffff';
    fitFont(ctx, 'Skyt riktig svar!', compact ? 30 : 38, 22, colW);
    ctx.fillText('Skyt riktig svar!', cL, ay + ALIEN_H + (compact ? bTravel + 44 : 112));

    // controls demo: drag (first half of the cycle) then tap/shoot
    if (touch) {
      const shipY = compact ? H * 0.52 : H * 0.68;
      const sx = dragging ? cR + Math.sin((T / (INTRO_CYCLE / 2)) * Math.PI * 2) * (compact ? W * 0.1 : W * 0.22) : cR;
      drawBitmap(ctx, CANNON, sx - CANNON_W / 2, shipY, PX, (c, r) => (r < 3 ? '#fff27a' : '#5ee6ff'));
      const label = dragging ? 'Dra for å flytte' : 'Trykk for å skyte';
      ctx.fillStyle = dragging ? '#5ee6ff' : '#fff27a';
      fitFont(ctx, 'Trykk for å skyte', compact ? 28 : 46, 20, compact ? colW : W - 40);
      ctx.fillText(label, cR, compact ? H * 0.2 : H * 0.47);
      const hs = compact ? 0.6 : 1;
      const hy = shipY + CANNON_H + 12 * hs;
      if (dragging) {   // arrows hinting at the sliding direction
        const ax = compact ? W * 0.19 : W * 0.33;
        ctx.fillStyle = 'rgba(94,230,255,0.6)'; ctx.font = `bold ${compact ? 30 : 40}px ${FONT}`;
        ctx.fillText('◀', cR - ax, shipY + CANNON_H / 2); ctx.fillText('▶', cR + ax, shipY + CANNON_H / 2);
      } else {
        const bt = ((T - INTRO_CYCLE / 2) % 1);
        ctx.fillStyle = '#fff27a'; ctx.fillRect(sx - 2.5, shipY - bt * (compact ? 70 : 110), 5, 16);
        if (tap > 0.05) {
          ctx.strokeStyle = `rgba(255,255,255,${0.7 * tap})`; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(sx, hy, (14 + 22 * (1 - tap)) * hs, 0, Math.PI * 2); ctx.stroke();
        }
      }
      drawHand(sx, hy, tap, hs);
    } else {
      // keyboard variant: key caps instead of a hand
      const size = compact ? Math.min(24, W / 28) : Math.min(40, W / 14);
      let y = compact ? H * 0.34 : H * 0.5;
      const x0 = compact ? cR - colW * 0.42 : cR - size * 2.1;
      ctx.fillStyle = '#ffffff';
      const w1 = drawKey('←', x0, y, size);
      const w2 = drawKey('→', x0 + w1 + 6, y, size);
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.font = `bold ${size}px ${FONT}`;
      ctx.fillText('for å flytte', x0 + w1 + w2 / 2 + 6 + size * 0.9, y + 2);
      y += size * 2.4;
      ctx.font = `bold ${size}px ${FONT}`;
      const kw = Math.max(size * 1.3, ctx.measureText('Mellomrom').width + size * 0.7);
      const kx = compact ? cR - colW * 0.42 + kw / 2 - w1 / 2 : cR - W * 0.12;
      drawKey('Mellomrom', kx, y, size);
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.font = `bold ${size}px ${FONT}`;
      ctx.fillText('for å skyte', kx + kw / 2 + 12, y + 2);
    }

    // pulsing start hint
    ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5);
    ctx.fillStyle = GREEN; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    fitFont(ctx, '▶ Trykk for å starte', compact ? 26 : 30, 18, W - 40);
    ctx.fillText('▶ Trykk for å starte', W / 2, H - (compact ? 20 : 22));
    ctx.globalAlpha = 1;
  }

  // ---- "Snu telefonen" hint (cramped portrait phones) with a "Spill likevel" button
  function drawRotate() {
    ctx.fillStyle = '#05061a'; ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.save();
    ctx.translate(W / 2, H * 0.24);
    ctx.rotate(Math.sin(state.t * 2.5) * 0.35);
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
    smallButton = { x: bx, y: by, w: bw, h: bh };
    roundRect(ctx, bx, by, bw, bh, 22);
    ctx.fillStyle = '#1f9d4d'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = GREEN; ctx.stroke();
    ctx.fillStyle = '#ffffff';
    fitFont(ctx, 'Spill likevel', 38, 20, bw - 30);
    ctx.fillText('Spill likevel', W / 2, by + bh / 2 + 2);
  }

  function drawOverlays() {
    if (state.gate === 'intro') { drawIntro(); return; }
    if (state.gate === 'rotate') { drawRotate(); return; }
    const mid = H / 2 + 20;
    if (state.phase === 'reveal') {
      const r = state.reveal;
      if (r.kind === 'correct') {
        drawPanel([{ text: r.text, size: 56, colour: GREEN }], mid);
      } else {
        drawPanel([
          { text: 'Riktig svar:', size: 24, colour: '#ffffff' },
          { text: r.text, size: 52, colour: GREEN },
        ], mid);
      }
    }
    if (state.levelBanner) {
      const t = state.levelBanner.t / LEVEL_BANNER;
      ctx.globalAlpha = clamp(t * 3, 0, 1);
      ctx.fillStyle = '#ffe14d'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `bold 72px ${FONT}`;
      ctx.fillText(state.levelBanner.text, W / 2, H * 0.42);
      ctx.globalAlpha = 1;
    }
    if (state.phase === 'end') {
      const b = state.endBanner;
      drawPanel([
        { text: b.text, size: 60, colour: state.completed ? GREEN : RED },
        { text: b.sub, size: 30, colour: '#ffe14d' },
      ], H / 2);
    }
    if (state.paused) {
      ctx.fillStyle = 'rgba(4,5,24,0.78)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      fitFont(ctx, 'Pause – trykk for å fortsette', 40, 20, W - 60);
      ctx.fillText('Pause – trykk for å fortsette', W / 2, H / 2);
    }
  }

  function draw() {
    drawBackground();          // also pushes the logical transform
    drawField();
    drawHud();
    drawOverlays();
    ctx.restore();
  }

  // --------------------------------------------------------------- main loop
  function frame(ts) {
    if (stopped) return;
    raf = requestAnimationFrame(frame);
    const dt = clamp((ts - (lastTs || ts)) / 1000, 0, 0.05);
    lastTs = ts;
    if (!state.paused) update(dt);
    draw();
  }

  // ----------------------------------------------------------- public control
  function pause() {
    if (stopped || state.paused || state.phase === 'end') return;
    state.paused = true;
    keys.left = keys.right = false;
  }
  function resume() {
    if (stopped || !state.paused) return;
    state.paused = false;
    lastTs = 0;
  }
  function stop() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVisibility);
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointercancel', onPointerUp);
    canvas.removeEventListener('contextmenu', onContextMenu);
    if (ro) ro.disconnect();
    probe.remove();
    canvas.style.touchAction = prevTouchAction;
  }

  // -------------------------------------------------------------------- setup
  const prevTouchAction = canvas.style.touchAction;
  canvas.style.touchAction = 'none';
  canvas.style.userSelect = 'none';
  canvas.style.display = 'block';
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onVisibility);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('contextmenu', onContextMenu);
  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(resize);
    ro.observe(parent);
  }
  resize();
  presentQuestion();
  state.gate = 'intro';
  updateGate(cssW, cssH);
  raf = requestAnimationFrame(frame);

  return { stop, pause, resume };
}
