# Skolespill – plan for læringsmotor og progresjon (v2)

*Utkast, desember 2026. Bygger på research om læring og læringsspill og på intervju med Jørgen.*

## Mål

Barnet skal bli gradvis bedre i **matte, norsk og engelsk**, ha det gøy underveis og ha lyst til å komme tilbake i morgen. Skolespill går fra å være «en arkade med oppgavesett» til å bli **én læringsmotor som husker hva hvert barn kan**, med spillene som morsomme skall rundt den.

## Hva researchen sier (og hva vi gjør med det)

| Prinsipp | Hva det betyr hos oss |
|---|---|
| **Hente fram fra hukommelsen** slår gjenlesing og gjenkjenning | Barnet svarer hele tiden. På høyere diamantnivå går svarformen over fra flervalg til å skrive svaret selv. |
| **Spredt øving over dager** gir mye bedre varig læring enn mye på én gang | Hvert faktum (for eksempel 7 · 8) har en repetisjonsboks (Leitner) og en dato for neste repetisjon. |
| **Blande ferdigheter** | Oppfrisknings-oppdrag blander repetisjon fra mange ferdigheter og fag. |
| **Riktig vanskegrad, ca. 75–85 % riktig** (Math Garden sikter mot 75 %, «85 %-regelen») | Motoren styrer miksen av nytt og kjent innenfor hvert oppdrag slik at barnet klarer ca. 4 av 5. |
| **Få nye fakta om gangen** (3–4) og **korte, hyppige økter** (2–10 min) | Maks 3–4 nye fakta samtidig. Et oppdrag tar 3–4 minutter. |
| **Forstå først, automatisere etterpå**, med korte tidsbegrensede økter | 💎1 er rolig (uten tid, med bilder og forklaring), 💎2 er arkade, 💎3 er raskt og skriv-selv. |
| **Forklarende tilbakemelding** slår bare «feil» | Ved feil vises alltid riktig svar og en kort forklaring, og oppgaven kommer tilbake litt senere i samme runde. |
| **Ytre belønninger kan fortrenge indre motivasjon**, og prestasjonskarakterer (1–3 stjerner) kan demotivere barn som ikke får det til | Belønningene gis for å *fullføre en utfordring man selv har valgt*, aldri som karakter på hvor bra det gikk. Alt som er tjent, beholdes. |

## Beslutninger fra intervjuet

1. **Kartet styrer:** Ett eventyrkart der barnet velger blant åpne stasjoner. Appen foreslår «Dagens oppdrag».
2. **Motor + egne fagspill:** Én felles læringsmotor. Arkadespillene er skall rundt den, og det lages noen få nye spill der et trykkespill ikke passer (skrive inn svar, sortere).
3. **Rolig + arkade:** Nytt stoff øves uten tid. Det man kan, automatiseres i arkade.
4. **Motivasjon:** **ett stort eventyrkart** med forgreinende stier (én sti per fag), **edelstener i tre nivåer per stasjon**, **porter** som krever et visst antall edelstener, og skattefelt som synes på avstand. Vennlig streak, merker og rekorder.
5. **Ingen prestasjonskarakter.** Ingen bronse/sølv/gull eller 1–3 stjerner som vurderer hvor bra det gikk. Barnet velger vanskegrad selv og får edelstenen for å fullføre.
6. **Dagens mål:** Skolespill deler ikke ut egne «stjerner», men har **ett tydelig mål som kan nås i én økt**. Hjemme kan man da avtale «når dagens mål er nådd, får du en stjerne».
7. **Innhold:** **Matte først**, med mål om et ganske fullstendig opplegg for tall og regning på 1.–7. trinn etter MAT01-06 (3.–5. trinn først, siden det er der Jens og Edgar er). Norsk og engelsk kommer etter en egen, dypere research-runde, slik at også de blir så gode som mulig.
8. **Ingen lyd foreløpig.** Engelsk og norsk bruker tekst og emoji/bilder.
9. **Svarform:** flervalg mens noe er nytt, deretter skrive selv med tastatur i spillet.
10. **Lagring og innlogging:** lokalt på enheten nå, uten backend. Etter hvert skal barna kunne logge inn selv, med Google og/eller brukernavn + passord, sammen med synk. Ingen voksen- eller admin-kontoer. Dataene bygges slik at synk kan legges til senere. Barna spiller på flere enheter, i begge hjem og på skolen, så synk får en egen fase (se «Faser»).
11. **Gammel fremgang:** Profilene (navn, figur, trinn) beholdes. Stjerner og rekorder nullstilles.
12. **Innhold:** Claude lager fagstoffet etter LK20, og Jørgen ser over et utvalg før det tas i bruk.

