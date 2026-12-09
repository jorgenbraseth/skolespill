// Skolespill – app shell: screens, routing and wiring (docs/PLAN-v2-tech.md section 6).
// Screens: loading, profiles, map (home), play, result, settings (behind an adult lock).
import { games, chooseGame, PICKABLE } from './games/index.js';
import * as storage from './storage.js';
import { createSound } from './sound.js';
import { loadContent } from './content/loader.js';
import { createMission } from './engine/mission.js';
import {
  applyMissionResult, newlyEarnedChests, claimChest, suggestDaily, todayDone, weekDays, setSettings, stationStatus,
} from './engine/progress.js';
import { createMapView } from './map/mapView.js';

const MAX_PROFILES = 8;
const AVATARS = ['🦊', '🐼', '🐸', '🦁', '🐙', '🦄', '🐲', '🤖', '🐧', '🦖', '🐱', '🐵'];
const CARD_COLORS = ['#35e0ff', '#ff4fb8', '#ffd23f', '#7cff6b', '#a77bff', '#ff8a3d'];
const LEVEL_NAMES = { 1: 'Utforsk', 2: 'Øv', 3: 'Mester' };
const HASHES = { profiles: '#spillere', map: '#kart', play: '#spill', result: '#resultat', settings: '#innstillinger' };
const LOCK_HOLD_MS = 2000;
const LOCK_QUESTION = { q: '12 · 13', a: '156' };
const TEST_MODE = new URLSearchParams(location.search).get('test') === '1';

const $ = (id) => document.getElementById(id);
const sound = createSound();

