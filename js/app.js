// Skolespill – app shell: screens, routing and wiring.
import { games } from './games/index.js';
import { createQuestionSource, createTargetSource } from './questions.js';
import * as storage from './storage.js';
import * as offline from './offline.js';
import { createSound } from './sound.js';

const MAX_PROFILES = 8;
const ROUND_LENGTH = 20;
const TARGET_ROUND = 10; // correct hits per round in target mode ("Finn tallet")
const AVATARS = ['🦊', '🐼', '🐸', '🦁', '🐙', '🦄', '🐲', '🤖', '🐧', '🦖', '🐱', '🐵'];
const SUBJECT_COLORS = { matte: '#35e0ff', norsk: '#ff4fb8', engelsk: '#ffd23f', samfunnsfag: '#7cff6b' };
const CARD_COLORS = ['#35e0ff', '#ff4fb8', '#ffd23f', '#7cff6b', '#a77bff', '#ff8a3d'];
const GAME_GRADIENTS = [['#7b3cff', '#ff4fb8'], ['#00b3ff', '#7cff6b'], ['#ff8a3d', '#ffd23f']];
const COMING_SOON = [
  { emoji: '🐍', name: 'Ord-slangen' },
  { emoji: '🟡', name: 'Svar-Mann' },
];
const SCREENS = ['profiles', 'arcade', 'sets', 'result'];
const RELOADABLE = ['profiles', 'arcade', 'sets'];

const $ = (id) => document.getElementById(id);
const sound = createSound();

const state = {
  screen: null,
  catalogue: null,       // parsed sets/index.json
  catalogueError: false,
  game: null,            // selected game module
  subject: 'all',
  showAllGrades: false,
  downloading: new Set(),
  editingId: null,       // profile being edited in dialog (null = new)
  pickedAvatar: AVATARS[0],
  pickedGrade: 3,
  play: null,            // { handle, entry, game, ended, paused }
  last: null,            // { game, entry } for "Spill igjen"
};

/* ---------- tiny DOM helper ---------- */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (k === 'vars') for (const [n, val] of Object.entries(v)) node.style.setProperty(n, val);
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) if (c != null) node.append(c);
  return node;
}

/* ---------- helpers ---------- */
function formatGrades(grades) {
  const g = [...(grades || [])].sort((a, b) => a - b);
  if (!g.length) return 'Alle trinn';
  if (g.length === 1) return `${g[0]}. trinn`;
  const contiguous = g.every((v, i) => i === 0 || v === g[i - 1] + 1);
  if (contiguous) return `${g[0]}.–${g[g.length - 1]}. trinn`;
  return g.map((v) => v + '.').join(', ') + ' trinn';
}

function computeStars(result) {
  if (!result || !result.completed || !result.questions) return 0;
  const ratio = result.firstTry / result.questions;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.7) return 2;
  return 1;
}

function gameKey(game, entry) { return game.meta.id + ':' + entry.id; }
const profile = () => storage.getCurrentProfile();

/* ---------- dialogs ---------- */
function showDialog(dlg) {
  if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
}
function closeDialog(dlg) {
  if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
}

/**
 * In-page message/confirm dialog.
 * actions: [{ label, value, kind? }]; resolves with the chosen value, or cancelValue on Escape.
 */
function ask({ emoji = '', title, text = '', actions, cancelValue = null }) {
  const dlg = $('dlg-message');
  return new Promise((resolve) => {
    $('dlg-msg-emoji').textContent = emoji;
    $('dlg-msg-title').textContent = title;
    $('dlg-msg-text').textContent = text;
    const box = $('dlg-msg-actions');
    box.replaceChildren();
    let done = false;
    const finish = (v) => {
      if (done) return;
      done = true;
      dlg.removeEventListener('cancel', onCancel);
      closeDialog(dlg);
      resolve(v);
    };
    const onCancel = (e) => { e.preventDefault(); finish(cancelValue); };
    dlg.addEventListener('cancel', onCancel);
    actions.forEach((a, i) => {
      const b = el('button', {
        type: 'button',
        class: 'btn' + (a.kind === 'primary' ? ' btn-primary' : a.kind === 'danger' ? ' btn-danger' : ''),
        text: a.label,
        onclick: () => finish(a.value),
      });
      if (i === 0 && a.kind === 'primary') b.autofocus = true;
      box.append(b);
    });
    showDialog(dlg);
    const first = box.querySelector('.btn-primary') || box.querySelector('button');
    if (first) first.focus();
  });
}

