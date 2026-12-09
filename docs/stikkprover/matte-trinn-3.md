# Stikkprøver: Fjellriket (matte-3, 3. trinn)

Generert automatisk med `node tools/stikkprover.mjs`. Kjør på nytt for nye tilfeldige oppgaver.

Mål for dette trinnet:
1. Telle og hoppe i tallmønstre (2, 5 og 10) og kunne tallene til 1000
2. Forstå plassverdisystemet (ener, tier, hundrer) og sammenligne tall
3. Pluss og minus til 100, også med tierovergang, og tiervenner
4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt
5. Halvparten og fjerdedel: brøk som del av en helhet
6. Regne med penger og løse enkle tekstoppgaver

# Grein: 🔢 Tall og plassverdi

## 🐇 Telle og hoppe

Kompetansemål: 1. Telle og hoppe i tallmønstre (2, 5 og 10) og kunne tallene til 1000

Generator: `{"type":"seq","steps":[2,5,10],"range":[0,90],"modes":["next","mid"]}`

12 fakta. Stasjonens oppgavetekst: «Fortsett tallrekka»

1. **60, 62, ?, 66, 68** = **64** _(Hvilket tall mangler?)_ — feilsvar: 65, 63, 69, 66  
   Forklaring: 62 + 2 = 64  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:mid:45-90_
2. **30, 32, ?, 36, 38** = **34** _(Hvilket tall mangler?)_ — feilsvar: 35, 33, 39, 36  
   Forklaring: 32 + 2 = 34  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:mid:0-44_
3. **75, 80, ?, 90, 95** = **85** _(Hvilket tall mangler?)_ — feilsvar: 86, 84, 96, 90  
   Forklaring: 80 + 5 = 85  
   Hint: Hopp 5 om gangen – du legger til 5 hver gang  
   _fakta-id: seq:s5:up:mid:45-90_
4. **60, 70, 80, ?** = **90** _(Hvilket tall kommer så?)_ — feilsvar: 91, 89, 100, 81  
   Forklaring: 80 + 10 = 90  
   Hint: Hopp 10 om gangen – du legger til 10 hver gang  
   _fakta-id: seq:s10:up:next:45-90_
5. **82, 84, 86, ?** = **88** _(Hvilket tall kommer så?)_ — feilsvar: 89, 87, 90  
   Forklaring: 86 + 2 = 88  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:next:45-90_
6. **68, 70, 72, ?** = **74** _(Hvilket tall kommer så?)_ — feilsvar: 75, 73, 76  
   Forklaring: 72 + 2 = 74  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:next:45-90_
7. **5, 10, 15, ?** = **20** _(Hvilket tall kommer så?)_ — feilsvar: 21, 19, 16, 25  
   Forklaring: 15 + 5 = 20  
   Hint: Hopp 5 om gangen – du legger til 5 hver gang  
   _fakta-id: seq:s5:up:next:0-44_
8. **90, 92, ?, 96, 98** = **94** _(Hvilket tall mangler?)_ — feilsvar: 95, 93, 99, 96  
   Forklaring: 92 + 2 = 94  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:mid:45-90_
9. **62, 64, ?, 68, 70** = **66** _(Hvilket tall mangler?)_ — feilsvar: 67, 65, 71, 68  
   Forklaring: 64 + 2 = 66  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:mid:45-90_
10. **10, 20, ?, 40, 50** = **30** _(Hvilket tall mangler?)_ — feilsvar: 31, 29, 40, 51  
   Forklaring: 20 + 10 = 30  
   Hint: Hopp 10 om gangen – du legger til 10 hver gang  
   _fakta-id: seq:s10:up:mid:0-44_

## 🔟 Siffer og verdi

Kompetansemål: 2. Forstå plassverdisystemet (ener, tier, hundrer) og sammenligne tall

