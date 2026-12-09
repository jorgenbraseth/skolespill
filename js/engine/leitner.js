/**
 * leitner.js - per-fact spaced repetition (pure, no DOM).
 *
 * Fact record: { b: box 0..5, d: due ms, s: seen, c: correct, w: wrong, ms: last response ms, u: updatedAt }
 *
 * Exports:
 *   INTERVAL_DAYS                     number[]   days until due, indexed by box [0,1,3,7,14,30]
 *   DAY_MS                            number
 *   record(rec, correct, ms, now)     -> new rec (rec may be null/undefined = new fact). Never mutates.
 *   isDue(rec, now)                   -> boolean (seen facts only: rec.s > 0 && rec.d <= now)
 *   isNew(rec)                        -> boolean (!rec || rec.s === 0)
 *   boxOf(rec)                        -> number (0 for unseen)
 *
 * Only the FIRST answer to a presented question must be recorded (callers' responsibility).
 */

export const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];
export const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_BOX = INTERVAL_DAYS.length - 1;

export function boxOf(rec) {
  return rec && Number.isFinite(rec.b) ? rec.b : 0;
}

export function isNew(rec) {
  return !rec || !(rec.s > 0);
}

export function isDue(rec, now) {
  return !!rec && rec.s > 0 && rec.d <= now;
}

export function record(rec, correct, ms, now) {
  const prev = rec || { b: 0, d: 0, s: 0, c: 0, w: 0, ms: 0, u: 0 };
  const b = correct ? Math.min(MAX_BOX, (prev.b || 0) + 1) : 1;
  return {
    b,
    d: now + INTERVAL_DAYS[b] * DAY_MS,
    s: (prev.s || 0) + 1,
    c: (prev.c || 0) + (correct ? 1 : 0),
    w: (prev.w || 0) + (correct ? 0 : 1),
    ms: Math.max(0, Math.round(Number(ms) || 0)),
    u: now,
  };
}