const S = {
  screen: null,
  content: null,
  profile: null,       // current storage profile
  learner: null,       // learner state of the current profile
  map: null,           // map view (created on first visit of the map screen)
  mapProfile: null,    // profile id the map camera was last focused for
  play: null,          // { mission, gameId, kind, handle, ended, paused }
  nextAction: null,    // what the "Neste oppdrag" button starts
  editingProfile: false,
  pickedAvatar: AVATARS[0],
  pickedGrade: 3,
  unlocked: false,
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

const now = () => Date.now();
const subjectOf = (sid) => {
  const st = S.content.stations.get(sid);
  const region = st && S.content.regions.find((r) => r.id === st.regionId);
  return (region && S.content.index.subjects[region.subject]) || { gemEmoji: '💎', gem: 'edelsten' };
};

function saveLearner(state) {
  S.learner = state;
  if (S.profile) storage.saveState(S.profile.id, state);
}

/* ---------- dialogs ---------- */
function showDialog(dlg) {
  if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
}
function closeDialog(dlg) {
  if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
}

/** In-page message/confirm dialog. Resolves with the chosen action value (cancelValue on Escape). */
function ask({ emoji = '', title, text = '', actions, cancelValue = null }) {
  const dlg = $('dlg-message');
  return new Promise((resolve) => {
    $('dlg-msg-emoji').textContent = emoji;
    $('dlg-msg-title').textContent = title;
    $('dlg-msg-text').textContent = text;
    $('dlg-msg-text').hidden = !text;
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
    for (const a of actions) {
      box.append(el('button', {
        type: 'button',
        class: 'btn' + (a.kind === 'primary' ? ' btn-primary' : a.kind === 'danger' ? ' btn-danger' : ''),
        text: a.label,
        onclick: () => finish(a.value),
      }));
    }
    showDialog(dlg);
    const first = box.querySelector('.btn-primary') || box.querySelector('button');
    if (first) first.focus();
  });
}
const okOnly = [{ label: 'OK', value: true, kind: 'primary' }];

/* ---------- routing ---------- */
function go(name, { replace = false } = {}) {
  const url = HASHES[name] || '#';
  if (replace) history.replaceState({ s: name }, '', url);
  else if (location.hash !== url) history.pushState({ s: name }, '', url);
  show(name);
}

const SCREEN_IDS = ['loading', 'profiles', 'map', 'result', 'settings', 'play'];

function show(name) {
  S.screen = name;
  for (const s of SCREEN_IDS) $('screen-' + s).hidden = s !== name;
  document.body.classList.toggle('playing', name === 'play');
  document.body.dataset.screen = name;
  if (name === 'profiles') renderProfiles();
  if (name === 'map') enterMap();
  if (name === 'settings') renderSettings();
  if (name !== 'play') window.scrollTo(0, 0);
  updateMuteButtons();
}

function nameFromHash() {
  const h = location.hash;
  return Object.keys(HASHES).find((k) => HASHES[k] === h) || null;
}

window.addEventListener('popstate', () => {
  if (S.play) {
    // Back button during play: ask before leaving.
    history.pushState({ s: 'play' }, '', HASHES.play);
    requestQuit();
    return;
  }
  if (!S.content) return;
  const name = nameFromHash();
  if (name === 'profiles') return show('profiles');
  if (name === 'map' && S.profile) return show('map');
  go(S.profile ? 'map' : 'profiles', { replace: true });
});

function updateMuteButtons() {
  const muted = sound.isMuted();
  for (const id of ['btn-mute', 'btn-mute-home']) {
    const b = $(id);
    b.textContent = muted ? '🔇' : '🔊';
    b.setAttribute('aria-pressed', String(muted));
    b.setAttribute('aria-label', muted ? 'Slå på lyd' : 'Slå av lyd');
  }
}

/* ---------- profiles ---------- */
function renderProfiles() {
  const list = $('profile-list');
  const profiles = storage.getProfiles();
  list.replaceChildren();
  profiles.forEach((p, i) => {
    list.append(el('div', { class: 'profile-card' },
      el('button', {
        class: 'profile-main', type: 'button', vars: { '--c': CARD_COLORS[i % CARD_COLORS.length] },
        'data-profile': p.id, onclick: () => selectProfile(p),
      },
        el('span', { class: 'profile-avatar', 'aria-hidden': 'true', text: p.avatar }),
        el('span', { class: 'profile-name', text: p.name }),
        el('span', { class: 'profile-grade', text: `${p.grade}. trinn` }),
      ),
    ));
  });
  if (profiles.length < MAX_PROFILES) {
    list.append(el('div', { class: 'profile-card profile-add' },
      el('button', { id: 'btn-new-profile', class: 'profile-main', type: 'button', onclick: () => openProfileDialog(null) },
        el('span', { class: 'profile-avatar', 'aria-hidden': 'true', text: '+' }),
        el('span', { class: 'profile-name', text: 'Ny spiller' }),
      ),
    ));
  }
}

function selectProfile(p) {
  storage.setCurrentProfile(p.id);
  S.profile = storage.getProfile(p.id);
  S.learner = storage.loadState(p.id);
  S.unlocked = false;
  go('map');
}

function openProfileDialog(p) {
  S.editingProfile = !!p;
  S.pickedAvatar = p ? p.avatar : AVATARS[storage.getProfiles().length % AVATARS.length];
  S.pickedGrade = p ? p.grade : 3;
  $('dlg-profile-title').textContent = p ? 'Endre spiller' : 'Ny spiller';
  $('in-name').value = p ? p.name : '';
  $('profile-error').hidden = true;
  renderPicks();
  showDialog($('dlg-profile'));
  $('in-name').focus();
}

function renderPicks() {
  $('avatar-grid').replaceChildren(...AVATARS.map((a) => el('button', {
    type: 'button', class: 'pick', text: a, 'aria-label': `Figur ${a}`, 'aria-pressed': String(a === S.pickedAvatar),
    onclick: () => { S.pickedAvatar = a; renderPicks(); },
  })));
  $('grade-grid').replaceChildren(...[1, 2, 3, 4, 5, 6, 7].map((g) => el('button', {
    type: 'button', class: 'pick', text: String(g), 'aria-label': `${g}. trinn`, 'aria-pressed': String(g === S.pickedGrade),
    onclick: () => { S.pickedGrade = g; renderPicks(); },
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
    if (S.editingProfile && S.profile) {
      S.profile = storage.saveProfile({ ...S.profile, name, avatar: S.pickedAvatar, grade: S.pickedGrade });
      closeDialog(dlg);
      if (S.screen === 'settings') renderSettings();
      if (S.map) S.map.refresh();
      return;
    }
    const first = storage.getProfiles().length === 0;
    const saved = storage.saveProfile({ name, avatar: S.pickedAvatar, grade: S.pickedGrade });
    if (first) storage.requestPersist();
    closeDialog(dlg);
    selectProfile(saved);
  });
}

/* ---------- map screen (home) ---------- */
function startRegionId() {
  const g = S.profile ? S.profile.grade : 1;
  const regs = S.content.regions;
  return (regs.find((r) => r.grade >= g) || regs[regs.length - 1]).id;
}

function enterMap() {
  updateTop();
  if (!S.map) {
    S.map = createMapView($('map-host'), {
      content: S.content,
      getState: () => S.learner,
      getProfile: () => S.profile,
      onStartMission: (opts) => startMission(opts),
      onOpenChest: (chest) => openChest(chest),
    });
    S.mapProfile = S.profile && S.profile.id;
    if (!S.learner.playerAt) S.map.focus(startRegionId(), false);
  } else {
    S.map.refresh();
    if (S.mapProfile !== (S.profile && S.profile.id)) {
      S.mapProfile = S.profile && S.profile.id;
      S.map.focus(S.learner.playerAt || startRegionId(), false);
    }
  }
  maybeShowPwaHint();
}

function dots(container, done, total) {
  container.replaceChildren(...Array.from({ length: total }, (_, i) => el('span', { class: 'dot' + (i < done ? ' on' : ''), 'aria-hidden': 'true' })));
  container.dataset.done = String(done);
  container.dataset.total = String(total);
}

function updateTop() {
  const p = S.profile;
  if (!p || !S.learner) return;
  $('player-avatar').textContent = p.avatar;
  $('player-name').textContent = p.name;
  $('btn-player').setAttribute('aria-label', `Bytt spiller (nå: ${p.name})`);
  const total = S.learner.settings.daily;
  const done = Math.min(total, todayDone(S.learner, now()));
  dots($('daily-dots'), done, total);
  $('daily-lights').setAttribute('aria-label', `Dagens oppdrag: ${done} av ${total}`);
  const days = weekDays(S.learner, now());
  const week = $('week-days');
  week.dataset.days = String(days);
  week.replaceChildren(`🗓️ ${days} ${days === 1 ? 'dag' : 'dager'}`, el('span', { class: 'long', text: '\u00a0denne uka' }));
  renderChips();
}

function chipLabel(s) {
  if (s.kind === 'refresh') return { emoji: '🌀', text: 'Repetisjon', gems: '' };
  const st = S.content.stations.get(s.sid);
  return { emoji: st.emoji, text: st.title, gems: '💎'.repeat(s.level) };
}

function renderChips() {
  const box = $('daily-chips');
  box.replaceChildren();
  const total = S.learner.settings.daily;
  if (todayDone(S.learner, now()) >= total) box.append(el('span', { class: 'chip chip-done', text: '✅ Dagens mål nådd!' }));
  let list = [];
  try { list = suggestDaily(S.learner, S.content, S.profile.grade, now()); } catch (e) { console.warn('suggestDaily failed', e); }
  for (const s of list) {
    const l = chipLabel(s);
    box.append(el('button', {
      type: 'button', class: 'chip chip-go' + (s.kind === 'refresh' ? ' chip-refresh' : ''),
      'data-sid': s.sid, 'data-level': String(s.level),
      onclick: () => startMission({ sid: s.sid, level: s.level, kind: s.kind, gameId: null, replay: false }),
    }, el('span', { class: 'chip-emoji', 'aria-hidden': 'true', text: l.emoji }),
    el('span', { class: 'chip-text', text: l.text }),
    l.gems ? el('span', { class: 'chip-gems', 'aria-hidden': 'true', text: l.gems }) : null));
  }
}

function isIosSafariBrowser() {
  const ua = navigator.userAgent || '';
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  return ios && !standalone;
}

function maybeShowPwaHint() {
  const force = TEST_MODE && new URLSearchParams(location.search).get('pwahint') === '1';
  $('pwa-hint').hidden = !((isIosSafariBrowser() || force) && !storage.isPwaHintDismissed());
}

async function openChest(chest) {
  if (!chest || !S.learner) return;
  saveLearner(claimChest(S.learner, chest.id, now()));
  sound.play('levelup');
  await ask({
    emoji: chest.reward || '🎁', title: `Du fant ${chest.name ? 'en ' + chest.name : 'en skatt'}!`,
    text: 'Den er din nå 🎉', actions: [{ label: 'Hurra! 🎉', value: true, kind: 'primary' }], cancelValue: true,
  });
  if (S.map) S.map.refresh();
}

/* ---------- missions: start / play ---------- */
async function startMission({ sid, level, kind = 'gem', gameId = null, replay = false }) {
  if (S.play || !S.profile) return;
  const mkind = replay ? 'record' : kind;
  const st = S.content.stations.get(sid);
  if (!st) return;
  if (level === 2 && gameId && PICKABLE.includes(gameId)) {
    saveLearner(setSettings(S.learner, { game: gameId }, now()));
  }
  const pick = PICKABLE.includes(gameId) ? gameId : S.learner.settings.game;
  let mission, id;
  try {
    mission = createMission({ content: S.content, state: S.learner, sid, level, kind: mkind, now: now() });
    id = chooseGame({ content: S.content, state: S.learner, mission, pick, now: now() });
  } catch (err) {
    console.error(err);
    await ask({ emoji: '😕', title: 'Noe gikk galt', text: 'Oppdraget kunne ikke starte.', actions: okOnly });
    return;
  }
  if (S.map) S.map.closeSheet();
  const run = { mission, gameId: id, kind: mkind, sid, level, handle: null, ended: false, paused: false };
  S.play = run;
  history.pushState({ s: 'play' }, '', HASHES.play);
  show('play');
  setPauseUi(false);
  try {
    // Wait for layout so the stage has its real size before the game measures it.
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    if (S.play !== run) return;
    run.handle = games[id].start($('game-canvas'), {
      mission, sound, mode: mkind === 'record' ? 'record' : 'mission',
      onEnd: (result) => onGameEnd(run, result),
    });
  } catch (err) {
    console.error(err);
    teardownPlay(run);
    go('map', { replace: true });
    await ask({ emoji: '😕', title: 'Spillet startet ikke', text: 'Noe gikk galt. Prøv igjen.', actions: okOnly });
  }
}

function teardownPlay(run) {
  if (run.handle) { try { run.handle.stop(); } catch (_) { /* ignore */ } }
  run.handle = null;
  if (S.play === run) S.play = null;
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
  const run = S.play;
  if (!run || quitAsking) return;
  quitAsking = true;
  const wasPaused = run.paused;
  pauseRun(run);
  const choice = await ask({
    emoji: '🤔', title: 'Vil du avslutte?', text: 'Fremgangen din blir lagret.',
    actions: [{ label: '▶ Fortsett', value: 'stay', kind: 'primary' }, { label: '✕ Avslutt', value: 'quit', kind: 'danger' }],
    cancelValue: 'stay',
  });
  quitAsking = false;
  if (S.play !== run) return; // the game ended while the dialog was open
  if (choice === 'quit') quitMidway(run);
  else if (!wasPaused) resumeRun(run);
}

/** Quit during play: keep what was learned (facts + partial progress), no result screen. */
function quitMidway(run) {
  teardownPlay(run);
  run.ended = true;
  const m = run.mission;
  if (m.progress().asked > 0) {
    const { state } = applyMissionResult(S.learner, m, { completed: m.isDone(), capped: m.isCapped(), score: 0, gameId: run.gameId }, now());
    saveLearner(state);
  }
  go('map', { replace: true });
}

function onGameEnd(run, result) {
  if (run.ended) return;
  run.ended = true;
  // Defer so the game's own end-of-round code can finish before we stop it.
  setTimeout(() => {
    if (S.play !== run) return;
    teardownPlay(run);
    finishMission(run, result || {});
  }, 0);
}

/* ---------- result ---------- */
function finishMission(run, result) {
  const m = run.mission;
  const before = S.learner;
  const { state: after, gemEarned, newBest } = applyMissionResult(before, m, { ...result, gameId: run.gameId }, now());
  saveLearner(after);
  const completed = result.completed != null ? !!result.completed : m.isDone();
  const capped = result.capped != null ? !!result.capped : m.isCapped();
  const total = after.settings.daily;
  const doneBefore = todayDone(before, now());
  const doneAfter = todayDone(after, now());
  const goalReached = m.kind !== 'record' && doneBefore < total && doneAfter >= total;
  const chests = newlyEarnedChests(S.content, before, after);
  renderResult({ run, m, result, completed, capped, gemEarned, newBest, goalReached, chests, after });
}

function renderResult({ run, m, result, completed, capped, gemEarned, newBest, goalReached, chests, after }) {
  const st = S.content.stations.get(m.sid);
  const subj = subjectOf(m.sid);
  const record = m.kind === 'record';
  const refresh = m.kind === 'refresh';
  const prog = m.progress();

  let title, msg = '';
  if (gemEarned) { title = 'Oppdrag klart! 💎'; msg = `Du fikk en ny ${subj.gem || 'edelsten'}! ${subj.gemEmoji}`; }
  else if (record) { title = newBest ? 'Ny rekord! 🏆' : 'Godt spilt! 👏'; }
  else if (capped && !completed) { title = 'Bra jobba!'; msg = 'Vi tar resten neste gang 💪'; }
  else if (refresh) { title = 'Repetisjon klar! 🌀'; msg = 'Nå husker du enda mer.'; }
  else { title = 'Oppdrag klart! ✅'; }
  $('h-result').textContent = title;
  $('result-sub').textContent = refresh ? 'Repetisjon' : `${st.emoji} ${st.title} · ${LEVEL_NAMES[m.level]}`;

  // gems row: the 3 slots of this station (the new one flies in)
  const row = $('result-gems');
  row.replaceChildren();
  if (refresh) {
    row.append(el('span', { class: 'gem big on', text: '🌀' }));
    row.setAttribute('aria-label', 'Repetisjon');
  } else if (record) {
    row.append(el('span', { class: 'gem big on', text: '🏆' }));
    row.setAttribute('aria-label', 'Rekord');
  } else {
    const g = (after.stations[m.sid] && after.stations[m.sid].g) || [false, false, false];
    for (let i = 0; i < 3; i++) {
      const isNew = gemEarned && i === m.level - 1;
      row.append(el('span', {
        class: 'gem' + (g[i] ? ' on' : '') + (isNew ? ' new' : ''), 'aria-hidden': 'true',
        text: subj.gemEmoji, vars: { '--d': '0.15s' },
      }));
    }
    row.setAttribute('aria-label', `${g.filter(Boolean).length} av 3 ${subj.gem || 'edelstener'}`);
  }

  const msgEl = $('result-msg');
  msgEl.textContent = msg;
  msgEl.hidden = !msg;
  const bar = $('result-bar');
  bar.hidden = !(capped && !completed && !record);
  if (!bar.hidden) {
    bar.querySelector('div').style.width = Math.round(100 * Math.min(1, prog.correct / prog.goal)) + '%';
    bar.setAttribute('aria-label', `${prog.correct} av ${prog.goal}`);
    bar.dataset.label = `${prog.correct}/${prog.goal} 💎`;
  }
  $('res-correct').textContent = String(result.correct != null ? result.correct : prog.correct);
  $('res-score').textContent = String(Math.round(Number(result.score) || 0));
  $('result-stats').hidden = !(record || Number(result.score) > 0);
  $('result-record').hidden = !(record && newBest);

  const total = after.settings.daily;
  dots($('result-dots'), Math.min(total, todayDone(after, now())), total);
  $('result-daily').hidden = record;
  $('result-goal').hidden = !goalReached;

  // chests earned by this mission
  const cbox = $('result-chests');
  cbox.replaceChildren();
  for (const c of chests) {
    const card = el('div', { class: 'chest-card' });
    const open = el('button', {
      type: 'button', class: 'btn btn-gold', 'data-chest': c.id, text: '🎁 Åpne kisten!',
      onclick: () => {
        saveLearner(claimChest(S.learner, c.id, now()));
        sound.play('levelup');
        card.replaceChildren(
          el('span', { class: 'chest-reward', 'aria-hidden': 'true', text: c.reward || '🎁' }),
          el('span', { class: 'chest-name', text: `Du fant ${c.name ? 'en ' + c.name : 'en skatt'}!` }),
        );
        card.classList.add('opened');
      },
    });
    card.append(el('span', { class: 'chest-icon', 'aria-hidden': 'true', text: '🎁' }), el('span', { class: 'chest-title', text: 'Ny skattekiste!' }), open);
    cbox.append(card);
  }

  // what "next" does
  let next = null;
  if (record) next = { sid: m.sid, level: m.level, kind: 'gem', replay: true, label: '▶ Spill igjen' };
  else {
    let sug = [];
    try { sug = suggestDaily(after, S.content, S.profile.grade, now()); } catch (e) { /* ignore */ }
    const s = sug.find((x) => !(x.sid === m.sid && x.level === m.level && x.kind === m.kind)) || sug[0];
    if (s) next = { sid: s.sid, level: s.level, kind: s.kind, replay: false, label: '▶ Neste oppdrag' };
  }
  S.nextAction = next;
  const nb = $('btn-next');
  nb.hidden = !next;
  if (next) nb.textContent = next.label;

  history.replaceState({ s: 'result' }, '', HASHES.result);
  show('result');
  document.body.classList.toggle('goal-reached', goalReached);
  (next ? nb : $('btn-map')).focus({ preventScroll: true });

  const playIf = (n, ms) => setTimeout(() => { if (S.screen === 'result') sound.play(n); }, ms);
  if (gemEarned) playIf('win', 350);
  else if (capped && !completed) playIf('good', 300);
  else if (!record) playIf('good', 300);
  if (newBest) playIf('levelup', 900);
  if (goalReached) playIf('levelup', 1500);
}

/* ---------- settings (behind adult lock) ---------- */
function resetLockUi() {
  $('lock-step1').hidden = false;
  $('lock-step2').hidden = true;
  $('lock-in').value = '';
  $('lock-err').hidden = true;
  $('btn-lock-hold').classList.remove('holding');
}

function openLock() {
  resetLockUi();
  $('lock-q').textContent = LOCK_QUESTION.q;
  showDialog($('dlg-lock'));
}

function wireLock() {
  const dlg = $('dlg-lock');
  const holdBtn = $('btn-lock-hold');
  let timer = 0;
  const startHold = () => {
    if (timer) return;
    holdBtn.classList.add('holding');
    timer = setTimeout(() => {
      timer = 0;
      holdBtn.classList.remove('holding');
      $('lock-step1').hidden = true;
      $('lock-step2').hidden = false;
      $('lock-in').focus();
    }, LOCK_HOLD_MS);
  };
  const stopHold = () => {
    if (timer) { clearTimeout(timer); timer = 0; }
    holdBtn.classList.remove('holding');
  };
  holdBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); startHold(); });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) holdBtn.addEventListener(ev, stopHold);
  holdBtn.addEventListener('contextmenu', (e) => e.preventDefault());
  holdBtn.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); startHold(); } });
  holdBtn.addEventListener('keyup', stopHold);
  holdBtn.addEventListener('blur', stopHold);
  dlg.addEventListener('close', stopHold);
  $('btn-lock-cancel').addEventListener('click', () => { stopHold(); closeDialog(dlg); });
  $('lock-step2').addEventListener('submit', (e) => {
    e.preventDefault();
    if ($('lock-in').value.trim() === LOCK_QUESTION.a) {
      closeDialog(dlg);
      go('settings');
    } else {
      $('lock-err').hidden = false;
      $('lock-in').select();
    }
  });
}