## Konsept

```
Fag  →  Område (grein)  →  Ferdighet (stasjon)  →  Fakta/oppgaver
Matte → Gangetabellen   →  «7-gangen»           →  7·1 … 7·10
```

### Edelstener: tre nivåer per stasjon

Hver stasjon (ferdighet) har tre oppdrag. Barnet velger selv hvilket nivå det vil ta. Nivå 1 er alltid først, og neste nivå åpnes når det forrige er tatt.

| Nivå | Navn | Hva barnet gjør | Spillform |
|---|---|---|---|
| 💎 | **Utforsk** | De første faktaene i ferdigheten, med hjelp: bilder, hint og forklaring | Rolig modus, flervalg, ingen tid |
| 💎💎 | **Øv** | Alle faktaene i ferdigheten, blandet | Arkade (Slå-en-fakta, Ballong-pop …), flervalg |
| 💎💎💎 | **Mester** | Alle faktaene, høyere tempo, skriver svaret selv | Skriv-svaret / rask arkade |

**Fargene skiller fagene:** matte = 🔷 safir (blå), norsk = 🟩 smaragd (grønn), engelsk = 🔴 rubin (rød).

**Regler som gjør at det ikke blir demotiverende:**

- **Edelstenen er for å fullføre, ikke for å score høyt.** Et oppdrag er «samle 15 riktige». Et feil svar gjør ikke at man taper. Barnet ser riktig svar og forklaring, og oppgaven kommer tilbake senere. Den som holder ut, får alltid edelstenen.
- **Ingen «game over» i oppdrag.** Hjerter og tap finnes bare i fritt spill og rekordjakt.
- **Motoren passer på at det går.** Hvis mange svar blir feil, får barnet flere kjente oppgaver og mer hjelp, så det klarer ca. 4 av 5.
- **Fremgangen nullstilles aldri.** Hvis et oppdrag blir langt (f.eks. dobbelt så mange spørsmål som vanlig), sier spillet «Bra jobba! Vi tar resten neste gang», og fremdriftslinjen er der neste gang.
- **Edelstener tas aldri fra barnet.** Repetisjon skjer i oppfrisknings-oppdrag (se under), ikke ved at noe blir mistet.
- **Man kan spille et oppdrag igjen** for moro skyld og for rekorder, men det gir ingen ny edelsten.

## Læringsmotoren (`js/engine/`)

**Modell per barn**

- **Faktum-nivå (Leitner):** Hvert faktum har `box` 0–5 og `due`. Intervallene er 0, 1, 3, 7, 14 og 30 dager. Riktig svar flytter én boks opp. Feil svar sender faktumet til boks 1 og lar det komme igjen i samme runde. Svartid lagres også.
- **Ferdighetsnivå:** hvilke edelstener som er tatt, prosent riktig, median svartid og når det sist ble øvd.
- **Store oppgaverom** (pluss til 1000, desimaltall o.l.) er for store for ett faktum om gangen. Der brukes **mønstre** (f.eks. «tierovergang», «hundreovergang») som «fakta», og generatorene lager konkrete oppgaver fra dem.

**Oppdrag**

