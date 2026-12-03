// Tiny WebAudio sfx. The AudioContext is created lazily on first play() (needs a user gesture).
import { isMuted, setMuted as storeMuted } from './storage.js';

// Each step: [startOffsetSec, freqStart, freqEnd, durationSec, waveform, volume]
const SOUNDS = {
  click:    [[0, 620, 520, 0.05, 'square', 0.12]],
  shoot:    [[0, 900, 240, 0.13, 'square', 0.14]],
  good:     [[0, 660, 660, 0.09, 'triangle', 0.3], [0.08, 990, 990, 0.16, 'triangle', 0.3]],
  bad:      [[0, 220, 90, 0.28, 'sawtooth', 0.2]],
  levelup:  [[0, 523, 523, 0.1, 'square', 0.15], [0.1, 659, 659, 0.1, 'square', 0.15],
             [0.2, 784, 784, 0.1, 'square', 0.15], [0.3, 1047, 1047, 0.22, 'square', 0.15]],
  gameover: [[0, 392, 392, 0.2, 'sawtooth', 0.16], [0.22, 330, 330, 0.2, 'sawtooth', 0.16],
             [0.44, 262, 262, 0.2, 'sawtooth', 0.16], [0.66, 196, 130, 0.5, 'sawtooth', 0.16]],
  win:      [[0, 523, 523, 0.12, 'square', 0.15], [0.13, 523, 523, 0.12, 'square', 0.15],
             [0.26, 523, 523, 0.12, 'square', 0.15], [0.39, 659, 659, 0.2, 'square', 0.15],
             [0.6, 784, 784, 0.12, 'square', 0.15], [0.74, 1047, 1047, 0.5, 'square', 0.17]],
};

export function createSound() {
  let ctx = null;
  let master = null;
  let muted = isMuted();
  let failed = false;

  function ensure() {
    if (failed) return null;
    if (!ctx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) { failed = true; return null; }
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.5;
        master.connect(ctx.destination);
      } catch (_) {
        failed = true;
        return null;
      }
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function play(name) {
    if (muted) return;
    const steps = SOUNDS[name];
    if (!steps) return;
    const c = ensure();
    if (!c) return;
    try {
      const t0 = c.currentTime + 0.01;
      for (const [off, f0, f1, dur, wave, vol] of steps) {
        const osc = c.createOscillator();
        const g = c.createGain();
        const t = t0 + off;
        osc.type = wave;
        osc.frequency.setValueAtTime(f0, t);
        if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(g).connect(master);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      }
    } catch (_) { /* never let sound break a game */ }
  }

  return {
    play,
    setMuted(m) { muted = !!m; storeMuted(muted); },
    isMuted() { return muted; },
  };
}
