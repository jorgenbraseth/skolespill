// Validates content/index.json and every region file against PLAN-v2-tech.md section 1.2,
// and checks that buildContent / loadContent produce a consistent registry.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildContent, loadContent } from '../js/content/loader.js';

const ROOT = new URL('../content/', import.meta.url);
const readJson = (rel) => JSON.parse(fs.readFileSync(new URL(rel, ROOT), 'utf8'));
const index = readJson('index.json');
const regionJsons = index.regions.map((r) => readJson(r.file));
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

test('index.json is well formed', () => {
  assert.equal(index.version, 2);
  assert.ok(index.subjects.matte);
  for (const s of Object.values(index.subjects)) for (const k of ['name', 'emoji', 'gem', 'gemEmoji', 'color']) assert.ok(s[k], `subject.${k}`);
  assert.ok(index.regions.length >= 3);
  const ids = new Set();
  let lastGrade = {};
  for (const r of index.regions) {
    assert.ok(!ids.has(r.id)); ids.add(r.id);
    assert.ok(index.subjects[r.subject], `unknown subject ${r.subject}`);
    assert.ok(Number.isInteger(r.grade) && r.grade >= 1 && r.grade <= 10);
    assert.ok(fs.existsSync(new URL(r.file, ROOT)), `missing file ${r.file}`);
    assert.ok((lastGrade[r.subject] || 0) < r.grade, 'regions must be ordered by grade within a subject');
    lastGrade[r.subject] = r.grade;
  }
});

const allIds = new Map();
const claim = (id, what) => {
  assert.ok(!allIds.has(id), `duplicate id ${id} (${what} vs ${allIds.get(id)})`);
  allIds.set(id, what);
};

