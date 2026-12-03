// balloons.js - "Ballong-pop": glossy balloons drift up a calm sky, each carrying one answer.
// Contract: see docs/ARCHITECTURE.md section 3; design: docs/PLAN-tap-games.md section 3.
// Built on js/games/kit.js. UI strings are Norwegian bokmål.

import {
  FONT, GREEN, RED, GOLD, clamp, rand, randInt, pick, shuffle,
  createStage, createLoop, createGate, createParticles, createPopups, createCombo, scoreFor,
  roundRect, fitLabelFont, drawHud, drawTargetHud, drawBanner, drawTargetBanner, drawPanel, drawPauseOverlay,
} from './kit.js';

export const meta = {
  id: 'balloons',
  name: 'Ballong-pop',
  emoji: '🎈',
  description: 'Stikk hull på ballongen med riktig svar!',
};

// ---------------------------------------------------------------- constants
const LIVES = 3;
const LEVEL_EVERY = 5;                          // questions per level
const SPEED_MIN = 40, SPEED_MAX = 70, SPEED_PER_LEVEL = 7;   // logical px/s
const GENTLE_QUESTIONS = 3, GENTLE_FACTOR = 0.78;            // first questions: slower balloons
const REVEAL_OK = 1.2, REVEAL_FAIL = 2.2, END_BANNER = 1.5, LEVEL_BANNER = 1.4;
const SPEED_BONUS_WINDOW = 7;                   // s after question start over which the speed bonus decays
const TARGET_LABELS = ['45 + 38', '72 : 8', '00 · 00'];   // longest plausible puzzle labels: size the uniform balloon
const TARGET_HITS_PER = 5;                      // correct hits before the target number changes
const TARGET_LEVEL_EVERY = 3;                   // correct hits per speed/wind level in target mode
const TARGET_BANNER = 1.5;
const LANE_PAD = 6;                             // min logical px between neighbouring balloons' lanes

/** Balloon colours: highlight, base, shade. */
const PALETTE = [
  { hi: '#ffb3bd', base: '#ff4d63', lo: '#c4223c' },   // red
  { hi: '#ffd29a', base: '#ff9a2e', lo: '#d36a0a' },   // orange
  { hi: '#fff0a8', base: '#ffd23f', lo: '#d9a400' },   // yellow
  { hi: '#a6f2c0', base: '#3fcf7a', lo: '#1a9150' },   // green
  { hi: '#a8f0f0', base: '#2ec4c9', lo: '#14868f' },   // teal
  { hi: '#b3d6ff', base: '#4a90f5', lo: '#2556c0' },   // blue
  { hi: '#d4c2ff', base: '#9b6bff', lo: '#6236c9' },   // purple
  { hi: '#ffc9e4', base: '#ff6fb1', lo: '#c93a82' },   // pink
];
const GREY = { hi: '#e3e6ea', base: '#aab0b8', lo: '#7b828c' };
const CONFETTI = ['#ff4d63', '#ff9a2e', '#ffd23f', '#3fcf7a', '#2ec4c9', '#4a90f5', '#9b6bff', '#ff6fb1', '#ffffff'];

// ------------------------------------------------------------- balloon art
/** Size of a balloon that carries `label` at `font` logical px. */
function balloonSize(ctx, font, label) {
  ctx.font = `bold ${font}px ${FONT}`;
  const tw = ctx.measureText(label).width;
  const bw = Math.max(font * 2.9, tw + font * 1.5);
  return { bw, bh: bw * 1.18 };
}

/** Teardrop balloon outline centred on (0,0). */
function balloonPath(ctx, w, h) {
  ctx.beginPath();
  ctx.moveTo(0, h / 2);
  ctx.bezierCurveTo(-w * 0.13, h * 0.47, -w / 2, h * 0.24, -w / 2, -h * 0.08);
  ctx.bezierCurveTo(-w / 2, -h * 0.34, -w * 0.28, -h / 2, 0, -h / 2);
  ctx.bezierCurveTo(w * 0.28, -h / 2, w / 2, -h * 0.34, w / 2, -h * 0.08);
  ctx.bezierCurveTo(w / 2, h * 0.24, w * 0.13, h * 0.47, 0, h / 2);
  ctx.closePath();
}

/**
 * Draw a glossy balloon (string, body, knot, highlight, optional label) with its centre at (x, y).
 * b = { bw, bh, pal, t, seed, tilt, label, font, scale, alpha }.
 */
