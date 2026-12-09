// rocket.js - "Rakett-regning" / "Skriv-svaret": type the answer, the rocket climbs.
// Contract v2: docs/PLAN-v2-tech.md §3 / §3.2. UI strings are Norwegian bokmål.
//
//   start(canvas, { mission, sound, mode: 'mission'|'record', onEnd }) -> { stop, pause, resume, debugAnswer(correct) }
//   Typed answers via the on-canvas keypad (keypad.js) or the physical keyboard.
//   mission mode: no fail state. record mode: 3 fuel tanks, a wrong answer burns one, ends at 0 or isDone().

import {
  FONT, GREEN, GOLD, clamp, rand, createStage, createLoop, createGate, createParticles, createPopups, createCombo,
  scoreFor, roundRect, fitFont, drawPauseOverlay, hitRect, drawCheck,
} from './kit.js';
import { fitWrapped, drawGem } from './visuals.js';
import { createKeypad } from './keypad.js';

export const meta = {
  id: 'rocket',
  name: 'Rakett-regning',
  emoji: '🚀',
  description: 'Skriv svaret og send raketten opp!',
  inputs: ['type'],
  long: false,
};

const TANKS = 3;
const FB_OK = 0.8, FB_BAD = 2.6, END_SHOW = 2.4;
const MILESTONES = [
  { f: 0.25, emoji: '☁️', text: 'Skyene! ☁️' }, { f: 0.5, emoji: '🌙', text: 'Månen! 🌙' },
  { f: 0.75, emoji: '🪐', text: 'Saturn! 🪐' }, { f: 1, emoji: '⭐', text: 'Stjernene! ⭐' },
];
const SPEEDS = { fast: { win: 6, k: 1 }, normal: { win: 9, k: 0.6 }, calm: { win: 14, k: 0.3 } };