function pickRow(container, values, current, onPick) {
  container.replaceChildren(...values.map((v) => el('button', {
    type: 'button', class: 'pick', text: String(v), 'aria-pressed': String(v === current), 'data-value': String(v),
    onclick: () => onPick(v),
  })));
}

function setMsg(text) { $('set-msg').textContent = text || ''; }

function renderSettings() {
  if (!S.profile) return go('profiles', { replace: true });
  setMsg('');
  pickRow($('set-daily'), [1, 2, 3, 4, 5], S.learner.settings.daily, (n) => {
    saveLearner(setSettings(S.learner, { daily: n }, now()));
    renderSettings();
  });
  pickRow($('set-grade'), [1, 2, 3, 4, 5, 6, 7], S.profile.grade, (g) => {
    S.profile = storage.saveProfile({ ...S.profile, grade: g });
    renderSettings();
  });
  const hard = [];
  for (const [id, r] of Object.entries(S.learner.facts)) {
    if (r && r.s > 0 && r.b <= 1 && S.content.facts.has(id)) hard.push([id, r]);
  }
  hard.sort((a, b) => (b[1].w - a[1].w) || (a[0] < b[0] ? -1 : 1));
  const list = $('set-hard');
  list.replaceChildren();
  if (!hard.length) list.append(el('li', { class: 'empty', text: 'Ingen akkurat nå 🎉' }));
  for (const [id, r] of hard.slice(0, 30)) {
    let text = id;
    try { const it = S.content.facts.get(id).fact.make(); text = it.long ? it.q : it.q.includes('?') ? it.q.replace('?', it.a) : `${it.q} = ${it.a}`; } catch (_) { /* keep id */ }
    list.append(el('li', {}, el('span', { class: 'hard-q', text }), el('span', { class: 'hard-n', text: `${r.w} feil` })));
  }
}