- **Edelstens-oppdrag:** ca. 70 % fra stasjonens ferdighet, ca. 20 % repetisjon som skal tas i dag, og ca. 10 % lette oppgaver for selvtillit. Maks 3–4 nye fakta om gangen. Et nytt faktum slipper inn når et av dem når boks 2.
- **Oppfrisknings-oppdrag** (dukker opp på kartet som en 🌀-markør ved stasjoner med fakta som skal repeteres): blandet repetisjon fra flere ferdigheter og fag. Det gir ikke en edelsten, men teller i dagens mål og gir litt «glitter» som lyser opp kartet.
- **Justering:** Hvis riktigprosenten de siste 10 oppgavene er under 70 %, gir motoren flere kjente oppgaver og mer hjelp. Er den over 90 %, slipper den inn mer nytt.

**Grensesnitt mot spillene:** Spillene ber fortsatt om `source.next()`. Det nye er at hvert svar sendes tilbake med `report({ factId, correct, ms })`, at motoren lager køen, og at spillet får et oppdragsmål (`goal: { correct: 15 }`) i stedet for et fast antall spørsmål med hjerter. Målmodus («Finn tallet») beholdes for matte.

## Spill og moduser

| Spill | Rolle | Status |
|---|---|---|
| **Rolig modus** (nytt, ikke-arkade) | 💎: ett spørsmål om gangen, store knapper, ingen tid. Bilder for matte (prikker/rutenett for gange, tallinje for pluss/minus). Forklaring etter hvert svar. | Nytt |
| **Slå-en-fakta**, **Ballong-pop** | 💎💎: arkadeskall for øving. Brukes også til fritt spill og rekordjakt. | Behold, kobles til motoren |
| **Skriv-svaret** (nytt arkadespill, f.eks. rakett eller racerbil som får fart av riktige svar) | 💎💎💎: barnet skriver tallet eller ordet på et tastatur i spillet (talltastatur / bokstavtastatur med æøå). Ingen systemtastatur, slik at det fungerer på iPad og telefon i liggende format. | Nytt |
| **Sorteringsspill** (nytt) | Dra ord til riktig kurv: ordklasser, entall/flertall, dobbel/enkel konsonant | Nytt, for norsk og engelsk |

Barnet kan velge hvilket arkadespill det vil bruke på 💎💎-nivå.

**Fjernes eller endres:**

- Skjermen «Velg oppgaver» som hovedinngang erstattes av eventyrkartet. Oppgavesettene blir *innhold* i ferdigheter.
- 3 stjerner per spill×sett (prestasjonskarakter) fjernes helt. Poengrekorder per spill blir værende som «rekorder».
- Hjerter og «game over» brukes ikke i oppdrag, bare i fritt spill.
- Samfunnsfag-settene (hovedsteder, fylker) parkeres: filene beholdes, men vises ikke før fagene utvides.
- Regelen «alle spill fungerer med alt stoff» (CLAUDE.md) erstattes av: *arkadeskallene fungerer med alt stoff, fagspill erklærer hvilke ferdighetstyper de støtter.*

## Motivasjon

### Eventyrkartet (startskjermen)

Ett stort kart per barn, inspirert av eventyrkartet i GraphoGame, brettspill og Mario-spill. Kartet er både motivasjonen *og* oversikten over hva barnet kan.

```
                 🏝️ Skatteøya – port: 🔷×8 + 🔴×8
                /                     \
   🔢 Matte-stien                  🇬🇧 Engelsk-stien
     ├─ gangetabellen ─ 🚪🔷×10 ─ 🎁    ├─ dyr ─ farger ─ 🎁
     └─ pluss/minus                 └─ verb
                \                     /
                  🏠 Start ─── 📖 Norsk-stien ─── 🚪🟩×12 ─ ⛰️
```