/* ---------- routing ---------- */
function go(name, { replace = false } = {}) {
  const url = '#' + name;
  if (replace) history.replaceState({ s: name }, '', url);
  else if (location.hash !== url) history.pushState({ s: name }, '', url);
  show(name);
}

function show(name) {
  state.screen = name;
  for (const s of SCREENS) $('screen-' + s).hidden = s !== name;
  const play = name === 'play';
  $('screen-play').hidden = !play;
  document.body.classList.toggle('playing', play);
  $('topbar').hidden = play;
  $('btn-home').hidden = name === 'profiles';
  $('btn-player').hidden = name === 'profiles' || !profile();
  if (name === 'profiles') renderProfiles();
  if (name === 'arcade') renderArcade();
  if (name === 'sets') renderSets();
  if (!play) window.scrollTo(0, 0);
  updateTopbar();
}

function updateTopbar() {
  const p = profile();
  $('player-avatar').textContent = p ? p.avatar : '';
  $('player-name').textContent = p ? p.name : '';
  $('btn-player').setAttribute('aria-label', p ? `Bytt spiller (nå: ${p.name})` : 'Bytt spiller');
  const muted = sound.isMuted();
  $('btn-mute').textContent = muted ? '🔇' : '🔊';
  $('btn-mute').setAttribute('aria-pressed', String(muted));
  $('btn-mute').setAttribute('aria-label', muted ? 'Slå på lyd' : 'Slå av lyd');
}

window.addEventListener('popstate', () => {
  const name = location.hash.slice(1);
  if (state.play) {
    // Back button during play: ask before leaving.
    history.pushState({ s: 'play' }, '', '#spill');
    requestQuit();
    return;
  }
  if (!RELOADABLE.includes(name)) return go('arcade', { replace: true });
  if (name !== 'profiles' && !profile()) return go('profiles', { replace: true });
  show(name);
});

/* ---------- screen 1: profiles ---------- */
function renderProfiles() {
  const list = $('profile-list');
  const profiles = storage.getProfiles();
  list.replaceChildren();
  profiles.forEach((p, i) => {
    list.append(el('div', { class: 'profile-card' },
      el('button', {
        class: 'profile-main', type: 'button', vars: { '--c': CARD_COLORS[i % CARD_COLORS.length] },
        onclick: () => selectProfile(p),
      },
        el('span', { class: 'profile-avatar', 'aria-hidden': 'true', text: p.avatar }),
        el('span', { class: 'profile-name', text: p.name }),
        el('span', { class: 'profile-grade', text: `${p.grade}. trinn` }),
      ),
      el('button', {
        class: 'profile-edit', type: 'button', 'aria-label': `Endre ${p.name}`, text: '✏️',
        onclick: () => openProfileDialog(p),
      }),
    ));
  });
  if (profiles.length < MAX_PROFILES) {
    list.append(el('div', { class: 'profile-card profile-add' },
      el('button', { class: 'profile-main', type: 'button', onclick: () => openProfileDialog(null) },
        el('span', { class: 'profile-avatar', 'aria-hidden': 'true', text: '+' }),
        el('span', { class: 'profile-name', text: 'Ny spiller' }),
      ),
    ));
  }
}

function selectProfile(p) {
  storage.setCurrentProfile(p.id);
  state.showAllGrades = false;
  go('arcade');
}

function openProfileDialog(p) {
  state.editingId = p ? p.id : null;
  state.pickedAvatar = p ? p.avatar : AVATARS[storage.getProfiles().length % AVATARS.length];
  state.pickedGrade = p ? p.grade : 3;
  $('dlg-profile-title').textContent = p ? 'Endre spiller' : 'Ny spiller';
  $('in-name').value = p ? p.name : '';
  $('profile-error').hidden = true;
  const del = $('btn-profile-delete');
  del.hidden = !p;
  del.textContent = '🗑️ Slett';
  del.dataset.armed = '';
  renderPicks();
  showDialog($('dlg-profile'));
  $('in-name').focus();
}

function renderPicks() {
  const ag = $('avatar-grid');
  ag.replaceChildren(...AVATARS.map((a) => el('button', {
    type: 'button', class: 'pick', text: a, 'aria-label': `Figur ${a}`,
    'aria-pressed': String(a === state.pickedAvatar),
    onclick: () => { state.pickedAvatar = a; renderPicks(); },
  })));
  const gg = $('grade-grid');
  gg.replaceChildren(...[1, 2, 3, 4, 5, 6, 7].map((g) => el('button', {
    type: 'button', class: 'pick', text: String(g), 'aria-label': `${g}. trinn`,
    'aria-pressed': String(g === state.pickedGrade),
    onclick: () => { state.pickedGrade = g; renderPicks(); },
  })));
}