Generator: `{"type":"place","digits":[2,3],"modes":["digit","value","count"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **578** = **5** _(Hvor mange hele hundrere er det i tallet?)_ — feilsvar: 0, 57, 78  
   Forklaring: 578 : 100 = 5 (rest 78)  
   Hint: Se bort fra sifrene til høyre for hundreplassen  
   _fakta-id: place:count:3d_
2. **57** = **7** _(Hvilket siffer står på enerplassen?)_ — feilsvar: 5  
   Forklaring: I 57 står 7 på enerplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:2d_
3. **Verdien av 3 i 36** = **30** _(Hva er verdien?)_ — feilsvar: 3, 300  
   Forklaring: 3 står på tierplassen, så verdien er 30  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:2d_
4. **Verdien av 8 i 780** = **80** _(Hva er verdien?)_ — feilsvar: 8, 800  
   Forklaring: 8 står på tierplassen, så verdien er 80  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:3d_
5. **369** = **36** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 6, 3, 369, 9  
   Forklaring: 369 : 10 = 36 (rest 9)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:3d_
6. **81** = **8** _(Hvilket siffer står på tierplassen?)_ — feilsvar: 1  
   Forklaring: I 81 står 8 på tierplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:2d_
7. **Verdien av 8 i 863** = **800** _(Hva er verdien?)_ — feilsvar: 8, 8000, 80  
   Forklaring: 8 står på hundreplassen, så verdien er 800  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:3d_
8. **34** = **3** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 0, 34, 4  
   Forklaring: 34 : 10 = 3 (rest 4)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:2d_
9. **13** = **1** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 0, 13, 3  
   Forklaring: 13 : 10 = 1 (rest 3)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:2d_
10. **54** = **5** _(Hvilket siffer står på tierplassen?)_ — feilsvar: 4  
   Forklaring: I 54 står 5 på tierplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:2d_

## 🧱 Bygg tall

Kompetansemål: 2. Forstå plassverdisystemet (ener, tier, hundrer) og sammenligne tall

Generator: `{"type":"place","digits":[2,3],"modes":["compose","compose0","decompose","decompose0"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **47 = ? + 7** = **40** _(Hva mangler?)_ — feilsvar: 4, 400, 50  
   Forklaring: 40 + 7 = 47  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:2d_
2. **700 + 10 + 5** = **715** _(Skriv som ett tall)_ — feilsvar: 517, 7150, 716  
   Forklaring: 700 + 10 + 5 = 715  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:3d_
3. **72 = 70 + ?** = **2** _(Hva mangler?)_ — feilsvar: 20, 3  
   Forklaring: 70 + 2 = 72  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:2d_
4. **800 + 70** = **870** _(Skriv som ett tall)_ — feilsvar: 87, 78, 8700, 880  
   Forklaring: 800 + 70 = 870  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:3d_
5. **70 + 6** = **76** _(Skriv som ett tall)_ — feilsvar: 67, 760, 77  
   Forklaring: 70 + 6 = 76  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:2d_
6. **40 + 1** = **41** _(Skriv som ett tall)_ — feilsvar: 14, 410, 42  
   Forklaring: 40 + 1 = 41  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:2d_
7. **100 + 90** = **190** _(Skriv som ett tall)_ — feilsvar: 19, 91, 1900, 200  
   Forklaring: 100 + 90 = 190  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:3d_
8. **370 = ? + 70** = **300** _(Hva mangler?)_ — feilsvar: 30, 3000, 3, 400  
   Forklaring: 300 + 70 = 370  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose0:3d_
9. **494 = ? + 90 + 4** = **400** _(Hva mangler?)_ — feilsvar: 40, 4000, 4, 500  
   Forklaring: 400 + 90 + 4 = 494  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:3d_
10. **70 + 4** = **74** _(Skriv som ett tall)_ — feilsvar: 47, 740, 75  
   Forklaring: 70 + 4 = 74  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:2d_

## ⚖️ Størst eller minst?

Kompetansemål: 2. Forstå plassverdisystemet (ener, tier, hundrer) og sammenligne tall

Generator: `{"type":"compare","kind":"int","digits":[2,3]}`

9 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **735 ? 739** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 735 < 739  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:late_
2. **758 ? 753** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 758 > 753  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:late_
3. **113 ? 357** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 113 < 357  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:head_
4. **28 ? 26** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 28 > 26  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:late_
5. **875 ? 876** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 875 < 876  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:late_
6. **30 ? 1** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 30 > 1  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:2d:len_
7. **252 ? 258** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 252 < 258  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:late_
8. **36 ? 3** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 36 > 3  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:2d:len_
9. **56 ? 53** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 56 > 53  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:late_
10. **711 ? 721** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 711 < 721  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:mid_

## 🎲 Blandet: tall (blandestasjon)

Blander: Siffer og verdi, Bygg tall, Størst eller minst?

21 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **19 ? 2** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 19 > 2  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:2d:len_
2. **900 + 2** = **902** _(Skriv som ett tall)_ — feilsvar: 92, 209, 9020, 903  
   Forklaring: 900 + 2 = 902  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:3d_
3. **490 = ? + 90** = **400** _(Hva mangler?)_ — feilsvar: 40, 4000, 4, 500  
   Forklaring: 400 + 90 = 490  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose0:3d_
4. **600 + 80** = **680** _(Skriv som ett tall)_ — feilsvar: 68, 86, 6800, 690  
   Forklaring: 600 + 80 = 680  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:3d_
5. **901 = ? + 1** = **900** _(Hva mangler?)_ — feilsvar: 90, 9000, 9, 1000  
   Forklaring: 900 + 1 = 901  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose0:3d_
6. **107 ? 315** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 107 < 315  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:head_
7. **882 ? 91** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 882 > 91  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:3d:len_
8. **48** = **4** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 0, 48, 8  
   Forklaring: 48 : 10 = 4 (rest 8)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:2d_
9. **96 ? 927** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 96 < 927  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:3d:len_
10. **61** = **6** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 0, 61, 1  
   Forklaring: 61 : 10 = 6 (rest 1)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:2d_

# Grein: ➕ Pluss og minus

## 🤝 Tiervenner

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"bond","total":10}`

5 fakta. Stasjonens oppgavetekst: «Hva mangler til 10?»

1. **? + 2 = 10** = **8** _(Hva mangler?)_ — feilsvar: 2, 9, 7, 10  
   Forklaring: 2 + 8 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:2-8_
2. **? + 8 = 10** = **2** _(Hva mangler?)_ — feilsvar: 8, 3, 1, 4  
   Forklaring: 8 + 2 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:2-8_
3. **8 + ? = 10** = **2** _(Hva mangler?)_ — feilsvar: 8, 3, 1, 4  
   Forklaring: 8 + 2 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:2-8_
4. **7 + ? = 10** = **3** _(Hva mangler?)_ — feilsvar: 7, 4, 2, 5  
   Forklaring: 7 + 3 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:3-7_
5. **8 + ? = 10** = **2** _(Hva mangler?)_ — feilsvar: 8, 3, 1, 4  
   Forklaring: 8 + 2 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:2-8_
6. **8 + ? = 10** = **2** _(Hva mangler?)_ — feilsvar: 8, 3, 1, 4  
   Forklaring: 8 + 2 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:2-8_
7. **? + 3 = 10** = **7** _(Hva mangler?)_ — feilsvar: 3, 8, 6, 9  
   Forklaring: 3 + 7 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:3-7_
8. **? + 5 = 10** = **5** _(Hva mangler?)_ — feilsvar: 6, 4, 7, 3  
   Forklaring: 5 + 5 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:5-5_
9. **? + 5 = 10** = **5** _(Hva mangler?)_ — feilsvar: 6, 4, 7, 3  
   Forklaring: 5 + 5 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:5-5_
10. **7 + ? = 10** = **3** _(Hva mangler?)_ — feilsvar: 7, 4, 2, 5  
   Forklaring: 7 + 3 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:3-7_

## 🌱 Pluss til 20

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"add","a":[1,10],"b":[1,10]}`

55 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **1 + 2** = **3** — feilsvar: 4, 2, 13  
   Forklaring: 1 + 2 = 3  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:1+2_
2. **5 + 10** = **15** — feilsvar: 16, 14, 25, 5  
   Forklaring: 5 + 10 = 15  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:5+10_
3. **7 + 3** = **10** — feilsvar: 0, 20, 11, 9  
   Forklaring: 7 + 3 = 10  
   Hint: Tiervenner! Hvor mange mangler til 10?  
   _fakta-id: add:3+7_
4. **2 + 9** = **11** — feilsvar: 1, 21, 12, 10  
   Forklaring: 2 + 9 = 11 (9 + 1 = 10, så 1 til)  
   Hint: Fyll opp til hel tier: 9 + 1 = 10, så 1 til  
   _fakta-id: add:2+9_
5. **2 + 1** = **3** — feilsvar: 4, 2, 13  
   Forklaring: 2 + 1 = 3  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:1+2_
6. **9 + 6** = **15** — feilsvar: 5, 25, 16, 14  
   Forklaring: 9 + 6 = 15 (9 + 1 = 10, så 5 til)  
   Hint: Fyll opp til hel tier: 9 + 1 = 10, så 5 til  
   _fakta-id: add:6+9_
7. **6 + 1** = **7** — feilsvar: 8, 6, 17  
   Forklaring: 6 + 1 = 7  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:1+6_
8. **10 + 6** = **16** — feilsvar: 17, 15, 26, 6  
   Forklaring: 10 + 6 = 16  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:6+10_
9. **6 + 1** = **7** — feilsvar: 8, 6, 17  
   Forklaring: 6 + 1 = 7  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:1+6_
10. **10 + 1** = **11** — feilsvar: 12, 10, 21, 1  
   Forklaring: 10 + 1 = 11  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:1+10_

## 🍂 Minus til 20

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"sub","a":[1,20],"b":[1,10]}`

155 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **18 − 7** = **11** — feilsvar: 12, 10, 21, 1  
   Forklaring: 18 − 7 = 11  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:18-7_
2. **11 − 5** = **6** — feilsvar: 14, 16, 7, 5  
   Forklaring: 11 − 5 = 6 (11 − 1 = 10, så 4 til)  
   Hint: Gå ned til hel tier: 11 − 1 = 10, så 4 til  
   _fakta-id: sub:11-5_
3. **16 − 2** = **14** — feilsvar: 15, 13, 24, 4  
   Forklaring: 16 − 2 = 14  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:16-2_
4. **18 − 6** = **12** — feilsvar: 13, 11, 22, 2  
   Forklaring: 18 − 6 = 12  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:18-6_
5. **10 − 3** = **7** — feilsvar: 13, 17, 8, 6  
   Forklaring: 10 − 3 = 7, fordi 3 + 7 = 10  
   Hint: Tenk: hva må legges til 3 for å få 10?  
   _fakta-id: sub:10-3_
6. **17 − 9** = **8** — feilsvar: 12, 18, 9, 7  
   Forklaring: 17 − 9 = 8 (17 − 7 = 10, så 2 til)  
   Hint: Gå ned til hel tier: 17 − 7 = 10, så 2 til  
   _fakta-id: sub:17-9_
7. **13 − 8** = **5** — feilsvar: 15, 6, 4, 105  
   Forklaring: 13 − 8 = 5 (13 − 3 = 10, så 5 til)  
   Hint: Gå ned til hel tier: 13 − 3 = 10, så 5 til  
   _fakta-id: sub:13-8_
8. **9 − 9** = **0** — feilsvar: 1, 10, 9  
   Forklaring: 9 − 9 = 0  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:9-9_
9. **15 − 3** = **12** — feilsvar: 13, 11, 22, 2  
   Forklaring: 15 − 3 = 12  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:15-3_
10. **6 − 1** = **5** — feilsvar: 6, 4, 15  
   Forklaring: 6 − 1 = 5  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:6-1_

## 🪜 Pluss over tieren

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"add","a":[11,89],"b":[2,9],"cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **46 + 6** = **52** — feilsvar: 42, 62, 53, 51  
   Forklaring: 46 + 6 = 52 (46 + 4 = 50, så 2 til)  
   Hint: Fyll opp til hel tier: 46 + 4 = 50, så 2 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
2. **12 + 2** = **14** — feilsvar: 15, 13, 24, 4  
   Forklaring: 12 + 2 = 14  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:11-49_
3. **27 + 8** = **35** — feilsvar: 25, 45, 36, 34  
   Forklaring: 27 + 8 = 35 (27 + 3 = 30, så 5 til)  
   Hint: Fyll opp til hel tier: 27 + 3 = 30, så 5 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
4. **51 + 9** = **60** — feilsvar: 50, 70, 61, 59  
   Forklaring: 51 + 9 = 60  
   Hint: Tiervenner! Hvor mange mangler til 10?  
   _fakta-id: add:11-89+2-9:ones:50-89_
5. **64 + 5** = **69** — feilsvar: 70, 68, 79, 59  
   Forklaring: 64 + 5 = 69  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:50-89_
6. **65 + 8** = **73** — feilsvar: 63, 83, 74, 72  
   Forklaring: 65 + 8 = 73 (65 + 5 = 70, så 3 til)  
   Hint: Fyll opp til hel tier: 65 + 5 = 70, så 3 til  
   _fakta-id: add:11-89+2-9:ones:50-89_
7. **86 + 7** = **93** — feilsvar: 83, 103, 94, 92  
   Forklaring: 86 + 7 = 93 (86 + 4 = 90, så 3 til)  
   Hint: Fyll opp til hel tier: 86 + 4 = 90, så 3 til  
   _fakta-id: add:11-89+2-9:ones:50-89_
8. **36 + 9** = **45** — feilsvar: 35, 55, 46, 44  
   Forklaring: 36 + 9 = 45 (36 + 4 = 40, så 5 til)  
   Hint: Fyll opp til hel tier: 36 + 4 = 40, så 5 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
9. **65 + 5** = **70** — feilsvar: 60, 80, 71, 69  
   Forklaring: 65 + 5 = 70  
   Hint: Tiervenner! Hvor mange mangler til 10?  
   _fakta-id: add:11-89+2-9:ones:50-89_
10. **36 + 7** = **43** — feilsvar: 33, 53, 44, 42  
   Forklaring: 36 + 7 = 43 (36 + 4 = 40, så 3 til)  
   Hint: Fyll opp til hel tier: 36 + 4 = 40, så 3 til  
   _fakta-id: add:11-89+2-9:ones:11-49_

## 🪂 Minus over tieren

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"sub","a":[11,99],"b":[2,9],"cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **26 − 6** = **20** — feilsvar: 21, 19, 30, 10  
   Forklaring: 26 − 6 = 20  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_
2. **59 − 4** = **55** — feilsvar: 56, 54, 65, 45  
   Forklaring: 59 − 4 = 55  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:55-99_
3. **65 − 3** = **62** — feilsvar: 63, 61, 72, 52  
   Forklaring: 65 − 3 = 62  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:55-99_
4. **67 − 2** = **65** — feilsvar: 66, 64, 75, 55  
   Forklaring: 67 − 2 = 65  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:55-99_
5. **35 − 7** = **28** — feilsvar: 32, 38, 18, 29  
   Forklaring: 35 − 7 = 28 (35 − 5 = 30, så 2 til)  
   Hint: Gå ned til hel tier: 35 − 5 = 30, så 2 til  
   _fakta-id: sub:11-99-2-9:ones:11-54_
6. **88 − 6** = **82** — feilsvar: 83, 81, 92, 72  
   Forklaring: 88 − 6 = 82  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:55-99_
7. **65 − 8** = **57** — feilsvar: 63, 67, 47, 58  
   Forklaring: 65 − 8 = 57 (65 − 5 = 60, så 3 til)  
   Hint: Gå ned til hel tier: 65 − 5 = 60, så 3 til  
   _fakta-id: sub:11-99-2-9:ones:55-99_
8. **51 − 3** = **48** — feilsvar: 52, 58, 38, 49  
   Forklaring: 51 − 3 = 48 (51 − 1 = 50, så 2 til)  
   Hint: Gå ned til hel tier: 51 − 1 = 50, så 2 til  
   _fakta-id: sub:11-99-2-9:ones:11-54_
9. **50 − 6** = **44** — feilsvar: 56, 54, 34, 45  
   Forklaring: 50 − 6 = 44, fordi 6 + 44 = 50  
   Hint: Tenk: hva må legges til 6 for å få 50?  
   _fakta-id: sub:11-99-2-9:ones:11-54_
10. **69 − 9** = **60** — feilsvar: 61, 59, 70, 50  
   Forklaring: 69 − 9 = 60  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:55-99_

## 🎲 Blandet pluss og minus (blandestasjon)

Blander: Pluss til 20, Minus til 20, Pluss over tieren, Minus over tieren

218 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **8 − 5** = **3** — feilsvar: 4, 2, 13, 8  
   Forklaring: 8 − 5 = 3  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:8-5_
2. **3 − 3** = **0** — feilsvar: 1, 10, 3  
   Forklaring: 3 − 3 = 0  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:3-3_
3. **16 − 6** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 16 − 6 = 10  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:16-6_
4. **17 − 5** = **12** — feilsvar: 13, 11, 22, 2  
   Forklaring: 17 − 5 = 12  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:17-5_
5. **13 − 1** = **12** — feilsvar: 13, 11, 22, 2  
   Forklaring: 13 − 1 = 12  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:13-1_
6. **9 − 3** = **6** — feilsvar: 7, 5, 16, 9  
   Forklaring: 9 − 3 = 6  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:9-3_
7. **2 + 5** = **7** — feilsvar: 8, 6, 17, 5  
   Forklaring: 2 + 5 = 7  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:2+5_
8. **8 + 9** = **17** — feilsvar: 7, 27, 18, 16  
   Forklaring: 8 + 9 = 17 (9 + 1 = 10, så 7 til)  
   Hint: Fyll opp til hel tier: 9 + 1 = 10, så 7 til  
   _fakta-id: add:8+9_
9. **2 + 3** = **5** — feilsvar: 6, 4, 15, 3  
   Forklaring: 2 + 3 = 5  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:2+3_
10. **12 − 7** = **5** — feilsvar: 15, 6, 4, 105  
   Forklaring: 12 − 7 = 5 (12 − 2 = 10, så 5 til)  
   Hint: Gå ned til hel tier: 12 − 2 = 10, så 5 til  
   _fakta-id: sub:12-7_

## ⛰️ Pluss med to-sifrede

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"add","a":[11,60],"b":[11,39],"cross":["no","ones"],"bands":2,"maxSum":99}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **21 + 37** = **58** — feilsvar: 59, 57, 68, 48  
   Forklaring: 21 + 30 = 51, 51 + 7 = 58  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:no:11-35_
2. **35 + 26** = **61** — feilsvar: 51, 71, 62, 60  
   Forklaring: 35 + 20 = 55, 55 + 6 = 61  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:ones:11-35_
3. **38 + 36** = **74** — feilsvar: 64, 84, 75, 73  
   Forklaring: 38 + 30 = 68, 68 + 6 = 74  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:ones:36-60_
4. **28 + 20** = **48** — feilsvar: 49, 47, 58, 38  
   Forklaring: 28 + 20 = 48  
   Hint: Legg til tierne først  
   _fakta-id: add:11-60+11-39:no:11-35_
5. **41 + 15** = **56** — feilsvar: 57, 55, 66, 46  
   Forklaring: 41 + 10 = 51, 51 + 5 = 56  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:no:36-60_
6. **23 + 24** = **47** — feilsvar: 48, 46, 57, 37  
   Forklaring: 23 + 20 = 43, 43 + 4 = 47  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:no:11-35_
7. **28 + 14** = **42** — feilsvar: 32, 52, 43, 41  
   Forklaring: 28 + 10 = 38, 38 + 4 = 42  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:ones:11-35_
8. **52 + 26** = **78** — feilsvar: 79, 77, 88, 68  
   Forklaring: 52 + 20 = 72, 72 + 6 = 78  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:no:36-60_
9. **58 + 12** = **70** — feilsvar: 60, 80, 71, 69  
   Forklaring: 58 + 10 = 68, 68 + 2 = 70  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:ones:36-60_
10. **48 + 23** = **71** — feilsvar: 61, 81, 72, 70  
   Forklaring: 48 + 20 = 68, 68 + 3 = 71  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:ones:36-60_

## 🏔️ Minus med to-sifrede

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"sub","a":[21,99],"b":[11,59],"cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **91 − 33** = **58** — feilsvar: 62, 68, 48, 59  
   Forklaring: 91 − 30 = 61, 61 − 3 = 58  
   Hint: Trekk fra 30 først, så 3  
   _fakta-id: sub:21-99-11-59:ones:60-99_
2. **34 − 11** = **23** — feilsvar: 24, 22, 33, 13  
   Forklaring: 34 − 10 = 24, 24 − 1 = 23  
   Hint: Trekk fra 10 først, så 1  
   _fakta-id: sub:21-99-11-59:no:21-59_
3. **84 − 19** = **65** — feilsvar: 75, 55, 66, 64  
   Forklaring: 84 − 10 = 74, 74 − 9 = 65  
   Hint: Trekk fra 10 først, så 9  
   _fakta-id: sub:21-99-11-59:ones:60-99_
4. **85 − 34** = **51** — feilsvar: 52, 50, 61, 41  
   Forklaring: 85 − 30 = 55, 55 − 4 = 51  
   Hint: Trekk fra 30 først, så 4  
   _fakta-id: sub:21-99-11-59:no:60-99_
5. **62 − 44** = **18** — feilsvar: 22, 28, 8, 19  
   Forklaring: 62 − 40 = 22, 22 − 4 = 18  
   Hint: Trekk fra 40 først, så 4  
   _fakta-id: sub:21-99-11-59:ones:60-99_
6. **30 − 23** = **7** — feilsvar: 13, 17, 8, 6  
   Forklaring: 30 − 20 = 10, 10 − 3 = 7  
   Hint: Trekk fra 20 først, så 3  
   _fakta-id: sub:21-99-11-59:ones:21-59_
7. **35 − 16** = **19** — feilsvar: 21, 29, 9, 20  
   Forklaring: 35 − 10 = 25, 25 − 6 = 19  
   Hint: Trekk fra 10 først, så 6  
   _fakta-id: sub:21-99-11-59:ones:21-59_
8. **71 − 19** = **52** — feilsvar: 68, 62, 42, 53  
   Forklaring: 71 − 10 = 61, 61 − 9 = 52  
   Hint: Trekk fra 10 først, så 9  
   _fakta-id: sub:21-99-11-59:ones:60-99_
9. **31 − 16** = **15** — feilsvar: 25, 5, 16, 14  
   Forklaring: 31 − 10 = 21, 21 − 6 = 15  
   Hint: Trekk fra 10 først, så 6  
   _fakta-id: sub:21-99-11-59:ones:21-59_
10. **53 − 30** = **23** — feilsvar: 24, 22, 33, 13  
   Forklaring: 53 − 30 = 23  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:21-99-11-59:no:21-59_

# Grein: ✖️ Gangetabellen

## 2️⃣ 2-gangen

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"mul","a":[2,2],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2 · 4** = **8** — feilsvar: 10, 6, 12, 4  
   Forklaring: 2 · 4 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
2. **2 · 6** = **12** — feilsvar: 14, 10, 18, 6  
   Forklaring: 2 · 6 = 12 (3 · 2 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 3 · 2  
   _fakta-id: mul:2x6_
3. **5 · 2** = **10** — feilsvar: 15, 5, 12, 8  
   Forklaring: 5 · 2 = 10 (5 + 5 = 10)  
   Hint: Tenk dobbelt av 5  
   _fakta-id: mul:2x5_
4. **2 · 6** = **12** — feilsvar: 14, 10, 18, 6  
   Forklaring: 2 · 6 = 12 (3 · 2 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 3 · 2  
   _fakta-id: mul:2x6_
5. **2 · 3** = **6** — feilsvar: 8, 4, 9, 3  
   Forklaring: 2 · 3 = 6 (4 + 2 = 6)  
   Hint: Tenk 2 · 2 + 2  
   _fakta-id: mul:2x3_
6. **2 · 5** = **10** — feilsvar: 12, 8, 15, 5  
   Forklaring: 2 · 5 = 10 (5 + 5 = 10)  
   Hint: Tenk dobbelt av 5  
   _fakta-id: mul:2x5_
7. **2 · 4** = **8** — feilsvar: 10, 6, 12, 4  
   Forklaring: 2 · 4 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
8. **2 · 8** = **16** — feilsvar: 18, 14, 24, 8  
   Forklaring: 2 · 8 = 16 (4 · 2 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 4 · 2  
   _fakta-id: mul:2x8_
9. **2 · 4** = **8** — feilsvar: 10, 6, 12, 4  
   Forklaring: 2 · 4 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
10. **7 · 2** = **14** — feilsvar: 21, 7, 16, 12  
   Forklaring: 7 · 2 = 14 (10 + 4 = 14)  
   Hint: Tenk 5 · 2 + 2 · 2  
   _fakta-id: mul:2x7_

## 5️⃣ 5-gangen

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"mul","a":[5,5],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **5 · 3** = **15** — feilsvar: 20, 10, 18, 12  
   Forklaring: 5 · 3 = 15 (10 + 5 = 15)  
   Hint: Tenk 2 · 5 + 5  
   _fakta-id: mul:3x5_
2. **4 · 5** = **20** — feilsvar: 24, 16, 25, 15  
   Forklaring: 4 · 5 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_
3. **5 · 6** = **30** — feilsvar: 35, 25, 36, 24  
   Forklaring: 5 · 6 = 30 (3 · 5 = 15, og dobbelt av 15 er 30)  
   Hint: Tenk dobbelt av 3 · 5  
   _fakta-id: mul:5x6_
4. **5 · 10** = **50** — feilsvar: 55, 45, 60, 40  
   Forklaring: 5 · 10 = 50 (10 · 10 = 100, og halvparten er 50)  
   Hint: Tenk halvparten av 10 · 10  
   _fakta-id: mul:5x10_
5. **10 · 5** = **50** — feilsvar: 60, 40, 55, 45  
   Forklaring: 10 · 5 = 50 (10 · 10 = 100, og halvparten er 50)  
   Hint: Tenk halvparten av 10 · 10  
   _fakta-id: mul:5x10_
6. **5 · 4** = **20** — feilsvar: 25, 15, 24, 16  
   Forklaring: 5 · 4 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_
7. **5 · 7** = **35** — feilsvar: 40, 30, 42, 28  
   Forklaring: 5 · 7 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_
8. **5 · 2** = **10** — feilsvar: 15, 5, 12, 8  
   Forklaring: 5 · 2 = 10 (5 + 5 = 10)  
   Hint: Tenk dobbelt av 5  
   _fakta-id: mul:2x5_
9. **2 · 5** = **10** — feilsvar: 12, 8, 15, 5  
   Forklaring: 2 · 5 = 10 (5 + 5 = 10)  
   Hint: Tenk dobbelt av 5  
   _fakta-id: mul:2x5_
10. **5 · 8** = **40** — feilsvar: 45, 35, 48, 32  
   Forklaring: 5 · 8 = 40 (4 · 5 = 20, og dobbelt av 20 er 40)  
   Hint: Tenk dobbelt av 4 · 5  
   _fakta-id: mul:5x8_

## 🔟 10-gangen

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"mul","a":[10,10],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2 · 10** = **20** — feilsvar: 22, 18, 30, 10  
   Forklaring: 2 · 10 = 20 (10 + 10 = 20)  
   Hint: Tenk dobbelt av 10  
   _fakta-id: mul:2x10_
2. **3 · 10** = **30** — feilsvar: 33, 27, 40, 20  
   Forklaring: 3 · 10 = 30 (20 + 10 = 30)  
   Hint: Tenk 2 · 10 + 10  
   _fakta-id: mul:3x10_
3. **10 · 8** = **80** — feilsvar: 90, 70, 88, 72  
   Forklaring: 10 · 8 = 80 (4 · 10 = 40, og dobbelt av 40 er 80)  
   Hint: Tenk dobbelt av 4 · 10  
   _fakta-id: mul:8x10_
4. **10 · 2** = **20** — feilsvar: 30, 10, 22, 18  
   Forklaring: 10 · 2 = 20 (10 + 10 = 20)  
   Hint: Tenk dobbelt av 10  
   _fakta-id: mul:2x10_
5. **5 · 10** = **50** — feilsvar: 55, 45, 60, 40  
   Forklaring: 5 · 10 = 50 (10 · 10 = 100, og halvparten er 50)  
   Hint: Tenk halvparten av 10 · 10  
   _fakta-id: mul:5x10_
6. **9 · 10** = **90** — feilsvar: 99, 81, 100, 80  
   Forklaring: 9 · 10 = 90 (100 − 10 = 90)  
   Hint: Tenk 10 · 10 − 10  
   _fakta-id: mul:9x10_
7. **10 · 3** = **30** — feilsvar: 40, 20, 33, 27  
   Forklaring: 10 · 3 = 30 (20 + 10 = 30)  
   Hint: Tenk 2 · 10 + 10  
   _fakta-id: mul:3x10_
8. **10 · 6** = **60** — feilsvar: 70, 50, 66, 54  
   Forklaring: 10 · 6 = 60 (3 · 10 = 30, og dobbelt av 30 er 60)  
   Hint: Tenk dobbelt av 3 · 10  
   _fakta-id: mul:6x10_
9. **10 · 8** = **80** — feilsvar: 90, 70, 88, 72  
   Forklaring: 10 · 8 = 80 (4 · 10 = 40, og dobbelt av 40 er 80)  
   Hint: Tenk dobbelt av 4 · 10  
   _fakta-id: mul:8x10_
10. **10 · 9** = **90** — feilsvar: 100, 80, 99, 81  
   Forklaring: 10 · 9 = 90 (100 − 10 = 90)  
   Hint: Tenk 10 · 10 − 10  
   _fakta-id: mul:9x10_

## 🎲 Blandet 2, 5 og 10 (blandestasjon)

Blander: 2-gangen, 5-gangen, 10-gangen

27 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **3 · 10** = **30** — feilsvar: 33, 27, 40, 20  
   Forklaring: 3 · 10 = 30 (20 + 10 = 30)  
   Hint: Tenk 2 · 10 + 10  
   _fakta-id: mul:3x10_
2. **10 · 4** = **40** — feilsvar: 50, 30, 44, 36  
   Forklaring: 10 · 4 = 40 (2 · 10 = 20, og dobbelt av 20 er 40)  
   Hint: Tenk dobbelt av 2 · 10  
   _fakta-id: mul:4x10_
3. **10 · 10** = **100** — feilsvar: 110, 90, 99, 20  
   Forklaring: 10 · 10 = 100 (10 · 10 = 100)  
   Hint: Legg til en null  
   _fakta-id: mul:10x10_
4. **10 · 8** = **80** — feilsvar: 90, 70, 88, 72  
   Forklaring: 10 · 8 = 80 (4 · 10 = 40, og dobbelt av 40 er 80)  
   Hint: Tenk dobbelt av 4 · 10  
   _fakta-id: mul:8x10_
5. **2 · 7** = **14** — feilsvar: 16, 12, 21, 7  
   Forklaring: 2 · 7 = 14 (10 + 4 = 14)  
   Hint: Tenk 5 · 2 + 2 · 2  
   _fakta-id: mul:2x7_
6. **4 · 10** = **40** — feilsvar: 44, 36, 50, 30  
   Forklaring: 4 · 10 = 40 (2 · 10 = 20, og dobbelt av 20 er 40)  
   Hint: Tenk dobbelt av 2 · 10  
   _fakta-id: mul:4x10_
7. **10 · 10** = **100** — feilsvar: 110, 90, 99, 20  
   Forklaring: 10 · 10 = 100 (10 · 10 = 100)  
   Hint: Legg til en null  
   _fakta-id: mul:10x10_
8. **5 · 9** = **45** — feilsvar: 50, 40, 54, 36  
   Forklaring: 5 · 9 = 45 (50 − 5 = 45)  
   Hint: Tenk 10 · 5 − 5  
   _fakta-id: mul:5x9_
9. **5 · 7** = **35** — feilsvar: 40, 30, 42, 28  
   Forklaring: 5 · 7 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_
10. **2 · 7** = **14** — feilsvar: 16, 12, 21, 7  
   Forklaring: 2 · 7 = 14 (10 + 4 = 14)  
   Hint: Tenk 5 · 2 + 2 · 2  
   _fakta-id: mul:2x7_

## 3️⃣ 3-gangen

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"mul","a":[3,3],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **7 · 3** = **21** — feilsvar: 28, 14, 24, 18  
   Forklaring: 7 · 3 = 21 (15 + 6 = 21)  
   Hint: Tenk 5 · 3 + 2 · 3  
   _fakta-id: mul:3x7_
2. **4 · 3** = **12** — feilsvar: 16, 8, 15, 9  
   Forklaring: 4 · 3 = 12 (2 · 3 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 2 · 3  
   _fakta-id: mul:3x4_
3. **3 · 3** = **9** — feilsvar: 12, 6, 8  
   Forklaring: 3 · 3 = 9 (6 + 3 = 9)  
   Hint: Tenk 2 · 3 + 3  
   _fakta-id: mul:3x3_
4. **2 · 3** = **6** — feilsvar: 8, 4, 9, 3  
   Forklaring: 2 · 3 = 6 (4 + 2 = 6)  
   Hint: Tenk 2 · 2 + 2  
   _fakta-id: mul:2x3_
5. **3 · 3** = **9** — feilsvar: 12, 6, 8  
   Forklaring: 3 · 3 = 9 (6 + 3 = 9)  
   Hint: Tenk 2 · 3 + 3  
   _fakta-id: mul:3x3_
6. **3 · 3** = **9** — feilsvar: 12, 6, 8  
   Forklaring: 3 · 3 = 9 (6 + 3 = 9)  
   Hint: Tenk 2 · 3 + 3  
   _fakta-id: mul:3x3_
7. **7 · 3** = **21** — feilsvar: 28, 14, 24, 18  
   Forklaring: 7 · 3 = 21 (15 + 6 = 21)  
   Hint: Tenk 5 · 3 + 2 · 3  
   _fakta-id: mul:3x7_
8. **3 · 1** = **3** — feilsvar: 6, 0, 4, 2  
   Forklaring: 3 · 1 = 3 (2 + 1 = 3)  
   Hint: Tenk 2 · 1 + 1  
   _fakta-id: mul:1x3_
9. **3 · 4** = **12** — feilsvar: 15, 9, 16, 8  
   Forklaring: 3 · 4 = 12 (2 · 3 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 2 · 3  
   _fakta-id: mul:3x4_
10. **5 · 3** = **15** — feilsvar: 20, 10, 18, 12  
   Forklaring: 5 · 3 = 15 (10 + 5 = 15)  
   Hint: Tenk 2 · 5 + 5  
   _fakta-id: mul:3x5_

## 4️⃣ 4-gangen

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"mul","a":[4,4],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2 · 4** = **8** — feilsvar: 10, 6, 12, 4  
   Forklaring: 2 · 4 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
2. **4 · 7** = **28** — feilsvar: 32, 24, 35, 21  
   Forklaring: 4 · 7 = 28 (20 + 8 = 28)  
   Hint: Tenk 5 · 4 + 2 · 4  
   _fakta-id: mul:4x7_
3. **4 · 4** = **16** — feilsvar: 20, 12, 15, 8  
   Forklaring: 4 · 4 = 16 (2 · 4 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 2 · 4  
   _fakta-id: mul:4x4_
4. **3 · 4** = **12** — feilsvar: 15, 9, 16, 8  
   Forklaring: 3 · 4 = 12 (2 · 3 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 2 · 3  
   _fakta-id: mul:3x4_
5. **4 · 5** = **20** — feilsvar: 24, 16, 25, 15  
   Forklaring: 4 · 5 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_
6. **4 · 6** = **24** — feilsvar: 28, 20, 30, 18  
   Forklaring: 4 · 6 = 24 (3 · 4 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 3 · 4  
   _fakta-id: mul:4x6_
7. **4 · 4** = **16** — feilsvar: 20, 12, 15, 8  
   Forklaring: 4 · 4 = 16 (2 · 4 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 2 · 4  
   _fakta-id: mul:4x4_
8. **2 · 4** = **8** — feilsvar: 10, 6, 12, 4  
   Forklaring: 2 · 4 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
9. **4 · 1** = **4** — feilsvar: 8, 0, 5, 3  
   Forklaring: 4 · 1 = 4 (2 · 1 = 2, og dobbelt av 2 er 4)  
   Hint: Tenk dobbelt av 2 · 1  
   _fakta-id: mul:1x4_
10. **5 · 4** = **20** — feilsvar: 25, 15, 24, 16  
   Forklaring: 5 · 4 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_

## 🎲 Blandet 2, 3, 4, 5 og 10 (blandestasjon)

Blander: 2-gangen, 5-gangen, 10-gangen, 3-gangen, 4-gangen

40 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **5 · 1** = **5** — feilsvar: 10, 0, 6, 4  
   Forklaring: 5 · 1 = 5 (10 · 1 = 10, og halvparten er 5)  
   Hint: Tenk halvparten av 10 · 1  
   _fakta-id: mul:1x5_
2. **1 · 4** = **4** — feilsvar: 5, 3, 8, 0  
   Forklaring: 1 · 4 = 4 (2 · 1 = 2, og dobbelt av 2 er 4)  
   Hint: Tenk dobbelt av 2 · 1  
   _fakta-id: mul:1x4_
3. **10 · 9** = **90** — feilsvar: 100, 80, 99, 81  
   Forklaring: 10 · 9 = 90 (100 − 10 = 90)  
   Hint: Tenk 10 · 10 − 10  
   _fakta-id: mul:9x10_
4. **10 · 4** = **40** — feilsvar: 50, 30, 44, 36  
   Forklaring: 10 · 4 = 40 (2 · 10 = 20, og dobbelt av 20 er 40)  
   Hint: Tenk dobbelt av 2 · 10  
   _fakta-id: mul:4x10_
5. **8 · 3** = **24** — feilsvar: 32, 16, 27, 21  
   Forklaring: 8 · 3 = 24 (4 · 3 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 4 · 3  
   _fakta-id: mul:3x8_
6. **3 · 3** = **9** — feilsvar: 12, 6, 8  
   Forklaring: 3 · 3 = 9 (6 + 3 = 9)  
   Hint: Tenk 2 · 3 + 3  
   _fakta-id: mul:3x3_
7. **5 · 4** = **20** — feilsvar: 25, 15, 24, 16  
   Forklaring: 5 · 4 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_
8. **4 · 6** = **24** — feilsvar: 28, 20, 30, 18  
   Forklaring: 4 · 6 = 24 (3 · 4 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 3 · 4  
   _fakta-id: mul:4x6_
9. **5 · 5** = **25** — feilsvar: 30, 20, 24, 10  
   Forklaring: 5 · 5 = 25 (10 · 5 = 50, og halvparten er 25)  
   Hint: Tenk halvparten av 10 · 5  
   _fakta-id: mul:5x5_
10. **4 · 1** = **4** — feilsvar: 8, 0, 5, 3  
   Forklaring: 4 · 1 = 4 (2 · 1 = 2, og dobbelt av 2 er 4)  
   Hint: Tenk dobbelt av 2 · 1  
   _fakta-id: mul:1x4_

# Grein: ➗ Dele likt

## 🍕 Dele på 2, 5 og 10

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"div","divisors":[2,5,10],"quotient":[1,10]}`