- **Stier = fag, greiner = områder, stasjoner = ferdigheter.** Hver stasjon viser sine tre edelstenplasser (tomme eller fylte).
- **Stien åpner seg med 💎.** Første edelsten på en stasjon åpner neste stasjon på samme grein, så det alltid går lett framover.
- **Porter** (🚪) mellom områder krever et antall edelstener i fagets farge, f.eks. «10 safirer». Porten viser tydelig hvor mange man har: «7 / 10 🔷». Som i Mario 64 kreves det **alltid færre edelstener enn det finnes**, så barnet kan velge hvilke stasjoner og nivåer det vil ta. Man står aldri fast på én bestemt vanskelig oppgave.
- **Porter mellom fag:** Noen av de største portene har kombinerte krav (f.eks. Skatteøya: 8 safirer + 8 rubiner). Det lønner seg å ta flere fag, uten at noe enkelt fag er tvunget.
- **Skattefelt synes på avstand.** Bak portene ligger skatter som glitrer i horisonten: en skattekiste, en ny figurdrakt, et kjæledyr, et nytt landskap. Stien dit kan være skjult i tåke, men selve skatten synes, så barnet kan tenke «dit vil jeg!».
- **Landskap:** Hvert fag har sitt landskap (f.eks. matte = fjell og grotter, norsk = skog og eventyrslott, engelsk = hav og øyer).
- **Vokser med barnet.** Nye stasjoner og greiner (6.–7. trinn, 1.–2. trinn, flere fag senere) legges til i kanten av kartet uten å bryte det barnet allerede har oppdaget.
- **Startpunkt etter trinn.** En 5.-klassing starter ikke ved «pluss til 10». Startpunktet settes etter trinnet, og stasjonene før det er åpne. Barnet kan ta edelstenene der raskt hvis det vil.

### Størrelse på kartet

**Mål:** Stoffet for ett skoleår skal vare det meste av skoleåret, gitt 1–2 økter per skoleuke.

**Regnestykket** (antakelse: én økt = dagens mål = 3 oppdrag à 3–4 min, hvorav ca. 1 av 3 er oppfriskning):

| | 1 økt/uke | 2 økter/uke |
|---|---|---|
| Økter i et skoleår (38 uker) | ca. 38 | ca. 76 |
| Oppdrag totalt | ca. 115 | ca. 230 |
| Edelstens-oppdrag (uten oppfriskning) | ca. 75 | ca. 150 |

**Dimensjonering per trinn (region på kartet):**

- **Per fag og trinn: ca. 20–25 stasjoner ≈ 60–75 edelstener.** Matte på 3. trinn har for eksempel naturlig mange stasjoner: hver gangetabell, blandede tabeller, pluss/minus i flere varianter, plassverdi, osv.
- **Hovedveien** gjennom et trinn går via portene, som krever ca. 60–70 % av edelstenene. Med tre fag er det ca. 140–150 edelstens-oppdrag, altså **omtrent ett skoleår med 2 økter i uka**. Med 1 økt i uka rekker barnet hovedveien i det faget det prioriterer, og deler av de andre.
- **Alt på 💎💎💎** tar mer tid. Det er ekstra for dem som spiller mer, og en grunn til å fortsette i ferier.
- I perioden der bare matte finnes, går et matte-trinn raskere (ca. 20–30 uker med 2 økter i uka). Derfor bygges matte for flere trinn (3.–5. først, så 1.–2. og 6.–7.) før norsk og engelsk kommer.

**Repetisjon bygget inn i kartet** (i tillegg til oppfrisknings-oppdragene):

- **Blandingsstasjoner** omtrent hver 4.–5. stasjon: blander alt på greinen så langt («Blandet gangetabell 2–5»).
- **Portvokter** før hver port: en litt større blandet utfordring fra hele området, som én av veiene til å åpne porten.
- **Repetisjon fra forrige trinn** i starten av hvert nytt trinn, slik at barnet starter trygt.

**Justeres etter bruk:** Antall stasjoner, størrelse på oppdrag og krav ved portene ligger i datafiler. Appen logger lokalt hvor lang tid oppdragene faktisk tar, slik at størrelsen kan justeres etter de første ukene med Jens og Edgar.

Teknisk: kartet tegnes på canvas (eller SVG) og kan panoreres og zoomes med fingeren. Det må fungere på telefon i liggende format, med store stasjoner å trykke på. Kartoppsettet ligger i en datafil (stasjoner, greiner, porter og skatter med koordinater og krav), slik at det kan utvides uten kodeendring.

### Dagens oppdrag = Dagens mål