index.regions.forEach((entry, ri) => {
  const region = regionJsons[ri];
  test(`region ${entry.id}: structure (section 1.2)`, () => {
    assert.equal(region.id, entry.id);
    assert.equal(region.subject, entry.subject);
    assert.equal(region.grade, entry.grade);
    assert.ok(region.title && typeof region.title === 'string');
    assert.ok(region.landscape && typeof region.landscape === 'string');
    assert.ok(Array.isArray(region.aims) && region.aims.length >= 1);
    for (const a of region.aims) assert.ok(typeof a === 'string' && a.length > 5);

    // Both formats: old = `branches` + `gate`; new (map v3) = `legs` (each non-last leg has a gate, the last has none).
    const legs = region.legs
      ? region.legs
      : [{ id: `${region.id}-e1`, branches: region.branches, gate: region.gate }];
    const isLegs = !!region.legs;
    if (isLegs) {
      assert.equal(region.branches, undefined, 'new format: no top-level branches');
      assert.ok(legs.length >= 2 && legs.length <= 4, `legs: ${legs.length}`);
    } else {
      assert.ok(region.branches.length >= 3 && region.branches.length <= 6, `branches: ${region.branches.length}`);
    }
    const allBranches = legs.flatMap((l) => l.branches);
    const stationIds = new Set(), skillIds = new Set();
    const legOfStation = new Map();
    let count = 0;
    const legCounts = [];
    legs.forEach((leg, li) => {
      if (isLegs) {
        assert.ok(KEBAB.test(leg.id) && leg.id.startsWith(region.id + '-'), `leg id ${leg.id}`);
        claim(leg.id, 'leg');
        assert.ok(leg.title && typeof leg.title === 'string', `leg ${leg.id} title`);
        assert.ok(Array.isArray(leg.branches) && leg.branches.length >= 1 && leg.branches.length <= 6, `leg ${leg.id} branches`);
      }
      let legStations = 0;
      for (const b of leg.branches) {
        assert.ok(KEBAB.test(b.id) && b.id.startsWith(region.id + '-'), `branch id ${b.id}`);
        claim(b.id, 'branch');
        assert.ok(b.title && b.emoji);
        assert.ok(b.stations.length >= 1);
        assert.equal(b.stations[0].kind, 'skill', `${b.id}: first station must be a skill`);
        let run = 0;
        for (const st of b.stations) {
          count++; legStations++;
          assert.ok(KEBAB.test(st.id) && st.id.startsWith(region.id + '-'), `station id ${st.id}`);
          claim(st.id, 'station');
          stationIds.add(st.id);
          legOfStation.set(st.id, li);
          assert.ok(st.title && st.title.length <= 40, `title ${st.title}`);
          assert.ok(st.emoji);
          assert.ok(['skill', 'mix'].includes(st.kind));
          if (st.aim !== undefined) assert.ok(Number.isInteger(st.aim) && st.aim >= 1 && st.aim <= region.aims.length, `aim of ${st.id}`);
          if (st.kind === 'skill') {
            skillIds.add(st.id);
            assert.ok(st.gen && typeof st.gen.type === 'string', `${st.id}: gen`);
            assert.equal(st.from, undefined);
            run++;
          } else {
            assert.equal(st.gen, undefined);
            assert.ok(Array.isArray(st.from) && st.from.length >= 2, `${st.id}: from`);
            run = 0;
          }
          assert.ok(run <= 5, `${b.id}: more than 5 skill stations in a row without a mix`);
        }
      }
      legCounts.push(legStations);
    });
    if (isLegs) assert.ok(count >= 45 && count <= 110, `stations: ${count}`);
    else assert.ok(count >= 20 && count <= 25, `stations: ${count}`);
    for (const b of allBranches) for (const st of b.stations) if (st.kind === 'mix') {
      assert.equal(new Set(st.from).size, st.from.length, `${st.id}: duplicate from`);
      for (const f of st.from) {
        assert.ok(skillIds.has(f), `${st.id}: from ${f} is not a skill station of this region`);
        if (isLegs) assert.ok(legOfStation.get(f) <= legOfStation.get(st.id), `${st.id}: from ${f} is in a LATER leg`);
      }
    }
    assert.ok(region.guard && KEBAB.test(region.guard.id) && region.guard.id.startsWith(region.id + '-'));
    claim(region.guard.id, 'guard');
    assert.ok(region.guard.title && region.guard.emoji);
    assert.ok(region.gate && KEBAB.test(region.gate.id) && region.gate.id.startsWith(region.id + '-'));
    claim(region.gate.id, 'gate');
    assert.ok(region.gate.title);
    assert.ok(Number.isInteger(region.gate.need) && region.gate.need > 0);
    const total = 3 * (count + 1);
    if (!isLegs) {
      assert.ok(region.gate.need <= 0.7 * total, `gate.need ${region.gate.need} > 70 % of ${total}`);
      assert.ok(region.gate.need >= 0.55 * total, `gate.need ${region.gate.need} < 55 % of ${total}`);
    } else {
      legs.forEach((leg, li) => {
        const last = li === legs.length - 1;
        const legGems = 3 * (legCounts[li] + (last ? 1 : 0));
        assert.ok(legCounts[li] >= 10, `leg ${leg.id}: only ${legCounts[li]} stations`);
        if (last) {
          assert.equal(leg.gate, undefined, `last leg ${leg.id} must have no gate field`);
          assert.ok(region.gate.need <= 3 * legCounts[li], `region gate need ${region.gate.need} > 3 x stations in last leg`);
          assert.ok(region.gate.need <= 0.75 * legGems, `region gate need ${region.gate.need} > 75 % of ${legGems}`);
          assert.ok(region.gate.need >= 0.4 * legGems, `region gate need ${region.gate.need} < 40 % of ${legGems}`);
        } else {
          const g = leg.gate;
          assert.ok(g && KEBAB.test(g.id) && g.id.startsWith(region.id + '-'), `leg ${leg.id} gate id`);
          claim(g.id, 'leg-gate');
          assert.ok(g.title, `leg gate ${g.id} title`);
          assert.ok(Number.isInteger(g.need) && g.need > 0, `leg gate ${g.id} need`);
          assert.ok(g.need <= 3 * legCounts[li], `leg gate ${g.id}: need ${g.need} > 3 x stations ${legCounts[li]}`);
          assert.ok(g.need <= 0.75 * legGems, `leg gate ${g.id}: need ${g.need} > 75 % of ${legGems}`);
          assert.ok(g.need >= 0.4 * legGems, `leg gate ${g.id}: need ${g.need} < 40 % of ${legGems}`);
        }
      });
    }

    if (isLegs) assert.ok(region.chests.length >= 3 && region.chests.length <= 12, `chests: ${region.chests.length}`);
    else assert.ok(region.chests.length >= 3 && region.chests.length <= 5, `chests: ${region.chests.length}`);
    let last = 0;
    for (const c of region.chests) {
      assert.ok(KEBAB.test(c.id) && c.id.startsWith(region.id + '-'));
      claim(c.id, 'chest');
      assert.ok(Number.isInteger(c.at) && c.at > last, `chest ${c.id}: at must ascend`);
      last = c.at;
      assert.ok(c.reward && c.name, 'chest reward/name');
    }
    if (!isLegs) assert.ok(last <= region.gate.need, `last chest (${last}) beyond gate need ${region.gate.need}`);
    assert.ok(last <= total, `last chest (${last}) beyond region gems ${total}`);
  });
});