function wireProfileDialog() {
  const dlg = $('dlg-profile');
  $('btn-profile-cancel').addEventListener('click', () => closeDialog(dlg));
  $('form-profile').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('in-name').value.trim();
    if (!name) {
      const err = $('profile-error');
      err.textContent = 'Skriv inn et navn først.';
      err.hidden = false;
      $('in-name').focus();
      return;
    }
    const existing = state.editingId ? storage.getProfiles().find((x) => x.id === state.editingId) : null;
    const saved = storage.saveProfile({ id: existing ? existing.id : undefined, name, avatar: state.pickedAvatar, grade: state.pickedGrade });
    closeDialog(dlg);
    if (!existing) {
      // New profile: start playing as them; filter defaults to their trinn.
      storage.setCurrentProfile(saved.id);
      state.showAllGrades = false;
      go('arcade');
    } else {
      if (profile() && profile().id === saved.id) state.showAllGrades = false;
      show(state.screen);
    }
  });
  $('btn-profile-delete').addEventListener('click', (e) => {
    const b = e.currentTarget;
    if (b.dataset.armed !== '1') {
      b.dataset.armed = '1';
      b.textContent = 'Sikker? 🗑️';
      return;
    }
    storage.deleteProfile(state.editingId);
    closeDialog(dlg);
    go('profiles', { replace: true });
  });
}

/* ---------- screen 2: arcade ---------- */
function renderArcade() {
  const p = profile();
  $('arcade-hello').textContent = p ? `${p.avatar} Hei, ${p.name}!` : '';
  const list = $('game-list');
  list.replaceChildren();
  games.forEach((g, i) => {
    const [c1, c2] = GAME_GRADIENTS[i % GAME_GRADIENTS.length];
    list.append(el('button', {
      class: 'game-card', type: 'button', vars: { '--c1': c1, '--c2': c2 },
      onclick: () => { state.game = g; state.subject = 'all'; go('sets'); },
    },
      el('span', { class: 'g-emoji', 'aria-hidden': 'true', text: g.meta.emoji }),
      el('span', { class: 'g-name', text: g.meta.name }),
      el('span', { class: 'g-desc', text: g.meta.description }),
      el('span', { class: 'g-play', text: '▶ Spill' }),
    ));
  });
  for (const s of COMING_SOON) {
    list.append(el('div', { class: 'game-card soon', 'aria-disabled': 'true' },
      el('span', { class: 'g-emoji', 'aria-hidden': 'true', text: s.emoji }),
      el('span', { class: 'g-name', text: s.name }),
      el('span', { class: 'g-play', text: 'Kommer snart' }),
    ));
  }
}

/* ---------- screen 3: sets ---------- */
async function loadCatalogue() {
  try {
    const res = await fetch(new URL('../sets/index.json', import.meta.url));
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (!data || !Array.isArray(data.sets)) throw new Error('bad catalogue');
    state.catalogue = data;
    state.catalogueError = false;
    offline.syncDownloaded(data.sets);
  } catch (_) {
    state.catalogueError = true;
  }
}