- Appen foreslår et lite sett med oppdrag for dagen, f.eks. **3 oppdrag**: ett nytt edelstens-oppdrag, ett høyere nivå på en stasjon barnet har begynt på, og en oppfriskning. Barnet kan bytte ut forslagene med andre oppdrag.
- Fullførte oppdrag vises som en rad med lys på startskjermen. Når alle er tent: stor feiring og «Dagens mål nådd ✅ 9. des». Avtalen om stjerne hjemme knyttes til dette.
- Forelder velger antall oppdrag per barn (ett oppdrag tar ca. 3–4 min).

### Annet

- **Edelstensøyeblikk:** Når en edelsten er tatt, flyr den opp i fagets farge og lander på stasjonen. Når en port kan åpnes, får det et eget øyeblikk.
- **Vennlig streak:** «Dager denne uka» (f.eks. 4 av 5), ikke en endeløs rekke. Det er ingen straff og ingen «du mistet rekken». Helg og ferie teller som fridager.
- **Merker og rekorder:** f.eks. «Alle 💎💎💎 i gangetabellen», «100 skrevne ord», «5 dager på en uke» og personlige rekorder per spill.
- **Ingen sammenligning mellom søsken** som standard, siden de er på ulike trinn.

## Foreldreside

Foreldresiden ligger bak en enkel voksenlås (f.eks. et regnestykke for voksne). Per barn:

- trinn og antall oppdrag i dagens mål
- oversikt over kartet og edelstenene, «dette er vanskelig nå» (fakta i boks 0–1) og tid brukt per dag den siste uka
- åpne porter eller stasjoner manuelt
- eksport/import av fremgang som JSON (sikkerhetskopi og flytting mellom enheter, og grunnlag for synk senere)

## Lagring og synk

**Nå (fase 0–2): bare lokalt, ingen backend.**

- All fremgang lagres i nettleseren (IndexedDB, eventuelt localStorage for små data), per profil.
- **Safari kan slette data** for nettsteder som ikke har vært brukt de siste sju dagene barnet har brukt Safari. Web-apper på hjemskjermen har sin egen teller og er i praksis unntatt. Derfor:
  - Appen ber barnet/forelderen legge Skolespill til på hjemskjermen (en enkel guide første gang).
  - Appen ber om varig lagring med `navigator.storage.persist()`.
  - Foreldresiden har eksport/import av fremgang som fil (sikkerhetskopi og manuell flytting mellom enheter).
- Skolens enheter kan være låst eller slette data ofte. Der blir synk den egentlige løsningen.

**Datamodell som gjør synk enkel senere:**

- Hver profil får en tilfeldig, global ID (UUID), ikke en lokal teller.
- **Edelstener, åpne porter og funne skatter kan bare bli flere.** To enheter slås sammen ved å ta det beste fra begge (union). Ingen konflikter.
- **Fakta (Leitner-bokser):** hvert faktum lagrer `box`, `due` og `updatedAt`. Ved sammenslåing vinner den nyeste.
- **Daglig logg** (oppdrag fullført, tid brukt) lagres som hendelser med ID og tidspunkt. Ved sammenslåing legges de sammen uten duplikater.
- Lagringsformatet har et versjonsnummer, slik at senere endringer kan migreres.

**Senere: synk og innlogging.** En liten server på Cloudflare (Worker + database, der DNS-en allerede ligger).

- **Barna logger inn selv.** Ingen voksen- eller admin-kontoer. Én konto = ett barn = én spiller.
- **Innloggingsmåter:** Google («Logg inn med Google») og brukernavn + passord, med e-post som valgfritt felt. Passord lagres bare som sikker hash.
- **Glemt passord:** Med e-post: tilbakestilling på e-post (krever utsending av e-post). Uten e-post: en gjenopprettingskode som vises når kontoen lages (kan skrives ut og henges på kjøleskapet). Uten noen av delene går fremgangen tapt ved glemt passord, så appen oppfordrer til én av dem.
- **To valg på startskjermen:**
  - **«Spill bare her»:** krever bare navn og figur. Fremgangen lagres på denne enheten. Profilen får et lite merke: «📱 bare på denne enheten».
  - **«Logg inn»:** Google eller brukernavn + passord. Fremgangen tas vare på og følger barnet til andre enheter.
