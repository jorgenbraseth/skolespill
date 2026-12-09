// calm.js - "Rolig modus": one question at a time, big text, no timer, no lives, no game over.
// Contract v2: docs/PLAN-v2-tech.md §3 / §3.1. UI strings are Norwegian bokmål.
//
//   start(canvas, { mission, sound, mode: 'mission'|'record', onEnd }) -> { stop, pause, resume, debugAnswer(correct) }
//   Input follows mission.input: 'choice' (2x2 / 1x3 buttons) or 'type' (on-canvas keypad + keyboard).
//   Hint button "💡 Hjelp" when mission.hints; visual hints are auto-shown for new facts (isNew).

import {
  FONT, GREEN, GOLD, clamp, createStage, createLoop, createGate, createParticles, createPopups, createCombo, scoreFor,
  roundRect, fitFont, drawPauseOverlay, hitRect, drawCheck,
} from './kit.js';
import { drawVisual, fitWrapped, drawGem } from './visuals.js';
import { createKeypad } from './keypad.js';

export const meta = {
  id: 'calm',
  name: 'Rolig modus',
  emoji: '🧘',
  description: 'Ta det helt rolig – ingen tid, ingen liv.',
  inputs: ['choice', 'type'],
  long: true,
};

const INK = '#2b2d55', SOFT = '#6b6f9c';
const OPT_COLORS = [['#ffe2b0', '#e0962b'], ['#c9f0b4', '#4fa83a'], ['#b8dcff', '#3d8bff'], ['#f8cde9', '#d65fa8']];
const AUTO_ADVANCE = 1.2, END_SHOW = 2.4;
const CHEERS = ['Bra!', 'Flott!', 'Supert!', 'Yes!', 'Det stemmer!'];