function drawBalloon(ctx, x, y, b) {
  const { bw: w, bh: h, pal } = b;
  ctx.save();
  ctx.translate(x, y);
  if (b.scale && b.scale !== 1) ctx.scale(b.scale, b.scale);
  ctx.rotate(b.tilt || 0);
  if (b.alpha != null) ctx.globalAlpha *= b.alpha;

  // wavy string from the knot downwards
  const sy0 = h / 2 + h * 0.07, len = h * 0.62;
  ctx.strokeStyle = 'rgba(70,90,125,0.75)';
  ctx.lineWidth = Math.max(1.6, w * 0.022); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i <= 14; i++) {
    const k = i / 14, yy = sy0 + k * len;
    const xx = Math.sin(k * 7 + b.t * 2.6 + b.seed) * w * 0.05 * (0.25 + k);
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.stroke();

  // soft shadow under the body keeps balloons readable on pale clouds
  ctx.save();
  ctx.translate(w * 0.03, h * 0.03);
  balloonPath(ctx, w, h);
  ctx.fillStyle = 'rgba(40,70,120,0.16)'; ctx.fill();
  ctx.restore();

  // body
  const g = ctx.createRadialGradient(-w * 0.18, -h * 0.22, w * 0.04, 0, -h * 0.02, h * 0.64);
  g.addColorStop(0, pal.hi); g.addColorStop(0.5, pal.base); g.addColorStop(1, pal.lo);
  balloonPath(ctx, w, h);
  ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = Math.max(1, w * 0.012); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.stroke();

  // knot
  const ky = h / 2;
  ctx.beginPath();
  ctx.moveTo(0, ky - h * 0.015);
  ctx.lineTo(-w * 0.075, ky + h * 0.075);
  ctx.lineTo(w * 0.075, ky + h * 0.075);
  ctx.closePath();
  ctx.fillStyle = pal.lo; ctx.fill();

  // gloss
  ctx.save();
  ctx.translate(-w * 0.22, -h * 0.24); ctx.rotate(-0.55);
  ctx.beginPath(); ctx.ellipse(0, 0, w * 0.085, h * 0.17, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(-w * 0.1, -h * 0.4, w * 0.03, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fill();

  // answer
  if (b.label != null) {
    ctx.font = `bold ${b.font}px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    const ty = -h * 0.04;
    ctx.lineWidth = Math.max(3, b.font * 0.2); ctx.strokeStyle = 'rgba(15,25,80,0.5)';
    ctx.strokeText(b.label, 0, ty);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(b.label, 0, ty);
  }
  ctx.restore();
}

function drawCloud(ctx, x, y, s, alpha) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = `rgba(255,255,255,${alpha})`;
  const blobs = [[0, 0, 30], [-38, 9, 22], [38, 11, 24], [-14, -15, 25], [18, -10, 21], [66, 17, 15], [-62, 17, 15]];
  ctx.beginPath();       // one path, one fill: translucent blobs must not show their overlaps
  for (const [bx, by, r] of blobs) { ctx.moveTo(bx + r, by); ctx.arc(bx, by, r, 0, Math.PI * 2); }
  ctx.rect(-62, 8, 128, 24);
  ctx.fill();
  ctx.restore();
}

// -------------------------------------------------------------------- start
export function start(canvas, { source, targetSource = null, targetRound = 10, sound, roundLength = 20, onEnd } = {}) {
  const tmode = !!targetSource;
  const play = (name) => { try { sound && sound.play(name); } catch (e) { /* ignore */ } };
  const particles = createParticles(), popups = createPopups(), combo = createCombo();
  let stopped = false, ended = false;

  const state = {
    phase: 'play',          // 'play' | 'reveal' | 'end'
    t: 0, score: 0, lives: LIVES,
    qIndex: 0, level: 1,
    stats: { questions: 0, correct: 0, firstTry: 0, wrong: 0, missed: 0 },
    q: null, qTime: 0, qWrong: false,
    replaceTimer: 0,
    reveal: null, levelBanner: null, endBanner: null, completed: false,
    keyUsed: false,
    hits: 0, targetHits: 0, target: '', targetBanner: null, spawnTimer: 0.2, spawnPause: 0, nextGap: 0.5,
  };
  let tips = [];            // target mode: { text, x, y, color, t, life, size } short feedback texts
  let balloons = [];        // live balloons (see spawnBalloon)
  let pending = [];         // { label, correct, delay } waiting to enter from below
  let puffs = [];           // sad grey "pfff" clouds
  let rags = [];            // limp grey balloon skins that drop after a wrong pop
  let rings = [];           // expanding pop rings
  let field = { left: 0, right: 800, top: 112, bottom: 600, lanes: 4, laneW: 190, target: 4, font: 24, bw: 80, bh: 94 };
  const clouds = Array.from({ length: 7 }, (_, i) => ({
    x: rand(0, 900), y: rand(0.05, 0.92), s: rand(0.7, 1.5), v: rand(5, 14), a: rand(0.55, 0.85), i,
  }));
  const hills = [rand(0, 6), rand(0, 6)];

  // ------------------------------------------------------------------ layout
  // The stage calls onResize once immediately, before createStage() returns: hence the lets.
  let stage = null, gate = null;
  stage = createStage(canvas, { onResize: (s) => { stage = s; layout(); if (gate) gate.refresh(); } });
  gate = createGate(stage);
  const loop = createLoop(update, draw);

  /** Lane count, shared label font and per-balloon sizes for the current question and screen. */
  function layout() {
    const { W, H, compact, portrait, hudH, safe } = stage, ctx = stage.ctx;
    const left = safe.l, right = W - safe.r, playW = right - left;
    const wanted = tmode ? (compact ? 4 : portrait ? 4 : 6) : compact ? 3 : portrait ? 4 : (state.level >= 3 ? 5 : 4);
    const maxFont = compact ? 26 : 34;
    const labels = tmode ? TARGET_LABELS : state.q ? state.q.options.map(String) : ['00'];
    // Balloons must stay small enough (<= ~45 % of the play height) for kids to watch them travel:
    // go wider/oval first (aspect down to 0.9), then lower the font toward the minimum.
    const maxBh = (H - hudH) * (compact ? 0.45 : 0.42);
    let lanes = 2, font = stage.minFont, bw = 0, bh = 0;
    for (let n = wanted; n >= 2; n--) {
      const laneW = playW / n;
      let f = fitLabelFont(ctx, stage, labels, maxFont, Math.max(20, laneW * 0.78 - 14));
      const widthOf = (ff) => labels.reduce((m, l) => Math.max(m, balloonSize(ctx, ff, l).bw), 0);
      const minF = Math.min(f, stage.minFont);
      let w = widthOf(f);
      while (f > minF && w * 0.9 > maxBh) { f = Math.max(minF, f - 1); w = widthOf(f); }
      lanes = n; font = f; bw = w;
      bh = clamp(maxBh, bw * 0.9, bw * 1.18);
      if (w <= laneW - LANE_PAD) break;
    }
    field = { left, right, top: hudH, bottom: H, lanes, laneW: playW / lanes, target: tmode ? (compact ? 4 : portrait ? 5 : 6) : Math.min(wanted, Math.max(2, lanes)), font, bw, bh };  // one size per question
    for (const b of balloons) fitBalloon(b);
  }

  /** (Re)compute size and horizontal wander of a balloon for the current field. */
  function fitBalloon(b) {
    const { bw, bh } = field;
    b.bw = bw; b.bh = bh; b.font = field.font;
    if (b.lane >= field.lanes) b.lane = b.lane % field.lanes;
    const spare = Math.max(0, field.laneW - bw - LANE_PAD);
    const windA = 7 + 5 * (state.level - 1);
    b.A = Math.min(spare / 2 * 0.65, windA);
    const room = Math.max(0, spare / 2 - b.A);
    b.off = clamp(b.offUnit * room, -room, room);
  }

  const laneCx = (lane) => field.left + (lane + 0.5) * field.laneW;
  const showing = (b) => !b.away;

  // ---------------------------------------------------------------- questions
  function baseSpeed() {
    const hScale = clamp((stage.H - stage.hudH) / 380, 0.75, 1.4);
    const gentle = (tmode ? state.hits < 2 : state.stats.questions <= GENTLE_QUESTIONS) ? GENTLE_FACTOR : 1;
    return (hScale * gentle) * (1 + (SPEED_PER_LEVEL * (state.level - 1)) / SPEED_MAX);
  }

  function presentQuestion() {
    if (tmode) { state.target = String(targetSource.newTarget().target); state.phase = 'play'; layout(); return; }
    const q = source.next();
    state.q = q;
    state.qWrong = false; state.qTime = 0; state.replaceTimer = rand(0.8, 1.4);
    state.stats.questions++;
    const prevLevel = state.level;
    state.level = 1 + Math.floor(state.qIndex / LEVEL_EVERY);
    state.qIndex++;
    if (state.level > prevLevel) {
      play('levelup');
      state.levelBanner = { text: `Nivå ${state.level}!`, t: LEVEL_BANNER };
    }
    layout();
    // Initial wave: the right answer plus (target - 1) wrong ones, entering from below, staggered.
    const wrongs = shuffle(q.options.filter((o) => o !== q.a)).slice(0, Math.max(0, field.target - 1));
    const wave = wrongs.map((label) => ({ label, correct: false, delay: 0 }));
    wave.splice(randInt(0, Math.min(1, wave.length)), 0, { label: q.a, correct: true, delay: 0 });
    let d = rand(0.05, 0.3);
    for (const w of wave) { w.delay = d; w.peek = true; d += rand(0.35, 0.75); }
    pending = wave;
    state.phase = 'play';
  }

  // ----------------------------------------------------------------- balloons
  /** Try to start a balloon below the bottom edge in a free lane. Returns true if it entered. */
  function spawnBalloon(label, correct, peek = false, extra = null) {
    const font = field.font;
    const { bw, bh } = field;
    const y = field.bottom + bh * (peek ? 0.12 : 0.62);
    const gap = bh * 1.55;
    const free = [];
    for (let l = 0; l < field.lanes; l++) {
      const inLane = balloons.filter((b) => b.lane === l && showing(b));
      if (inLane.every((b) => b.y < y - gap)) free.push(l);
    }
    if (!free.length) return false;
    const lane = pick(free);
    const above = balloons.filter((b) => b.lane === lane && showing(b));
    let speed = rand(SPEED_MIN, SPEED_MAX) * baseSpeed();
    for (const b of above) speed = Math.min(speed, b.speed);       // never catch the balloon in front
    const used = new Set(balloons.filter(showing).map((b) => b.color));
    const colors = PALETTE.map((_, i) => i).filter((i) => !used.has(i));
    const b = {
      label, correct, lane, y, speed, color: pick(colors.length ? colors : PALETTE.map((_, i) => i)),
      t: rand(0, 6), phase: rand(0, 6), freq: rand(0.7, 1.2) * (1 + 0.12 * (state.level - 1)),
      offUnit: rand(-1, 1), away: false, awayT: 0, seed: rand(0, 6), x: 0, tilt: 0,
      bw, bh, font, A: 0, off: 0, age: 0, ...(extra || {}),
    };
    fitBalloon(b);
    b.x = laneCx(lane) + b.off;
    balloons.push(b);
    return true;
  }

  /** Target mode: keep the sky busy with puzzles; a correct balloon is always on screen or entering. */
  function nextPuzzle(needCorrect) {
    targetSource.setActive(balloons.filter(showing).map((b) => b.label));
    let p = targetSource.next();
    for (let i = 0; needCorrect && !p.correct && i < 40; i++) p = targetSource.next();
    return p;
  }

  function updateTargetSpawning(dt) {
    if (state.spawnPause > 0) { state.spawnPause -= dt; return; }
    state.spawnTimer -= dt;
    if (state.spawnTimer > 0) return;
    const live = balloons.filter(showing);
    if (live.length >= field.target) { state.spawnTimer = 0.15; return; }
    const span = stage.H - field.top;
    const healthy = live.some((b) => b.correct && b.y > field.top + span * 0.3);
    const p = nextPuzzle(!healthy);
    if (spawnBalloon(p.label, p.correct, false, { value: p.value, explain: p.explain })) {
      state.spawnTimer = state.nextGap = rand(0.45, 1.0) / Math.max(0.8, baseSpeed());
    } else state.spawnTimer = 0.15;
  }

  function updateSpawning(dt) {
    if (tmode) return updateTargetSpawning(dt);
    const q = state.q;
    for (const p of pending) p.delay -= dt;
    pending = pending.filter((p) => !(p.delay <= 0 && spawnBalloon(p.label, p.correct, p.peek)));
    // Replacement wrong balloons keep the sky busy; the correct one is never replaced here because
    // it can only leave the field through a pop or an escape, both of which end the question.
    if (balloons.some((b) => b.correct && showing(b)) || pending.some((p) => p.correct)) {
      state.replaceTimer -= dt;
      const count = balloons.filter(showing).length + pending.length;
      if (state.replaceTimer <= 0 && count < field.target) {
        const live = new Set(balloons.filter(showing).map((b) => b.label));
        const pool = q.options.filter((o) => o !== q.a && !live.has(o) && !pending.some((p) => p.label === o));
        if (pool.length) {
          pending.push({ label: pick(pool), correct: false, delay: 0 });
          state.replaceTimer = rand(0.9, 1.8);
        } else state.replaceTimer = 0.5;
      }
    } else if (state.phase === 'play') {
      pending.push({ label: q.a, correct: true, delay: 0 });      // safety net: right answer always enters
    }
  }

  function updateBalloons(dt) {
    const wind = Math.min(state.level - 1, 6);
    for (const b of balloons) {
      b.t += dt; b.age += dt;
      if (b.away) {
        b.awayT += dt;
        b.y -= b.speed * (1 + Math.min(b.awayT * 9, 7)) * dt;
      } else {
        b.y -= b.speed * dt;
      }
      const gust = 1 + wind * 0.12 * Math.sin(b.t * 0.45 + b.phase);
      const sw = Math.sin(b.t * b.freq + b.phase);
      b.x = laneCx(b.lane) + b.off + b.A * sw * gust;
      b.tilt = clamp(Math.cos(b.t * b.freq + b.phase) * (0.05 + 0.012 * wind), -0.14, 0.14);
    }
    // escapes: fully hidden behind the HUD band (or off the top when floating away)
    const escaped = balloons.filter((b) => b.y + b.bh / 2 + b.bh * 0.1 < field.top);
    if (escaped.length) {
      balloons = balloons.filter((b) => !escaped.includes(b));
      if (state.phase === 'play') {
        const esc = escaped.filter((b) => b.correct && !b.away);
        if (tmode) esc.forEach(onTargetEscaped);
        else if (esc.length) onCorrectEscaped();
      }
    }
    for (const r of rags) { r.t += dt; r.vy += 520 * dt; r.y += r.vy * dt; r.x += r.vx * dt; r.rot += r.vr * dt; }
    rags = rags.filter((r) => r.t < 1.1 && r.y < stage.H + 80);
    for (const tp of tips) tp.t -= dt;
    tips = tips.filter((tp) => tp.t > 0);
    for (const p of puffs) p.t += dt;
    puffs = puffs.filter((p) => p.t < p.life);
    for (const r of rings) r.t += dt;
    rings = rings.filter((r) => r.t < 0.45);
  }

  function floatAwayAll() {
    for (const b of balloons) b.away = true;
    pending = [];
  }

  // --------------------------------------------------------------- game events
  const loseHeart = () => { state.lives = Math.max(0, state.lives - 1); };

  function startReveal(kind, text) {
    state.phase = 'reveal';
    state.reveal = { kind, text, timer: kind === 'correct' ? REVEAL_OK : REVEAL_FAIL };
    floatAwayAll();
  }

  function addTip(text, x, y, color, size, life = 1.6) {
    tips.push({ text, x, y, color, size, t: life, life });
  }

  function onTargetEscaped(b) {
    combo.miss();
    state.stats.missed++;
    addTip(`Den var riktig: ${b.explain}`, stage.W / 2, field.top + (stage.compact ? 22 : 30), '#ffffff', stage.compact ? 20 : 26, 2.4);
  }

  function changeTarget() {
    floatAwayAll();
    state.targetHits = 0;
    state.target = String(targetSource.newTarget().target);
    state.targetBanner = { text: `Nytt tall: ${state.target}!`, t: TARGET_BANNER };
    state.spawnPause = 1.0; state.spawnTimer = 0;
    play('levelup');
  }

  function popTarget(b) {
    balloons = balloons.filter((x) => x !== b);
    const pal = PALETTE[b.color];
    if (b.correct) {
      const mult = combo.hit();
      const pts = scoreFor({ base: 100, speedBonus: 1 - b.age / SPEED_BONUS_WINDOW, multiplier: mult });
      state.score += pts;
      state.stats.correct++; state.hits++; state.targetHits++;
      play('good');
      particles.burst(b.x, b.y, [pal.base, pal.hi, ...CONFETTI], 46, { speed: 380, size: 8, gravity: 300, life: 1.3, shape: 'square' });
      particles.burst(b.x, b.y, [GOLD, '#ffffff', pal.hi], 14, { speed: 300, size: 9, life: 1, shape: 'star' });
      rings.push({ x: b.x, y: b.y, r: b.bw * 0.5, c: pal.hi, t: 0 });
      popups.add(b.x, b.y - b.bh * 0.45, `+${pts}`, GREEN, { size: 34 });
      if (mult > 1 && (combo.streak === 3 || combo.streak === 6 || combo.streak === 10)) {
        popups.add(b.x, b.y - b.bh * 0.45 - 40, `Kombo ×${mult}!`, '#ffb347', { size: 28, life: 1.4 });
      }
      const lvl = 1 + Math.floor(state.hits / TARGET_LEVEL_EVERY);
      if (lvl > state.level) { state.level = lvl; for (const x of balloons) fitBalloon(x); }
      if (state.hits >= targetRound) finishRound(true);
      else if (state.targetHits >= TARGET_HITS_PER) changeTarget();
    } else {
      play('bad');
      loseHeart();
      combo.miss();
      state.stats.wrong++;
      puffs.push({ x: b.x, y: b.y, t: 0, life: 0.95, r: b.bw * 0.5, seed: rand(0, 6) });
      rags.push({ x: b.x, y: b.y, vx: rand(-30, 30), vy: -40, rot: 0, vr: rand(-3, 3), t: 0, bw: b.bw * 0.5, bh: b.bh * 0.5 });
      particles.burst(b.x, b.y, ['#c5cad1', '#e8ebef', '#9aa1ab'], 14, { speed: 160, size: 7, gravity: 40, life: 0.8, shape: 'circle' });
      const fs = stage.compact ? 24 : 32;
      stage.ctx.font = `bold ${fs}px ${FONT}`;
      const hw = stage.ctx.measureText(b.explain).width / 2 + 8;
      addTip(b.explain, clamp(b.x, field.left + hw, field.right - hw), Math.max(field.top + fs, b.y - b.bh * 0.5), '#ff5a5a', fs, 1.8);
      if (state.lives <= 0) finishRound(false);
    }
  }

  function onCorrectEscaped() {
    play('bad');
    loseHeart();
    combo.miss();
    state.stats.missed++;
    startReveal(state.lives <= 0 ? 'dead' : 'missed', state.q.explain);
  }

  function popBalloon(b) {
    if (tmode) return popTarget(b);
    balloons = balloons.filter((x) => x !== b);
    const pal = PALETTE[b.color];
    if (b.correct) {
      const mult = combo.hit();
      const pts = scoreFor({ base: 100, speedBonus: 1 - state.qTime / SPEED_BONUS_WINDOW, multiplier: mult });
      state.score += pts;
      state.stats.correct++;
      if (!state.qWrong) state.stats.firstTry++;
      play('good');
      particles.burst(b.x, b.y, [pal.base, pal.hi, ...CONFETTI], 46, { speed: 380, size: 8, gravity: 300, life: 1.3, shape: 'square' });
      particles.burst(b.x, b.y, [GOLD, '#ffffff', pal.hi], 14, { speed: 300, size: 9, life: 1, shape: 'star' });
      rings.push({ x: b.x, y: b.y, r: b.bw * 0.5, c: pal.hi, t: 0 });
      popups.add(b.x, b.y - b.bh * 0.45, `+${pts}`, GREEN, { size: 34 });
      if (mult > 1 && (combo.streak === 3 || combo.streak === 6 || combo.streak === 10)) {
        popups.add(b.x, b.y - b.bh * 0.45 - 40, `Kombo ×${mult}!`, '#ffb347', { size: 28, life: 1.4 });
      }
      startReveal('correct', state.q.explain);
    } else {
      play('bad');
      loseHeart();
      combo.miss();
      state.stats.wrong++;
      state.qWrong = true;
      puffs.push({ x: b.x, y: b.y, t: 0, life: 0.95, r: b.bw * 0.5, seed: rand(0, 6) });
      rags.push({ x: b.x, y: b.y, vx: rand(-30, 30), vy: -40, rot: 0, vr: rand(-3, 3), t: 0, bw: b.bw * 0.5, bh: b.bh * 0.5 });
      particles.burst(b.x, b.y, ['#c5cad1', '#e8ebef', '#9aa1ab'], 14, { speed: 160, size: 7, gravity: 40, life: 0.8, shape: 'circle' });
      popups.add(b.x, b.y - b.bh * 0.5, 'pfff…', '#e4e8ee', { size: 26, life: 1 });
      if (state.lives <= 0) startReveal('dead', state.q.explain);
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
    floatAwayAll();
    play(completed ? 'win' : 'gameover');
    state.endBanner = completed
      ? { text: 'Bra jobbet!', sub: `${state.score} poeng`, t: END_BANNER }
      : { text: 'Spillet er slutt', sub: `${state.score} poeng`, t: END_BANNER };
  }

  function callOnEnd() {
    if (ended || stopped) return;
    ended = true;
    const s = state.stats;
    if (tmode) {
      onEnd && onEnd({
        score: state.score, questions: targetRound, correct: s.correct, firstTry: Math.max(0, s.correct - s.wrong),
        wrong: s.wrong, missed: s.missed, completed: state.completed, bestCombo: combo.best,
      });
      return;
    }
    onEnd && onEnd({
      score: state.score, questions: s.questions, correct: s.correct, firstTry: s.firstTry,
      wrong: s.wrong, missed: s.missed, completed: state.completed, bestCombo: combo.best,
    });
  }

  // ------------------------------------------------------------------- input
  /** Balloons a player can act on, left to right (keyboard order). */
  function ordered() {
    return balloons
      .filter((b) => showing(b) && b.y - b.bh / 2 < stage.H - 4 && b.y + b.bh / 2 > field.top + 4)
      .sort((a, b) => a.lane - b.lane || a.y - b.y);
  }

  function balloonAt(p) {
    if (p.y < field.top - 4) return null;
    const pad = Math.max(10, 14 / stage.scale);
    let best = null, bestD = Infinity;
    for (const b of balloons) {
      if (!showing(b)) continue;
      const nx = (p.x - b.x) / (b.bw / 2 + pad), ny = (p.y - b.y + b.bh * 0.02) / (b.bh / 2 + pad);
      const d = nx * nx + ny * ny;
      if (d <= 1 && d < bestD) { best = b; bestD = d; }
    }
    return best;
  }

  function onPointerDown(e) {
    e.preventDefault();
    gate.noteInput(e.pointerType === 'mouse' ? 'mouse' : 'touch');
    if (gate.pointerDown(e)) return;
    if (loop.paused) { resume(); return; }
    if (state.phase !== 'play') return;
    const b = balloonAt(stage.toLogical(e.clientX, e.clientY));
    if (b) popBalloon(b);
  }

  function onKeyDown(e) {
    gate.noteInput('key');
    if (gate.keyDown(e)) { e.preventDefault(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === 'p' || k === 'P' || k === 'Escape') {
      if (!e.repeat) { if (loop.paused) resume(); else pause(); }
      e.preventDefault();
    } else if (/^[1-9]$/.test(k)) {
      e.preventDefault();
      if (e.repeat) return;
      state.keyUsed = true;
      if (loop.paused) { resume(); return; }
      if (state.phase !== 'play') return;
      const b = ordered()[Number(k) - 1];
      if (b) popBalloon(b);
    } else if ((k === ' ' || k === 'Enter') && loop.paused) {
      e.preventDefault(); resume();
    }
  }

  stage.on(window, 'keydown', onKeyDown);
  stage.on(canvas, 'pointerdown', onPointerDown);
  stage.on(canvas, 'contextmenu', (e) => e.preventDefault());

  // ------------------------------------------------------------------- update
  function update(dt) {
    state.t += dt;
    particles.update(dt); popups.update(dt);
    const windV = 1 + Math.min(state.level - 1, 6) * 0.25;
    for (const c of clouds) { c.x += c.v * windV * dt; if (c.x > stage.W + 120) c.x = -120; }
    if (state.levelBanner && (state.levelBanner.t -= dt) <= 0) state.levelBanner = null;
    if (state.targetBanner && !gate.mode && (state.targetBanner.t -= dt) <= 0) state.targetBanner = null;
    if (gate.mode) return;            // frozen behind the rotate hint / intro
    if (state.phase === 'play') {
      state.qTime += dt;
      updateSpawning(dt);
    }
    updateBalloons(dt);
    if (state.phase === 'reveal') {
      if ((state.reveal.timer -= dt) <= 0) afterReveal();
    } else if (state.phase === 'end') {
      if ((state.endBanner.t -= dt) <= 0) callOnEnd();
    }
  }

  // --------------------------------------------------------------------- draw
  function skyGradient(ctx, H) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#62b8f5'); g.addColorStop(0.55, '#a5dbfb'); g.addColorStop(1, '#e6f7ff');
    return g;
  }

  function drawBackground() {
    const { W, H } = stage, ctx = stage.ctx;
    ctx.fillStyle = skyGradient(ctx, H);
    ctx.fillRect(0, 0, W, H);
    // faint sun glow
    const sg = ctx.createRadialGradient(W * 0.82, H * 0.28, 4, W * 0.82, H * 0.28, H * 0.5);
    sg.addColorStop(0, 'rgba(255,248,210,0.55)'); sg.addColorStop(1, 'rgba(255,248,210,0)');
    ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    for (const c of clouds) drawCloud(ctx, c.x, field.top + c.y * (H - field.top), c.s * (stage.compact ? 0.75 : 1), c.a);
    // soft hills along the bottom
    for (let i = 0; i < 2; i++) {
      ctx.fillStyle = i ? 'rgba(120,205,150,0.55)' : 'rgba(150,222,170,0.5)';
      ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 20) ctx.lineTo(x, H - 16 - i * 8 - 12 * Math.sin(x / (110 + i * 60) + hills[i]));
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    }
  }

  function drawField() {
    const ctx = stage.ctx;
    const showNo = state.keyUsed;
    const order = showNo ? ordered() : [];
    const sorted = balloons.slice().sort((a, b) => a.y - b.y);   // lower balloons in front
    for (const b of sorted) {
      drawBalloon(ctx, b.x, b.y, { ...b, pal: PALETTE[b.color], alpha: b.away ? 0.92 : 1 });
      const n = order.indexOf(b);
      if (n >= 0 && n < 9) {
        const bx = b.x, by = b.y + b.bh * 0.31;
        ctx.beginPath(); ctx.arc(bx, by, 12, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = PALETTE[b.color].lo; ctx.stroke();
        ctx.fillStyle = '#1b2a5c'; ctx.font = `bold 16px ${FONT}`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(n + 1), bx, by + 1);
      }
    }
    // expanding rings
    for (const r of rings) {
      const k = r.t / 0.45;
      ctx.strokeStyle = r.c; ctx.globalAlpha = 1 - k; ctx.lineWidth = 6 * (1 - k) + 1;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r * (0.6 + k * 1.6), 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    // limp skins
    for (const r of rags) {
      ctx.save();
      ctx.globalAlpha = clamp((1.1 - r.t) / 0.4, 0, 1);
      ctx.translate(r.x, r.y); ctx.rotate(r.rot);
      balloonPath(ctx, r.bw, r.bh);
      ctx.fillStyle = GREY.base; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = GREY.lo; ctx.stroke();
      ctx.restore();
    }
    // grey puffs
    for (const p of puffs) {
      const k = p.t / p.life;
      ctx.globalAlpha = (1 - k) * 0.7;
      ctx.fillStyle = '#d3d8de';
      for (let i = 0; i < 6; i++) {
        const a = p.seed + (i / 6) * Math.PI * 2;
        const d = p.r * (0.3 + k * 1.2);
        ctx.beginPath(); ctx.arc(p.x + Math.cos(a) * d, p.y + Math.sin(a) * d * 0.8 - k * 16, p.r * (0.34 + k * 0.28), 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    particles.draw(ctx);
    popups.draw(ctx);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    for (const tp of tips) {
      ctx.globalAlpha = clamp(tp.t * 2.5, 0, 1);
      ctx.font = `bold ${tp.size}px ${FONT}`;
      ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(10,20,60,0.75)';
      ctx.strokeText(tp.text, tp.x, tp.y);
      ctx.fillStyle = tp.color; ctx.fillText(tp.text, tp.x, tp.y);
      ctx.globalAlpha = 1;
    }
  }

  function drawOverlays() {
    const ctx = stage.ctx, { H } = stage;
    const mid = H / 2 + 20;
    if (state.phase === 'reveal') {
      const r = state.reveal;
      if (r.kind === 'correct') {
        if (r.timer < REVEAL_OK - 0.35) drawPanel(ctx, stage, [{ text: r.text, size: 56, color: GREEN }], mid);
      } else {
        drawPanel(ctx, stage, [
          { text: 'Riktig svar:', size: 24, color: '#ffffff' },
          { text: r.text, size: 52, color: GREEN },
        ], mid);
      }
    }
    if (state.targetBanner && state.phase === 'play') drawTargetBanner(ctx, stage, state.targetBanner.text, state.targetBanner.t / TARGET_BANNER);
    if (state.levelBanner) drawBanner(ctx, stage, state.levelBanner.text, GOLD, state.levelBanner.t / LEVEL_BANNER);
    if (state.phase === 'end') {
      const b = state.endBanner;
      drawPanel(ctx, stage, [
        { text: b.text, size: 60, color: state.completed ? GREEN : RED },
        { text: b.sub, size: 30, color: GOLD },
      ], H / 2);
    }
    if (loop.paused && !gate.mode) drawPauseOverlay(ctx, stage);
  }

  function introDemo(ctx, cx, cy, size, t, popped) {
    const demoLabel = tmode ? '6 + 6' : '42';
    const bw = size * 0.92, bh = bw * 1.18;
    if (popped <= 0) {
      drawBalloon(ctx, cx, cy - bh * 0.04 + Math.sin(t * 2) * 4, {
        bw, bh, pal: PALETTE[0], t, seed: 1, tilt: Math.sin(t * 1.4) * 0.05, label: demoLabel, font: size * (tmode ? 0.3 : 0.38),
      });
    } else {
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2 + 0.3, d = bw * (0.25 + popped * 0.7);
        ctx.globalAlpha = 1 - popped * 0.6;
        ctx.fillStyle = CONFETTI[i % CONFETTI.length];
        ctx.fillRect(cx + Math.cos(a) * d - 5, cy + Math.sin(a) * d - 5, 10, 10);
      }
      ctx.globalAlpha = 1;
    }
  }

  function draw() {
    const ctx = stage.ctx;
    stage.begin('#62b8f5');
    drawBackground();
    const q = state.q;
    if (tmode) {
      drawField();
      drawTargetHud(ctx, stage, {
        prompt: targetSource.prompt, target: state.target, hits: state.hits, goal: targetRound,
        lives: state.lives, maxLives: LIVES, score: state.score, combo,
      });
      drawOverlays();
    } else if (q) {
      drawField();
      drawHud(ctx, stage, {
        prompt: q.prompt, question: q.q, lives: state.lives, maxLives: LIVES, score: state.score,
        progress: { n: state.stats.questions, total: roundLength }, combo,
        theme: { bg: 'rgba(28,72,140,0.84)', line: '#cfe9ff' },
      });
      drawOverlays();
    }
    const intro = ctx.createLinearGradient(0, 0, 0, stage.H);
    intro.addColorStop(0, 'rgba(46,120,200,0.97)'); intro.addColorStop(1, 'rgba(120,190,240,0.97)');
    gate.draw(ctx, state.t || performance.now() / 1000, {
      goal: tmode ? 'Stikk alle som blir tallet!' : 'Stikk hull på ballongen med riktig svar!', demo: introDemo,
      keyHint: 'Klikk – eller trykk tallet', bg: intro,
    });
    stage.end();
  }

  // --------------------------------------------------- public control + debug
  function pause() {
    if (stopped || loop.paused || state.phase === 'end') return;
    loop.pause();
  }
  function resume() { if (!stopped) loop.resume(); }
  function stop() {
    if (stopped) return;
    stopped = true;
    loop.stop();
    stage.destroy();
  }
  /** Read-only snapshot for tests/debugging (no effect on the game). Coordinates are client px. */
  function inspect() {
    const r = canvas.getBoundingClientRect();
    const toClient = (x, y) => ({ x: r.left + stage.offX + x * stage.scale, y: r.top + stage.offY + y * stage.scale });
    const order = ordered();
    return {
      phase: state.phase, gate: gate.mode, paused: loop.paused, score: state.score, lives: state.lives,
      level: state.level, mode: tmode ? 'target' : 'classic', targetValue: state.target, hits: state.hits,
      targetHits: state.targetHits, banner: state.targetBanner && state.targetBanner.text, tips: tips.map((x) => x.text),
      stats: { ...state.stats }, q: state.q, lanes: field.lanes, target: field.target,
      font: field.font, hudH: stage.hudH,
      combo: { streak: combo.streak, multiplier: combo.multiplier, best: combo.best },
      balloons: balloons.map((b) => ({
        label: b.label, correct: b.correct, explain: b.explain, away: b.away, lane: b.lane, key: order.indexOf(b) + 1 || null,
        ...toClient(b.x, b.y), w: b.bw * stage.scale, h: b.bh * stage.scale,
        onScreen: b.y - b.bh / 2 < stage.H && b.y + b.bh / 2 > field.top,
      })),
      pending: pending.map((p) => ({ label: p.label, correct: p.correct })),
    };
  }

  // -------------------------------------------------------------------- setup
  presentQuestion();
  gate.refresh();
  loop.start();
  return { stop, pause, resume, inspect };
}
