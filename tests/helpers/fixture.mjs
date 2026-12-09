/**
 * Small hand-built Content fixture in the shape of js/content/loader.js (spec 1.4), independent of agent B.
 *
 * Region matte-1 (grade 1): branch b-gange: s2 (2-gangen, 6 facts), s3 (3-gangen, 6 facts), mix1 (from s2,s3);
 *                           branch b-pluss: p1 (4 facts), p2 (4 facts); guard g1; gate need 8; chests at 3, 6, 8.
 * Region matte-2 (grade 2): branch c-gange: s4 (4 facts), cmp (choice facts '<','>','='), guard g2; gate need 4.
 * Total region-1 gems: 3 * (5 stations + guard) = 18.
 */

const mulFact = (a, b) => ({
  id: `mul:${a}x${b}`,
  make: () => ({ q: `${a} · ${b}`, a: String(a * b), answerType: 'int', explain: `${a} · ${b} = ${a * b}`, hint: `Tell med ${a}`, visual: { type: 'array', rows: a, cols: b } }),
});
const addFact = (a, b) => ({
  id: `add:${a}+${b}`,
  make: () => ({ q: `${a} + ${b}`, a: String(a + b), answerType: 'int', explain: `${a} + ${b} = ${a + b}` }),
});
const cmpFact = (a, b) => ({
  id: `cmp:${a}-${b}`,
  make: () => ({ q: `${a} ? ${b}`, a: a < b ? '<' : a > b ? '>' : '=', answerType: 'choice', choices: ['<', '>', '='], explain: `${a} og ${b}` }),
});

const table = (n, count = 6) => Array.from({ length: count }, (_, i) => mulFact(n, i + 1));

export function makeContent() {
  const regions = [
    {
      id: 'matte-1', subject: 'matte', grade: 1, title: 'Skogen',
      branches: [
        { id: 'b-gange', title: 'Gange', stations: [
          { id: 's2', kind: 'skill' }, { id: 's3', kind: 'skill' }, { id: 'mix1', kind: 'mix', from: ['s2', 's3'] },
        ] },
        { id: 'b-pluss', title: 'Pluss', stations: [{ id: 'p1', kind: 'skill' }, { id: 'p2', kind: 'skill' }] },
      ],
      guard: { id: 'g1', title: 'Vokteren' },
      gate: { id: 'gate1', title: 'Porten', need: 8 },
      chests: [{ id: 'k1', at: 3, reward: 'x', name: 'A' }, { id: 'k2', at: 6, reward: 'y', name: 'B' }, { id: 'k3', at: 8, reward: 'z', name: 'C' }],
    },
    {
      id: 'matte-2', subject: 'matte', grade: 2, title: 'Fjellet',
      branches: [{ id: 'c-gange', title: 'Gange', stations: [{ id: 's4', kind: 'skill' }, { id: 'cmp', kind: 'skill' }] }],
      guard: { id: 'g2', title: 'Vokter 2' },
      gate: { id: 'gate2', title: 'Port 2', need: 4 },
      chests: [{ id: 'k4', at: 2, reward: 'q', name: 'D' }],
    },
  ];

  const factLists = {
    s2: table(2), s3: table(3),
    p1: [addFact(1, 1), addFact(1, 2), addFact(2, 2), addFact(2, 3)],
    p2: [addFact(3, 3), addFact(3, 4), addFact(4, 4), addFact(4, 5)],
    s4: table(4),
    cmp: [cmpFact(1, 2), cmpFact(5, 3), cmpFact(4, 4), cmpFact(2, 9)],
  };

  const stations = new Map();
  const facts = new Map();
  const addStation = (info, factIds) => {
    stations.set(info.id, { prompt: 'Regn ut', long: false, ...info, factIds });
    for (const id of factIds) if (!facts.has(id)) throw new Error('fixture: unknown fact ' + id);
    for (const id of factIds) facts.get(id).stationIds.push(info.id);
  };
  for (const list of Object.values(factLists)) for (const f of list) if (!facts.has(f.id)) facts.set(f.id, { fact: f, stationIds: [] });

  const answerTypeOf = (ids) => facts.get(ids[0]).fact.make().answerType;
  for (const region of regions) {
    for (const branch of region.branches) {
      branch.stations.forEach((s, i) => {
        const ids = s.kind === 'mix' ? s.from.flatMap((f) => factLists[f].map((x) => x.id)) : factLists[s.id].map((x) => x.id);
        addStation({ id: s.id, kind: s.kind, title: s.id, emoji: '*', regionId: region.id, branchId: branch.id, indexInBranch: i, answerType: answerTypeOf(ids) }, ids);
      });
    }
  }
  for (const region of regions) {
    const skillIds = [...stations.values()].filter((s) => s.regionId === region.id && s.kind === 'skill').flatMap((s) => s.factIds);
    const ids = [...new Set(skillIds)];
    addStation({ id: region.guard.id, kind: 'guard', title: region.guard.title, emoji: 'D', regionId: region.id, branchId: null, indexInBranch: -1, answerType: answerTypeOf(ids) }, ids);
  }
  return { index: { version: 2, subjects: {}, regions: regions.map((r) => ({ id: r.id, subject: r.subject, grade: r.grade })) }, regions, stations, facts };
}

