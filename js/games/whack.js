// whack.js - "Slå-en-fakta": whack-a-mole where every muldvarp holds a sign with an answer.
// Contract v2: see docs/PLAN-v2-tech.md section 3 (mission-driven, modes 'mission' | 'record');
// design: docs/PLAN-tap-games.md section 2.
// Built on js/games/kit.js. UI strings are Norwegian bokmål.

import {
  FONT, GREEN, RED, GOLD, clamp, rand, pick,
  createStage, createLoop, createGate, createParticles, createPopups, createCombo, scoreFor,
  roundRect, drawHud, drawMissionHud, drawBanner, fitFont, drawPanel, drawPauseOverlay, drawAnswerLabel, fitLabelFont,
} from './kit.js';

export const meta = {
  id: 'whack',
  name: 'Slå-en-fakta',
  emoji: '🔨',
  description: 'Slå muldvarpen med riktig svar!',
  inputs: ['choice'],
  long: false,
};

// ---------------------------------------------------------------- constants
const LIVES = 3;
const LEVEL_EVERY = 5;               // questions per level (timing ramp)
const MAX_LEVEL = 8;                 // cap of the timing ramp (fair for 8-year-olds)
const FAST_BONUS_LEVELS = 2;         // mission.speed 'fast' starts this many levels up
const SHOW_BASE = 2.6, SHOW_PER_LEVEL = 0.2, SHOW_MIN = 1.2;   // s a mole stays up
const GENTLE_QUESTIONS = 3, GENTLE_FACTOR = 1.3;               // first questions: longer show time
const RISE_T = 0.18, SINK_T = 0.22, FAST_SINK_T = 0.1;         // s
const MISS_LIMIT = 3;                // correct mole popped up and ducked unhit this many times => lose a heart
const FORCE_CORRECT_AFTER = 1.7;     // s without the correct mole up => force it (keeps gap <= ~2.5 s)
const REVEAL_OK = 1.2, REVEAL_FAIL = 2.2, END_BANNER = 1.5, LEVEL_BANNER = 1.4;
const HIT_HOLD = 0.5;                // s a bonked mole stays visible
const HAMMER_LIFE = 0.42;
const SPEED_BONUS_WINDOW = 5;        // s after question start over which the speed bonus decays

const GRASS_TOP = '#6bd36b', GRASS_BOTTOM = '#2f9a4a';
const SIGN_FILL = '#fff4d1', SIGN_EDGE = '#8a5a32', SIGN_TEXT = '#3a2410';

const ease = (u) => 1 - Math.pow(1 - clamp(u, 0, 1), 3);

// ---------------------------------------------------------- mole geometry
/** All mole/hole dimensions for a cell of the given size (logical px). */
function makeDims(cellW, cellH, k = 0) {
  // k: 0 = original (phone landscape) sizing, 1 = big tablet/desktop sizing (bigger hole, mole, sign, text).
  const rx = Math.min(cellW * (0.36 + 0.05 * k), cellH * (0.5 + 0.12 * k));
  const ry = rx * 0.3;
  const avail = cellH - ry * (2 - 1.1 * k) - 8;     // height above the hole centre the mole may use
  const signH = clamp(avail * (0.38 + 0.05 * k), 34, 56 + 36 * k);
  const headH = avail - signH * 0.7;
  const M = Math.min(headH * (1.25 + 0.25 * k), cellW * 0.72, avail * (1.1 + 0.2 * k));
  const signMaxW = cellW - 8;
  return { rx, ry, avail, signH, headH, M, signMaxW, total: headH + signH * 0.7, k,
           fontMax: Math.min(signH * (0.66 - 0.06 * k), 32 + 8 * k),
           hammerK: 0.55 + 0.25 * k, lineW: 3.5 + 1.5 * k };
}

/**
 * Draw a hole (dirt mound, dark pit) and the mole in it, origin-independent: (cx, cy) = hole centre.
 * mole = null for an empty hole, else { label, up 0..1, t, seed, hit: null|'ok'|'bad', tHit, font,
 * keyNo }. The mole is clipped to "above the front edge of the pit" so it really emerges from it.
 */
