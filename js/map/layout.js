// Map layout: content -> world coordinates. Pure and deterministic (no DOM, no randomness).
//
// World: x grows right, y grows DOWN (canvas coordinates). The start is at the BOTTOM, so the
// adventure climbs upwards. Each subject is one "trunk" (column) TRUNK_W world units wide; all
// trunks share the same bottom line (the shared start). Today only the content's subjects are
// laid out (matte -> one column). HOW OTHER SUBJECTS ARE ADDED: just give them regions in
// content (index.subjects order = left-to-right column order). A second subject becomes a second
// column to the right of the first (world width grows by TRUNK_W), both start at the world
// bottom, and a shared 'start' hub node (id 'start') with edges to every trunk's first hub is
// added automatically as soon as there is more than one column. Existing coordinates of column 0
// never change when columns are appended, so a child's discovered map stays stable.
//
// Within a region (one band): hub at the bottom centre, one winding lane per branch fanning
// upwards, the guard above the highest branch end, the gate above the guard. The next region's hub
// lies just above the gate. Chests sit beside the lanes in the side margins of the band.
//
// layoutMap(content) -> { width, height, columns, regions, nodes, edges, nodeById }
//   regions: [{ id, subject, column, index, x0, x1, y0 (top), y1 (bottom), landscape, title }]
//   nodes:   [{ id, kind: 'hub'|'station'|'guard'|'gate'|'chest', x, y, regionId, branchId,
//               subject, column, title, emoji, index }]
//   edges:   [[fromId, toId]]   (path segments; chests have no edges)

export const TRUNK_W = 1100;      // width of one subject column
export const SIDE_MARGIN = 130;   // free side strips (chests, decor) left/right of the lanes
export const ROW_H = 120;         // vertical distance between stations of one lane
export const MIN_DIST = 90;       // guaranteed minimum distance between any two nodes
export const TOP_PAD = 320;       // room above the last region for "Kommer snart" fog
export const BOTTOM_PAD = 0;

const HUB_PAD = 120;              // band bottom -> hub
const FIRST_GAP = 125;            // hub -> first station row
const GUARD_GAP = 118;            // highest station -> guard
const GATE_GAP = 118;             // guard -> gate
const GATE_TOP_PAD = 100;         // gate -> band top

function subjectOrder(content) {
  const order = [];
  const declared = content.index && content.index.subjects ? Object.keys(content.index.subjects) : [];
  const used = new Set((content.regions || []).map((r) => r.subject));
  for (const s of declared) if (used.has(s)) order.push(s);
  for (const r of content.regions || []) if (!order.includes(r.subject)) order.push(r.subject);
  return order;
}