function renderSets() {
  if (!state.game) state.game = games[0];
  const p = profile();
  const game = state.game;
  $('sets-game').textContent = game ? `${game.meta.emoji} ${game.meta.name}` : '';
  const tabs = $('subject-tabs');
  const listEl = $('set-list');
  const emptyEl = $('sets-empty');
  tabs.replaceChildren();
  listEl.replaceChildren();
  emptyEl.hidden = true;

  if (!state.catalogue) {
    $('btn-dl-all').hidden = true;
    emptyEl.hidden = false;
    emptyEl.replaceChildren(
      el('p', { text: state.catalogueError
        ? '😕 Fant ikke oppgavene. Er du på nett?'
        : '⏳ Laster oppgaver …' }),
      state.catalogueError ? el('button', {
        class: 'btn btn-primary', type: 'button', text: '🔄 Prøv igjen',
        onclick: async () => { await loadCatalogue(); renderSets(); },
      }) : null,
    );
    return;
  }

  const cat = state.catalogue;
  const subjects = cat.subjects || {};
  $('chk-all-grades').checked = state.showAllGrades;

  const mkTab = (key, label) => el('button', {
    class: 'tab', type: 'button', text: label, 'aria-pressed': String(state.subject === key),
    onclick: () => { state.subject = key; renderSets(); },
  });
  tabs.append(mkTab('all', 'Alle'));
  for (const [key, s] of Object.entries(subjects)) tabs.append(mkTab(key, `${s.emoji} ${s.name}`));

  const subjectOrder = Object.keys(subjects);
  const visible = cat.sets
    .filter((s) => state.subject === 'all' || s.subject === state.subject)
    .filter((s) => state.showAllGrades || !p || !s.grades || s.grades.includes(p.grade))
    .sort((a, b) => (subjectOrder.indexOf(a.subject) - subjectOrder.indexOf(b.subject)) || a.title.localeCompare(b.title, 'nb'));

  const progress = p ? storage.getProgress(p.id) : {};
  const online = offline.isOnline();

  for (const entry of visible) {
    const subj = subjects[entry.subject] || { emoji: '📘', name: entry.subject };
    const prog = progress[gameKey(game, entry)];
    const stars = prog ? prog.stars || 0 : 0;
    const available = offline.isAvailable(entry);
    const saved = offline.isDownloaded(entry);
    const busy = state.downloading.has(entry.id);

    const starsEl = el('span', { class: 'set-stars', 'aria-label': `${stars} av 3 stjerner` },
      ...[1, 2, 3].map((n) => el('span', { class: n <= stars ? '' : 'off', 'aria-hidden': 'true', text: n <= stars ? '★' : '☆' })));

    let dlLabel = '⬇️ Last ned';
    if (busy) dlLabel = '⏳ Laster …';
    else if (saved) dlLabel = '✅ Lagret';

    listEl.append(el('article', {
      class: 'set-card' + (available ? '' : ' unavailable'),
      vars: { '--c': SUBJECT_COLORS[entry.subject] || '#a77bff' },
    },
      el('button', {
        class: 'set-main', type: 'button', disabled: !available,
        'aria-label': `Spill ${entry.title}`,
        onclick: () => startGame(game, entry),
      },
        el('span', { class: 'set-emoji', 'aria-hidden': 'true', text: subj.emoji }),
        el('span', { class: 'set-info' },
          el('span', { class: 'set-title', text: entry.title }),
          el('span', { class: 'set-meta', text: formatGrades(entry.grades) }),
          starsEl,
          prog && prog.best ? el('span', { class: 'set-best', text: `🏆 ${prog.best}` }) : null,
        ),
        el('span', { class: 'set-go', 'aria-hidden': 'true', text: available ? '▶' : '📡' }),
      ),
      el('button', {
        class: 'set-dl' + (saved ? ' saved' : ''), type: 'button',
        text: busy ? '⏳' : saved ? '✅' : '⬇️',
        title: saved ? 'Lagret' : 'Last ned',
        disabled: busy || (!saved && !online),
        'aria-label': saved ? `${entry.title} er lagret. Fjern fra frakoblet lagring` : `Last ned ${entry.title} for bruk uten nett`,
        onclick: () => toggleDownload(entry),
      }),
    ));
  }

  if (!visible.length) {
    emptyEl.hidden = false;
    emptyEl.textContent = state.showAllGrades || state.subject !== 'all'
      ? '🤷 Ingen oppgaver her ennå.'
      : `🤷 Ingen oppgaver for ${p ? p.grade + '. trinn' : 'dette trinnet'} ennå. Trykk «Alle trinn».`;
  }

  const dlAll = $('btn-dl-all');
  const pending = visible.filter((e) => !offline.isDownloaded(e));
  dlAll.hidden = !visible.length;
  dlAll.disabled = !pending.length || !online || state.downloading.size > 0;
  dlAll.textContent = pending.length ? '⬇️ Last ned alle' : '✅ Alt lastet ned';
  dlAll.onclick = async () => {
    for (const e of pending) state.downloading.add(e.id);
    renderSets();
    const r = await offline.downloadAll(pending);
    for (const e of pending) state.downloading.delete(e.id);
    if (state.screen === 'sets') renderSets();
    if (r.failed) await ask({ emoji: '😕', title: 'Noe gikk galt', text: `${r.failed} oppgave(r) kunne ikke lastes ned. Prøv igjen senere.`, actions: [{ label: 'OK', value: true, kind: 'primary' }] });
  };
}