// ---- legs fixture (real loader, real generators) ----
// L1 (grade 1): e1 [a1 a2 a3 mixA(a1,a2)] gate 6 | e2 [b1 b2 mixB(a1,b1)] gate 4 | e3 [c1] + guard gL1, region gate 3
// L2 (grade 2): old format (no legs): [d1 d2], guard gL2, gate 3
const sk = (id, a) => ({ id, kind: 'skill', title: id, emoji: '*', gen: { type: 'add', a: [a, a + 2], b: [1, 3] } });
export function makeLegsJson() {
  const index = { version: 2, subjects: { matte: {} }, regions: [{ id: 'L1', subject: 'matte', grade: 1 }, { id: 'L2', subject: 'matte', grade: 2 }] };
  const L1 = {
    id: 'L1', subject: 'matte', grade: 1, title: 'Eng',
    legs: [
      { id: 'L1-e1', title: 'Ett', branches: [{ id: 'L1-a', title: 'A', emoji: '*', stations: [sk('a1', 1), sk('a2', 3), sk('a3', 5), { id: 'mixA', kind: 'mix', title: 'M', emoji: '*', from: ['a1', 'a2'] }] }], gate: { id: 'L1-e1-port', title: 'P1', need: 6 } },
      { id: 'L1-e2', title: 'To', branches: [{ id: 'L1-b', title: 'B', emoji: '*', stations: [sk('b1', 7), sk('b2', 9), { id: 'mixB', kind: 'mix', title: 'M', emoji: '*', from: ['a1', 'b1'] }] }], gate: { id: 'L1-e2-port', title: 'P2', need: 4 } },
      { id: 'L1-e3', title: 'Tre', branches: [{ id: 'L1-c', title: 'C', emoji: '*', stations: [sk('c1', 11)] }] },
    ],
    guard: { id: 'gL1', title: 'Vokter', emoji: 'D' },
    gate: { id: 'L1-port', title: 'Port', need: 3 },
    chests: [{ id: 'kL1', at: 5, reward: 'x', name: 'K' }],
  };
  const L2 = {
    id: 'L2', subject: 'matte', grade: 2, title: 'Fjell',
    branches: [{ id: 'L2-d', title: 'D', emoji: '*', stations: [sk('d1', 13), sk('d2', 15)] }],
    guard: { id: 'gL2', title: 'Vokter 2', emoji: 'D' },
    gate: { id: 'L2-port', title: 'Port 2', need: 3 },
    chests: [],
  };
  return { index, regionJsons: [L1, L2] };
}