30 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **40 : 5** = **8** — feilsvar: 9, 7, 5, 10  
   Forklaring: 40 : 5 = 8, fordi 5 · 8 = 40  
   Hint: Hvilket tall ganger 5 blir 40?  
   _fakta-id: div:40:5_
2. **5 : 5** = **1** — feilsvar: 2, 0, 5, 3  
   Forklaring: 5 : 5 = 1, fordi 5 · 1 = 5  
   Hint: Hvilket tall ganger 5 blir 5?  
   _fakta-id: div:5:5_
3. **12 : 2** = **6** — feilsvar: 7, 5, 2, 8  
   Forklaring: 12 : 2 = 6, fordi 2 · 6 = 12  
   Hint: Hvilket tall ganger 2 blir 12?  
   _fakta-id: div:12:2_
4. **6 : 2** = **3** — feilsvar: 4, 2, 5, 1  
   Forklaring: 6 : 2 = 3, fordi 2 · 3 = 6  
   Hint: Hvilket tall ganger 2 blir 6?  
   _fakta-id: div:6:2_
5. **35 : 5** = **7** — feilsvar: 8, 6, 5, 9  
   Forklaring: 35 : 5 = 7, fordi 5 · 7 = 35  
   Hint: Hvilket tall ganger 5 blir 35?  
   _fakta-id: div:35:5_
