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