function exportCurrent() {
  try {
    const json = storage.exportProfile(S.profile.id);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const slug = S.profile.name.toLowerCase().replace(/[^a-z0-9æøå]+/g, '-').replace(/^-|-$/g, '') || 'spiller';
    const a = el('a', { href: url, download: `skolespill-${slug}.json` });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    setMsg('✅ Filen er lagret.');
  } catch (err) {
    console.error(err);
    setMsg('😕 Kunne ikke lagre filen.');
  }
}

async function importFile(file) {
  if (!file) return;
  let text;
  try { text = await file.text(); } catch (_) { text = ''; }
  try {
    const pid = storage.importProfile(text);
    const p = storage.getProfile(pid);
    if (S.profile && S.profile.id === pid) { S.profile = p; S.learner = storage.loadState(pid); }
    if (S.screen === 'profiles') renderProfiles();
    if (S.screen === 'settings') renderSettings();
    if (S.map) S.map.refresh();
    await ask({ emoji: '✅', title: 'Ferdig!', text: `Hentet inn ${p ? p.name : 'spilleren'}.`, actions: okOnly });
    if (S.screen === 'settings') setMsg(`✅ Hentet inn ${p ? p.name : 'spilleren'}.`);
  } catch (err) {
    await ask({ emoji: '😕', title: 'Kunne ikke hente inn', text: err && err.message === 'Ugyldig fil' ? 'Ugyldig fil.' : 'Noe gikk galt.', actions: okOnly });
  }
}