- **Oppgradering når som helst:** En «spill bare her»-profil kan når som helst kobles til en konto («Logg inn så du ikke mister kartet ditt og kan spille på flere enheter»). All fremgang blir med. Hvis kontoen allerede har fremgang fra en annen enhet, slås de sammen etter datamodellen over (det beste fra begge).
- **Vennlig påminnelse, ikke maser:** Appen foreslår å logge inn ved naturlige øyeblikk (f.eks. etter den første porten eller etter tre dager), høyst én gang i uka, og alltid med «Ikke nå» som like stor knapp.
- **Delte enheter:** Profilvelgeren blir værende. Hver profil på enheten kan være koblet til en konto, og man forblir innlogget på hjemmeenheter. På skolens enheter kan man logge ut etter bruk.
- **Innstillinger** (antall oppdrag i dagens mål, trinn) ligger i barnets egen profil, bak en enkel voksenlås.
- **Fortsatt offline først:** Appen fungerer uten nett og synker når den er på nett igjen.
- Serveren lagrer bare det som trengs: brukernavn, eventuell e-post, fornavn, figur, trinn og fremgang. Ingen sporing og ingen tredjeparter. Eksport og sletting av kontoen er tilgjengelig i appen.
- **Å merke seg:** Barn under 13 år har bare Google-konto via foreldrenes Family Link eller skolen, og skolekontoer kan være sperret for innlogging i andre apper. Brukernavn + passord er derfor viktigst for de yngste. Hvis appen åpnes for andre familier enn vår egen, må personvern for barn under 13 vurderes (samtykke fra foresatte).
- Kobling til familieplanleggeren (som også bruker Google-innlogging) kan vurderes senere.

## Grunnlaget for innholdet: hvor mye sier læreplanene?

Alle tre fagene fikk nye læreplanversjoner fra 1. august 2026: matematikk MAT01-06, norsk NOR01-08 og engelsk ENG01-06.

| Fag | Hva læreplanen gir oss | Hva vi må fylle inn selv |
|---|---|---|
| **Matte** (MAT01-06) | Kompetansemål **etter hvert trinn** fra 2. til 10., med forklaringstekster, eksempler og typiske misoppfatninger. Den nye planen legger mer vekt på regneferdigheter. Svært godt grunnlag for en detaljert progresjon. | Rekkefølgen innenfor et trinn. Geometri, måling, statistikk, utforsking og resonnering passer bare delvis for drill og dekkes bare delvis. |
| **Norsk** (NOR01-08) | Kompetansemål bare **etter 2., 4., 7. og 10. trinn**, formulert bredt (lese, skrive tekster, samtale). | Konkrete regler og progresjon (staving, ordklasser, bøying) må bygges fra vanlig praksis og læreverk. Lesing av lengre tekster, muntlig og tekstskriving passer ikke for formatet. |
| **Engelsk** (ENG01-06) | Kompetansemål bare **etter 2., 4., 7. og 10. trinn**, brede mål. Ingen ordlister eller grammatikkrekkefølge. | Ordforråd per trinn og grammatikkrekkefølge må velges fra vanlig praksis. Uten lyd faller lytting og uttale bort. |

**Konsekvens:** Skolespill skal dekke **grunnleggende ferdigheter som kan øves og automatiseres**, ikke hele læreplanen. Matte kan dekkes ganske fullstendig for tall og regning. Norsk og engelsk dekkes for staving, ord og grammatikk.

**For å treffe det barna faktisk har på skolen:** Årsplaner, ukeplaner og ordlister fra Manglerud skole (bilde eller PDF) er det beste supplementet, særlig for norsk og engelsk. Læreverkene har detaljert progresjon, men innholdet er opphavsrettslig beskyttet og kan ikke kopieres. Vi kan bare la oss lede av temaene.

## Research-plan for norsk og engelsk

Læreplanene for norsk og engelsk gir bare brede mål etter 2., 4., 7. og 10. trinn, så vi må finne progresjonen andre steder før vi lager innhold. Researchen skal svare på:

**Norsk**
- Hvilken rekkefølge for rettskriving og ortografi er vanlig og forskningsbasert på 1.–7. trinn (enkel/dobbel konsonant, stum h/d/g, kj/skj, og/å, sammensatte ord, stor forbokstav, tegnsetting)?
- Hvordan læres ordklasser og bøying (substantiv, verb, adjektiv) gradvis, og hvilke typiske feil gjør barn?
- Hva sier forskningen om digital øving av staving og lesing (GraphoGame, ordbildeøving, «høyfrekvente ord»), og hva kan gjøres uten lyd?
- Udirs kartleggingsprøver i lesing (1.–3. trinn) og nasjonale prøver i lesing (5. trinn): rammeverk og hvilke delferdigheter som vektlegges.
- Ordforråd og leseforståelse: finnes det formater som passer for korte spill (f.eks. ord–bilde, synonymer, setningsfullføring)?

**Engelsk**
- Hvilke ordlister og ordfrekvenslister passer for norske barn som lærer engelsk på 1.–7. trinn (f.eks. lister for nybegynnere på A1–A2-nivå i Det europeiske rammeverket)?
- Hvilken rekkefølge for grammatikk er vanlig (flertall, am/is/are, presens, spørreord, preteritum, uregelrette verb, preposisjoner)?
- Rammeverket for nasjonale prøver i engelsk (5. trinn): hvilke delferdigheter testes?
- Typiske feil norske elever gjør i engelsk (falske venner, ordstilling, staving), som kan bli egne øvinger.
- Hvor viktig er lyd for engelsk på småtrinnet, og når bør lyd (enhetens tale eller innspilt) inn i planen?

**Felles**
- Hvilke spillformer fungerer for språk (sortering, ord–bilde, fyll inn, bygg ord av bokstaver, «finn feilen»)?
- Årsplaner, ukeplaner og ordlister fra Manglerud skole (fra Jørgen) som supplement, slik at stiene treffer skolen.
- Resultat: én plan per fag med greiner, stasjoner, progresjon per trinn og hvilke spillformer som brukes. Jørgen godkjenner før innholdet lages.

## Første innhold (3.–5. trinn, struktur for 1.–7.)

**Matte:**

- Tall og plassverdi (til 1000 / 10 000)
- Pluss/minus (til 20, til 100 med tierovergang, til 1000)
- Gangetabellen i rekkefølgen 2-5-10 → 3-4 → 6-9, med doblingsstrategi
- Multiplikasjon med tiere (4 · 20)
- Divisjon som omvendt gange
- 5. trinn: brøk som del av en helhet, enkle desimaltall og overslag

**Norsk** (foreløpig skisse, erstattes av research-planen):

- Dobbel konsonant
- Ordklasser (substantiv, verb, adjektiv)
- Entall/flertall og bestemt/ubestemt form
- Verb i presens/preteritum
- Sammensatte ord
- og/å, stor forbokstav
- Synonymer og motsetninger

**Engelsk** (foreløpig skisse, erstattes av research-planen; uten lyd, med emoji/bilder):

- Tematiske ord: dyr, farger, tall, familie, skole, mat, klær, kropp, ukedager og måneder
- Flertall
- am/is/are
- Spørreord
- Preposisjoner
- Uregelrette verb
- Staving av vanlige ord (skriv selv)

Hver ferdighet merkes med trinn og LK20-område, slik at kartet kan utvides nedover til 1.–2. og oppover til 6.–7. senere.

**Kvalitetssikring:** Claude lager innholdet. Automatiske tester sjekker format, at svarene er riktige (matte regnes ut), at distraktorer aldri er like riktig svar, og lengdegrenser. Før et nytt fag eller en ny grein tas i bruk, får Jørgen en kort liste med stikkprøver (f.eks. 20 tilfeldige oppgaver per ferdighet) å se over.

## Faser