export function layoutMap(content) {
  const subjects = subjectOrder(content);
  const ncols = Math.max(1, subjects.length);
  const width = ncols * TRUNK_W;
  const nodesU = [];   // nodes with u = height above the world bottom
  const edges = [];
  const regionsU = [];
  let maxU = 0;

  subjects.forEach((subject, col) => {
    const cx0 = col * TRUNK_W;
    const centerX = cx0 + TRUNK_W / 2;
    const regions = content.regions.filter((r) => r.subject === subject);
    let u0 = BOTTOM_PAD;   // bottom of the current band
    const startLift = ncols > 1 ? 130 : 0;   // room for the shared 'start' node below the first hubs
    let prevGateId = null;

    regions.forEach((region, ri) => {
      const hubU = u0 + HUB_PAD + (ri === 0 ? startLift : 0);
      const hubId = `${region.id}-hub`;
      const add = (n) => { nodesU.push({ regionId: region.id, branchId: null, subject, column: col, title: '', emoji: '', index: 0, ...n }); return n; };
      add({ id: hubId, kind: 'hub', x: centerX, u: hubU, title: region.title || region.id, emoji: ri === 0 ? '🏠' : '🏕️' });
      if (prevGateId) edges.push([prevGateId, hubId]);

      const branches = region.branches || [];
      const B = Math.max(1, branches.length);
      const laneW = (TRUNK_W - 2 * SIDE_MARGIN) / B;
      const amp = Math.min(laneW * 0.17, 26);
      let topU = hubU;
      const lastIds = [];
      branches.forEach((br, b) => {
        const laneX = cx0 + SIDE_MARGIN + laneW * (b + 0.5);
        const stagger = (b % 2) * ROW_H * 0.5;   // alternate lanes sit half a row higher
        let prevId = hubId;
        (br.stations || []).forEach((st, i) => {
          const wob = Math.sin(i * 1.15 + b * 1.7) * amp * (i === 0 ? 0.5 : 1);
          let x = laneX + wob;
          if (i === 0) x = centerX + (x - centerX) * 0.85;   // first row fans out from the hub
          const u = hubU + FIRST_GAP + stagger + i * ROW_H;
          add({ id: st.id, kind: 'station', x, u, branchId: br.id, title: st.title || '', emoji: st.emoji || '', index: i });
          edges.push([prevId, st.id]);
          prevId = st.id;
          topU = Math.max(topU, u);
        });
        if (prevId !== hubId) lastIds.push(prevId);
      });

      const guard = region.guard || { id: `${region.id}-vokter`, title: 'Portvokteren', emoji: '🐲' };
      const gate = region.gate || { id: `${region.id}-port`, title: 'Porten', need: 0 };
      const guardU = topU + GUARD_GAP;
      const gateU = guardU + GATE_GAP;
      add({ id: guard.id, kind: 'guard', x: centerX, u: guardU, title: guard.title || 'Portvokteren', emoji: guard.emoji || '🐲' });
      add({ id: gate.id, kind: 'gate', x: centerX, u: gateU, title: gate.title || 'Porten', emoji: '🚪' });
      if (!lastIds.length) edges.push([hubId, guard.id]);
      for (const id of lastIds) edges.push([id, guard.id]);
      edges.push([guard.id, gate.id]);
      prevGateId = gate.id;

      // chests: evenly spaced between first station row and guard, alternating sides
      const chests = region.chests || [];
      const lowU = hubU + FIRST_GAP + ROW_H * 0.6;
      const highU = guardU;
      const step = Math.max((highU - lowU) / Math.max(1, chests.length), 64);
      let topChestU = 0;
      chests.forEach((ch, k) => {
        const left = (k + ri) % 2 === 0;
        const u = lowU + step * (k + 0.5);
        topChestU = Math.max(topChestU, u);
        add({ id: ch.id, kind: 'chest', x: left ? cx0 + SIDE_MARGIN * 0.5 : cx0 + TRUNK_W - SIDE_MARGIN * 0.5,
              u, title: ch.name || '', emoji: ch.reward || '🎁', index: k });
      });

      const u1 = Math.max(gateU + GATE_TOP_PAD, topChestU + 60);
      regionsU.push({ id: region.id, subject, column: col, index: ri, x0: cx0, x1: cx0 + TRUNK_W, u0, u1,
                      landscape: region.landscape || 'default', title: region.title || region.id });
      u0 = u1;
      maxU = Math.max(maxU, u1);
    });
  });

  if (ncols > 1) {
    nodesU.push({ id: 'start', kind: 'hub', x: width / 2, u: 70, regionId: null, branchId: null,
                  subject: null, column: -1, title: 'Start', emoji: '🏁', index: 0 });
    for (const r of regionsU) if (r.index === 0) edges.push(['start', `${r.id}-hub`]);
  }

  const height = Math.ceil(maxU + TOP_PAD);
  const nodes = nodesU.map(({ u, ...n }) => ({ ...n, x: Math.round(n.x * 10) / 10, y: Math.round((height - u) * 10) / 10 }));
  const regions = regionsU.map((r) => ({
    id: r.id, subject: r.subject, column: r.column, index: r.index, x0: r.x0, x1: r.x1,
    y0: height - r.u1, y1: height - r.u0, landscape: r.landscape, title: r.title,
  }));
  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  return { width, height, columns: ncols, regions, nodes, edges, nodeById };
}