test('buildContent: registries are consistent', () => {
  const content = buildContent(index, regionJsons);
  assert.deepEqual(content.regions.map((r) => r.id), index.regions.map((r) => r.id));
  let expected = 0;
  for (const region of content.regions) {
    for (const b of region.branches) expected += b.stations.length;
    expected += 1; // guard
  }
  assert.equal(content.stations.size, expected);
  for (const region of content.regions) {
    const skills = [];
    for (const b of region.branches) b.stations.forEach((st, i) => {
      const info = content.stations.get(st.id);
      assert.ok(info, st.id);
      assert.equal(info.kind, st.kind);
      assert.equal(info.regionId, region.id);
      assert.equal(info.branchId, b.id);
      assert.equal(info.indexInBranch, i);
      assert.ok(info.title && info.emoji && info.prompt);
      assert.ok(info.factIds.length >= 4, `${st.id}: ${info.factIds.length} facts`);
      assert.equal(new Set(info.factIds).size, info.factIds.length, `${st.id}: duplicate factIds`);
      assert.ok(['int', 'decimal', 'fraction', 'choice'].includes(info.answerType));
      assert.equal(typeof info.long, 'boolean');
      for (const fid of info.factIds) assert.ok(content.facts.get(fid).stationIds.includes(st.id));
      if (st.kind === 'skill') skills.push(info);
      else {
        const union = new Set(st.from.flatMap((f) => content.stations.get(f).factIds));
        assert.deepEqual(new Set(info.factIds), union, `${st.id}: mix facts`);
      }
    });
    const guard = content.stations.get(region.guard.id);
    assert.equal(guard.kind, 'guard');
    assert.deepEqual(new Set(guard.factIds), new Set(skills.flatMap((s) => s.factIds)));
    assert.ok(guard.factIds.length >= 20);
    // normalised legs: flattened branches carry leg/legId; guard belongs to the last leg
    assert.ok(region.legs.length >= 1);
    assert.equal(guard.legId, region.legs[region.legs.length - 1].id);
    assert.equal(region.legs[region.legs.length - 1].gate.id, region.gate.id);
    for (const b of region.branches) {
      assert.equal(b.legId, region.legs[b.leg].id);
      b.stations.forEach((st) => assert.equal(content.stations.get(st.id).legId, b.legId));
    }
  }
  // facts: make() works, stationIds list skill stations first
  for (const [fid, { fact, stationIds }] of content.facts) {
    assert.equal(fact.id, fid);
    assert.ok(stationIds.length >= 1);
    const kinds = stationIds.map((s) => content.stations.get(s).kind);
    assert.equal(kinds[0], 'skill', `${fid}: first station must be a skill station`);
    const item = fact.make();
    assert.ok(item.q && item.a);
  }
});

test('same fact in several stations shares one id (mul:7x8 in 7-gangen and mix)', () => {
  const content = buildContent(index, regionJsons);
  const e = content.facts.get('mul:7x8');
  assert.ok(e);
  assert.ok(e.stationIds.length >= 3, e.stationIds.join());
});

test('unknown gen type fails buildContent', () => {
  const bad = JSON.parse(JSON.stringify(regionJsons));
  const firstBranch = bad[0].legs ? bad[0].legs[0].branches[0] : bad[0].branches[0];
  firstBranch.stations[0].gen = { type: 'nope' };
  assert.throws(() => buildContent(index, bad), /Unknown generator type/);
});

test('loadContent works with fetch (file URLs mocked)', async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const p = new URL(url);
    try { const text = fs.readFileSync(p, 'utf8'); return { ok: true, status: 200, json: async () => JSON.parse(text) }; }
    catch { return { ok: false, status: 404, json: async () => ({}) }; }
  };
  try {
    const content = await loadContent(ROOT.href);
    assert.equal(content.regions.length, index.regions.length);
    assert.ok(content.stations.size > 60);
    await assert.rejects(loadContent(new URL('nonexistent/', ROOT).href));
  } finally { globalThis.fetch = realFetch; }
});