async function toggleDownload(entry) {
  if (offline.isDownloaded(entry)) {
    await offline.removeSet(entry);
  } else {
    state.downloading.add(entry.id);
    renderSets();
    try {
      await offline.downloadSet(entry);
    } catch (_) {
      state.downloading.delete(entry.id);
      renderSets();
      await ask({ emoji: '😕', title: 'Kunne ikke laste ned', text: 'Sjekk at du er på nett, og prøv igjen.', actions: [{ label: 'OK', value: true, kind: 'primary' }] });
      return;
    }
    state.downloading.delete(entry.id);
  }
  if (state.screen === 'sets') renderSets();
}

/* ---------- screen 4: play ---------- */
async function loadSet(entry) {
  const res = await fetch(new URL('../sets/' + entry.file, import.meta.url));
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

async function startGame(game, entry) {
  if (state.play) return;
  const p = profile();
  if (!p) return go('profiles');
  state.last = { game, entry };

  let set;
  try {
    set = await loadSet(entry);
  } catch (_) {
    await ask({
      emoji: '📡', title: 'Ingen nett',
      text: 'Disse oppgavene er ikke lastet ned.',
      actions: [{ label: 'OK', value: true, kind: 'primary' }],
    });
    return;
  }

  let source, targetSource;
  try {
    source = createQuestionSource(set, { options: 4 });
    targetSource = createTargetSource(set); // null for item sets
  } catch (err) {
    console.error(err);
    await ask({ emoji: '😕', title: 'Noe gikk galt', text: 'Disse oppgavene kunne ikke åpnes.', actions: [{ label: 'OK', value: true, kind: 'primary' }] });
    return;
  }

  const run = { handle: null, entry, game, ended: false, paused: false };
  state.play = run;
  history.pushState({ s: 'play' }, '', '#spill');
  show('play');
  setPauseUi(false);

  const canvas = $('game-canvas');
  try {
    // Wait a frame so the stage has its real size before the game measures it.
    await new Promise((r) => requestAnimationFrame(r));
    run.handle = game.start(canvas, {
      source, targetSource, targetRound: TARGET_ROUND, sound, roundLength: ROUND_LENGTH,
      onEnd: (result) => onGameEnd(run, result),
    });
  } catch (err) {
    console.error(err);
    teardownPlay(run);
    go('sets', { replace: true });
    await ask({ emoji: '😕', title: 'Spillet startet ikke', text: 'Noe gikk galt. Prøv igjen.', actions: [{ label: 'OK', value: true, kind: 'primary' }] });
  }
}

function teardownPlay(run) {
  if (run.handle) { try { run.handle.stop(); } catch (_) { /* ignore */ } }
  run.handle = null;
  if (state.play === run) state.play = null;
}

function svgIcon(d) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '22');
  svg.setAttribute('height', '22');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'currentColor');
  svg.append(path);
  return svg;
}
const ICON_PAUSE = 'M6 4h4v16H6zM14 4h4v16h-4z';
const ICON_PLAY = 'M7 4l13 8-13 8z';
const ICON_CLOSE = 'M5.7 3.3L12 9.6l6.3-6.3 2.4 2.4L14.4 12l6.3 6.3-2.4 2.4L12 14.4l-6.3 6.3-2.4-2.4L9.6 12 3.3 5.7z';

function setPauseUi(paused) {
  const b = $('btn-pause');
  b.replaceChildren(svgIcon(paused ? ICON_PLAY : ICON_PAUSE));
  b.setAttribute('aria-label', paused ? 'Fortsett' : 'Pause');
}

function pauseRun(run) {
  if (!run.handle || run.paused) return;
  run.paused = true;
  try { run.handle.pause(); } catch (_) { /* ignore */ }
  setPauseUi(true);
}
function resumeRun(run) {
  if (!run.handle || !run.paused) return;
  run.paused = false;
  try { run.handle.resume(); } catch (_) { /* ignore */ }
  setPauseUi(false);
}

let quitAsking = false;
async function requestQuit() {
  const run = state.play;
  if (!run || quitAsking) return;
  quitAsking = true;
  const wasPaused = run.paused;
  pauseRun(run);
  const choice = await ask({
    emoji: '🤔', title: 'Avslutte spillet?', 
    actions: [{ label: '▶ Fortsett', value: 'stay', kind: 'primary' }, { label: '✕ Avslutt', value: 'quit', kind: 'danger' }],
    cancelValue: 'stay',
  });
  quitAsking = false;
  if (state.play !== run) return; // game ended while the dialog was open
  if (choice === 'quit') {
    teardownPlay(run);
    go('sets', { replace: true });
  } else if (!wasPaused) {
    resumeRun(run);
  }
}