export function start(canvas, { mission, sound, mode = 'mission', onEnd } = {}) {
  const play = (n) => { try { sound && sound.play(n); } catch (e) { /* ignore */ } };
  const particles = createParticles(), popups = createPopups(), combo = createCombo();
  const isType = mission.input === 'type';
  let stopped = false, ended = false;
  const S = {
    t: 0, phase: 'answer',      // 'answer' | 'feedback' | 'end'
    q: null, qMs: 0, totalMs: 0, typed: '', hintOn: false, visualOn: false, shake: 0,
    fb: null, timer: 0, score: 0, barPulse: 0, cheer: '', end: null, chosen: -1, pressed: null,
  };
  let L = {};                  // layout (logical px), recomputed each frame
  let qCache = { key: '', fit: null };
  let stage = null, gate = null, kp = null;
  stage = createStage(canvas, { onResize: (s) => { stage = s; if (gate) gate.refresh(); } });
  gate = createGate(stage);
  const loop = createLoop(update, draw);

  // ---------------------------------------------------------------- questions
  function nextQuestion() {
    const q = mission.next();
    S.q = q; S.qMs = 0; S.typed = ''; S.fb = null; S.chosen = -1; S.phase = 'answer';
    S.hintOn = false; S.visualOn = !!(mission.hints && q.isNew && q.visual);
    const a = String(q.a);
    const extra = q.answerType === 'decimal' ? [','] : q.answerType === 'fraction' ? ['/']
      : /^[-−]/.test(a) ? ['−'] : [];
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
    const q = S.q;
    const res = mission.answer(q, given, Math.round(S.qMs)) || {};
    const correct = !!res.correct;
    S.fb = { correct, given, answer: res.correctAnswer ?? q.a, explain: res.explain ?? q.explain ?? '' };
    S.phase = 'feedback'; S.timer = 0;
    if (correct) {
      const mult = combo.hit();
      const pts = scoreFor({ base: 100, multiplier: mult });
      S.score += pts; S.barPulse = 1; S.cheer = CHEERS[Math.floor(Math.random() * CHEERS.length)];
      play('good');
      if (L.mid) {
        particles.burst(L.mid.x + L.mid.w / 2, L.mid.y + L.mid.h * 0.4, [GOLD, GREEN, '#ffffff', '#ff8fc0'], 26, { speed: 300, size: 8, shape: 'star', life: 1 });
        popups.add(L.mid.x + L.mid.w / 2, L.mid.y + L.mid.h * 0.25, `+${pts}`, '#1f9d4d', { size: 34 });
      }
    } else {
      combo.miss(); play('click');
      if (q.visual) S.visualOn = true;
    }
  }

  function advance() {
    if (S.phase !== 'feedback') return;
    if (mission.isDone() || mission.isCapped()) return beginEnd();
    nextQuestion();
  }

  function beginEnd() {
    const done = mission.isDone();
    S.phase = 'end'; S.timer = 0;
    S.end = done
      ? { text: mode === 'record' ? 'Flott runde! 🏆' : 'Oppdrag klart! 💎', color: '#1f9d4d' }
      : { text: 'Bra jobba! Vi tar resten neste gang 💪', color: '#d9772b' };
    play(done ? 'win' : 'levelup');
    if (L.mid) particles.burst(stage.W / 2, stage.H * 0.4, [GOLD, GREEN, '#ffffff', '#ff8fc0', '#7fd0ff'], 60, { speed: 420, size: 9, shape: 'star', life: 1.4 });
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
    const q = S.q, gap = compact ? 8 : 14;
    const l = safe.l, r = W - safe.r;
    const gemR = compact ? 12 : 17, barH = compact ? 14 : 20, barY = compact ? 10 : 14;
    const topH = compact ? 34 : 56;
    const barX0 = l + (compact ? 70 : 100), barX1 = W - Math.max(shellBtn.w, safe.r) - 8 - gemR * 2;
    const bar = { x: barX0, y: barY, w: Math.max(40, barX1 - barX0), h: barH, gemR };
    const n = q.options.length;
    const rows = isType ? 0 : (n <= 3 ? 1 : Math.ceil(n / 2));
    let dockH = isType ? (compact ? 138 : portrait ? Math.min(340, H * 0.42) : Math.min(250, H * 0.42))
      : (compact ? (rows > 1 ? 128 : 70) : portrait ? (rows > 1 ? 190 : 120) : (rows > 1 ? 210 : 120));
    dockH = Math.min(dockH, H * 0.46);
    const dock = { x: l, y: H - Math.max(safe.b, compact ? 6 : 14) - dockH, w: r - l, h: dockH };
    const mid = { x: l, y: topH, w: r - l, h: dock.y - 8 - topH };
    const showVis = !!(q.visual && S.visualOn);
    let T = mid, V = null;
    if (showVis) {
      if (portrait) { const th = Math.round(mid.h * 0.62); T = { x: mid.x, y: mid.y, w: mid.w, h: th }; V = { x: mid.x, y: mid.y + th + 6, w: mid.w, h: mid.h - th - 6 }; }
      else { const tw = Math.round(mid.w * (compact ? 0.62 : 0.55)); T = { x: mid.x, y: mid.y, w: tw, h: mid.h }; const vy = Math.max(mid.y + 2, shellBtn.h + 4); V = { x: mid.x + tw + gap, y: vy, w: mid.w - tw - gap, h: mid.y + mid.h - vy - 2 }; }
    }
    const bubbleH = compact ? 62 : portrait ? 104 : 118;
    const boxH = compact ? 42 : 58;
    const hasPrompt = !!q.prompt && !(compact && q.long);
    const promptH = hasPrompt ? (compact ? 20 : 28) : 0;
    const qArea = { x: T.x + 4, y: T.y + promptH, w: T.w - 8, h: T.h - promptH - bubbleH - (isType ? boxH + 6 : 0) - 4 };
    const bubbleRow = { x: T.x, y: T.y + T.h - bubbleH, w: T.w, h: bubbleH };
    const box = isType ? { w: Math.min(T.w * 0.8, compact ? 230 : 300), h: boxH } : null;
    // choice buttons
    const buttons = [];
    if (!isType) {
      const cols = rows > 1 ? 2 : n;
      const bw = (dock.w - gap * (cols - 1)) / cols, bh = (dock.h - gap * (rows - 1)) / rows;
      q.options.forEach((o, i) => {
        const c = i % cols, rr = Math.floor(i / cols);
        const inRow = Math.min(cols, n - rr * cols), off = (cols - inRow) * (bw + gap) / 2;
        buttons.push({ x: dock.x + off + c * (bw + gap), y: dock.y + rr * (bh + gap), w: bw, h: bh, label: o });
      });
    }
    const nbH = Math.min(dock.h * 0.7, compact ? 60 : 88), nbW = Math.min(dock.w, 380);
    const next = { x: dock.x + (dock.w - nbW) / 2, y: dock.y + (dock.h - nbH) / 2, w: nbW, h: nbH };
    const hintBtn = { x: 0, y: 0, w: compact ? 140 : 170, h: compact ? 46 : 56 };
    const owlSize = compact ? 40 : 58;
    L = { bar, topH, dock, mid, T, V, qArea, bubbleRow, box, buttons, next, hintBtn, owlSize, compact, gap, showVis, hasPrompt };
    hintBtn.x = bubbleRow.x + owlSize + 14; hintBtn.y = bubbleRow.y + (bubbleRow.h - hintBtn.h) / 2;
    if (isType) kp.layout(dock);
    if (L.box) {
      L.box.x = T.x + (T.w - L.box.w) / 2;
      L.box.y = qArea.y + qArea.h + 2;
    }
  }

  const canHint = () => mission.hints && S.q && (S.q.hint || S.q.visual) && !S.hintOn && !(S.q.visual && S.visualOn && !S.q.hint);

  // ------------------------------------------------------------------- input
  function onPointerDown(e) {
    e.preventDefault();
    gate.noteInput(e.pointerType === 'mouse' ? 'mouse' : 'touch');
    if (gate.pointerDown(e)) return;
    if (loop.paused) { resume(); return; }
    if (S.phase === 'end') { if (S.timer > 0.5) finish(); return; }
    const p = stage.toLogical(e.clientX, e.clientY);
    if (S.phase === 'feedback') {
      if (S.fb.correct) { if (S.timer > 0.25) advance(); }
      else if (hitRect(p, L.next)) advance();
      return;
    }
    if (canHint() && hitRect(p, L.hintBtn)) { S.hintOn = true; S.visualOn = true; play('click'); return; }
    if (isType) {
      const k = kp.hit(p);
      if (k) { S.pressed = k; kp.press(k); }
    } else {
      const i = L.buttons.findIndex((b) => hitRect(p, b));
      if (i >= 0) { S.chosen = i; submit(S.q.options[i]); }
    }
  }
  function onPointerUp() { S.pressed = null; }

  function onKeyDown(e) {
    gate.noteInput('key');
    if (gate.keyDown(e)) { e.preventDefault(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === 'Escape' || ((k === 'p' || k === 'P') && !isType)) {
      if (!e.repeat) { if (loop.paused) resume(); else pause(); }
      e.preventDefault(); return;
    }
    if (loop.paused) { if (k === ' ' || k === 'Enter') { e.preventDefault(); resume(); } return; }
    if (S.phase === 'end') { if ((k === ' ' || k === 'Enter') && S.timer > 0.5) { e.preventDefault(); finish(); } return; }
    if (S.phase === 'feedback') {
      if (k === ' ' || k === 'Enter') { e.preventDefault(); if (!S.fb.correct || S.timer > 0.25) advance(); }
      return;
    }
    if (isType) {
      const key = kp.handleKeyboard(e);
      if (key) { e.preventDefault(); if (!e.repeat || key === 'back') kp.press(key); }
    } else if (/^[1-9]$/.test(k) && S.q.options[+k - 1] != null) {
      e.preventDefault(); S.chosen = +k - 1; submit(S.q.options[+k - 1]);
    } else if ((k === 'h' || k === 'H') && canHint()) { S.hintOn = true; S.visualOn = true; }
  }

  stage.on(window, 'keydown', onKeyDown);
  stage.on(canvas, 'pointerdown', onPointerDown);
  stage.on(window, 'pointerup', onPointerUp);
  stage.on(canvas, 'contextmenu', (e) => e.preventDefault());

  // ------------------------------------------------------------------- update
  function update(dt) {
    S.t += dt;
    particles.update(dt); popups.update(dt);
    S.barPulse = Math.max(0, S.barPulse - dt * 2.5);
    S.shake = Math.max(0, S.shake - dt);
    if (gate.mode) return;
    S.timer += dt;
    if (S.phase === 'answer') { S.qMs += dt * 1000; S.totalMs += dt * 1000; }
    else if (S.phase === 'feedback' && S.fb.correct && S.timer >= AUTO_ADVANCE) advance();
    else if (S.phase === 'end' && S.timer >= END_SHOW) finish();
  }

  // --------------------------------------------------------------------- draw
  function drawBackground(ctx) {
    const { W, H } = stage;
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#d9efff'); g.addColorStop(0.6, '#eef5ff'); g.addColorStop(1, '#f7ebff');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (const [cx, cy, s] of [[0.15, 0.2, 1], [0.7, 0.12, 1.3], [0.9, 0.5, 0.8], [0.35, 0.85, 1.1]]) {
      const x = ((cx * W + S.t * 6 * s) % (W + 200)) - 100, y = cy * H, w = 70 * s;
      ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.38, 0, 0, Math.PI * 2);
      ctx.ellipse(x - w * 0.5, y + w * 0.1, w * 0.55, w * 0.3, 0, 0, Math.PI * 2);
      ctx.ellipse(x + w * 0.55, y + w * 0.1, w * 0.5, w * 0.28, 0, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawTop(ctx) {
    const { compact, safe } = stage, b = L.bar, p = mission.progress();
    const frac = clamp(p.correct / Math.max(1, p.goal), 0, 1);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.font = `bold ${compact ? 18 : 24}px ${FONT}`; ctx.fillStyle = '#c27a00';
    ctx.fillText('⭐ ' + S.score, safe.l, b.y + b.h / 2 + 1, b.x - safe.l - 8);
    roundRect(ctx, b.x, b.y, b.w, b.h, b.h / 2); ctx.fillStyle = 'rgba(61,139,255,0.18)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(61,139,255,0.55)'; ctx.stroke();
    if (frac > 0) {
      const w = Math.max(b.h, b.w * frac);
      roundRect(ctx, b.x, b.y, w, b.h, b.h / 2);
      const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#3d8bff');
      ctx.fillStyle = g; ctx.fill();
    }
    if (!compact) {
      ctx.textAlign = 'center'; ctx.font = `bold 15px ${FONT}`; ctx.fillStyle = frac > 0.5 ? '#fff' : INK;
      ctx.fillText(`${Math.min(p.correct, p.goal)} / ${p.goal}`, b.x + b.w / 2, b.y + b.h / 2 + 1);
    }
    drawGem(ctx, b.x + b.w + b.gemR + 4, b.y + b.h / 2, b.gemR * (1 + 0.25 * S.barPulse), '#3d8bff', 6 + 18 * S.barPulse);
  }

  function drawQuestion(ctx) {
    const q = S.q, A = L.qArea, { compact } = stage;
    if (L.hasPrompt) {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = SOFT;
      fitFont(ctx, q.prompt, compact ? 16 : 22, Math.min(16, stage.minFont), L.T.w - 20, 'normal');
      ctx.fillText(q.prompt, L.T.x + L.T.w / 2, L.T.y + (compact ? 10 : 15));
    }
    const key = `${q.id}|${A.w | 0}|${A.h | 0}`;
    if (qCache.key !== key) {
      qCache = { key, fit: fitWrapped(ctx, q.q, { maxW: A.w, maxH: Math.max(20, A.h), maxFont: compact ? 44 : 70, minFont: stage.minFont, maxLines: q.long ? 3 : 2, hardMin: 15 }) };
    }
    const f = qCache.fit;
    ctx.font = `bold ${f.size}px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const th = f.lines.length * f.lineH;
    f.lines.forEach((ln, i) => ctx.fillText(ln, A.x + A.w / 2, A.y + A.h / 2 - th / 2 + (i + 0.5) * f.lineH));
  }

  function drawAnswerBox(ctx) {
    const b = L.box, fb = S.fb;
    const dx = S.shake > 0 ? Math.sin(S.shake * 60) * 6 : 0;
    roundRect(ctx, b.x + dx, b.y, b.w, b.h, 14);
    ctx.fillStyle = fb ? (fb.correct ? '#d8f8df' : '#ffe0e3') : '#ffffff'; ctx.fill();
    ctx.lineWidth = 3.5; ctx.strokeStyle = fb ? (fb.correct ? '#35c76a' : '#ef7b86') : '#3d8bff'; ctx.stroke();
    const txt = fb ? String(fb.given) : S.typed;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = INK;
    fitFont(ctx, txt || ' ', b.h * 0.7, stage.minFont, b.w - 24);
    ctx.fillText(txt, b.x + b.w / 2 + dx, b.y + b.h / 2 + 2);
    if (!fb && Math.floor(S.t * 2) % 2 === 0) {
      const w = txt ? ctx.measureText(txt).width : 0;
      ctx.fillStyle = '#3d8bff'; ctx.fillRect(b.x + b.w / 2 + w / 2 + 4 + dx, b.y + b.h * 0.2, 3, b.h * 0.6);
    }
    if (fb) drawCheckOrCross(ctx, b.x + b.w + 22, b.y + b.h / 2, fb.correct, 16);
  }

  function drawCheckOrCross(ctx, x, y, ok, r) {
    if (ok) { drawCheck(ctx, x, y, r); return; }
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = '#ff8f99'; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.28; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - r * 0.4, y - r * 0.4); ctx.lineTo(x + r * 0.4, y + r * 0.4);
    ctx.moveTo(x + r * 0.4, y - r * 0.4); ctx.lineTo(x - r * 0.4, y + r * 0.4); ctx.stroke(); ctx.lineCap = 'butt';
  }

  function drawBubbleRow(ctx) {
    const R = L.bubbleRow, fb = S.fb, { compact } = stage;
    const owl = L.owlSize, hop = fb && fb.correct ? Math.abs(Math.sin(S.timer * 9)) * 10 * Math.max(0, 1 - S.timer) : Math.sin(S.t * 2) * 2;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${owl}px ${FONT}`;
    ctx.fillText('🦉', R.x + owl / 2 + 2, R.y + R.h / 2 - hop);
    const bx = R.x + owl + 14, bw = R.w - owl - 14;
    if (S.phase === 'answer' && !S.hintOn) {
      if (canHint()) {
        const b = L.hintBtn;
        roundRect(ctx, b.x, b.y, b.w, b.h, b.h / 2);
        ctx.fillStyle = '#fff3c4'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#f0b429'; ctx.stroke();
        ctx.fillStyle = INK; fitFont(ctx, '💡 Hjelp', compact ? 22 : 28, stage.minFont, b.w - 20);
        ctx.fillText('💡 Hjelp', b.x + b.w / 2, b.y + b.h / 2 + 1);
      }
      return;
    }
    // speech bubble
    const bh = R.h - 4, by = R.y + 2;
    roundRect(ctx, bx, by, bw, bh, 18);
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 2.5;
    ctx.strokeStyle = fb ? (fb.correct ? '#35c76a' : '#ef9a9a') : '#f0b429'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx + 1, by + bh / 2 - 9); ctx.lineTo(bx - 10, by + bh / 2); ctx.lineTo(bx + 1, by + bh / 2 + 9);
    ctx.fillStyle = '#fff'; ctx.fill();
    const tx = bx + bw / 2, mw = bw - 24, mn = Math.min(16, stage.minFont);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let lines;
    if (!fb) lines = [{ t: S.q.hint || 'Se på bildet 👀', size: compact ? 22 : 30, color: INK, wrap: true }];
    else if (fb.correct) lines = [{ t: `${S.cheer} 🎉`, size: compact ? 24 : 32, color: '#1f9d4d' }, ...(fb.explain ? [{ t: fb.explain, size: compact ? 19 : 24, color: INK, wrap: true }] : [])];
    else lines = [...(compact ? [] : [{ t: 'Nesten! Se her:', size: 24, color: '#d9772b' }]), { t: `${compact ? 'Nesten! ' : ''}Riktig svar: ${String(fb.answer)}`, size: compact ? 22 : 34, color: '#1f9d4d' }, ...(fb.explain ? [{ t: fb.explain, size: compact ? 18 : 22, color: INK, wrap: true }] : [])];
    // allocate height proportionally, shrink fonts to fit
    let total = lines.reduce((s, l) => s + l.size * 1.2, 0);
    const k = Math.min(1, (bh - 8) / total);
    let y = by + bh / 2 - Math.min(total, bh - 8) * k / 2;
    for (const l of lines) {
      const size = Math.max(mn, Math.floor(l.size * k));
      ctx.fillStyle = l.color;
      if (l.wrap) {
        const f = fitWrapped(ctx, l.t, { maxW: mw, maxH: Math.max(size * 1.2, bh - 8 - (total - l.size * 1.2) * k), maxFont: size, minFont: mn, maxLines: 2 });
        ctx.fillStyle = l.color;
        f.lines.forEach((ln, i) => ctx.fillText(ln, tx, y + (i + 0.5) * f.lineH));
        y += f.lines.length * f.lineH;
      } else {
        fitFont(ctx, l.t, size, mn, mw);
        ctx.fillText(l.t, tx, y + size * 0.6); y += size * 1.2;
      }
    }
  }

  function drawChoices(ctx) {
    const fb = S.fb;
    const labels = L.buttons.map((b) => b.label);
    let font = 60;
    for (const b of L.buttons) font = Math.min(font, fitFont(ctx, String(b.label), Math.min(b.h * 0.5, L.compact ? 34 : 54), stage.minFont, b.w - 28));
    L.buttons.forEach((b, i) => {
      const [fill, edge] = OPT_COLORS[i % OPT_COLORS.length];
      let f = fill, e = edge, alpha = 1;
      const down = S.chosen === i && S.phase === 'answer';
      if (fb) {
        if (String(b.label) === String(fb.answer)) { f = '#c6f6d0'; e = '#2fbf62'; }
        else if (i === S.chosen) { f = '#ffd6da'; e = '#ef7b86'; }
        else alpha = 0.45;
      }
      ctx.save(); ctx.globalAlpha = alpha;
      roundRect(ctx, b.x, b.y + 5, b.w, b.h - (down ? 3 : 0), 18); ctx.fillStyle = 'rgba(40,50,110,0.22)'; ctx.fill();
      roundRect(ctx, b.x, b.y, b.w, b.h - 4, 18); ctx.fillStyle = f; ctx.fill();
      ctx.lineWidth = fb && String(b.label) === String(fb.answer) ? 6 : 3.5; ctx.strokeStyle = e; ctx.stroke();
      ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `bold ${font}px ${FONT}`;
      ctx.fillText(String(b.label), b.x + b.w / 2, b.y + (b.h - 4) / 2 + 2, b.w - 20);
      ctx.restore();
      if (fb && String(b.label) === String(fb.answer)) drawCheck(ctx, b.x + b.w - 20, b.y + 20, 14);
    });
    void labels;
  }

  function drawNextButton(ctx) {
    const b = L.next, pulse = 1 + Math.sin(S.t * 5) * 0.015;
    ctx.save(); ctx.translate(b.x + b.w / 2, b.y + b.h / 2); ctx.scale(pulse, pulse);
    roundRect(ctx, -b.w / 2, -b.h / 2 + 4, b.w, b.h, 22); ctx.fillStyle = 'rgba(20,100,50,0.3)'; ctx.fill();
    roundRect(ctx, -b.w / 2, -b.h / 2, b.w, b.h - 3, 22); ctx.fillStyle = '#2fbf62'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#1b8a43'; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    fitFont(ctx, 'Neste ➜', b.h * 0.55, stage.minFont, b.w - 30);
    ctx.fillText('Neste ➜', 0, 0);
    ctx.restore();
  }

  function introDemo(ctx, cx, cy, size, t, popped) {
    const w = size * 1.5, h = size * 0.7;
    roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 18);
    ctx.fillStyle = popped ? '#c6f6d0' : '#b8dcff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = popped ? '#2fbf62' : '#3d8bff'; ctx.stroke();
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `bold ${Math.round(h * 0.55)}px ${FONT}`;
    ctx.fillText(isType ? '56' : '7 · 8', cx, cy + 2);
  }

  function draw() {
    const ctx = stage.ctx;
    stage.begin('#e8f4ff');
    drawBackground(ctx);
    if (S.q) {
      computeLayout();
      drawTop(ctx);
      if (L.showVis) drawVisual(ctx, S.q.visual, L.V, { minFont: stage.minFont });
      drawQuestion(ctx);
      if (isType) drawAnswerBox(ctx);
      drawBubbleRow(ctx);
      if (S.phase === 'feedback' && !S.fb.correct) drawNextButton(ctx);
      else if (isType) kp.draw(ctx, { pressed: S.pressed, disabled: S.phase !== 'answer' });
      else drawChoices(ctx);
      particles.draw(ctx); popups.draw(ctx);
      if (S.phase === 'end') drawEnd(ctx);
    }
    if (loop.paused && !gate.mode) drawPauseOverlay(ctx, stage);
    gate.draw(ctx, S.t || performance.now() / 1000, {
      goal: isType ? 'Skriv svaret og trykk OK' : 'Trykk på riktig svar!', demo: introDemo,
      keyHint: isType ? 'Skriv med tastaturet' : 'Klikk – eller trykk 1–4', bg: 'rgba(40,60,120,0.97)',
    });
    stage.end();
  }

  function drawEnd(ctx) {
    const { W, H } = stage, e = S.end, t = Math.min(1, S.timer * 3);
    ctx.fillStyle = `rgba(255,255,255,${0.8 * t})`; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = t; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `${stage.compact ? 50 : 80}px ${FONT}`; ctx.fillText('🦉', W / 2, H * 0.28 - Math.abs(Math.sin(S.timer * 6)) * 8);
    const f = fitWrapped(ctx, e.text, { maxW: W - 80, maxH: H * 0.4, maxFont: stage.compact ? 40 : 64, minFont: stage.minFont, maxLines: 2 });
    ctx.fillStyle = e.color; ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.lineJoin = 'round';
    f.lines.forEach((ln, i) => { const y = H * 0.5 + (i - (f.lines.length - 1) / 2) * f.lineH; ctx.strokeText(ln, W / 2, y); ctx.fillText(ln, W / 2, y); });
    ctx.restore();
  }

  // ------------------------------------------------------------ public control
  function pause() { if (stopped || loop.paused || S.phase === 'end') return; loop.pause(); }
  function resume() { if (!stopped) loop.resume(); }
  function stop() {
    if (stopped) return;
    stopped = true;
    loop.stop();
    stage.destroy();
  }
  /** Answer the current question correctly/wrongly through the normal submit path (for e2e tests). */
  function debugAnswer(correct) {
    if (stopped || ended) return;
    if (gate.mode) gate.mode = null;
    if (loop.paused) resume();
    if (S.phase === 'end') { finish(); return; }
    if (S.phase === 'feedback') advance();
    if (S.phase !== 'answer') return;
    const q = S.q;
    let given = String(q.a);
    if (!correct) {
      const other = q.options.find((o) => String(o) !== String(q.a));
      given = isType || other == null ? (String(q.a) === '999' ? '998' : '999') : other;
    }
    if (isType) S.typed = given;
    else S.chosen = q.options.indexOf(given);
    submit(given);
  }

  nextQuestion();
  gate.refresh();
  loop.start();
  return { stop, pause, resume, debugAnswer };
}