async function deleteCurrent() {
  const p = S.profile;
  const choice = await ask({
    emoji: '🗑️', title: `Slette ${p.name}?`, text: 'Alt som er lagret for denne spilleren forsvinner.',
    actions: [{ label: 'Avbryt', value: 'no', kind: 'primary' }, { label: 'Slett', value: 'yes', kind: 'danger' }], cancelValue: 'no',
  });
  if (choice !== 'yes') return;
  storage.deleteProfile(p.id);
  S.profile = null;
  S.learner = null;
  S.mapProfile = null;
  go('profiles', { replace: true });
}

/* ---------- wiring ---------- */
function wire() {
  $('btn-player').addEventListener('click', () => go('profiles'));
  for (const id of ['btn-mute', 'btn-mute-home']) {
    $(id).addEventListener('click', () => { sound.setMuted(!sound.isMuted()); updateMuteButtons(); });
  }
  $('btn-settings').addEventListener('click', openLock);
  $('btn-settings-back').addEventListener('click', () => go('map'));
  $('btn-quit').addEventListener('click', requestQuit);
  $('btn-pause').addEventListener('click', () => {
    const run = S.play;
    if (!run) return;
    if (run.paused) resumeRun(run); else pauseRun(run);
  });
  $('btn-map').addEventListener('click', () => go('map', { replace: true }));
  $('btn-next').addEventListener('click', () => { if (S.nextAction) startMission(S.nextAction); });
  $('btn-pwa-close').addEventListener('click', () => { storage.dismissPwaHint(); $('pwa-hint').hidden = true; });
  $('btn-edit-profile').addEventListener('click', () => openProfileDialog(S.profile));
  $('btn-export').addEventListener('click', exportCurrent);
  const file = $('file-import');
  const pickFile = () => { file.value = ''; file.click(); };
  $('btn-import').addEventListener('click', pickFile);
  $('btn-import-home').addEventListener('click', pickFile);
  file.addEventListener('change', () => importFile(file.files && file.files[0]));
  $('btn-delete-profile').addEventListener('click', deleteCurrent);
  $('btn-retry').addEventListener('click', () => location.reload());

  // UI click sound for normal buttons (games and the map do their own sfx).
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('button');
    if (b && !b.disabled && !b.closest('#screen-play') && !b.closest('.sm-root') && !b.id.startsWith('btn-mute')) sound.play('click');
  });

  // Pause when the tab/app goes to the background.
  document.addEventListener('visibilitychange', () => { if (document.hidden && S.play) pauseRun(S.play); });

  wireProfileDialog();
  wireLock();
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(new URL('../sw.js', import.meta.url)).catch((err) => console.warn('SW registration failed', err));
  });
}