| Fase | Innhold | Ferdig når |
|---|---|---|
| **0 – Grunnmur** | Lagring v2 (synk-klar datamodell, profilene beholdes, gammel fremgang nullstilles, hjemskjerm-guide, varig lagring, eksport/import), læringsmotor (Leitner + oppdrag), **enkel versjon av eventyrkartet** med bare matte-stien (greiner, stasjoner, 💎 og 💎💎, én port), Dagens oppdrag, Slå-en-fakta/Ballong-pop koblet på motoren uten «game over» i oppdrag. Settvelgeren og stjernene fjernes. | Jens/Edgar kan ta dagens oppdrag i matte og samle safirer |
| **1 – Hele løpet i matte** | Rolig modus med bilder (💎), Skriv-svaret med talltastatur (💎💎💎), oppfrisknings-oppdrag, tilbakemelding med forklaring | En stasjon kan gå fra tom til 💎💎💎 |
| **2 – Fullstendig matte** | Hele matte-stien for 3.–5. trinn, deretter 1.–2. og 6.–7., bygd på kompetansemålene og forklaringstekstene i MAT01-06. Greiner for tall og plassverdi, de fire regneartene, gangetabellen, brøk, desimaltall, regnerekkefølge, overslag og enkle tekstoppgaver. Visuelle hjelpemidler i rolig modus (tallinje, rutenett, brøksirkler). Stikkprøver til Jørgen per grein. | Matte-stien dekker tall og regning på 1.–7. trinn, med ca. 20–25 stasjoner per trinn (inkl. blandingsstasjoner og portvoktere) |
| **2R – Research norsk og engelsk** (kan gå parallelt med fase 1–2) | Dypere research før noe innhold lages, se «Research-plan for norsk og engelsk» | En skrevet plan for stier, stasjoner og progresjon i begge fag, godkjent av Jørgen |
| **3 – Synk og innlogging** | Cloudflare Worker + database, barnekontoer med Google-innlogging og brukernavn + passord, gjenoppretting (e-post eller kode), kobling av lokal profil til konto, sammenslåing etter datamodellen over | Jens kan spille på iPaden hjemme, hos mamma og på skolens enhet og se det samme kartet |
| **4 – Norsk og engelsk** | Norsk- og engelsk-stiene på kartet etter research-planen, bokstavtastatur (æøå), sorteringsspill | Begge fag har stier som dekker det research-planen prioriterer for 3.–5. trinn |
| **5 – Motivasjon** | Full versjon av eventyrkartet (porter mellom fag, skattefelt synlige på avstand, tåke, figurdrakter og kjæledyr, landskap per fag), merker, ukesteller, innstillinger bak voksenlås | Barna ser skatter på avstand og kan åpne porter mellom fag |
| **Senere** | Lyd (enhetens tale eller innspilt), ukens ord fra ukeplanen, kobling til familieplanleggeren, norsk og engelsk for 1.–2. og 6.–7. trinn, geometri/måling/statistikk i matte, samfunnsfag tilbake | – |

## Åpne spørsmål

1. Eventyrkartet: hvilket overordnet tema og hvilke figurer? Hvilke skatter er mest spennende for Jens og Edgar?
2. Hvor mange oppdrag skal dagens mål være som standard: 2 eller 3?
3. Skal tidspresset på 💎💎💎 vises som en tydelig klokke, eller bare som raskere tempo i spillet?
4. Hvor mange edelstener skal portene kreve? Forslag: ca. 60–70 % av det som finnes før porten.

## Kilder

- Carpenter, Pan & Butler (2022), *The science of effective learning with spacing and retrieval practice*, Nature Reviews Psychology
- McNeil m.fl. (2025), *Psychological Science in the Public Interest*: fakta-flyt hos barn, korte tidsbegrensede økter, 3–4 nye fakta om gangen (omtalt av APS og Education Week)
- Klinkenberg, Straatemeier & van der Maas (2011), *Computer adaptive practice of Maths ability* (Math Garden, Elo, 75 % suksess)
- Wilson m.fl. (2019), *The Eighty Five Percent Rule for optimal learning*, Nature Communications
- Hadi Mogavi m.fl. (2022), *When Gamification Spoils Your Learning* (Duolingo)
- GraphoGame Norsk (adaptiv bokstav–lyd-trening, brukt i Osloskolen)
- Udir, LK20: matematikk MAT01-06, norsk NOR01-08 og engelsk ENG01-06 (alle gyldige fra 1.8.2026)