export function start(canvas, { mission, sound, mode = 'mission', onEnd } = {}) {
  const play = (n) => { try { sound && sound.play(n); } catch (e) { /* ignore */ } };
  const particles = createParticles(), popups = createPopups(), combo = createCombo();
  const record = mode === 'record';
  const spd = SPEEDS[mission.speed] || SPEEDS.normal;
  let stopped = false, ended = false;
  const S = {
    t: 0, phase: 'answer', q: null, qMs: 0, totalMs: 0, typed: '', fb: null, timer: 0, score: 0, lives: TANKS,
    alt: 0, boost: 0, wobble: 0, shake: 0, barPulse: 0, banner: null, end: null, pressed: null, lastFrac: 0,
  };
  const stars = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() }));
  let L = {}, qCache = { key: '', fit: null };
  let stage = null, gate = null, kp = null;
  stage = createStage(canvas, { onResize: (s) => { stage = s; if (gate) gate.refresh(); } });
  gate = createGate(stage);
  const loop = createLoop(update, draw);
  const frac = () => { const p = mission.progress(); return clamp(p.correct / Math.max(1, p.goal), 0, 1); };

  // ---------------------------------------------------------------- questions
  function nextQuestion() {
    const q = mission.next();
    S.q = q; S.qMs = 0; S.typed = ''; S.fb = null; S.phase = 'answer';
    const a = String(q.a);
    const extra = q.answerType === 'decimal' ? [','] : q.answerType === 'fraction' ? ['/'] : /^[-−]/.test(a) ? ['−'] : [];
    kp = createKeypad(stage, { extraKeys: extra, onKey: onKeypad });
    qCache = { key: '', fit: null };
  }

  function onKeypad(key) {
    if (S.phase !== 'answer') return;
    if (key === 'back') { S.typed = S.typed.slice(0, -1); return; }
    if (key === 'ok') { if (S.typed) submit(S.typed); else S.shake = 0.35; return; }
    if (S.typed.length >= 12) return;
    if (key === ',' && (S.typed.includes(',') || !S.typed)) return;
    if (key === '/' && (S.typed.includes('/') || !S.typed)) return;
    if (key === '−' && S.typed) return;
    S.typed += key;
  }

  function submit(given) {
    if (S.phase !== 'answer' || stopped) return;
    const q = S.q, ms = Math.round(S.qMs);
    const res = mission.answer(q, given, ms) || {};
    const correct = !!res.correct;
    S.fb = { correct, given, answer: res.correctAnswer ?? q.a, explain: res.explain ?? q.explain ?? '' };
    S.phase = 'feedback'; S.timer = 0;
    const bx = L.box, cx = bx ? Math.min(bx.x + bx.w + 52, L.panel.x + L.panel.w - 50) : stage.W / 2, cy = bx ? bx.y + bx.h / 2 : stage.H * 0.3;
    if (correct) {
      const mult = combo.hit();
      const sb = clamp(1 - ms / 1000 / spd.win, 0, 1) * spd.k;
      const pts = scoreFor({ base: 100, speedBonus: sb, multiplier: mult });
      S.score += pts; S.boost = 1; S.barPulse = 1;
      play('good');
      popups.add(cx, cy, `+${pts}`, GREEN, { size: 34 });
      if (mult > 1 && (combo.streak === 3 || combo.streak === 6 || combo.streak === 10)) popups.add(cx, cy - 36, `Kombo ×${mult}!`, '#ffb347', { size: 26, life: 1.4 });
      if (L.rocketPos) particles.burst(L.rocketPos.x, L.rocketPos.y + 20, [GOLD, '#ff9f2e', '#ffffff'], 24, { speed: 260, size: 7, shape: 'star', life: 0.9 });
      const nf = frac();
      for (const m of MILESTONES) if (S.lastFrac < m.f && nf >= m.f && m.f < 1) { S.banner = { text: m.text, t: 1.1 }; play('levelup'); }
      S.lastFrac = nf;
    } else {
      combo.miss(); S.wobble = 1; play('bad');
      if (record) S.lives = Math.max(0, S.lives - 1);
    }
  }

  function advance() {
    if (S.phase !== 'feedback') return;
    if (mission.isDone() || mission.isCapped() || (record && S.lives <= 0)) return beginEnd();
    nextQuestion();
  }

  function beginEnd() {
    const done = mission.isDone();
    S.phase = 'end'; S.timer = 0;
    S.end = done
      ? { text: record ? 'Flott flyging! 🏆' : 'Oppdrag klart! 💎', color: '#7dff9c' }
      : record && S.lives <= 0 ? { text: 'Tom for drivstoff! Bra forsøk 🚀', color: '#ffb347' }
        : { text: 'Bra jobba! Vi tar resten neste gang 💪', color: '#ffb347' };
    play(done ? 'win' : 'levelup');
    particles.burst(stage.W / 2, stage.H * 0.45, [GOLD, GREEN, '#ffffff', '#ff8fc0', '#7fd0ff'], 60, { speed: 420, size: 9, shape: 'star', life: 1.4 });
  }

  function finish() {
    if (ended) return;
    ended = true;
    const p = mission.progress();
    if (onEnd) onEnd({
      completed: !!mission.isDone(), capped: !!mission.isCapped(), correct: p.correct, wrong: p.wrong, asked: p.asked,
      score: S.score, bestCombo: combo.best, ms: Math.round(S.totalMs),
    });
  }

  // ------------------------------------------------------------------- layout
  function computeLayout() {
    const { W, H, compact, portrait, safe, shellBtn } = stage;
    const gap = compact ? 8 : 14, l = safe.l, r = W - safe.r;
    const topH = compact ? 34 : 56, bottom = Math.max(safe.b, compact ? 6 : 14);
    const colW = compact ? 84 : portrait ? 84 : 150;
    const col = { x: l, y: topH, w: colW, h: H - topH - bottom };
    const R0 = l + colW + gap;
    const dockH = Math.min(compact ? 138 : portrait ? 330 : 250, H * 0.46);
    const dock = { x: R0, y: H - bottom - dockH, w: r - R0, h: dockH };
    const panel = { x: R0, y: topH, w: r - R0, h: dock.y - 8 - topH };
    const gemR = compact ? 12 : 17, barH = compact ? 14 : 20, barY = compact ? 10 : 14;
    const tankW = compact ? 22 : 30;
    const barX0 = l + (compact ? 70 : 100) + (record ? TANKS * tankW + 8 : 0);
    const barX1 = W - Math.max(shellBtn.w, safe.r) - 8 - gemR * 2;
    const bar = { x: barX0, y: barY, w: Math.max(40, barX1 - barX0), h: barH, gemR };
    const msgH = compact ? 52 : 74, boxH = compact ? 42 : 58;
    const promptH = S.q && S.q.prompt ? (compact ? 20 : 28) : 0;
    const qArea = { x: panel.x + 10, y: panel.y + promptH + 4, w: panel.w - 20, h: panel.h - promptH - boxH - msgH - 14 };
    const box = { w: Math.min(panel.w * 0.7, compact ? 230 : 300), h: boxH };
    box.x = panel.x + (panel.w - box.w) / 2; box.y = qArea.y + qArea.h + 4;
    const msg = { x: panel.x + 10, y: box.y + boxH + 4, w: panel.w - 20, h: msgH };
    L = { col, panel, dock, bar, qArea, box, msg, tankW, gap, compact, topH, bottom };
    kp.layout(dock);
  }

  // ------------------------------------------------------------------- input
  function onPointerDown(e) {
    e.preventDefault();
    gate.noteInput(e.pointerType === 'mouse' ? 'mouse' : 'touch');
    if (gate.pointerDown(e)) return;
    if (loop.paused) { resume(); return; }
    if (S.phase === 'end') { if (S.timer > 0.5) finish(); return; }
    const p = stage.toLogical(e.clientX, e.clientY);
    if (S.phase === 'feedback') { if (S.timer > 0.3) advance(); return; }
    const k = kp.hit(p);
    if (k) { S.pressed = k; kp.press(k); }
  }
  function onPointerUp() { S.pressed = null; }

  function onKeyDown(e) {
    gate.noteInput('key');
    if (gate.keyDown(e)) { e.preventDefault(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === 'Escape') { if (!e.repeat) { if (loop.paused) resume(); else pause(); } e.preventDefault(); return; }
    if (loop.paused) { if (k === ' ' || k === 'Enter') { e.preventDefault(); resume(); } return; }
    if (S.phase === 'end') { if ((k === ' ' || k === 'Enter') && S.timer > 0.5) { e.preventDefault(); finish(); } return; }
    if (S.phase === 'feedback') { if (k === ' ' || k === 'Enter') { e.preventDefault(); if (S.timer > 0.3) advance(); } return; }
    const key = kp.handleKeyboard(e);
    if (key) { e.preventDefault(); if (!e.repeat || key === 'back') kp.press(key); }
  }

  stage.on(window, 'keydown', onKeyDown);
  stage.on(canvas, 'pointerdown', onPointerDown);
  stage.on(window, 'pointerup', onPointerUp);
  stage.on(canvas, 'contextmenu', (e) => e.preventDefault());

  // ------------------------------------------------------------------- update
  function update(dt) {
    S.t += dt;
    particles.update(dt); popups.update(dt);
    S.boost = Math.max(0, S.boost - dt * 0.9);
    S.wobble = Math.max(0, S.wobble - dt * 0.7);
    S.shake = Math.max(0, S.shake - dt);
    S.barPulse = Math.max(0, S.barPulse - dt * 2.5);
    if (S.banner) { S.banner.t -= dt; if (S.banner.t <= 0) S.banner = null; }
    const target = frac(), d = target - S.alt;
    S.alt += Math.sign(d) * Math.min(Math.abs(d), dt * (0.12 + Math.abs(d) * 1.2));
    const sp = 14 + S.boost * 420;
    for (const s of stars) { s.y += (sp * (0.25 + s.z) * dt) / 600; if (s.y > 1) { s.y -= 1; s.x = Math.random(); } }
    if (gate.mode) return;
    S.timer += dt;
    if (S.phase === 'answer') { S.qMs += dt * 1000; S.totalMs += dt * 1000; }
    else if (S.phase === 'feedback' && S.timer >= (S.fb.correct ? FB_OK : FB_BAD)) advance();
    else if (S.phase === 'end' && S.timer >= END_SHOW) finish();
  }

  // --------------------------------------------------------------------- draw
  function drawSpace(ctx) {
    const { W, H } = stage;
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#05062a'); g.addColorStop(0.55, '#1b1670'); g.addColorStop(1, '#3a2a8f');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (const s of stars) {
      const sz = 0.8 + s.z * 2.2, streak = S.boost * s.z * 26;
      ctx.fillStyle = `rgba(255,255,255,${0.35 + s.z * 0.65})`;
      ctx.fillRect(s.x * W, s.y * H, sz, sz + streak);
    }
  }

  function drawColumn(ctx) {
    const c = L.col, { compact } = stage;
    const trackX = c.x + (compact ? 26 : 44), top = c.y + 46, bot = c.y + c.h - 40;
    // ground hill sinks away as we climb
    const sink = S.alt * 140;
    if (sink < c.h) {
      ctx.save(); ctx.beginPath(); ctx.rect(0, c.y, stage.W, c.h); ctx.clip();
      ctx.fillStyle = '#2f9a4a'; ctx.beginPath(); ctx.ellipse(c.x + c.w / 2, c.y + c.h + 30 + sink, c.w * 1.1, 60, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(159,176,255,0.45)'; ctx.lineWidth = 3; ctx.setLineDash([2, 9]); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(trackX, bot); ctx.lineTo(trackX, top); ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = 'butt';
    // milestones
    const nowF = S.alt;
    for (const m of MILESTONES) {
      const y = bot + (top - bot) * m.f, passed = nowF >= m.f - 0.001;
      const size = compact ? 22 : 30;
      ctx.save(); ctx.globalAlpha = passed ? 1 : 0.55; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `${size}px ${FONT}`;
      const mx = trackX + (compact ? 38 : 66);
      if (passed) { ctx.shadowColor = GOLD; ctx.shadowBlur = 14; }
      ctx.fillText(m.emoji, mx, y);
      ctx.restore();
      ctx.fillStyle = passed ? GOLD : 'rgba(159,176,255,0.7)';
      ctx.beginPath(); ctx.arc(trackX, y, 5, 0, Math.PI * 2); ctx.fill();
    }
    // rocket
    const ry = bot + (top - bot) * clamp(S.alt, 0, 1), rx = trackX + Math.sin(S.t * 2) * 2 + (S.wobble > 0 ? Math.sin(S.t * 40) * 5 * S.wobble : 0);
    L.rocketPos = { x: rx, y: ry };
    drawRocket(ctx, rx, ry + (S.boost > 0.5 ? Math.sin(S.t * 50) * 1.5 : 0), compact ? 0.62 : 0.9, S.wobble > 0 ? Math.sin(S.t * 30) * 0.3 * S.wobble : 0, 0.5 + S.boost * 0.9);
  }

  function drawRocket(ctx, x, y, sc, rot, flame) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
    // flame
    const fl = (28 + Math.sin(S.t * 30) * 5) * flame;
    ctx.beginPath(); ctx.moveTo(-9, 30); ctx.quadraticCurveTo(0, 30 + fl * 1.6, 9, 30); ctx.closePath();
    ctx.fillStyle = '#ff9f2e'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-5, 30); ctx.quadraticCurveTo(0, 30 + fl, 5, 30); ctx.closePath();
    ctx.fillStyle = '#ffe14d'; ctx.fill();
    // fins
    ctx.fillStyle = '#ff5c6c';
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 13, 6); ctx.lineTo(s * 28, 34); ctx.lineTo(s * 12, 30); ctx.closePath(); ctx.fill(); }
    // body
    ctx.beginPath(); ctx.moveTo(0, -46); ctx.bezierCurveTo(24, -26, 18, 18, 14, 32); ctx.lineTo(-14, 32); ctx.bezierCurveTo(-18, 18, -24, -26, 0, -46); ctx.closePath();
    const g = ctx.createLinearGradient(-16, 0, 16, 0); g.addColorStop(0, '#dfe6ff'); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, '#b9c4f0');
    ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#7c88c8'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -46); ctx.bezierCurveTo(11, -38, 14, -30, 15, -24); ctx.lineTo(-15, -24); ctx.bezierCurveTo(-14, -30, -11, -38, 0, -46); ctx.fillStyle = '#ff5c6c'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -6, 9, 0, Math.PI * 2); ctx.fillStyle = '#7fd0ff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#4a5aa8'; ctx.stroke();
    ctx.beginPath(); ctx.arc(-3, -9, 2.6, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fill();
    ctx.restore();
  }

  function drawTop(ctx) {
    const { compact, safe } = stage, b = L.bar, p = mission.progress();
    const f = clamp(p.correct / Math.max(1, p.goal), 0, 1);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.font = `bold ${compact ? 18 : 24}px ${FONT}`; ctx.fillStyle = GOLD;
    ctx.fillText('⭐ ' + S.score, safe.l, b.y + b.h / 2 + 1, (compact ? 70 : 100) - 6);
    if (record) {
      ctx.font = `${compact ? 18 : 24}px ${FONT}`;
      for (let i = 0; i < TANKS; i++) {
        ctx.globalAlpha = i < S.lives ? 1 : 0.25;
        ctx.fillText('⛽', safe.l + (compact ? 70 : 100) + i * L.tankW, b.y + b.h / 2 + 1);
      }
      ctx.globalAlpha = 1;
    }
    roundRect(ctx, b.x, b.y, b.w, b.h, b.h / 2); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(159,176,255,0.7)'; ctx.stroke();
    if (f > 0) {
      const w = Math.max(b.h, b.w * f);
      roundRect(ctx, b.x, b.y, w, b.h, b.h / 2);
      const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, '#9be7ff'); g.addColorStop(1, '#3d8bff');
      ctx.fillStyle = g; ctx.fill();
    }
    if (!compact) {
      ctx.textAlign = 'center'; ctx.font = `bold 15px ${FONT}`; ctx.fillStyle = '#fff';
      ctx.fillText(`${Math.min(p.correct, p.goal)} / ${p.goal}`, b.x + b.w / 2, b.y + b.h / 2 + 1);
    }
    drawGem(ctx, b.x + b.w + b.gemR + 4, b.y + b.h / 2, b.gemR * (1 + 0.25 * S.barPulse), '#5aa8ff', 8 + 18 * S.barPulse);
  }

  function drawPanel(ctx) {
    const P = L.panel, q = S.q, { compact } = stage, fb = S.fb;
    roundRect(ctx, P.x, P.y, P.w, P.h, 18);
    ctx.fillStyle = 'rgba(10,14,70,0.7)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(130,145,255,0.8)'; ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (q.prompt) { ctx.fillStyle = '#b9c4ff'; fitFont(ctx, q.prompt, compact ? 16 : 22, Math.min(16, stage.minFont), P.w - 20, 'normal'); ctx.fillText(q.prompt, P.x + P.w / 2, P.y + (compact ? 14 : 20)); }
    const A = L.qArea, key = `${q.id}|${A.w | 0}|${A.h | 0}`;
    if (qCache.key !== key) qCache = { key, fit: fitWrapped(ctx, q.q, { maxW: A.w, maxH: Math.max(20, A.h), maxFont: compact ? 46 : 74, minFont: stage.minFont, maxLines: q.long ? 3 : 2, hardMin: 15 }) };
    const f = qCache.fit, th = f.lines.length * f.lineH;
    ctx.font = `bold ${f.size}px ${FONT}`; ctx.fillStyle = '#ffffff';
    f.lines.forEach((ln, i) => ctx.fillText(ln, A.x + A.w / 2, A.y + A.h / 2 - th / 2 + (i + 0.5) * f.lineH));
    // answer box
    const b = L.box, dx = S.shake > 0 ? Math.sin(S.shake * 60) * 6 : 0;
    roundRect(ctx, b.x + dx, b.y, b.w, b.h, 14);
    ctx.fillStyle = fb ? (fb.correct ? '#124a2a' : '#5a1a2a') : '#0a0d3d'; ctx.fill();
    ctx.lineWidth = 3.5; ctx.strokeStyle = fb ? (fb.correct ? GREEN : '#ff7b88') : '#7fd0ff'; ctx.stroke();
    const txt = fb ? String(fb.given) : S.typed;
    ctx.fillStyle = '#fff'; fitFont(ctx, txt || ' ', b.h * 0.7, stage.minFont, b.w - 24);
    ctx.fillText(txt, b.x + b.w / 2 + dx, b.y + b.h / 2 + 2);
    if (!fb && Math.floor(S.t * 2) % 2 === 0) { const w = txt ? ctx.measureText(txt).width : 0; ctx.fillStyle = '#7fd0ff'; ctx.fillRect(b.x + b.w / 2 + w / 2 + 4 + dx, b.y + b.h * 0.2, 3, b.h * 0.6); }
    if (fb && fb.correct) drawCheck(ctx, b.x + b.w + 20, b.y + b.h / 2, 15);
    // message / fuel gauge
    const M = L.msg;
    if (!fb) {
      const gw = b.w, gx = b.x, gy = M.y + M.h * 0.35, sb = clamp(1 - S.qMs / 1000 / spd.win, 0, 1);
      roundRect(ctx, gx, gy, gw, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fill();
      if (sb > 0.02) { roundRect(ctx, gx, gy, Math.max(10, gw * sb), 10, 5); ctx.fillStyle = sb > 0.5 ? '#5dff8a' : sb > 0.25 ? '#ffd34d' : '#ff9f2e'; ctx.fill(); }
      ctx.fillStyle = '#b9c4ff'; ctx.font = `${compact ? 15 : 18}px ${FONT}`; ctx.fillText('⚡ drivstoff', P.x + P.w / 2, gy + 24);
    } else if (fb.correct) {
      ctx.fillStyle = GREEN; fitFont(ctx, 'Bra! 🚀', compact ? 26 : 38, stage.minFont, M.w); ctx.fillText('Bra! 🚀', M.x + M.w / 2, M.y + M.h / 2);
    } else {
      const l1 = `Riktig svar: ${fb.answer}`;
      const s1 = fitFont(ctx, l1, compact ? 26 : 36, stage.minFont, M.w); ctx.fillStyle = GREEN;
      ctx.fillText(l1, M.x + M.w / 2, M.y + s1 * 0.62);
      if (fb.explain) {
        const e = fitWrapped(ctx, fb.explain, { maxW: M.w, maxH: M.h - s1 * 1.25, maxFont: compact ? 19 : 24, minFont: Math.min(16, stage.minFont), maxLines: 2 });
        ctx.fillStyle = '#e6eaff'; e.lines.forEach((ln, i) => ctx.fillText(ln, M.x + M.w / 2, M.y + s1 * 1.35 + (i + 0.5) * e.lineH));
      }
    }
  }

  function introDemo(ctx, cx, cy, size, t, popped) {
    drawRocket(ctx, cx - size * 0.55, cy + size * 0.1, size / 110, 0, 0.7 + popped);
    const w = size * 1.1, h = size * 0.5;
    roundRect(ctx, cx + size * 0.05, cy - h / 2, w, h, 14); ctx.fillStyle = '#0a0d3d'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = popped ? GREEN : '#7fd0ff'; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `bold ${Math.round(h * 0.6)}px ${FONT}`;
    ctx.fillText('56', cx + size * 0.05 + w / 2, cy + 2);
  }

  function draw() {
    const ctx = stage.ctx;
    stage.begin('#05062a');
    drawSpace(ctx);
    if (S.q) {
      computeLayout();
      drawColumn(ctx);
      drawTop(ctx);
      drawPanel(ctx);
      kp.draw(ctx, { pressed: S.pressed, disabled: S.phase !== 'answer' });
      particles.draw(ctx); popups.draw(ctx);
      if (S.banner) drawMilestone(ctx);
      if (S.phase === 'end') drawEnd(ctx);
    }
    if (loop.paused && !gate.mode) drawPauseOverlay(ctx, stage);
    gate.draw(ctx, S.t || performance.now() / 1000, {
      goal: 'Skriv svaret – raketten flyr!', demo: introDemo, keyHint: 'Skriv med tastaturet', bg: 'rgba(5,6,42,0.97)',
    });
    stage.end();
  }

  function drawMilestone(ctx) {
    const d = L.dock, b = S.banner, k = clamp(b.t * 4, 0, 1);
    const size = stage.compact ? 30 : 44;
    ctx.save(); ctx.globalAlpha = k; ctx.font = `bold ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(b.text).width + 50, h = size * 1.7, cx = d.x + d.w / 2, cy = d.y + d.h / 2;
    roundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fillStyle = 'rgba(10,14,70,0.92)'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = GOLD; ctx.stroke();
    ctx.fillStyle = GOLD; ctx.fillText(b.text, cx, cy + 2); ctx.restore();
  }

  function drawEnd(ctx) {
    const { W, H } = stage, e = S.end, t = Math.min(1, S.timer * 3);
    ctx.fillStyle = `rgba(5,6,42,${0.7 * t})`; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = t; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const f = fitWrapped(ctx, e.text, { maxW: W - 80, maxH: H * 0.4, maxFont: stage.compact ? 40 : 64, minFont: stage.minFont, maxLines: 2 });
    ctx.fillStyle = e.color; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineJoin = 'round';
    f.lines.forEach((ln, i) => { const y = H * 0.45 + (i - (f.lines.length - 1) / 2) * f.lineH; ctx.strokeText(ln, W / 2, y); ctx.fillText(ln, W / 2, y); });
    ctx.restore();
  }

  // ------------------------------------------------------------ public control
  function pause() { if (stopped || loop.paused || S.phase === 'end') return; loop.pause(); }
  function resume() { if (!stopped) loop.resume(); }
  function stop() { if (stopped) return; stopped = true; loop.stop(); stage.destroy(); }
  /** Answer the current question correctly/wrongly through the normal submit path (for e2e tests). */
  function debugAnswer(correct) {
    if (stopped || ended) return;
    if (gate.mode) gate.mode = null;
    if (loop.paused) resume();
    if (S.phase === 'end') { finish(); return; }
    if (S.phase === 'feedback') advance();
    if (S.phase !== 'answer') return;
    const a = String(S.q.a);
    const given = correct ? a : (a === '999' ? '998' : '999');
    S.typed = given;
    submit(given);
  }

  nextQuestion();
  S.lastFrac = frac(); S.alt = S.lastFrac;
  gate.refresh();
  loop.start();
  void rand;
  return { stop, pause, resume, debugAnswer };
}