function drawHoleAndMole(ctx, stage, d, cx, cy, mole) {
  const { rx, ry } = d;
  ctx.save();
  ctx.translate(cx, cy);
  // dirt mound + pit
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.beginPath(); ctx.ellipse(0, ry * 0.55, rx * 1.18, ry * 1.25, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b3814f';
  ctx.beginPath(); ctx.ellipse(0, 0, rx * 1.12, ry * 1.2, 0, 0, Math.PI * 2); ctx.fill();
  const pit = ctx.createLinearGradient(0, -ry, 0, ry);
  pit.addColorStop(0, '#1b0f08'); pit.addColorStop(1, '#4a2c18');
  ctx.fillStyle = pit;
  ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();

  if (mole && mole.up > 0.001) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-d.signMaxW, -d.total - d.signH - 80, d.signMaxW * 2, d.total + d.signH + 80);   // above the hole centre
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);                                              // ...plus the pit
    ctx.clip();
    drawMole(ctx, stage, d, mole);
    ctx.restore();
  }
  // front lip of the pit drawn over the mole's base
  ctx.strokeStyle = '#c99a63'; ctx.lineWidth = Math.max(4, ry * 0.32); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(0, 0, rx + 1, ry + 1, 0, 0.05, Math.PI - 0.05); ctx.stroke();
  ctx.restore();
}

