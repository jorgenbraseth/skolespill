// keypad.js - on-canvas number keypad shared by calm.js and rocket.js.
//
//   const kp = createKeypad(stage, { extraKeys: [','] | ['/'] | ['−'] | [], onKey })
//   kp.layout(rect)                    rect {x,y,w,h} (logical). Picks a wide 2-row layout for short wide
//                                      rects and a 4-row layout otherwise; keys never exceed 130x110.
//   kp.draw(ctx, { pressed, disabled }) pressed = key currently held (optional); kp also flashes keys
//                                      that were hit via press()
//   kp.hit(p) -> key | null            logical point -> key (does NOT call onKey)
//   kp.handleKeyboard(e) -> key | null KeyboardEvent -> key (digits, Backspace, Enter, ',' '.', '/', '-')
//   kp.press(key)                      flash the key and call onKey(key)
//   kp.keys                            all key ids; kp.rect = used area
//   Key ids: '0'..'9', ',', '/', '−' (U+2212), 'back' (⌫), 'ok'.

import { FONT, roundRect, fitFont } from './kit.js';

export function createKeypad(stage, { extraKeys = [], onKey } = {}) {
  const extra = extraKeys.length ? extraKeys[0] : null;
  let cells = [], rect = { x: 0, y: 0, w: 100, h: 100 };
  const flash = new Map();
  const kp = { keys: [], rect };

  function spec(wide) {
    const c = [];
    const add = (key, col, row, cs = 1, rs = 1) => c.push({ key, col, row, cs, rs });
    if (wide) {
      '12345'.split('').forEach((k, i) => add(k, i, 0));
      '67890'.split('').forEach((k, i) => add(k, i, 1));
      if (extra) { add('back', 5, 0); add(extra, 5, 1); } else add('back', 5, 0, 1, 2);
      add('ok', 6, 0, 1, 2);
      return { cols: 7, rows: 2, cells: c };
    }
    '123456789'.split('').forEach((k, i) => add(k, i % 3, Math.floor(i / 3)));
    if (extra) { add('0', 0, 3, 2); add(extra, 2, 3); } else add('0', 0, 3, 3);
    add('back', 3, 0); add('ok', 3, 1, 1, 3);
    return { cols: 4, rows: 4, cells: c };
  }

  kp.layout = (r) => {
    const wide = r.w / r.h >= 2.0;
    const s = spec(wide), g = Math.max(4, Math.min(8, r.h * 0.03));
    const cw = Math.min(130, (r.w - g * (s.cols - 1)) / s.cols), ch = Math.min(110, (r.h - g * (s.rows - 1)) / s.rows);
    const tw = cw * s.cols + g * (s.cols - 1), th = ch * s.rows + g * (s.rows - 1);
    const ox = r.x + (r.w - tw) / 2, oy = r.y + (r.h - th) / 2;
    cells = s.cells.map((c) => ({
      key: c.key,
      x: ox + c.col * (cw + g), y: oy + c.row * (ch + g),
      w: cw * c.cs + g * (c.cs - 1), h: ch * c.rs + g * (c.rs - 1),
    }));
    kp.keys = cells.map((c) => c.key);
    kp.rect = rect = { x: ox, y: oy, w: tw, h: th };
    kp.keyW = cw; kp.keyH = ch;
  };

  kp.hit = (p) => {
    for (const c of cells) {
      // small slop so fingers between keys still count for the nearest one
      if (p.x >= c.x - 2 && p.x <= c.x + c.w + 2 && p.y >= c.y - 2 && p.y <= c.y + c.h + 2) return c.key;
    }
    return null;
  };

  kp.press = (key) => {
    if (!key) return;
    flash.set(key, performance.now());
    if (onKey) onKey(key);
  };

  kp.handleKeyboard = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return null;
    const k = e.key;
    let key = null;
    if (/^[0-9]$/.test(k)) key = k;
    else if (k === 'Backspace' || k === 'Delete') key = 'back';
    else if (k === 'Enter') key = 'ok';
    else if ((k === ',' || k === '.') && extra === ',') key = ',';
    else if (k === '/' && extra === '/') key = '/';
    else if ((k === '-' || k === '−') && extra === '−') key = '−';
    return key;
  };

  kp.draw = (ctx, { pressed = null, disabled = false } = {}) => {
    const now = performance.now();
    ctx.save();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (disabled) ctx.globalAlpha = 0.45;
    for (const c of cells) {
      const down = pressed === c.key || (flash.has(c.key) && now - flash.get(c.key) < 130);
      const isOk = c.key === 'ok', isBack = c.key === 'back', isExtra = c.key === extra;
      const base = isOk ? '#2fbf62' : isBack ? '#ff9f6b' : isExtra ? '#8e9bff' : '#ffffff';
      const edge = isOk ? '#1b8a43' : isBack ? '#d9692e' : isExtra ? '#5a67d6' : '#9fb4e8';
      const dy = down ? 3 : 0;
      roundRect(ctx, c.x, c.y + 4, c.w, c.h - dy, 12);                       // shadow
      ctx.fillStyle = 'rgba(30,40,100,0.28)'; ctx.fill();
      roundRect(ctx, c.x, c.y + dy, c.w, c.h - 4, 12);
      ctx.fillStyle = down ? '#ffe9a8' : base; ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = edge; ctx.stroke();
      const label = isOk ? 'OK' : isBack ? '⌫' : c.key;
      ctx.fillStyle = isOk ? '#ffffff' : '#242a66';
      const size = Math.max(stage.minFont, Math.min(c.h * 0.5, c.w * 0.5, 44));
      if (isOk) fitFont(ctx, label, Math.min(c.h * 0.4, 40), Math.min(stage.minFont, 18), c.w - 10); else ctx.font = `bold ${Math.round(size)}px ${FONT}`;
      ctx.fillText(label, c.x + c.w / 2, c.y + (c.h - 4) / 2 + dy + 1);
    }
    ctx.restore();
  };

  return kp;
}
