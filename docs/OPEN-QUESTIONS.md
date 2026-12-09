# Åpne spørsmål og antakelser (til Jørgen)

Disse må avklares før fase 3 starter. Hvert punkt har antakelsen som ble brukt i fase 0–2.
(Skrevet på norsk; tekniske detaljer i `docs/PLAN-v2-tech.md`.)

## Fra planen

1. **Tema for eventyrkartet og figurene.** *Antakelse:* hver region (trinn) har sitt landskap (eng → skog → fjell → grotte → vulkan → is → verdensrommet), og barnets figur er profil-emojien. Spør gjerne Jens og Edgar.
2. **Antall oppdrag i dagens mål.** *Antakelse:* 3 som standard, kan endres (1–5) i innstillinger bak voksenlås.
3. **Tidspress på 💎💎💎.** *Antakelse:* ingen synlig klokke. Nivå 3 er raskere tempo og å skrive svaret selv.
4. **Hvor mange edelstener portene krever.** *Antakelse:* ca. 60–65 % av edelstenene i regionen (regionens stasjoner + portvokteren, 3 per stasjon).

## Nye spørsmål fra utviklingen

5. **«Finn tallet» (målmodus) er tatt ut av spillene inntil videre.** Den passet ikke inn i oppdrag-modellen (ett spørsmål om gangen). Skal den komme tilbake som egen spillform eller egen stasjonstype?
6. **Fritt spill.** *Antakelse:* fritt spill = spille et nivå man allerede har tatt på nytt («rekordjakt») med hjerter og poengrekord. Ingen egen arkadeskjerm.
7. **Voksenlås.** *Antakelse:* hold inne knappen i 2 sekunder og svar på «12 · 13». Er det nok?
8. **Gammel fremgang** er nullstilt som avtalt. Profilene (navn, figur, trinn) er flyttet over.
9. **Lagring:** brukt localStorage (ikke IndexedDB) fordi dataene er små. Byttes ved behov i fase 3.
10. **Startpunkt etter trinn.** *Antakelse:* regionene under barnets trinn er åpne med åpne porter, og barnet starter i regionen for sitt trinn. Er det riktig at f.eks. Edgar (5. trinn) ikke må gjennom 1.–4.?
11. **Kompetansemålene er ikke sjekket ordrett mot læreplanen.** Udir-sidene for MAT01-06 krevde godkjenning for nettlesing som ikke kunne gis mens du sov, og subagentene fikk ikke tilgang. Innholdet bygger på kjent progresjon og det som var tilgjengelig via søk (bl.a. at MAT01-06 har mål etter *hvert* trinn fra 2. trinn, ikke etter 1. trinn, og vekt på regneferdigheter). *Neste steg:* gi tilgang til udir.no (eller lim inn målene), så sjekker jeg stasjonene mot de ordrette målene.
12. **1. trinn** har ingen egne kompetansemål i MAT01-06. *Antakelse:* region 1 («Engriket») bygger mot målene etter 2. trinn, med tall til 20.
13. **Geometri, måling og statistikk** er ikke med (bare tall og regning), som planlagt. Penger og enkle tekstoppgaver er med.
14. **«Vanskelige nå»-lista i innstillinger** viser et tilfeldig eksempel for oppgavetyper med tilfeldige tall (f.eks. «tierovergang»), ikke den eksakte oppgaven barnet bommet på.
15. **Utrulling er ikke sjekket i nettleser mot nettstedet.** Endringene er pushet til `main` (GitHub Pages), men nettstedet og Pages-status kunne ikke nås herfra. Sjekk at skolespill.braseth.family viser eventyrkartet (last siden på nytt én gang så service workeren oppdateres).

## Kart v3 (desember 2026, se `docs/PLAN-map-v3.md`)

16. **Etapper og porter underveis.** *Antakelse:* 3 etapper per trinn, og hver port krever ca. 60 % av edelstenene i sin etappe. Det gjelder også porten mellom trinnene, som nå bare teller edelstener i siste etappe.
17. **Første etappe på hvert trinn er mye repetisjon** fra trinnet før (f.eks. trinn 3: pluss til 20 og 2-gangen). Er det for lett eller for mye? Lavere trinn er uansett åpne.
18. **Zoom.** *Antakelse:* kartet starter innzoomet rundt figuren, og man kan zoome ut til omtrent én etappe. Si fra hvis telefonversjonen føles for trang.
