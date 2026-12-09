// loader.js - loads content/index.json + region files and builds the station/fact registries.
//
//   loadContent(baseUrl?) -> Promise<Content>      (browser: fetch relative to this module)
//   buildContent(index, regionJsons) -> Content    (pure; used by tests and by loadContent)
//
// Content = { index, regions: Region[] (ordered), stations: Map<id, StationInfo>,
//             facts: Map<factId, { fact, stationIds: string[] }> }
// StationInfo = { id, kind: 'skill'|'mix'|'guard', title, emoji, prompt, regionId, branchId,
//                 indexInBranch, factIds, long, answerType }
// `facts.stationIds` lists skill stations first, then mix/guard stations containing the fact.

import { factsFor } from './generators.js';

const DEFAULT_PROMPT = 'Regn ut';

/** Region files may be given as an array (any order) or an object keyed by region id. */
function regionList(index, regionJsons) {
  const byId = new Map();
  const arr = Array.isArray(regionJsons) ? regionJsons : Object.values(regionJsons || {});
  for (const r of arr) byId.set(r.id, r);
  const out = [];
  for (const entry of index.regions) {
    const r = byId.get(entry.id);
    if (!r) throw new Error(`Region file for ${entry.id} is missing`);
    out.push(r);
  }
  return out;
}

export function buildContent(index, regionJsons) {
  const regions = regionList(index, regionJsons);
  // Order: by subject order in index.subjects, then grade.
  const subjectOrder = Object.keys(index.subjects || {});
  regions.sort((a, b) => subjectOrder.indexOf(a.subject) - subjectOrder.indexOf(b.subject) || a.grade - b.grade);

  const stations = new Map();
  const facts = new Map();
  const factsOfStation = new Map(); // skill station id -> Fact[]

  const registerFact = (fact, sid) => {
    let e = facts.get(fact.id);
    if (!e) { e = { fact, stationIds: [] }; facts.set(fact.id, e); }
    if (!e.stationIds.includes(sid)) e.stationIds.push(sid);
    return e.fact;
  };
  const info = (st, region, branchId, indexInBranch, factList) => {
    const first = factList[0];
    return {
      id: st.id, kind: st.kind, title: st.title, emoji: st.emoji || '❓', prompt: st.prompt || DEFAULT_PROMPT,
      regionId: region.id, branchId, indexInBranch, factIds: factList.map((f) => f.id),
      long: factList.some((f) => f.long), answerType: first ? first.answerType : 'int',
    };
  };

  for (const region of regions) {
    // Pass 1: skill stations.
    for (const branch of region.branches) {
      branch.stations.forEach((st, i) => {
        if (st.kind !== 'skill') return;
        if (stations.has(st.id)) throw new Error(`Duplicate station id ${st.id}`);
        const list = factsFor(st.gen).map((f) => registerFact(f, st.id));
        factsOfStation.set(st.id, list);
        stations.set(st.id, info(st, region, branch.id, i, list));
      });
    }
    const unionOf = (ids) => {
      const seen = new Set(), out = [];
      for (const id of ids) for (const f of factsOfStation.get(id) || []) if (!seen.has(f.id)) { seen.add(f.id); out.push(f); }
      return out;
    };
    // Pass 2: mix stations, then the guard (implicit mix of all skill stations in the region).
    for (const branch of region.branches) {
      branch.stations.forEach((st, i) => {
        if (st.kind !== 'mix') return;
        if (stations.has(st.id)) throw new Error(`Duplicate station id ${st.id}`);
        const list = unionOf(st.from);
        for (const f of list) registerFact(f, st.id);
        stations.set(st.id, info(st, region, branch.id, i, list));
      });
    }
    const skillIds = [];
    for (const branch of region.branches) for (const st of branch.stations) if (st.kind === 'skill') skillIds.push(st.id);
    const g = region.guard;
    if (stations.has(g.id)) throw new Error(`Duplicate station id ${g.id}`);
    const glist = unionOf(skillIds);
    for (const f of glist) registerFact(f, g.id);
    stations.set(g.id, info({ ...g, kind: 'guard' }, region, null, -1, glist));
  }
  return { index, regions, stations, facts };
}

/**
 * Load index + all region files. `baseUrl` is the URL of the content/ directory
 * (default: ../../content/ relative to this module, so it works at any sub-path).
 */
export async function loadContent(baseUrl) {
  const base = baseUrl
    ? new URL(String(baseUrl).endsWith('/') ? baseUrl : baseUrl + '/', import.meta.url)
    : new URL('../../content/', import.meta.url);
  const get = async (rel) => {
    const res = await fetch(new URL(rel, base));
    if (!res.ok) throw new Error(`Could not load ${rel}: ${res.status}`);
    return res.json();
  };
  const index = await get('index.json');
  const regionJsons = await Promise.all(index.regions.map((r) => get(r.file)));
  return buildContent(index, regionJsons);
}