/* ---------- screen 5: result ---------- */
function onGameEnd(run, result) {
  if (run.ended) return;
  run.ended = true;
  // Defer so the game's own end-of-round code can finish before we stop it.
  setTimeout(() => {
    if (state.play !== run) return;
    teardownPlay(run);
    showResult(run.game, run.entry, result || {});
  }, 0);
}

function showResult(game, entry, result) {
  const p = profile();
  const stars = computeStars(result);
  const score = Number(result.score) || 0;
  let rec = { newBest: false, firstPlay: true };
  if (p) rec = storage.recordResult(p.id, game.meta.id, entry.id, { score, stars });

  const completed = !!result.completed;
  $('h-result').textContent = stars === 3 ? 'Fantastisk! 🎉' : stars === 2 ? 'Bra jobbet! 👏' : stars === 1 ? 'Godt gjort! 👍' : completed ? 'Godt forsøk!' : 'Spillet er over';
  $('result-set').textContent = `${game.meta.name} · ${entry.title}`;
  const starBox = $('result-stars');
  starBox.setAttribute('aria-label', `${stars} av 3 stjerner`);
  starBox.replaceChildren(...[1, 2, 3].map((n) => el('span', {
    class: 'star' + (n <= stars ? ' on' : ''), 'aria-hidden': 'true', text: '★',
    vars: { '--d': (0.25 + (n - 1) * 0.55) + 's' },
  })));
  $('result-record').hidden = !(rec.newBest && !rec.firstPlay);
  $('res-score').textContent = String(score);
  $('res-correct').textContent = `${result.correct || 0} / ${result.questions || 0}`;
  $('res-first').textContent = String(result.firstTry || 0);

  history.replaceState({ s: 'result' }, '', '#resultat');
  show('result');
  $('btn-again').focus({ preventScroll: true });

  for (let n = 1; n <= stars; n++) setTimeout(() => { if (state.screen === 'result') sound.play('good'); }, (0.25 + (n - 1) * 0.55) * 1000 + 250);
  if (rec.newBest && !rec.firstPlay) setTimeout(() => { if (state.screen === 'result') sound.play('levelup'); }, 1800);
  if (!stars) setTimeout(() => { if (state.screen === 'result') sound.play('gameover'); }, 300);
}

/* ---------- wiring ---------- */
function wire() {
  $('btn-home').addEventListener('click', () => go('arcade'));
  $('btn-player').addEventListener('click', () => go('profiles'));
  $('btn-mute').addEventListener('click', () => { sound.setMuted(!sound.isMuted()); updateTopbar(); });
  $('btn-quit').addEventListener('click', requestQuit);
  $('btn-pause').addEventListener('click', () => {
    const run = state.play;
    if (!run) return;
    if (run.paused) resumeRun(run); else pauseRun(run);
  });
  $('chk-all-grades').addEventListener('change', (e) => { state.showAllGrades = e.target.checked; renderSets(); });
  $('btn-again').addEventListener('click', () => state.last && startGame(state.last.game, state.last.entry));
  $('btn-other').addEventListener('click', () => go('sets'));
  $('btn-arcade').addEventListener('click', () => go('arcade'));

  // UI click sound for every normal button (not inside the play screen, games do their own sfx).
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('button');
    if (b && !b.disabled && !b.closest('#screen-play') && b.id !== 'btn-mute') sound.play('click');
  });

  // Pause when the tab/app goes to the background.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.play) pauseRun(state.play);
  });

  offline.onStatusChange((online) => {
    $('offline-banner').hidden = online;
    if (state.screen === 'sets') renderSets();
  });
  $('offline-banner').hidden = offline.isOnline();
  wireProfileDialog();
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(new URL('../sw.js', import.meta.url)).catch((err) => console.warn('SW registration failed', err));
  });
}

async function init() {
  wire();
  $('btn-quit').replaceChildren(svgIcon(ICON_CLOSE));
  setPauseUi(false);
  registerServiceWorker();
  const initial = location.hash.slice(1);
  const profiles = storage.getProfiles();
  let name = RELOADABLE.includes(initial) ? initial : (profile() ? 'arcade' : 'profiles');
  if (name !== 'profiles' && !profile()) name = 'profiles';
  go(name, { replace: true });
  if (!profiles.length) openProfileDialog(null);
  await loadCatalogue();
  if (state.screen === 'sets') renderSets();
}

init();