6. **100 : 10** = **10** — feilsvar: 11, 9, 12, 8  
   Forklaring: 100 : 10 = 10, fordi 10 · 10 = 100  
   Hint: Hvilket tall ganger 10 blir 100?  
   _fakta-id: div:100:10_
7. **16 : 2** = **8** — feilsvar: 9, 7, 2, 10  
   Forklaring: 16 : 2 = 8, fordi 2 · 8 = 16  
   Hint: Hvilket tall ganger 2 blir 16?  
   _fakta-id: div:16:2_
8. **35 : 5** = **7** — feilsvar: 8, 6, 5, 9  
   Forklaring: 35 : 5 = 7, fordi 5 · 7 = 35  
   Hint: Hvilket tall ganger 5 blir 35?  
   _fakta-id: div:35:5_
9. **90 : 10** = **9** — feilsvar: 10, 8, 11, 7  
   Forklaring: 90 : 10 = 9, fordi 10 · 9 = 90  
   Hint: Hvilket tall ganger 10 blir 90?  
   _fakta-id: div:90:10_
10. **90 : 10** = **9** — feilsvar: 10, 8, 11, 7  
   Forklaring: 90 : 10 = 9, fordi 10 · 9 = 90  
   Hint: Hvilket tall ganger 10 blir 90?  
   _fakta-id: div:90:10_