function installTestHook() {
  window.__skolespill = {
    get mission() { return S.play ? S.play.mission : null; },
    get gameId() { return S.play ? S.play.gameId : null; },
    get screen() { return S.screen; },
    get state() { return S.learner; },
    get profile() { return S.profile; },
    get map() { return S.map; },
    get content() { return S.content; },
    answerCurrent(correct) { if (S.play && S.play.handle && S.play.handle.debugAnswer) S.play.handle.debugAnswer(!!correct); },
  };
}

async function init() {
  if (TEST_MODE) installTestHook();
  wire();
  $('btn-quit').replaceChildren(svgIcon(ICON_CLOSE));
  setPauseUi(false);
  updateMuteButtons();
  registerServiceWorker();
  show('loading');
  try {
    S.content = await loadContent();
  } catch (err) {
    console.error(err);
    $('loading-text').textContent = '😕 Fant ikke eventyret. Er du på nett?';
    $('btn-retry').hidden = false;
    return;
  }
  const cur = storage.getCurrentProfile();
  if (cur) {
    S.profile = cur;
    S.learner = storage.loadState(cur.id);
    go('map', { replace: true });
  } else {
    go('profiles', { replace: true });
    if (!storage.getProfiles().length) openProfileDialog(null);
  }
}

init();