function drawMole(ctx, stage, d, m) {
  const { M, headH, signH, ry } = d;
  const rise = (1 - ease(m.up)) * (d.total + ry + 6);
  const sq = m.hit ? Math.max(0, 1 - m.tHit * 5) : 0;           // squash right after a bonk
  const signBottom = ry * 0.3, signTop = signBottom - signH;
  const headCy = signTop + signH * 0.3 - headH / 2;
  ctx.save();
  ctx.translate(0, rise);
  ctx.scale(1 + 0.12 * sq, 1 - 0.16 * sq);
  if (m.up >= 1 && !m.hit) ctx.rotate(Math.sin(m.t * 4 + m.seed) * 0.03);

  // torso + head share one fur gradient
  const fur = ctx.createLinearGradient(0, headCy - headH / 2, 0, signBottom);
  fur.addColorStop(0, '#a6754f'); fur.addColorStop(1, '#6d4529');
  ctx.fillStyle = fur;
  roundRect(ctx, -M * 0.44, headCy, M * 0.88, signBottom - headCy, M * 0.2); ctx.fill();
  // ears
  for (const s of [-1, 1]) {
    ctx.fillStyle = '#7d5133';
    ctx.beginPath(); ctx.arc(s * M * 0.36, headCy - headH * 0.36, M * 0.12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2a7b5';
    ctx.beginPath(); ctx.arc(s * M * 0.36, headCy - headH * 0.36, M * 0.06, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = fur;
  ctx.beginPath(); ctx.ellipse(0, headCy, M / 2, headH / 2, 0, 0, Math.PI * 2); ctx.fill();
  // muzzle, nose, cheeks
  ctx.fillStyle = '#e8c096';
  ctx.beginPath(); ctx.ellipse(0, headCy + headH * 0.14, M * 0.3, headH * 0.22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,120,150,0.45)';
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(s * M * 0.34, headCy + headH * 0.1, M * 0.08, M * 0.055, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#ff7f9a';
  ctx.beginPath(); ctx.ellipse(0, headCy + headH * 0.04, M * 0.1, M * 0.07, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.beginPath(); ctx.ellipse(-M * 0.03, headCy + headH * 0.02, M * 0.03, M * 0.02, 0, 0, Math.PI * 2); ctx.fill();
  // teeth (smaller when bonked)
  if (m.hit !== 'bad') {
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#bda88c'; ctx.lineWidth = 1;
    for (const s of [-1, 0]) {
      roundRect(ctx, s * M * 0.07 + (s ? 0 : 0), headCy + headH * 0.17, M * 0.07, M * 0.1, 2); ctx.fill(); ctx.stroke();
    }
  } else {
    ctx.strokeStyle = '#4a2c18'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(0, headCy + headH * 0.24, M * 0.07, M * 0.045, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // eyes
  const ey = headCy - headH * 0.12, er = M * 0.085;
  for (const s of [-1, 1]) {
    const ex = s * M * 0.2;
    if (m.hit === 'bad') {            // dizzy spirals
      ctx.strokeStyle = '#1b0f08'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath();
      for (let a = 0; a < 11; a += 0.4) {
        const r = er * (a / 11) * 1.25, an = a + m.tHit * 8;
        ctx.lineTo(ex + Math.cos(an) * r, ey + Math.sin(an) * r);
      }
      ctx.stroke();
    } else if (m.hit === 'ok') {      // squeezed "> <" eyes
      ctx.strokeStyle = '#1b0f08'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(ex - s * er, ey - er); ctx.lineTo(ex + s * er * 0.6, ey); ctx.lineTo(ex - s * er, ey + er);
      ctx.stroke();
    } else if ((m.t + m.seed) % 3.4 < 0.12) {   // blink
      ctx.strokeStyle = '#1b0f08'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ex - er, ey); ctx.lineTo(ex + er, ey); ctx.stroke();
    } else {
      ctx.fillStyle = '#16100c';
      ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(ex - er * 0.3, ey - er * 0.35, er * 0.38, 0, Math.PI * 2); ctx.fill();
    }
  }
  // sign with the answer
  const sy = signTop + signH / 2;
  const bad = m.hit === 'bad';
  const r = drawAnswerLabel(ctx, stage, m.label, 0, sy, {
    maxW: d.signMaxW, h: signH, font: m.font, minW: M * 0.9, color: SIGN_EDGE, lineWidth: d.lineW,
    fill: bad ? '#ffe0e0' : SIGN_FILL, textColor: m.hit === 'ok' ? '#ffffff' : SIGN_TEXT, state: m.hit === 'ok' ? 'correct' : (bad ? 'wrong' : 'normal'),
  });
  // little paws holding the sign
  ctx.fillStyle = '#8a5a37';
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.arc(s * (r.w / 2 - 2), signTop + 3, M * 0.085, 0, Math.PI * 2); ctx.fill();
  }
  // dizzy stars after a bonk
  if (m.hit) {
    for (let i = 0; i < 3; i++) {
      const a = m.tHit * 7 + (i * Math.PI * 2) / 3;
      const px = Math.cos(a) * M * 0.34, py = headCy - headH * 0.5 + Math.sin(a) * 5;
      ctx.fillStyle = GOLD; ctx.strokeStyle = '#c99a00'; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let k = 0; k < 10; k++) {
        const rr = (k % 2 ? 0.4 : 1) * M * 0.07, aa = (k / 10) * Math.PI * 2 - Math.PI / 2;
        ctx.lineTo(px + Math.cos(aa) * rr, py + Math.sin(aa) * rr);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }
  ctx.restore();
}

/** Wooden mallet whose head lands at (x, y); age in s. */
function drawHammer(ctx, x, y, age, k) {
  const swing = clamp(age / 0.13, 0, 1);
  const ang = -1.0 * (1 - swing * swing) + 0.12 * swing;
  const fade = clamp((HAMMER_LIFE - age) / 0.15, 0, 1);
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.scale(k, k);
  roundRect(ctx, -8, -112, 16, 100, 7);                     // handle
  ctx.fillStyle = '#b57a3e'; ctx.fill(); ctx.strokeStyle = '#6e4620'; ctx.lineWidth = 3; ctx.stroke();
  roundRect(ctx, -38, -30, 76, 42, 10);                     // head
  const g = ctx.createLinearGradient(0, -30, 0, 12);
  g.addColorStop(0, '#ff6a5e'); g.addColorStop(1, '#c4372e');
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#7a1f19'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#ffd34d';
  ctx.fillRect(-38, -17, 76, 5);
  ctx.restore();
}

// -------------------------------------------------------------------- start
/**
 * Contract v2 start. `mission` = Mission (docs/PLAN-v2-tech.md 2.3), `mode` 'mission' (no hearts, ends at
 * isDone/isCapped) | 'record' (3 hearts as before). Returns { stop, pause, resume, inspect, debugAnswer }.
 */
export function start(canvas, { mission, sound, mode = 'mission', onEnd } = {}) {
  const record = mode === 'record';
  const speed = mission.speed || 'normal';
  const play = (name) => { try { sound && sound.play(name); } catch (e) { /* ignore */ } };
  const particles = createParticles(), popups = createPopups(), combo = createCombo();
  let stopped = false, ended = false;

  /** Timing level: calm = always the gentle start values, normal = ramp, fast = ramp starting higher. */
  const rampLevel = (n) => (speed === 'calm' ? 1
    : Math.min(MAX_LEVEL, 1 + Math.floor(n / LEVEL_EVERY) + (speed === 'fast' ? FAST_BONUS_LEVELS : 0)));

  const state = {
    phase: 'play',          // 'play' | 'reveal' | 'end'
    t: 0, playMs: 0, score: 0, lives: LIVES,
    qIndex: 0, level: rampLevel(0), shownProgress: mission.progress().correct,
    stats: { questions: 0, correct: 0, wrong: 0, missed: 0 },
    q: null, qTime: 0, qWrong: false, answered: false, missCount: 0,
    sinceCorrect: 0, spawnTimer: 0, spawnedAny: false,
    reveal: null, levelBanner: null, endBanner: null, completed: false,
    keyUsed: false,
  };
  let hints = [];           // { x, y, text, color, t, life }
  let moles = [];           // { hole, label, correct, phase:'rise'|'up'|'sink'|'hit', up, timer, hit, tHit, t, seed, fastSink }
  let hammers = [];         // { x, y, age }
  let grid = { cols: 3, rows: 3, left: 0, top: 0, cellW: 100, cellH: 100, d: makeDims(100, 100), font: 20 };
  let keyMap = {};          // digit key -> hole index
  const flowers = Array.from({ length: 22 }, () => ({
    x: rand(0, 800), y: rand(0, 1100), c: pick(['#fff', '#ffd34d', '#ff8fc0', '#b9a2ff']), s: rand(2.5, 4.5),
  }));

  // ------------------------------------------------------------------ layout
  // The stage calls onResize once immediately, before createStage() returns: hence the lets.
  let stage = null, gate = null;
  stage = createStage(canvas, { onResize: (s) => { stage = s; layout(); if (gate) gate.refresh(); } });
  gate = createGate(stage);
  const loop = createLoop(update, draw);

  function layout() {
    const { W, H, compact, portrait, hudH, safe } = stage;
    const cols = portrait ? 3 : compact ? 4 : 3, rows = portrait ? 4 : compact ? 2 : 3;
    const top = hudH + (compact ? 8 : 30), bottom = H - Math.max(compact ? 6 : 12, safe.b);
    const left = safe.l, right = W - safe.r;
    const cellW = (right - left) / cols, cellH = (bottom - top) / rows;
    grid = { cols, rows, left, top, cellW, cellH, d: makeDims(cellW, cellH, compact ? 0 : portrait ? 0.6 : 1), font: 20 };
    // Shared label font for the current question's options.
    if (state.q) grid.font = fitLabelFont(stage.ctx, stage, state.q.options.map(String), grid.d.fontMax, grid.d.signMaxW - 24);
    // Digit keys -> holes: numpad layout for 3x3, reading order (1..9, 0) otherwise.
    const order = cols === 3 && rows === 3 ? ['7', '8', '9', '4', '5', '6', '1', '2', '3']
      : ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    keyMap = {};
    order.slice(0, cols * rows).forEach((k, i) => { keyMap[k] = i; });
    moles = moles.filter((m) => m.hole < cols * rows);
  }
  const holeCentre = (i) => {
    const { cols, left, top, cellW, cellH, d } = grid;
    const col = i % cols, row = Math.floor(i / cols);
    return { x: left + (col + 0.5) * cellW, y: top + (row + 1) * cellH - d.ry - 4 };
  };
  const holeAt = (p) => {
    const { cols, rows, left, top, cellW, cellH } = grid;
    const col = Math.floor((p.x - left) / cellW), row = Math.floor((p.y - top) / cellH);
    if (col < 0 || col >= cols || row < 0 || row >= rows) return -1;
    return row * cols + col;
  };

  // ---------------------------------------------------------------- questions
  function showTime() {
    const base = Math.max(SHOW_MIN, SHOW_BASE - SHOW_PER_LEVEL * (state.level - 1));
    const gentle = speed === 'calm' || state.stats.questions <= GENTLE_QUESTIONS;
    return base * (gentle ? GENTLE_FACTOR : 1);
  }
  const maxUp = () => (state.level <= 1 ? 2 : 3);

  function presentQuestion() {
    const q = mission.next();
    state.q = q;
    state.qWrong = false; state.answered = false; state.qTime = 0; state.missCount = 0;
    state.sinceCorrect = 0; state.spawnTimer = 0.35; state.spawnedAny = false;
    state.stats.questions++;
    const prevLevel = state.level;
    state.level = rampLevel(state.qIndex);
    state.qIndex++;
    if (state.level > prevLevel) {
      play('levelup');
      state.levelBanner = { text: `Nivå ${state.level - (speed === 'fast' ? FAST_BONUS_LEVELS : 0)}!`, t: LEVEL_BANNER };
    }
    moles = [];
    layout();
    state.phase = 'play';
  }

  // -------------------------------------------------------------------- moles
  const isUp = (m) => m.phase === 'rise' || m.phase === 'up';

  function spawnMole(label, correct, extra) {
    const taken = new Set(moles.map((m) => m.hole));
    const free = [];
    for (let i = 0; i < grid.cols * grid.rows; i++) if (!taken.has(i)) free.push(i);
    if (!free.length) return false;
    moles.push({
      hole: pick(free), label, correct, phase: 'rise', up: 0, timer: showTime() * rand(0.9, 1.1),
      hit: null, tHit: 0, t: 0, seed: rand(0, 6), fastSink: false, ...extra,
    });
    state.spawnedAny = true;
    return true;
  }

  function updateSpawning(dt) {
    const q = state.q;
    const correctUp = moles.some((m) => m.correct && isUp(m));
    state.sinceCorrect = correctUp ? 0 : state.sinceCorrect + dt;
    const upCount = moles.filter(isUp).length;
    const wrongs = q.options.filter((o) => o !== q.a);
    if (!correctUp && state.sinceCorrect > FORCE_CORRECT_AFTER) {
      if (spawnMole(q.a, true)) state.spawnTimer = rand(0.4, 0.7);
      return;
    }
    state.spawnTimer -= dt;
    if (state.spawnTimer > 0 || upCount >= maxUp()) return;
    const showing = new Set(moles.filter((m) => m.phase !== 'sink').map((m) => m.label));
    const wrongPool = wrongs.filter((o) => !showing.has(o));
    const wantCorrect = !correctUp && (!wrongPool.length || Math.random() < (state.spawnedAny ? 0.4 : 0.35));
    const ok = wantCorrect ? spawnMole(q.a, true)
      : wrongPool.length ? spawnMole(pick(wrongPool), false) : false;
    state.spawnTimer = ok ? rand(0.45, 0.85) * clamp(1 - 0.06 * (state.level - 1), 0.7, 1) : 0.2;
  }

  function addHint(hole, text, color, life) {
    const c = holeCentre(hole);
    hints.push({ x: c.x, y: c.y - grid.d.total - 8, text, color, t: 0, life });
    if (hints.length > 3) hints.shift();
  }

  function updateMoles(dt) {
    for (const m of moles) {
      m.t += dt;
      if (m.phase === 'rise') {
        m.up = Math.min(1, m.up + dt / RISE_T);
        if (m.up >= 1) m.phase = 'up';
      } else if (m.phase === 'up') {
        if ((m.timer -= dt) <= 0) {
          m.phase = 'sink';
          if (m.correct && state.phase === 'play') onCorrectMissedOnce();
        }
      } else if (m.phase === 'hit') {
        m.tHit += dt;
        if (m.tHit > HIT_HOLD) m.phase = 'sink';
      } else if (m.phase === 'sink') {
        m.up = Math.max(0, m.up - dt / (m.fastSink ? FAST_SINK_T : SINK_T));
      }
    }
    moles = moles.filter((m) => m.phase !== 'sink' || m.up > 0);
  }

  function sinkAll() {
    for (const m of moles) if (m.phase !== 'hit') { m.phase = 'sink'; m.fastSink = true; }
  }

  // --------------------------------------------------------------- game events
  const loseHeart = () => { if (record) state.lives = Math.max(0, state.lives - 1); };
  const heartsOut = () => record && state.lives <= 0;

  function startReveal(kind, text) {
    state.phase = 'reveal';
    state.reveal = { kind, text, timer: kind === 'correct' ? REVEAL_OK : REVEAL_FAIL };
    sinkAll();
  }

  /** The correct mole ducked unhit MISS_LIMIT times: the question is over (a heart in record mode). */
  function onCorrectMissedOnce() {
    if (++state.missCount < MISS_LIMIT) return;
    const q = state.q;
    const r = state.answered ? null : mission.answer(q, '', Math.round(state.qTime * 1000));
    play('bad');
    loseHeart();
    combo.miss();
    state.stats.missed++;
    startReveal(heartsOut() ? 'dead' : 'missed', (r && r.explain) || q.explain);
  }

  /**
   * A tap on answer `label`. `m` = the mole that carried it (null for debugAnswer without a visible mole),
   * `hole` = where effects are drawn. Every tap goes to mission.answer(); `correct` comes from its result
   * (a retry after a first wrong tap also counts as correct when the label is the answer, in case the
   * mission only reports the first answer).
   */
  function answerTap(label, m, hole) {
    const q = state.q, retry = state.answered;
    const r = mission.answer(q, label, Math.round(state.qTime * 1000));
    const ok = !!r.correct || (retry && label === q.a);
    const explain = r.explain || q.explain;
    state.answered = true;
    const c = holeCentre(hole), d = grid.d, top = c.y - d.total * 0.6;
    if (m) { m.tHit = 0; m.phase = 'hit'; m.hit = ok ? 'ok' : 'bad'; }
    if (ok) {
      const mult = combo.hit();
      const pts = scoreFor({ base: 100, speedBonus: 1 - state.qTime / SPEED_BONUS_WINDOW, multiplier: mult });
      state.score += pts;
      state.stats.correct++;
      play('good');
      particles.burst(c.x, top, [GOLD, GREEN, '#ffffff', '#ff8fc0'], 30, { speed: 340, size: 8, shape: 'star', life: 1 });
      popups.add(c.x, top - 14, `+${pts}`, GREEN, { size: 34 + Math.round(6 * d.k) });
      if (mult > 1 && (combo.streak === 3 || combo.streak === 6 || combo.streak === 10)) {
        popups.add(c.x, top - 52, `Kombo ×${mult}!`, '#ffb347', { size: 28, life: 1.4 });
      }
      startReveal('correct', explain);
    } else {
      play('bad');
      loseHeart();
      combo.miss();
      state.stats.wrong++;
      state.qWrong = true;
      particles.burst(c.x, top, ['#ff9aa5', '#ffffff'], 12, { speed: 200, size: 6, shape: 'circle', life: 0.7 });
      addHint(hole, explain, '#ffb347', 2.0);       // soft: show the right answer, the question goes on
      if (heartsOut()) startReveal('dead', explain);
    }
    return r;
  }

  function afterReveal() {
    if (heartsOut() || mission.isDone() || mission.isCapped()) return finishRound();
    presentQuestion();
  }

  function finishRound() {
    const done = mission.isDone(), capped = mission.isCapped();
    state.completed = done;
    state.phase = 'end';
    sinkAll();
    const score = `${state.score} poeng`;
    if (done) {
      play('win');
      state.endBanner = { text: record ? 'Bra jobbet! 💎' : 'Oppdrag klart! 💎', sub: score, t: END_BANNER, good: true };
    } else if (capped) {
      play('levelup');
      state.endBanner = { text: 'Bra jobba! Vi tar resten neste gang 💪', sub: score, t: END_BANNER, good: true };
    } else {
      play('gameover');
      state.endBanner = { text: 'Spillet er slutt', sub: score, t: END_BANNER, good: false };
    }
  }

  function callOnEnd() {
    if (ended || stopped) return;
    ended = true;
    const p = mission.progress();
    onEnd && onEnd({
      completed: !!mission.isDone(), capped: !!mission.isCapped(),
      correct: p.correct, wrong: p.wrong, asked: p.asked,
      score: state.score, bestCombo: combo.best, ms: Math.round(state.playMs),
    });
  }

  // ------------------------------------------------------------------- input
  /** A hit/tap at hole index `hole` (or -1) with the hammer landing at logical (x, y). */
  function whackAt(hole, x, y) {
    hammers.push({ x, y, age: 0 });
    if (hammers.length > 3) hammers.shift();
    if (state.phase !== 'play' || hole < 0) return;     // empty hole / between holes: no penalty
    const m = moles.find((mm) => mm.hole === hole && isUp(mm) && mm.up > 0.35);
    if (m) answerTap(m.label, m, hole);
  }

  function onPointerDown(e) {
    e.preventDefault();
    gate.noteInput(e.pointerType === 'mouse' ? 'mouse' : 'touch');
    if (gate.pointerDown(e)) return;
    if (loop.paused) { resume(); return; }
    const p = stage.toLogical(e.clientX, e.clientY);
    const hole = holeAt(p);
    // land the hammer on the mole's head if there is one, else where the finger is
    const m = hole >= 0 && moles.find((mm) => mm.hole === hole && isUp(mm));
    const c = m ? holeCentre(hole) : null;
    whackAt(hole, m ? c.x + grid.d.M * 0.12 : p.x, m ? c.y - grid.d.total * 0.88 : p.y);
  }

  function onKeyDown(e) {
    gate.noteInput('key');
    if (gate.keyDown(e)) { e.preventDefault(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === 'p' || k === 'P' || k === 'Escape') {
      if (!e.repeat) { if (loop.paused) resume(); else pause(); }
      e.preventDefault();
    } else if (k in keyMap) {
      e.preventDefault();
      if (e.repeat) return;
      state.keyUsed = true;
      if (loop.paused) { resume(); return; }
      const c = holeCentre(keyMap[k]);
      const m = moles.find((mm) => mm.hole === keyMap[k] && isUp(mm));
      whackAt(keyMap[k], m ? c.x + grid.d.M * 0.12 : c.x, m ? c.y - grid.d.total * 0.88 : c.y - grid.d.ry);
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
    for (const h of hammers) h.age += dt;
    hammers = hammers.filter((h) => h.age < HAMMER_LIFE);
    if (state.levelBanner && (state.levelBanner.t -= dt) <= 0) state.levelBanner = null;
    for (const h of hints) h.t += dt;
    hints = hints.filter((h) => h.t < h.life);
    state.shownProgress += (mission.progress().correct - state.shownProgress) * Math.min(1, dt * 6);
    if (gate.mode) return;            // frozen behind the rotate hint / intro
    state.playMs += dt * 1000;
    if (state.phase === 'play') {
      state.qTime += dt;
      updateSpawning(dt);
    }
    updateMoles(dt);
    if (state.phase === 'reveal') {
      if ((state.reveal.timer -= dt) <= 0) afterReveal();
    } else if (state.phase === 'end') {
      if ((state.endBanner.t -= dt) <= 0) callOnEnd();
    }
  }

  // --------------------------------------------------------------------- draw
  function drawBackground() {
    const { W, H } = stage, ctx = stage.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, GRASS_TOP); g.addColorStop(1, GRASS_BOTTOM);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    for (let y = 0; y < H; y += 56) ctx.fillRect(0, y, W, 28);
    for (const f of flowers) {
      if (f.y > H || f.x > W) continue;
      ctx.fillStyle = f.c;
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        ctx.beginPath(); ctx.arc(f.x + Math.cos(a) * f.s, f.y + Math.sin(a) * f.s, f.s * 0.7, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#f2a900'; ctx.beginPath(); ctx.arc(f.x, f.y, f.s * 0.6, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawBoard() {
    const ctx = stage.ctx, { d } = grid;
    const showNo = state.keyUsed;
    const inv = Object.fromEntries(Object.entries(keyMap).map(([k, i]) => [i, k]));
    for (let i = 0; i < grid.cols * grid.rows; i++) {
      const c = holeCentre(i);
      const m = moles.find((mm) => mm.hole === i);
      drawHoleAndMole(ctx, stage, d, c.x, c.y, m && { ...m, font: grid.font });
      if (showNo && inv[i] != null) {          // small key badge in the dirt, only once keys were used
        ctx.fillStyle = 'rgba(40,20,8,0.8)';
        ctx.beginPath(); ctx.arc(c.x, c.y + d.ry + 2, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = `bold 14px ${FONT}`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(inv[i], c.x, c.y + d.ry + 3);
      }
    }
    // "Au!" bubbles
    for (const m of moles) {
      if (m.hit !== 'bad' || m.tHit > 0.8) continue;
      const c = holeCentre(m.hole), bx = c.x + d.M * 0.3, by = c.y - d.total - 4;
      ctx.save(); ctx.globalAlpha = clamp((0.8 - m.tHit) * 4, 0, 1);
      ctx.font = `bold 22px ${FONT}`;
      roundRect(ctx, bx - 28, by - 17, 56, 34, 14); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = RED; ctx.stroke();
      ctx.fillStyle = RED; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Au!', bx, by + 1);
      ctx.restore();
    }
    particles.draw(ctx);
    const k = stage.compact ? 0.42 : d.hammerK;
    for (const h of hammers) drawHammer(ctx, h.x, h.y, h.age, k);
    popups.draw(ctx);
    for (const h of hints) drawHint(ctx, h);
  }

  function drawHint(ctx, h) {
    const size = Math.max(stage.minFont, 18);
    ctx.save();
    ctx.globalAlpha = clamp((h.life - h.t) * 4, 0, 1);
    ctx.font = `bold ${size}px ${FONT}`;
    const w = Math.min(stage.W - 16, ctx.measureText(h.text).width + 22), bh = size + 14;
    const x = clamp(h.x, w / 2 + 4, stage.W - w / 2 - 4);
    const y = Math.max(stage.hudH + bh / 2 + 4, h.y - bh / 2 - h.t * 6);
    roundRect(ctx, x - w / 2, y - bh / 2, w, bh, 12);
    ctx.fillStyle = 'rgba(6,8,32,0.93)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = h.color; ctx.stroke();
    ctx.fillStyle = h.color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(h.text, x, y + 1, w - 10);
    ctx.restore();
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
    if (state.levelBanner) drawBanner(ctx, stage, state.levelBanner.text, GOLD, state.levelBanner.t / LEVEL_BANNER);
    if (state.phase === 'end') {
      const b = state.endBanner;
      drawPanel(ctx, stage, [
        { text: b.text, size: 60, color: b.good ? GREEN : RED },
        { text: b.sub, size: 30, color: GOLD },
      ], H / 2);
    }
    if (loop.paused && !gate.mode) drawPauseOverlay(ctx, stage);
  }

  function introDemo(ctx, cx, cy, size, t, popped) {
    const cellW = size * 1.5, cellH = size * 1.15;
    const d = makeDims(cellW, cellH);
    const holeY = cy + cellH / 2 - d.ry - 4;
    ctx.fillStyle = GRASS_BOTTOM;
    roundRect(ctx, cx - cellW * 0.62, cy - cellH * 0.62, cellW * 1.24, cellH * 1.3, 24); ctx.fill();
    const label = '42';
    const font = fitLabelFont(ctx, stage, [label], d.fontMax, d.signMaxW - 24);
    drawHoleAndMole(ctx, stage, d, cx, holeY, {
      label, up: 1, t, seed: 1, font, hit: popped > 0 ? 'ok' : null, tHit: popped * 0.12,
    });
  }

  function draw() {
    const ctx = stage.ctx;
    stage.begin('#1f7a3a');
    drawBackground();
    const q = state.q;
    if (q) {
      drawBoard();
      const hud = {
        prompt: q.prompt, question: q.q, score: state.score, combo,
        progress: { correct: state.shownProgress, goal: Math.max(1, mission.goal || 1) },
        theme: { bg: 'rgba(24,52,28,0.88)', line: '#ffd34d' },
      };
      if (record) { hud.lives = state.lives; hud.maxLives = LIVES; }
      drawMissionHud(ctx, stage, hud);
      drawOverlays();
    }
    gate.draw(ctx, state.t || performance.now() / 1000, {
      goal: 'Slå muldvarpen med riktig svar!', demo: introDemo,
      keyHint: 'Klikk – eller trykk tallet', bg: 'rgba(8,30,14,0.97)',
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

  /**
   * Test hook: answer the current question correctly/wrongly through the normal code path (skips the
   * intro, pause and a running reveal first). Returns mission.answer()'s result, or null if the game
   * has ended / nothing could be answered.
   */
  function debugAnswer(correct = true) {
    if (stopped || state.phase === 'end') return null;
    for (let i = 0; i < 3 && gate.mode; i++) gate.keyDown({ key: ' ' });
    if (loop.paused) resume();
    if (state.phase === 'reveal') { afterReveal(); if (state.phase !== 'play') return null; }
    if (state.phase !== 'play') return null;
    const q = state.q;
    const label = correct ? q.a : (q.options.find((o) => o !== q.a) ?? '?');
    const m = moles.find((mm) => mm.label === label && isUp(mm)) || null;
    return answerTap(label, m, m ? m.hole : 0);
  }

  /** Read-only snapshot for tests/debugging (no effect on the game). Coordinates are client px. */
  function inspect() {
    const r = canvas.getBoundingClientRect();
    const toClient = (p) => ({ x: r.left + stage.offX + p.x * stage.scale, y: r.top + stage.offY + p.y * stage.scale });
    const d = grid.d;
    return {
      mode, speed, phase: state.phase, gate: gate.mode, paused: loop.paused, score: state.score, lives: state.lives,
      level: state.level, stats: { ...state.stats }, q: state.q, progress: mission.progress(),
      grid: { cols: grid.cols, rows: grid.rows },
      combo: { streak: combo.streak, multiplier: combo.multiplier, best: combo.best },
      holes: Array.from({ length: grid.cols * grid.rows }, (_, i) => {
        const c = holeCentre(i);
        return { i, ...toClient({ x: c.x, y: c.y - d.total * 0.3 }), key: Object.keys(keyMap).find((k) => keyMap[k] === i) };
      }),
      moles: moles.map((m) => ({ hole: m.hole, label: m.label, correct: m.correct, phase: m.phase, up: m.up })),
    };
  }

  // -------------------------------------------------------------------- setup
  presentQuestion();
  gate.refresh();
  loop.start();
  return { stop, pause, resume, inspect, debugAnswer };
}