## 🍰 Dele på 3 og 4

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"div","divisors":[3,4],"quotient":[1,10]}`

20 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **4 : 4** = **1** — feilsvar: 2, 0, 4, 3  
   Forklaring: 4 : 4 = 1, fordi 4 · 1 = 4  
   Hint: Hvilket tall ganger 4 blir 4?  
   _fakta-id: div:4:4_
2. **20 : 4** = **5** — feilsvar: 6, 4, 7, 3  
   Forklaring: 20 : 4 = 5, fordi 4 · 5 = 20  
   Hint: Hvilket tall ganger 4 blir 20?  
   _fakta-id: div:20:4_
3. **12 : 4** = **3** — feilsvar: 4, 2, 5, 1  
   Forklaring: 12 : 4 = 3, fordi 4 · 3 = 12  
   Hint: Hvilket tall ganger 4 blir 12?  
   _fakta-id: div:12:4_
4. **24 : 4** = **6** — feilsvar: 7, 5, 4, 8  
   Forklaring: 24 : 4 = 6, fordi 4 · 6 = 24  
   Hint: Hvilket tall ganger 4 blir 24?  
   _fakta-id: div:24:4_
5. **21 : 3** = **7** — feilsvar: 8, 6, 3, 9  
   Forklaring: 21 : 3 = 7, fordi 3 · 7 = 21  
   Hint: Hvilket tall ganger 3 blir 21?  
   _fakta-id: div:21:3_
6. **20 : 4** = **5** — feilsvar: 6, 4, 7, 3  
   Forklaring: 20 : 4 = 5, fordi 4 · 5 = 20  
   Hint: Hvilket tall ganger 4 blir 20?  
   _fakta-id: div:20:4_
7. **12 : 3** = **4** — feilsvar: 5, 3, 6, 2  
   Forklaring: 12 : 3 = 4, fordi 3 · 4 = 12  
   Hint: Hvilket tall ganger 3 blir 12?  
   _fakta-id: div:12:3_
8. **40 : 4** = **10** — feilsvar: 11, 9, 4, 12  
   Forklaring: 40 : 4 = 10, fordi 4 · 10 = 40  
   Hint: Hvilket tall ganger 4 blir 40?  
   _fakta-id: div:40:4_
9. **36 : 4** = **9** — feilsvar: 10, 8, 4, 11  
   Forklaring: 36 : 4 = 9, fordi 4 · 9 = 36  
   Hint: Hvilket tall ganger 4 blir 36?  
   _fakta-id: div:36:4_
10. **16 : 4** = **4** — feilsvar: 5, 3, 6, 2  
   Forklaring: 16 : 4 = 4, fordi 4 · 4 = 16  
   Hint: Hvilket tall ganger 4 blir 16?  
   _fakta-id: div:16:4_

# Grein: 📖 Brøk, penger og tekst

## 🍫 Halvparten og fjerdedel

Kompetansemål: 5. Halvparten og fjerdedel: brøk som del av en helhet

Generator: `{"type":"fracof","den":[2,4]}`

6 fakta. Stasjonens oppgavetekst: «Brøk av mengde»

1. **2/3 av 9** = **6** _(Brøk av mengde)_ — feilsvar: 3, 18, 9  
   Forklaring: 9 : 3 = 3, og 3 · 2 = 6  
   Hint: Del 9 i 3 like deler, ta 2 av dem  
   _fakta-id: fracof:2/3_
2. **1/4 av 4** = **1** _(Brøk av mengde)_ — feilsvar: 16, 3, 2, 4  
   Forklaring: 4 : 4 = 1  
   Hint: Del 4 i 4 like deler  
   _fakta-id: fracof:1/4_
3. **3/4 av 16** = **12** _(Brøk av mengde)_ — feilsvar: 4, 48, 16, 8  
   Forklaring: 16 : 4 = 4, og 4 · 3 = 12  
   Hint: Del 16 i 4 like deler, ta 3 av dem  
   _fakta-id: fracof:3/4_
4. **2/3 av 9** = **6** _(Brøk av mengde)_ — feilsvar: 3, 18, 9  
   Forklaring: 9 : 3 = 3, og 3 · 2 = 6  
   Hint: Del 9 i 3 like deler, ta 2 av dem  
   _fakta-id: fracof:2/3_
5. **3/4 av 20** = **15** _(Brøk av mengde)_ — feilsvar: 5, 60, 20, 10  
   Forklaring: 20 : 4 = 5, og 5 · 3 = 15  
   Hint: Del 20 i 4 like deler, ta 3 av dem  
   _fakta-id: fracof:3/4_
6. **1/4 av 8** = **2** _(Brøk av mengde)_ — feilsvar: 32, 6, 3, 4  
   Forklaring: 8 : 4 = 2  
   Hint: Del 8 i 4 like deler  
   _fakta-id: fracof:1/4_
7. **2/4 av 16** = **8** _(Brøk av mengde)_ — feilsvar: 4, 32, 12  
   Forklaring: 16 : 4 = 4, og 4 · 2 = 8  
   Hint: Del 16 i 4 like deler, ta 2 av dem  
   _fakta-id: fracof:2/4_
8. **2/4 av 4** = **2** _(Brøk av mengde)_ — feilsvar: 1, 8, 3  
   Forklaring: 4 : 4 = 1, og 1 · 2 = 2  
   Hint: Del 4 i 4 like deler, ta 2 av dem  
   _fakta-id: fracof:2/4_
9. **2/3 av 6** = **4** _(Brøk av mengde)_ — feilsvar: 2, 12, 6  
   Forklaring: 6 : 3 = 2, og 2 · 2 = 4  
   Hint: Del 6 i 3 like deler, ta 2 av dem  
   _fakta-id: fracof:2/3_
10. **1/4 av 4** = **1** _(Brøk av mengde)_ — feilsvar: 16, 3, 2, 4  
   Forklaring: 4 : 4 = 1  
   Hint: Del 4 i 4 like deler  
   _fakta-id: fracof:1/4_

## 🪙 Penger

Kompetansemål: 6. Regne med penger og løse enkle tekstoppgaver

Generator: `{"type":"money","modes":["coins","change","price","sum"],"sizes":["s"]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **Varen koster 67 kr. Du betaler 100 kr.** = **33** _(Hvor mye får du tilbake?)_ — feilsvar: 167, 43, 23, 34  
   Forklaring: 100 − 67 = 33 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s_
2. **3 tikroner + 4 femkroner + 1 enkrone** = **51** _(Hvor mange kroner er det?)_ — feilsvar: 8, 61, 41, 56  
   Forklaring: 3 · 10 + 4 · 5 + 1 · 1 = 51 kr  
   Hint: Regn ut hvor mye hver slags mynt eller seddel er verdt  
   _fakta-id: money:coins:s_
3. **Varen koster 22 kr. Du betaler 100 kr.** = **78** _(Hvor mye får du tilbake?)_ — feilsvar: 122, 88, 68, 79  
   Forklaring: 100 − 22 = 78 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s_
4. **3 tikroner + 3 femkroner + 2 enkroner** = **47** _(Hvor mange kroner er det?)_ — feilsvar: 8, 57, 37, 52  
   Forklaring: 3 · 10 + 3 · 5 + 2 · 1 = 47 kr  
   Hint: Regn ut hvor mye hver slags mynt eller seddel er verdt  
   _fakta-id: money:coins:s_
5. **2 kuler à 3 kr** = **6** _(Hva koster det til sammen? (kr))_ — feilsvar: 5, 9, 3, 16  
   Forklaring: 2 · 3 = 6 kr  
   Hint: 2 ganger prisen for én  
   _fakta-id: money:price:s_
6. **4 kuler à 6 kr** = **24** _(Hva koster det til sammen? (kr))_ — feilsvar: 10, 30, 18, 34  
   Forklaring: 4 · 6 = 24 kr  
   Hint: 4 ganger prisen for én  
   _fakta-id: money:price:s_
7. **42 kr + 47 kr + 46 kr** = **135** _(Hvor mye er det til sammen?)_ — feilsvar: 145, 125, 136, 89  
   Forklaring: 42 + 47 + 46 = 135 kr  
   Hint: Legg sammen to og to  
   _fakta-id: money:sum:s_
8. **4 tikroner + 1 femkrone + 1 enkrone** = **46** _(Hvor mange kroner er det?)_ — feilsvar: 6, 56, 36, 51  
   Forklaring: 4 · 10 + 1 · 5 + 1 · 1 = 46 kr  
   Hint: Regn ut hvor mye hver slags mynt eller seddel er verdt  
   _fakta-id: money:coins:s_
9. **4 kuler à 2 kr** = **8** _(Hva koster det til sammen? (kr))_ — feilsvar: 6, 10, 18  
   Forklaring: 4 · 2 = 8 kr  
   Hint: 4 ganger prisen for én  
   _fakta-id: money:price:s_
10. **2 tikroner + 4 femkroner + 1 enkrone** = **41** _(Hvor mange kroner er det?)_ — feilsvar: 7, 51, 31, 46  
   Forklaring: 2 · 10 + 4 · 5 + 1 · 1 = 41 kr  
   Hint: Regn ut hvor mye hver slags mynt eller seddel er verdt  
   _fakta-id: money:coins:s_

## 📝 Tekstoppgaver

Kompetansemål: 6. Regne med penger og løse enkle tekstoppgaver

Generator: `{"type":"story","ops":["join","take","diff","missing","groups","share"],"sizes":["s","m"]}`

12 fakta. Stasjonens oppgavetekst: «Les og regn ut»

1. **Jonas har 63 epler, men trenger 87. Hvor mange mangler han?** = **24** _(Les og regn ut)_ — feilsvar: 150, 34, 14, 25  
   Forklaring: 87 − 63 = 24  
   Hint: Hvor mange til trenger du? Regn forskjellen  
   _fakta-id: story:missing:m_
2. **Emil har 4 perler, men trenger 8. Hvor mange mangler han?** = **4** _(Les og regn ut)_ — feilsvar: 12, 14, 5  
   Forklaring: 8 − 4 = 4  
   Hint: Hvor mange til trenger du? Regn forskjellen  
   _fakta-id: story:missing:s_
3. **Det er 7 esker med 7 kuler i hver. Hvor mange kuler er det til sammen?** = **49** _(Les og regn ut)_ — feilsvar: 14, 56, 42, 59  
   Forklaring: 7 · 7 = 49  
   Hint: Like store grupper – gang  
   _fakta-id: story:groups:m_
4. **Det er 8 poser med 7 steiner i hver. Hvor mange steiner er det til sammen?** = **56** _(Les og regn ut)_ — feilsvar: 15, 63, 49, 66  
   Forklaring: 8 · 7 = 56  
   Hint: Like store grupper – gang  
   _fakta-id: story:groups:m_
5. **Mia har 31 ballonger. Hun gir bort 25. Hvor mange har hun igjen?** = **6** _(Les og regn ut)_ — feilsvar: 56, 16, 7  
   Forklaring: 31 − 25 = 6  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:m_
6. **Nora har 3 epler. Hun får 4 til. Hvor mange har hun nå?** = **7** _(Les og regn ut)_ — feilsvar: 1, 17, 8  
   Forklaring: 3 + 4 = 7  
   Hint: Får flere – legg sammen  
   _fakta-id: story:join:s_
7. **Selma har 12 fotballkort. Hun får 4 til. Hvor mange har hun nå?** = **16** _(Les og regn ut)_ — feilsvar: 8, 26, 6, 17  
   Forklaring: 12 + 4 = 16  
   Hint: Får flere – legg sammen  
   _fakta-id: story:join:s_
8. **Mia har 5 kuler. Jonas har 4. Hvor mange flere har Mia?** = **1** _(Les og regn ut)_ — feilsvar: 9, 11, 0, 2  
   Forklaring: 5 − 4 = 1  
   Hint: Hvor mye større er det ene? Regn forskjellen (minus)  
   _fakta-id: story:diff:s_
9. **Det er 3 esker med 5 klistremerker i hver. Hvor mange klistremerker er det til sammen?** = **15** _(Les og regn ut)_ — feilsvar: 8, 20, 10, 25  
   Forklaring: 3 · 5 = 15  
   Hint: Like store grupper – gang  
   _fakta-id: story:groups:s_
10. **Lars har 3 klistremerker. Han gir bort 2. Hvor mange har han igjen?** = **1** _(Les og regn ut)_ — feilsvar: 5, 11, 2  
   Forklaring: 3 − 2 = 1  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:s_

## 🐲 Portvokteren (portvokter: blander alt)

376 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **77 − 26** = **51** — feilsvar: 52, 50, 61, 41  
   Forklaring: 77 − 20 = 57, 57 − 6 = 51  
   Hint: Trekk fra 20 først, så 6  
   _fakta-id: sub:21-99-11-59:no:60-99_
2. **1/4 av 16** = **4** _(Brøk av mengde)_ — feilsvar: 64, 12, 5, 3  
   Forklaring: 16 : 4 = 4  
   Hint: Del 16 i 4 like deler  
   _fakta-id: fracof:1/4_
3. **9 + 4** = **13** — feilsvar: 3, 23, 14, 12  
   Forklaring: 9 + 4 = 13 (9 + 1 = 10, så 3 til)  
   Hint: Fyll opp til hel tier: 9 + 1 = 10, så 3 til  
   _fakta-id: add:4+9_
4. **11 − 9** = **2** — feilsvar: 18, 12, 3, 1  
   Forklaring: 11 − 9 = 2 (11 − 1 = 10, så 8 til)  
   Hint: Gå ned til hel tier: 11 − 1 = 10, så 8 til  
   _fakta-id: sub:11-9_
5. **8 + 7** = **15** — feilsvar: 5, 25, 16, 14  
   Forklaring: 8 + 7 = 15 (8 + 2 = 10, så 5 til)  
   Hint: Fyll opp til hel tier: 8 + 2 = 10, så 5 til  
   _fakta-id: add:7+8_
6. **18 − 1** = **17** — feilsvar: 18, 16, 27, 7  
   Forklaring: 18 − 1 = 17  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:18-1_
7. **8 − 7** = **1** — feilsvar: 2, 0, 11, 8  
   Forklaring: 8 − 7 = 1  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:8-7_
8. **1 + 6** = **7** — feilsvar: 8, 6, 17  
   Forklaring: 1 + 6 = 7  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:1+6_
9. **40, 45, ?, 55, 60** = **50** _(Hvilket tall mangler?)_ — feilsvar: 51, 49, 61, 55  
   Forklaring: 45 + 5 = 50  
   Hint: Hopp 5 om gangen – du legger til 5 hver gang  
   _fakta-id: seq:s5:up:mid:0-44_
10. **97 ? 87** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 97 > 87  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:head_

