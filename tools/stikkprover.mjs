// Generates spot-check lists for Jørgen: docs/stikkprover/matte-trinn-N.md
// Usage: node tools/stikkprover.mjs            (all regions in content/index.json)
//        node tools/stikkprover.mjs matte-4    (one region)
import fs from 'node:fs';
import { buildContent } from '../js/content/loader.js';

const root = new URL('../', import.meta.url);
const index = JSON.parse(fs.readFileSync(new URL('content/index.json', root), 'utf8'));
const regionJsons = index.regions.map((r) => JSON.parse(fs.readFileSync(new URL('content/' + r.file, root), 'utf8')));
const content = buildContent(index, regionJsons);
const only = process.argv[2];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const esc = (s) => String(s).replace(/\|/g, '\\|');

fs.mkdirSync(new URL('docs/stikkprover/', root), { recursive: true });
for (const region of content.regions) {
  if (only && only !== region.id) continue;
  const out = [];
  out.push(`# Stikkprøver: ${region.title} (${region.id}, ${region.grade}. trinn)`, '');
  out.push('Generert automatisk med `node tools/stikkprover.mjs`. Kjør på nytt for nye tilfeldige oppgaver.', '');
  out.push('Mål for dette trinnet:', ...region.aims.map((a, i) => `${i + 1}. ${a}`), '');
  const emit = (st, info, label) => {
    out.push(`## ${st.emoji} ${st.title}${label}`, '');
    if (st.aim) out.push(`Kompetansemål: ${st.aim}. ${region.aims[st.aim - 1]}`, '');
    if (st.kind === 'skill') out.push(`Generator: \`${JSON.stringify(st.gen)}\``, '');
    if (st.from) out.push(`Blander: ${st.from.map((f) => content.stations.get(f).title).join(', ')}`, '');
    out.push(`${info.factIds.length} fakta. Stasjonens oppgavetekst: «${info.prompt}»`, '');
    for (let i = 0; i < 10; i++) {
      const fid = pick(info.factIds);
      const item = content.facts.get(fid).fact.make();
      const d = (item.distractors || []).slice(0, 4).join(', ');
      out.push(`${i + 1}. **${esc(item.q)}** = **${esc(item.a)}**` + (item.prompt && item.prompt !== 'Regn ut' ? ` _(${esc(item.prompt)})_` : '') +
        (item.choices ? ` — valg: ${item.choices.join(' ')}` : '') + (d ? ` — feilsvar: ${d}` : '') + `  \n   Forklaring: ${esc(item.explain)}` + (item.hint ? `  \n   Hint: ${esc(item.hint)}` : '') + `  \n   _fakta-id: ${fid}_`);
    }
    out.push('');
  };
  for (const b of region.branches) {
    out.push(`# Grein: ${b.emoji} ${b.title}`, '');
    for (const st of b.stations) emit(st, content.stations.get(st.id), st.kind === 'mix' ? ' (blandestasjon)' : '');
  }
  emit({ ...region.guard, kind: 'guard', from: null }, content.stations.get(region.guard.id), ' (portvokter: blander alt)');
  fs.writeFileSync(new URL(`docs/stikkprover/${region.id}.md`.replace('matte-', 'matte-trinn-'), root), out.join('\n') + '\n');
  console.log('wrote', region.id);
}
