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

1. **55, 60, ?, 70, 75** = **65** _(Hvilket tall mangler?)_ — feilsvar: 66, 64, 76, 70  
   Forklaring: 60 + 5 = 65  
   Hint: Hopp 5 om gangen – du legger til 5 hver gang  
   _fakta-id: seq:s5:up:mid:45-90_
2. **80, 90, 100, ?** = **110** _(Hvilket tall kommer så?)_ — feilsvar: 111, 109, 120, 101  
   Forklaring: 100 + 10 = 110  
   Hint: Hopp 10 om gangen – du legger til 10 hver gang  
   _fakta-id: seq:s10:up:next:45-90_
3. **60, 70, ?, 90, 100** = **80** _(Hvilket tall mangler?)_ — feilsvar: 81, 79, 90, 101  
   Forklaring: 70 + 10 = 80  
   Hint: Hopp 10 om gangen – du legger til 10 hver gang  
   _fakta-id: seq:s10:up:mid:45-90_
4. **52, 54, ?, 58, 60** = **56** _(Hvilket tall mangler?)_ — feilsvar: 57, 55, 61, 58  
   Forklaring: 54 + 2 = 56  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:mid:45-90_
5. **62, 64, 66, ?** = **68** _(Hvilket tall kommer så?)_ — feilsvar: 69, 67, 70  
   Forklaring: 66 + 2 = 68  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:next:45-90_
6. **4, 6, ?, 10, 12** = **8** _(Hvilket tall mangler?)_ — feilsvar: 9, 7, 13, 10  
   Forklaring: 6 + 2 = 8  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:mid:0-44_
7. **55, 60, ?, 70, 75** = **65** _(Hvilket tall mangler?)_ — feilsvar: 66, 64, 76, 70  
   Forklaring: 60 + 5 = 65  
   Hint: Hopp 5 om gangen – du legger til 5 hver gang  
   _fakta-id: seq:s5:up:mid:45-90_
8. **30, 32, 34, ?** = **36** _(Hvilket tall kommer så?)_ — feilsvar: 37, 35, 38  
   Forklaring: 34 + 2 = 36  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:next:0-44_
9. **60, 70, ?, 90, 100** = **80** _(Hvilket tall mangler?)_ — feilsvar: 81, 79, 90, 101  
   Forklaring: 70 + 10 = 80  
   Hint: Hopp 10 om gangen – du legger til 10 hver gang  
   _fakta-id: seq:s10:up:mid:45-90_
10. **15, 20, ?, 30, 35** = **25** _(Hvilket tall mangler?)_ — feilsvar: 26, 24, 36, 30  
   Forklaring: 20 + 5 = 25  
   Hint: Hopp 5 om gangen – du legger til 5 hver gang  
   _fakta-id: seq:s5:up:mid:0-44_

## 🔟 Siffer og verdi

Kompetansemål: 2. Forstå plassverdisystemet (ener, tier, hundrer) og sammenligne tall

Generator: `{"type":"place","digits":[2,3],"modes":["digit","value","count"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **Verdien av 3 i 83** = **3** _(Hva er verdien?)_ — feilsvar: 30  
   Forklaring: 3 står på enerplassen, så verdien er 3  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:2d_
2. **966** = **9** _(Hvor mange hele hundrere er det i tallet?)_ — feilsvar: 0, 96, 66  
   Forklaring: 966 : 100 = 9 (rest 66)  
   Hint: Se bort fra sifrene til høyre for hundreplassen  
   _fakta-id: place:count:3d_
3. **685** = **68** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 8, 6, 685, 5  
   Forklaring: 685 : 10 = 68 (rest 5)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:3d_
4. **67** = **7** _(Hvilket siffer står på enerplassen?)_ — feilsvar: 6  
   Forklaring: I 67 står 7 på enerplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:2d_
5. **18** = **1** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 0, 18, 8  
   Forklaring: 18 : 10 = 1 (rest 8)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:2d_
6. **Verdien av 9 i 91** = **90** _(Hva er verdien?)_ — feilsvar: 9, 900  
   Forklaring: 9 står på tierplassen, så verdien er 90  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:2d_
7. **Verdien av 4 i 584** = **4** _(Hva er verdien?)_ — feilsvar: 40  
   Forklaring: 4 står på enerplassen, så verdien er 4  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:3d_
8. **16** = **1** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 0, 16, 6  
   Forklaring: 16 : 10 = 1 (rest 6)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:2d_
9. **Verdien av 1 i 814** = **10** _(Hva er verdien?)_ — feilsvar: 1, 100  
   Forklaring: 1 står på tierplassen, så verdien er 10  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:3d_
10. **Verdien av 9 i 392** = **90** _(Hva er verdien?)_ — feilsvar: 9, 900  
   Forklaring: 9 står på tierplassen, så verdien er 90  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:3d_

## 🧱 Bygg tall

Kompetansemål: 2. Forstå plassverdisystemet (ener, tier, hundrer) og sammenligne tall

Generator: `{"type":"place","digits":[2,3],"modes":["compose","compose0","decompose","decompose0"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **460 = 400 + ?** = **60** _(Hva mangler?)_ — feilsvar: 6, 600, 70  
   Forklaring: 400 + 60 = 460  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose0:3d_
2. **400 + 20** = **420** _(Skriv som ett tall)_ — feilsvar: 42, 24, 4200, 430  
   Forklaring: 400 + 20 = 420  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:3d_
3. **202 = 200 + ?** = **2** _(Hva mangler?)_ — feilsvar: 20, 3  
   Forklaring: 200 + 2 = 202  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose0:3d_
4. **30 + 2** = **32** _(Skriv som ett tall)_ — feilsvar: 23, 320, 33  
   Forklaring: 30 + 2 = 32  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:2d_
5. **6 + 800 + 80** = **886** _(Skriv som ett tall)_ — feilsvar: 688, 8860, 896  
   Forklaring: 6 + 800 + 80 = 886  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:3d_
6. **52 = 50 + ?** = **2** _(Hva mangler?)_ — feilsvar: 20, 3  
   Forklaring: 50 + 2 = 52  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:2d_
7. **22 = ? + 2** = **20** _(Hva mangler?)_ — feilsvar: 2, 200, 30  
   Forklaring: 20 + 2 = 22  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:2d_
8. **35 = 30 + ?** = **5** _(Hva mangler?)_ — feilsvar: 50, 6  
   Forklaring: 30 + 5 = 35  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:2d_
9. **100 + 80 + 1** = **181** _(Skriv som ett tall)_ — feilsvar: 1810, 182  
   Forklaring: 100 + 80 + 1 = 181  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:3d_
10. **30 + 1** = **31** _(Skriv som ett tall)_ — feilsvar: 13, 310, 32  
   Forklaring: 30 + 1 = 31  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:2d_

## ⚖️ Størst eller minst?

Kompetansemål: 2. Forstå plassverdisystemet (ener, tier, hundrer) og sammenligne tall

Generator: `{"type":"compare","kind":"int","digits":[2,3]}`

9 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **507 ? 504** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 507 > 504  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:late_
2. **81 ? 5** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 81 > 5  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:2d:len_
3. **84 ? 518** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 84 < 518  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:3d:len_
4. **778 ? 989** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 778 < 989  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:head_
5. **188 ? 247** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 188 < 247  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:head_
6. **59 ? 95** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 59 < 95  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:swap_
7. **218 ? 215** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 218 > 215  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:late_
8. **124 ? 164** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 124 < 164  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:mid_
9. **198 ? 108** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 198 > 108  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:mid_
10. **422 ? 462** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 422 < 462  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:mid_

## 🎲 Blandet: tall (blandestasjon)

Blander: Siffer og verdi, Bygg tall, Størst eller minst?

21 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **195 ? 793** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 195 < 793  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:head_
2. **34 ? 43** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 34 < 43  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:swap_
3. **590 = ? + 90** = **500** _(Hva mangler?)_ — feilsvar: 50, 5000, 5, 600  
   Forklaring: 500 + 90 = 590  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose0:3d_
4. **35** = **3** _(Hvilket siffer står på tierplassen?)_ — feilsvar: 5  
   Forklaring: I 35 står 3 på tierplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:2d_
5. **20 + 7** = **27** _(Skriv som ett tall)_ — feilsvar: 72, 270, 28  
   Forklaring: 20 + 7 = 27  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:2d_
6. **686 ? 687** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 686 < 687  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:late_
7. **80 + 5** = **85** _(Skriv som ett tall)_ — feilsvar: 58, 850, 86  
   Forklaring: 80 + 5 = 85  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:2d_
8. **70 + 3** = **73** _(Skriv som ett tall)_ — feilsvar: 37, 730, 74  
   Forklaring: 70 + 3 = 73  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:2d_
9. **Verdien av 5 i 50** = **50** _(Hva er verdien?)_ — feilsvar: 5, 500  
   Forklaring: 5 står på tierplassen, så verdien er 50  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:2d_
10. **35 ? 35** = **=** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 35 = 35  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:late_

# Grein: ➕ Pluss og minus

## 🤝 Tiervenner

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"bond","total":10}`

5 fakta. Stasjonens oppgavetekst: «Hva mangler til 10?»

1. **5 + ? = 10** = **5** _(Hva mangler?)_ — feilsvar: 6, 4, 7, 3  
   Forklaring: 5 + 5 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:5-5_
2. **? + 5 = 10** = **5** _(Hva mangler?)_ — feilsvar: 6, 4, 7, 3  
   Forklaring: 5 + 5 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:5-5_
3. **7 + ? = 10** = **3** _(Hva mangler?)_ — feilsvar: 7, 4, 2, 5  
   Forklaring: 7 + 3 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:3-7_
4. **? + 7 = 10** = **3** _(Hva mangler?)_ — feilsvar: 7, 4, 2, 5  
   Forklaring: 7 + 3 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:3-7_
5. **2 + ? = 10** = **8** _(Hva mangler?)_ — feilsvar: 2, 9, 7, 10  
   Forklaring: 2 + 8 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:2-8_
6. **7 + ? = 10** = **3** _(Hva mangler?)_ — feilsvar: 7, 4, 2, 5  
   Forklaring: 7 + 3 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:3-7_
7. **7 + ? = 10** = **3** _(Hva mangler?)_ — feilsvar: 7, 4, 2, 5  
   Forklaring: 7 + 3 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:3-7_
8. **? + 5 = 10** = **5** _(Hva mangler?)_ — feilsvar: 6, 4, 7, 3  
   Forklaring: 5 + 5 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:5-5_
9. **3 + ? = 10** = **7** _(Hva mangler?)_ — feilsvar: 3, 8, 6, 9  
   Forklaring: 3 + 7 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:3-7_
10. **7 + ? = 10** = **3** _(Hva mangler?)_ — feilsvar: 7, 4, 2, 5  
   Forklaring: 7 + 3 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:3-7_

## 🌱 Pluss til 20

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"add","a":[1,10],"b":[1,10]}`

55 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **3 + 3** = **6** — feilsvar: 7, 5, 16, 3  
   Forklaring: 3 + 3 = 6  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:3+3_
2. **7 + 2** = **9** — feilsvar: 10, 8, 19, 7  
   Forklaring: 7 + 2 = 9  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:2+7_
3. **7 + 1** = **8** — feilsvar: 9, 7, 18  
   Forklaring: 7 + 1 = 8  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:1+7_
4. **4 + 7** = **11** — feilsvar: 1, 21, 12, 10  
   Forklaring: 4 + 7 = 11 (7 + 3 = 10, så 1 til)  
   Hint: Fyll opp til hel tier: 7 + 3 = 10, så 1 til  
   _fakta-id: add:4+7_
5. **4 + 1** = **5** — feilsvar: 6, 4, 15  
   Forklaring: 4 + 1 = 5  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:1+4_
6. **10 + 6** = **16** — feilsvar: 17, 15, 26, 6  
   Forklaring: 10 + 6 = 16  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:6+10_
7. **6 + 4** = **10** — feilsvar: 0, 20, 11, 9  
   Forklaring: 6 + 4 = 10 (6 + 4 = 10, så 0 til)  
   Hint: Fyll opp til hel tier: 6 + 4 = 10, så 0 til  
   _fakta-id: add:4+6_
8. **3 + 6** = **9** — feilsvar: 10, 8, 19, 6  
   Forklaring: 3 + 6 = 9  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:3+6_
9. **6 + 6** = **12** — feilsvar: 2, 22, 13, 11  
   Forklaring: 6 + 6 = 12 (6 + 4 = 10, så 2 til)  
   Hint: Fyll opp til hel tier: 6 + 4 = 10, så 2 til  
   _fakta-id: add:6+6_
10. **1 + 1** = **2** — feilsvar: 3, 1, 12  
   Forklaring: 1 + 1 = 2  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:1+1_

## 🍂 Minus til 20

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"sub","a":[1,20],"b":[1,10]}`

155 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **9 − 3** = **6** — feilsvar: 7, 5, 16, 9  
   Forklaring: 9 − 3 = 6  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:9-3_
2. **17 − 2** = **15** — feilsvar: 16, 14, 25, 5  
   Forklaring: 17 − 2 = 15  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:17-2_
3. **6 − 5** = **1** — feilsvar: 2, 0, 11, 6  
   Forklaring: 6 − 5 = 1  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:6-5_
4. **14 − 6** = **8** — feilsvar: 12, 18, 9, 7  
   Forklaring: 14 − 6 = 8 (14 − 4 = 10, så 2 til)  
   Hint: Gå ned til hel tier: 14 − 4 = 10, så 2 til  
   _fakta-id: sub:14-6_
5. **15 − 10** = **5** — feilsvar: 6, 4, 15  
   Forklaring: 15 − 10 = 5  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:15-10_
6. **10 − 4** = **6** — feilsvar: 14, 16, 7, 5  
   Forklaring: 10 − 4 = 6 (10 − 0 = 10, så 4 til)  
   Hint: Gå ned til hel tier: 10 − 0 = 10, så 4 til  
   _fakta-id: sub:10-4_
7. **19 − 4** = **15** — feilsvar: 16, 14, 25, 5  
   Forklaring: 19 − 4 = 15  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:19-4_
8. **15 − 3** = **12** — feilsvar: 13, 11, 22, 2  
   Forklaring: 15 − 3 = 12  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:15-3_
9. **20 − 7** = **13** — feilsvar: 27, 23, 3, 14  
   Forklaring: 20 − 7 = 13 (20 − 0 = 20, så 7 til)  
   Hint: Gå ned til hel tier: 20 − 0 = 20, så 7 til  
   _fakta-id: sub:20-7_
10. **20 − 3** = **17** — feilsvar: 23, 27, 7, 18  
   Forklaring: 20 − 3 = 17 (20 − 0 = 20, så 3 til)  
   Hint: Gå ned til hel tier: 20 − 0 = 20, så 3 til  
   _fakta-id: sub:20-3_

## 🪜 Pluss over tieren

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"add","a":[11,89],"b":[2,9],"cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **65 + 4** = **69** — feilsvar: 70, 68, 79, 59  
   Forklaring: 65 + 4 = 69  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:50-89_
2. **54 + 2** = **56** — feilsvar: 57, 55, 66, 46  
   Forklaring: 54 + 2 = 56  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:50-89_
3. **47 + 3** = **50** — feilsvar: 40, 60, 51, 49  
   Forklaring: 47 + 3 = 50 (47 + 3 = 50, så 0 til)  
   Hint: Fyll opp til hel tier: 47 + 3 = 50, så 0 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
4. **32 + 5** = **37** — feilsvar: 38, 36, 47, 27  
   Forklaring: 32 + 5 = 37  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:11-49_
5. **54 + 8** = **62** — feilsvar: 52, 72, 63, 61  
   Forklaring: 54 + 8 = 62 (54 + 6 = 60, så 2 til)  
   Hint: Fyll opp til hel tier: 54 + 6 = 60, så 2 til  
   _fakta-id: add:11-89+2-9:ones:50-89_
6. **33 + 7** = **40** — feilsvar: 30, 50, 41, 39  
   Forklaring: 33 + 7 = 40 (33 + 7 = 40, så 0 til)  
   Hint: Fyll opp til hel tier: 33 + 7 = 40, så 0 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
7. **32 + 2** = **34** — feilsvar: 35, 33, 44, 24  
   Forklaring: 32 + 2 = 34  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:11-49_
8. **29 + 5** = **34** — feilsvar: 24, 44, 35, 33  
   Forklaring: 29 + 5 = 34 (29 + 1 = 30, så 4 til)  
   Hint: Fyll opp til hel tier: 29 + 1 = 30, så 4 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
9. **40 + 7** = **47** — feilsvar: 48, 46, 57, 37  
   Forklaring: 40 + 7 = 47  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:11-49_
10. **42 + 7** = **49** — feilsvar: 50, 48, 59, 39  
   Forklaring: 42 + 7 = 49  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:11-49_

## 🪂 Minus over tieren

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"sub","a":[11,99],"b":[2,9],"cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **92 − 3** = **89** — feilsvar: 91, 99, 79, 90  
   Forklaring: 92 − 3 = 89 (92 − 2 = 90, så 1 til)  
   Hint: Gå ned til hel tier: 92 − 2 = 90, så 1 til  
   _fakta-id: sub:11-99-2-9:ones:55-99_
2. **92 − 3** = **89** — feilsvar: 91, 99, 79, 90  
   Forklaring: 92 − 3 = 89 (92 − 2 = 90, så 1 til)  
   Hint: Gå ned til hel tier: 92 − 2 = 90, så 1 til  
   _fakta-id: sub:11-99-2-9:ones:55-99_
3. **28 − 3** = **25** — feilsvar: 26, 24, 35, 15  
   Forklaring: 28 − 3 = 25  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_
4. **18 − 7** = **11** — feilsvar: 12, 10, 21, 1  
   Forklaring: 18 − 7 = 11  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_
5. **94 − 9** = **85** — feilsvar: 95, 75, 86, 84  
   Forklaring: 94 − 9 = 85 (94 − 4 = 90, så 5 til)  
   Hint: Gå ned til hel tier: 94 − 4 = 90, så 5 til  
   _fakta-id: sub:11-99-2-9:ones:55-99_
6. **54 − 3** = **51** — feilsvar: 52, 50, 61, 41  
   Forklaring: 54 − 3 = 51  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_
7. **86 − 9** = **77** — feilsvar: 83, 87, 67, 78  
   Forklaring: 86 − 9 = 77 (86 − 6 = 80, så 3 til)  
   Hint: Gå ned til hel tier: 86 − 6 = 80, så 3 til  
   _fakta-id: sub:11-99-2-9:ones:55-99_
8. **47 − 2** = **45** — feilsvar: 46, 44, 55, 35  
   Forklaring: 47 − 2 = 45  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_
9. **39 − 2** = **37** — feilsvar: 38, 36, 47, 27  
   Forklaring: 39 − 2 = 37  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_
10. **14 − 4** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 14 − 4 = 10  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_

## 🎲 Blandet pluss og minus (blandestasjon)

Blander: Pluss til 20, Minus til 20, Pluss over tieren, Minus over tieren

218 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **11 − 2** = **9** — feilsvar: 11, 19, 10, 8  
   Forklaring: 11 − 2 = 9 (11 − 1 = 10, så 1 til)  
   Hint: Gå ned til hel tier: 11 − 1 = 10, så 1 til  
   _fakta-id: sub:11-2_
2. **9 + 9** = **18** — feilsvar: 8, 28, 19, 17  
   Forklaring: 9 + 9 = 18 (9 + 1 = 10, så 8 til)  
   Hint: Fyll opp til hel tier: 9 + 1 = 10, så 8 til  
   _fakta-id: add:9+9_
3. **38 − 9** = **29** — feilsvar: 31, 39, 19, 30  
   Forklaring: 38 − 9 = 29 (38 − 8 = 30, så 1 til)  
   Hint: Gå ned til hel tier: 38 − 8 = 30, så 1 til  
   _fakta-id: sub:11-99-2-9:ones:11-54_
4. **13 − 3** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 13 − 3 = 10  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:13-3_
5. **14 − 7** = **7** — feilsvar: 13, 17, 8, 6  
   Forklaring: 14 − 7 = 7 (14 − 4 = 10, så 3 til)  
   Hint: Gå ned til hel tier: 14 − 4 = 10, så 3 til  
   _fakta-id: sub:14-7_
6. **12 − 2** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 12 − 2 = 10  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:12-2_
7. **5 − 4** = **1** — feilsvar: 2, 0, 11, 5  
   Forklaring: 5 − 4 = 1  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:5-4_
8. **7 − 3** = **4** — feilsvar: 5, 3, 14, 7  
   Forklaring: 7 − 3 = 4  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:7-3_
9. **13 − 10** = **3** — feilsvar: 4, 2, 13  
   Forklaring: 13 − 10 = 3  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:13-10_
10. **20 − 9** = **11** — feilsvar: 29, 21, 1, 12  
   Forklaring: 20 − 9 = 11 (20 − 0 = 20, så 9 til)  
   Hint: Gå ned til hel tier: 20 − 0 = 20, så 9 til  
   _fakta-id: sub:20-9_

## ⛰️ Pluss med to-sifrede

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"add","a":[11,60],"b":[11,39],"cross":["no","ones"],"bands":2,"maxSum":99}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **39 + 30** = **69** — feilsvar: 70, 68, 79, 59  
   Forklaring: 39 + 30 = 69  
   Hint: Legg til tierne først  
   _fakta-id: add:11-60+11-39:no:36-60_
2. **26 + 35** = **61** — feilsvar: 51, 71, 62, 60  
   Forklaring: 26 + 30 = 56, 56 + 5 = 61  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:ones:11-35_
3. **49 + 18** = **67** — feilsvar: 57, 77, 68, 66  
   Forklaring: 49 + 10 = 59, 59 + 8 = 67  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:ones:36-60_
4. **37 + 23** = **60** — feilsvar: 50, 70, 61, 59  
   Forklaring: 37 + 20 = 57, 57 + 3 = 60  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:ones:36-60_
5. **26 + 25** = **51** — feilsvar: 41, 61, 52, 50  
   Forklaring: 26 + 20 = 46, 46 + 5 = 51  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:ones:11-35_
6. **31 + 28** = **59** — feilsvar: 60, 58, 69, 49  
   Forklaring: 31 + 20 = 51, 51 + 8 = 59  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:no:11-35_
7. **39 + 18** = **57** — feilsvar: 47, 67, 58, 56  
   Forklaring: 39 + 10 = 49, 49 + 8 = 57  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:ones:36-60_
8. **51 + 26** = **77** — feilsvar: 78, 76, 87, 67  
   Forklaring: 51 + 20 = 71, 71 + 6 = 77  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:no:36-60_
9. **54 + 36** = **90** — feilsvar: 80, 100, 91, 89  
   Forklaring: 54 + 30 = 84, 84 + 6 = 90  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:ones:36-60_
10. **23 + 36** = **59** — feilsvar: 60, 58, 69, 49  
   Forklaring: 23 + 30 = 53, 53 + 6 = 59  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:11-60+11-39:no:11-35_

## 🏔️ Minus med to-sifrede

Kompetansemål: 3. Pluss og minus til 100, også med tierovergang, og tiervenner

Generator: `{"type":"sub","a":[21,99],"b":[11,59],"cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **97 − 40** = **57** — feilsvar: 58, 56, 67, 47  
   Forklaring: 97 − 40 = 57  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:21-99-11-59:no:60-99_
2. **41 − 39** = **2** — feilsvar: 18, 12, 3, 1  
   Forklaring: 41 − 30 = 11, 11 − 9 = 2  
   Hint: Trekk fra 30 først, så 9  
   _fakta-id: sub:21-99-11-59:ones:21-59_
3. **66 − 44** = **22** — feilsvar: 23, 21, 32, 12  
   Forklaring: 66 − 40 = 26, 26 − 4 = 22  
   Hint: Trekk fra 40 først, så 4  
   _fakta-id: sub:21-99-11-59:no:60-99_
4. **91 − 38** = **53** — feilsvar: 67, 63, 43, 54  
   Forklaring: 91 − 30 = 61, 61 − 8 = 53  
   Hint: Trekk fra 30 først, så 8  
   _fakta-id: sub:21-99-11-59:ones:60-99_
5. **99 − 55** = **44** — feilsvar: 45, 43, 54, 34  
   Forklaring: 99 − 50 = 49, 49 − 5 = 44  
   Hint: Trekk fra 50 først, så 5  
   _fakta-id: sub:21-99-11-59:no:60-99_
6. **28 − 12** = **16** — feilsvar: 17, 15, 26, 6  
   Forklaring: 28 − 10 = 18, 18 − 2 = 16  
   Hint: Trekk fra 10 først, så 2  
   _fakta-id: sub:21-99-11-59:no:21-59_
7. **49 − 34** = **15** — feilsvar: 16, 14, 25, 5  
   Forklaring: 49 − 30 = 19, 19 − 4 = 15  
   Hint: Trekk fra 30 først, så 4  
   _fakta-id: sub:21-99-11-59:no:21-59_
8. **90 − 51** = **39** — feilsvar: 41, 49, 29, 40  
   Forklaring: 90 − 50 = 40, 40 − 1 = 39  
   Hint: Trekk fra 50 først, så 1  
   _fakta-id: sub:21-99-11-59:ones:60-99_
9. **63 − 39** = **24** — feilsvar: 36, 34, 14, 25  
   Forklaring: 63 − 30 = 33, 33 − 9 = 24  
   Hint: Trekk fra 30 først, så 9  
   _fakta-id: sub:21-99-11-59:ones:60-99_
10. **91 − 42** = **49** — feilsvar: 51, 59, 39, 50  
   Forklaring: 91 − 40 = 51, 51 − 2 = 49  
   Hint: Trekk fra 40 først, så 2  
   _fakta-id: sub:21-99-11-59:ones:60-99_

# Grein: ✖️ Gangetabellen

## 2️⃣ 2-gangen

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"mul","a":[2,2],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **9 · 2** = **18** — feilsvar: 27, 9, 20, 16  
   Forklaring: 9 · 2 = 18 (20 − 2 = 18)  
   Hint: Tenk 10 · 2 − 2  
   _fakta-id: mul:2x9_
2. **1 · 2** = **2** — feilsvar: 3, 1, 4, 0  
   Forklaring: 1 · 2 = 2 (1 + 1 = 2)  
   Hint: Tenk dobbelt av 1  
   _fakta-id: mul:1x2_
3. **2 · 10** = **20** — feilsvar: 22, 18, 30, 10  
   Forklaring: 2 · 10 = 20 (10 + 10 = 20)  
   Hint: Tenk dobbelt av 10  
   _fakta-id: mul:2x10_
4. **2 · 4** = **8** — feilsvar: 10, 6, 12, 4  
   Forklaring: 2 · 4 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
5. **2 · 1** = **2** — feilsvar: 4, 0, 3, 1  
   Forklaring: 2 · 1 = 2 (1 + 1 = 2)  
   Hint: Tenk dobbelt av 1  
   _fakta-id: mul:1x2_
6. **2 · 3** = **6** — feilsvar: 8, 4, 9, 3  
   Forklaring: 2 · 3 = 6 (4 + 2 = 6)  
   Hint: Tenk 2 · 2 + 2  
   _fakta-id: mul:2x3_
7. **3 · 2** = **6** — feilsvar: 9, 3, 8, 4  
   Forklaring: 3 · 2 = 6 (4 + 2 = 6)  
   Hint: Tenk 2 · 2 + 2  
   _fakta-id: mul:2x3_
8. **6 · 2** = **12** — feilsvar: 18, 6, 14, 10  
   Forklaring: 6 · 2 = 12 (3 · 2 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 3 · 2  
   _fakta-id: mul:2x6_
9. **8 · 2** = **16** — feilsvar: 24, 8, 18, 14  
   Forklaring: 8 · 2 = 16 (4 · 2 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 4 · 2  
   _fakta-id: mul:2x8_
10. **8 · 2** = **16** — feilsvar: 24, 8, 18, 14  
   Forklaring: 8 · 2 = 16 (4 · 2 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 4 · 2  
   _fakta-id: mul:2x8_

## 5️⃣ 5-gangen

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"mul","a":[5,5],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **5 · 6** = **30** — feilsvar: 35, 25, 36, 24  
   Forklaring: 5 · 6 = 30 (3 · 5 = 15, og dobbelt av 15 er 30)  
   Hint: Tenk dobbelt av 3 · 5  
   _fakta-id: mul:5x6_
2. **1 · 5** = **5** — feilsvar: 6, 4, 10, 0  
   Forklaring: 1 · 5 = 5 (10 · 1 = 10, og halvparten er 5)  
   Hint: Tenk halvparten av 10 · 1  
   _fakta-id: mul:1x5_
3. **5 · 5** = **25** — feilsvar: 30, 20, 24, 10  
   Forklaring: 5 · 5 = 25 (10 · 5 = 50, og halvparten er 25)  
   Hint: Tenk halvparten av 10 · 5  
   _fakta-id: mul:5x5_
4. **5 · 5** = **25** — feilsvar: 30, 20, 24, 10  
   Forklaring: 5 · 5 = 25 (10 · 5 = 50, og halvparten er 25)  
   Hint: Tenk halvparten av 10 · 5  
   _fakta-id: mul:5x5_
5. **5 · 1** = **5** — feilsvar: 10, 0, 6, 4  
   Forklaring: 5 · 1 = 5 (10 · 1 = 10, og halvparten er 5)  
   Hint: Tenk halvparten av 10 · 1  
   _fakta-id: mul:1x5_
6. **5 · 8** = **40** — feilsvar: 45, 35, 48, 32  
   Forklaring: 5 · 8 = 40 (4 · 5 = 20, og dobbelt av 20 er 40)  
   Hint: Tenk dobbelt av 4 · 5  
   _fakta-id: mul:5x8_
7. **5 · 4** = **20** — feilsvar: 25, 15, 24, 16  
   Forklaring: 5 · 4 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_
8. **5 · 6** = **30** — feilsvar: 35, 25, 36, 24  
   Forklaring: 5 · 6 = 30 (3 · 5 = 15, og dobbelt av 15 er 30)  
   Hint: Tenk dobbelt av 3 · 5  
   _fakta-id: mul:5x6_
9. **7 · 5** = **35** — feilsvar: 42, 28, 40, 30  
   Forklaring: 7 · 5 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_
10. **5 · 2** = **10** — feilsvar: 15, 5, 12, 8  
   Forklaring: 5 · 2 = 10 (5 + 5 = 10)  
   Hint: Tenk dobbelt av 5  
   _fakta-id: mul:2x5_

## 🔟 10-gangen

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"mul","a":[10,10],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2 · 10** = **20** — feilsvar: 22, 18, 30, 10  
   Forklaring: 2 · 10 = 20 (10 + 10 = 20)  
   Hint: Tenk dobbelt av 10  
   _fakta-id: mul:2x10_
2. **10 · 1** = **10** — feilsvar: 20, 0, 11, 9  
   Forklaring: 10 · 1 = 10 (1 · 10 = 10)  
   Hint: Legg til en null  
   _fakta-id: mul:1x10_
3. **1 · 10** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 1 · 10 = 10 (1 · 10 = 10)  
   Hint: Legg til en null  
   _fakta-id: mul:1x10_
4. **10 · 10** = **100** — feilsvar: 110, 90, 99, 20  
   Forklaring: 10 · 10 = 100 (10 · 10 = 100)  
   Hint: Legg til en null  
   _fakta-id: mul:10x10_
5. **10 · 9** = **90** — feilsvar: 100, 80, 99, 81  
   Forklaring: 10 · 9 = 90 (100 − 10 = 90)  
   Hint: Tenk 10 · 10 − 10  
   _fakta-id: mul:9x10_
6. **10 · 6** = **60** — feilsvar: 70, 50, 66, 54  
   Forklaring: 10 · 6 = 60 (3 · 10 = 30, og dobbelt av 30 er 60)  
   Hint: Tenk dobbelt av 3 · 10  
   _fakta-id: mul:6x10_
7. **8 · 10** = **80** — feilsvar: 88, 72, 90, 70  
   Forklaring: 8 · 10 = 80 (4 · 10 = 40, og dobbelt av 40 er 80)  
   Hint: Tenk dobbelt av 4 · 10  
   _fakta-id: mul:8x10_
8. **1 · 10** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 1 · 10 = 10 (1 · 10 = 10)  
   Hint: Legg til en null  
   _fakta-id: mul:1x10_
9. **10 · 3** = **30** — feilsvar: 40, 20, 33, 27  
   Forklaring: 10 · 3 = 30 (20 + 10 = 30)  
   Hint: Tenk 2 · 10 + 10  
   _fakta-id: mul:3x10_
10. **10 · 2** = **20** — feilsvar: 30, 10, 22, 18  
   Forklaring: 10 · 2 = 20 (10 + 10 = 20)  
   Hint: Tenk dobbelt av 10  
   _fakta-id: mul:2x10_

## 🎲 Blandet 2, 5 og 10 (blandestasjon)

Blander: 2-gangen, 5-gangen, 10-gangen

27 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **3 · 10** = **30** — feilsvar: 33, 27, 40, 20  
   Forklaring: 3 · 10 = 30 (20 + 10 = 30)  
   Hint: Tenk 2 · 10 + 10  
   _fakta-id: mul:3x10_
2. **2 · 1** = **2** — feilsvar: 4, 0, 3, 1  
   Forklaring: 2 · 1 = 2 (1 + 1 = 2)  
   Hint: Tenk dobbelt av 1  
   _fakta-id: mul:1x2_
3. **5 · 5** = **25** — feilsvar: 30, 20, 24, 10  
   Forklaring: 5 · 5 = 25 (10 · 5 = 50, og halvparten er 25)  
   Hint: Tenk halvparten av 10 · 5  
   _fakta-id: mul:5x5_
4. **2 · 2** = **4** — feilsvar: 6, 2, 3  
   Forklaring: 2 · 2 = 4 (2 + 2 = 4)  
   Hint: Tenk dobbelt av 2  
   _fakta-id: mul:2x2_
5. **10 · 1** = **10** — feilsvar: 20, 0, 11, 9  
   Forklaring: 10 · 1 = 10 (1 · 10 = 10)  
   Hint: Legg til en null  
   _fakta-id: mul:1x10_
6. **9 · 5** = **45** — feilsvar: 54, 36, 50, 40  
   Forklaring: 9 · 5 = 45 (50 − 5 = 45)  
   Hint: Tenk 10 · 5 − 5  
   _fakta-id: mul:5x9_
7. **10 · 4** = **40** — feilsvar: 50, 30, 44, 36  
   Forklaring: 10 · 4 = 40 (2 · 10 = 20, og dobbelt av 20 er 40)  
   Hint: Tenk dobbelt av 2 · 10  
   _fakta-id: mul:4x10_
8. **4 · 2** = **8** — feilsvar: 12, 4, 10, 6  
   Forklaring: 4 · 2 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
9. **10 · 4** = **40** — feilsvar: 50, 30, 44, 36  
   Forklaring: 10 · 4 = 40 (2 · 10 = 20, og dobbelt av 20 er 40)  
   Hint: Tenk dobbelt av 2 · 10  
   _fakta-id: mul:4x10_
10. **5 · 7** = **35** — feilsvar: 40, 30, 42, 28  
   Forklaring: 5 · 7 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_

## 3️⃣ 3-gangen

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"mul","a":[3,3],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **3 · 1** = **3** — feilsvar: 6, 0, 4, 2  
   Forklaring: 3 · 1 = 3 (2 + 1 = 3)  
   Hint: Tenk 2 · 1 + 1  
   _fakta-id: mul:1x3_
2. **3 · 8** = **24** — feilsvar: 27, 21, 32, 16  
   Forklaring: 3 · 8 = 24 (4 · 3 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 4 · 3  
   _fakta-id: mul:3x8_
3. **3 · 6** = **18** — feilsvar: 21, 15, 24, 12  
   Forklaring: 3 · 6 = 18 (3 · 3 = 9, og dobbelt av 9 er 18)  
   Hint: Tenk dobbelt av 3 · 3  
   _fakta-id: mul:3x6_
4. **7 · 3** = **21** — feilsvar: 28, 14, 24, 18  
   Forklaring: 7 · 3 = 21 (15 + 6 = 21)  
   Hint: Tenk 5 · 3 + 2 · 3  
   _fakta-id: mul:3x7_
5. **3 · 10** = **30** — feilsvar: 33, 27, 40, 20  
   Forklaring: 3 · 10 = 30 (20 + 10 = 30)  
   Hint: Tenk 2 · 10 + 10  
   _fakta-id: mul:3x10_
6. **3 · 4** = **12** — feilsvar: 15, 9, 16, 8  
   Forklaring: 3 · 4 = 12 (2 · 3 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 2 · 3  
   _fakta-id: mul:3x4_
7. **1 · 3** = **3** — feilsvar: 4, 2, 6, 0  
   Forklaring: 1 · 3 = 3 (2 + 1 = 3)  
   Hint: Tenk 2 · 1 + 1  
   _fakta-id: mul:1x3_
8. **3 · 7** = **21** — feilsvar: 24, 18, 28, 14  
   Forklaring: 3 · 7 = 21 (15 + 6 = 21)  
   Hint: Tenk 5 · 3 + 2 · 3  
   _fakta-id: mul:3x7_
9. **3 · 1** = **3** — feilsvar: 6, 0, 4, 2  
   Forklaring: 3 · 1 = 3 (2 + 1 = 3)  
   Hint: Tenk 2 · 1 + 1  
   _fakta-id: mul:1x3_
10. **8 · 3** = **24** — feilsvar: 32, 16, 27, 21  
   Forklaring: 8 · 3 = 24 (4 · 3 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 4 · 3  
   _fakta-id: mul:3x8_

## 4️⃣ 4-gangen

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"mul","a":[4,4],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **5 · 4** = **20** — feilsvar: 25, 15, 24, 16  
   Forklaring: 5 · 4 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_
2. **6 · 4** = **24** — feilsvar: 30, 18, 28, 20  
   Forklaring: 6 · 4 = 24 (3 · 4 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 3 · 4  
   _fakta-id: mul:4x6_
3. **1 · 4** = **4** — feilsvar: 5, 3, 8, 0  
   Forklaring: 1 · 4 = 4 (2 · 1 = 2, og dobbelt av 2 er 4)  
   Hint: Tenk dobbelt av 2 · 1  
   _fakta-id: mul:1x4_
4. **4 · 4** = **16** — feilsvar: 20, 12, 15, 8  
   Forklaring: 4 · 4 = 16 (2 · 4 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 2 · 4  
   _fakta-id: mul:4x4_
5. **4 · 6** = **24** — feilsvar: 28, 20, 30, 18  
   Forklaring: 4 · 6 = 24 (3 · 4 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 3 · 4  
   _fakta-id: mul:4x6_
6. **3 · 4** = **12** — feilsvar: 15, 9, 16, 8  
   Forklaring: 3 · 4 = 12 (2 · 3 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 2 · 3  
   _fakta-id: mul:3x4_
7. **4 · 8** = **32** — feilsvar: 36, 28, 40, 24  
   Forklaring: 4 · 8 = 32 (4 · 4 = 16, og dobbelt av 16 er 32)  
   Hint: Tenk dobbelt av 4 · 4  
   _fakta-id: mul:4x8_
8. **4 · 1** = **4** — feilsvar: 8, 0, 5, 3  
   Forklaring: 4 · 1 = 4 (2 · 1 = 2, og dobbelt av 2 er 4)  
   Hint: Tenk dobbelt av 2 · 1  
   _fakta-id: mul:1x4_
9. **4 · 1** = **4** — feilsvar: 8, 0, 5, 3  
   Forklaring: 4 · 1 = 4 (2 · 1 = 2, og dobbelt av 2 er 4)  
   Hint: Tenk dobbelt av 2 · 1  
   _fakta-id: mul:1x4_
10. **4 · 3** = **12** — feilsvar: 16, 8, 15, 9  
   Forklaring: 4 · 3 = 12 (2 · 3 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 2 · 3  
   _fakta-id: mul:3x4_

## 🎲 Blandet 2, 3, 4, 5 og 10 (blandestasjon)

Blander: 2-gangen, 5-gangen, 10-gangen, 3-gangen, 4-gangen

40 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **8 · 10** = **80** — feilsvar: 88, 72, 90, 70  
   Forklaring: 8 · 10 = 80 (4 · 10 = 40, og dobbelt av 40 er 80)  
   Hint: Tenk dobbelt av 4 · 10  
   _fakta-id: mul:8x10_
2. **5 · 9** = **45** — feilsvar: 50, 40, 54, 36  
   Forklaring: 5 · 9 = 45 (50 − 5 = 45)  
   Hint: Tenk 10 · 5 − 5  
   _fakta-id: mul:5x9_
3. **3 · 4** = **12** — feilsvar: 15, 9, 16, 8  
   Forklaring: 3 · 4 = 12 (2 · 3 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 2 · 3  
   _fakta-id: mul:3x4_
4. **2 · 4** = **8** — feilsvar: 10, 6, 12, 4  
   Forklaring: 2 · 4 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
5. **5 · 10** = **50** — feilsvar: 55, 45, 60, 40  
   Forklaring: 5 · 10 = 50 (10 · 10 = 100, og halvparten er 50)  
   Hint: Tenk halvparten av 10 · 10  
   _fakta-id: mul:5x10_
6. **5 · 1** = **5** — feilsvar: 10, 0, 6, 4  
   Forklaring: 5 · 1 = 5 (10 · 1 = 10, og halvparten er 5)  
   Hint: Tenk halvparten av 10 · 1  
   _fakta-id: mul:1x5_
7. **5 · 9** = **45** — feilsvar: 50, 40, 54, 36  
   Forklaring: 5 · 9 = 45 (50 − 5 = 45)  
   Hint: Tenk 10 · 5 − 5  
   _fakta-id: mul:5x9_
8. **2 · 3** = **6** — feilsvar: 8, 4, 9, 3  
   Forklaring: 2 · 3 = 6 (4 + 2 = 6)  
   Hint: Tenk 2 · 2 + 2  
   _fakta-id: mul:2x3_
9. **4 · 9** = **36** — feilsvar: 40, 32, 45, 27  
   Forklaring: 4 · 9 = 36 (2 · 9 = 18, og dobbelt av 18 er 36)  
   Hint: Tenk dobbelt av 2 · 9  
   _fakta-id: mul:4x9_
10. **2 · 5** = **10** — feilsvar: 12, 8, 15, 5  
   Forklaring: 2 · 5 = 10 (5 + 5 = 10)  
   Hint: Tenk dobbelt av 5  
   _fakta-id: mul:2x5_

# Grein: ➗ Dele likt

## 🍕 Dele på 2, 5 og 10

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"div","divisors":[2,5,10],"quotient":[1,10]}`

30 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **14 : 2** = **7** — feilsvar: 8, 6, 2, 9  
   Forklaring: 14 : 2 = 7, fordi 2 · 7 = 14  
   Hint: Hvilket tall ganger 2 blir 14?  
   _fakta-id: div:14:2_
2. **90 : 10** = **9** — feilsvar: 10, 8, 11, 7  
   Forklaring: 90 : 10 = 9, fordi 10 · 9 = 90  
   Hint: Hvilket tall ganger 10 blir 90?  
   _fakta-id: div:90:10_
3. **30 : 5** = **6** — feilsvar: 7, 5, 8, 4  
   Forklaring: 30 : 5 = 6, fordi 5 · 6 = 30  
   Hint: Hvilket tall ganger 5 blir 30?  
   _fakta-id: div:30:5_
4. **14 : 2** = **7** — feilsvar: 8, 6, 2, 9  
   Forklaring: 14 : 2 = 7, fordi 2 · 7 = 14  
   Hint: Hvilket tall ganger 2 blir 14?  
   _fakta-id: div:14:2_
5. **25 : 5** = **5** — feilsvar: 6, 4, 7, 3  
   Forklaring: 25 : 5 = 5, fordi 5 · 5 = 25  
   Hint: Hvilket tall ganger 5 blir 25?  
   _fakta-id: div:25:5_
6. **2 : 2** = **1** — feilsvar: 2, 0, 3  
   Forklaring: 2 : 2 = 1, fordi 2 · 1 = 2  
   Hint: Hvilket tall ganger 2 blir 2?  
   _fakta-id: div:2:2_
7. **16 : 2** = **8** — feilsvar: 9, 7, 2, 10  
   Forklaring: 16 : 2 = 8, fordi 2 · 8 = 16  
   Hint: Hvilket tall ganger 2 blir 16?  
   _fakta-id: div:16:2_
8. **4 : 2** = **2** — feilsvar: 3, 1, 4, 0  
   Forklaring: 4 : 2 = 2, fordi 2 · 2 = 4  
   Hint: Hvilket tall ganger 2 blir 4?  
   _fakta-id: div:4:2_
9. **10 : 2** = **5** — feilsvar: 6, 4, 2, 7  
   Forklaring: 10 : 2 = 5, fordi 2 · 5 = 10  
   Hint: Hvilket tall ganger 2 blir 10?  
   _fakta-id: div:10:2_
10. **50 : 10** = **5** — feilsvar: 6, 4, 10, 7  
   Forklaring: 50 : 10 = 5, fordi 10 · 5 = 50  
   Hint: Hvilket tall ganger 10 blir 50?  
   _fakta-id: div:50:10_

## 🍰 Dele på 3 og 4

Kompetansemål: 4. Gangetabellen for 2, 3, 4, 5 og 10 og divisjon som å dele likt

Generator: `{"type":"div","divisors":[3,4],"quotient":[1,10]}`

20 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **40 : 4** = **10** — feilsvar: 11, 9, 4, 12  
   Forklaring: 40 : 4 = 10, fordi 4 · 10 = 40  
   Hint: Hvilket tall ganger 4 blir 40?  
   _fakta-id: div:40:4_
2. **12 : 4** = **3** — feilsvar: 4, 2, 5, 1  
   Forklaring: 12 : 4 = 3, fordi 4 · 3 = 12  
   Hint: Hvilket tall ganger 4 blir 12?  
   _fakta-id: div:12:4_
3. **4 : 4** = **1** — feilsvar: 2, 0, 4, 3  
   Forklaring: 4 : 4 = 1, fordi 4 · 1 = 4  
   Hint: Hvilket tall ganger 4 blir 4?  
   _fakta-id: div:4:4_
4. **20 : 4** = **5** — feilsvar: 6, 4, 7, 3  
   Forklaring: 20 : 4 = 5, fordi 4 · 5 = 20  
   Hint: Hvilket tall ganger 4 blir 20?  
   _fakta-id: div:20:4_
5. **9 : 3** = **3** — feilsvar: 4, 2, 5, 1  
   Forklaring: 9 : 3 = 3, fordi 3 · 3 = 9  
   Hint: Hvilket tall ganger 3 blir 9?  
   _fakta-id: div:9:3_
6. **40 : 4** = **10** — feilsvar: 11, 9, 4, 12  
   Forklaring: 40 : 4 = 10, fordi 4 · 10 = 40  
   Hint: Hvilket tall ganger 4 blir 40?  
   _fakta-id: div:40:4_
7. **30 : 3** = **10** — feilsvar: 11, 9, 3, 12  
   Forklaring: 30 : 3 = 10, fordi 3 · 10 = 30  
   Hint: Hvilket tall ganger 3 blir 30?  
   _fakta-id: div:30:3_
8. **3 : 3** = **1** — feilsvar: 2, 0, 3  
   Forklaring: 3 : 3 = 1, fordi 3 · 1 = 3  
   Hint: Hvilket tall ganger 3 blir 3?  
   _fakta-id: div:3:3_
9. **24 : 3** = **8** — feilsvar: 9, 7, 3, 10  
   Forklaring: 24 : 3 = 8, fordi 3 · 8 = 24  
   Hint: Hvilket tall ganger 3 blir 24?  
   _fakta-id: div:24:3_
10. **9 : 3** = **3** — feilsvar: 4, 2, 5, 1  
   Forklaring: 9 : 3 = 3, fordi 3 · 3 = 9  
   Hint: Hvilket tall ganger 3 blir 9?  
   _fakta-id: div:9:3_

# Grein: 📖 Brøk, penger og tekst

## 🍫 Halvparten og fjerdedel

Kompetansemål: 5. Halvparten og fjerdedel: brøk som del av en helhet

Generator: `{"type":"fracof","den":[2,4]}`

6 fakta. Stasjonens oppgavetekst: «Brøk av mengde»

1. **3/4 av 8** = **6** _(Brøk av mengde)_ — feilsvar: 2, 24, 8, 4  
   Forklaring: 8 : 4 = 2, og 2 · 3 = 6  
   Hint: Del 8 i 4 like deler, ta 3 av dem  
   _fakta-id: fracof:3/4_
2. **2/3 av 15** = **10** _(Brøk av mengde)_ — feilsvar: 5, 30, 15  
   Forklaring: 15 : 3 = 5, og 5 · 2 = 10  
   Hint: Del 15 i 3 like deler, ta 2 av dem  
   _fakta-id: fracof:2/3_
3. **2/3 av 15** = **10** _(Brøk av mengde)_ — feilsvar: 5, 30, 15  
   Forklaring: 15 : 3 = 5, og 5 · 2 = 10  
   Hint: Del 15 i 3 like deler, ta 2 av dem  
   _fakta-id: fracof:2/3_
4. **2/3 av 12** = **8** _(Brøk av mengde)_ — feilsvar: 4, 24, 12  
   Forklaring: 12 : 3 = 4, og 4 · 2 = 8  
   Hint: Del 12 i 3 like deler, ta 2 av dem  
   _fakta-id: fracof:2/3_
5. **1/3 av 18** = **6** _(Brøk av mengde)_ — feilsvar: 54, 12, 7, 3  
   Forklaring: 18 : 3 = 6  
   Hint: Del 18 i 3 like deler  
   _fakta-id: fracof:1/3_
6. **1/3 av 12** = **4** _(Brøk av mengde)_ — feilsvar: 36, 8, 5, 3  
   Forklaring: 12 : 3 = 4  
   Hint: Del 12 i 3 like deler  
   _fakta-id: fracof:1/3_
7. **1/3 av 6** = **2** _(Brøk av mengde)_ — feilsvar: 18, 4, 3, 1  
   Forklaring: 6 : 3 = 2  
   Hint: Del 6 i 3 like deler  
   _fakta-id: fracof:1/3_
8. **2/3 av 15** = **10** _(Brøk av mengde)_ — feilsvar: 5, 30, 15  
   Forklaring: 15 : 3 = 5, og 5 · 2 = 10  
   Hint: Del 15 i 3 like deler, ta 2 av dem  
   _fakta-id: fracof:2/3_
9. **1/2 av 12** = **6** _(Brøk av mengde)_ — feilsvar: 24, 7, 2, 5  
   Forklaring: 12 : 2 = 6  
   Hint: Del 12 i 2 like deler  
   _fakta-id: fracof:1/2_
10. **3/4 av 24** = **18** _(Brøk av mengde)_ — feilsvar: 6, 72, 24, 12  
   Forklaring: 24 : 4 = 6, og 6 · 3 = 18  
   Hint: Del 24 i 4 like deler, ta 3 av dem  
   _fakta-id: fracof:3/4_

## 🪙 Penger

Kompetansemål: 6. Regne med penger og løse enkle tekstoppgaver

Generator: `{"type":"money","modes":["coins","change","price","sum"],"sizes":["s"]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **19 kr + 14 kr + 40 kr** = **73** _(Hvor mye er det til sammen?)_ — feilsvar: 83, 63, 74, 33  
   Forklaring: 19 + 14 + 40 = 73 kr  
   Hint: Legg sammen to og to  
   _fakta-id: money:sum:s_
2. **Varen koster 13 kr. Du betaler 100 kr.** = **87** _(Hvor mye får du tilbake?)_ — feilsvar: 113, 97, 77, 88  
   Forklaring: 100 − 13 = 87 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s_
3. **1 tikrone + 1 enkrone** = **11** _(Hvor mange kroner er det?)_ — feilsvar: 2, 21, 1, 16  
   Forklaring: 1 · 10 + 1 · 1 = 11 kr  
   Hint: Regn ut hvor mye hver slags mynt eller seddel er verdt  
   _fakta-id: money:coins:s_
4. **49 kr + 32 kr + 16 kr** = **97** _(Hvor mye er det til sammen?)_ — feilsvar: 107, 87, 98, 81  
   Forklaring: 49 + 32 + 16 = 97 kr  
   Hint: Legg sammen to og to  
   _fakta-id: money:sum:s_
5. **39 kr + 18 kr + 23 kr** = **80** _(Hvor mye er det til sammen?)_ — feilsvar: 90, 70, 81, 57  
   Forklaring: 39 + 18 + 23 = 80 kr  
   Hint: Legg sammen to og to  
   _fakta-id: money:sum:s_
6. **3 femkroner + 2 enkroner** = **17** _(Hvor mange kroner er det?)_ — feilsvar: 5, 27, 7, 22  
   Forklaring: 3 · 5 + 2 · 1 = 17 kr  
   Hint: Regn ut hvor mye hver slags mynt eller seddel er verdt  
   _fakta-id: money:coins:s_
7. **Varen koster 4 kr. Du betaler 20 kr.** = **16** _(Hvor mye får du tilbake?)_ — feilsvar: 24, 26, 6, 17  
   Forklaring: 20 − 4 = 16 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s_
8. **3 tikroner + 4 femkroner** = **50** _(Hvor mange kroner er det?)_ — feilsvar: 7, 60, 40, 55  
   Forklaring: 3 · 10 + 4 · 5 = 50 kr  
   Hint: Regn ut hvor mye hver slags mynt eller seddel er verdt  
   _fakta-id: money:coins:s_
9. **2 blyanter à 10 kr** = **20** _(Hva koster det til sammen? (kr))_ — feilsvar: 12, 30, 10  
   Forklaring: 2 · 10 = 20 kr  
   Hint: 2 ganger prisen for én  
   _fakta-id: money:price:s_
10. **Varen koster 33 kr. Du betaler 100 kr.** = **67** _(Hvor mye får du tilbake?)_ — feilsvar: 133, 77, 57, 68  
   Forklaring: 100 − 33 = 67 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s_

## 📝 Tekstoppgaver

Kompetansemål: 6. Regne med penger og løse enkle tekstoppgaver

Generator: `{"type":"story","ops":["join","take","diff","missing","groups","share"],"sizes":["s","m"]}`

12 fakta. Stasjonens oppgavetekst: «Les og regn ut»

1. **Det er 2 poser med 4 fotballkort i hver. Hvor mange fotballkort er det til sammen?** = **8** _(Les og regn ut)_ — feilsvar: 6, 12, 4, 18  
   Forklaring: 2 · 4 = 8  
   Hint: Like store grupper – gang  
   _fakta-id: story:groups:s_
2. **Magnus har 49 perler. Han gir bort 11. Hvor mange har han igjen?** = **38** _(Les og regn ut)_ — feilsvar: 60, 48, 28, 39  
   Forklaring: 49 − 11 = 38  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:m_
3. **Selma har 27 steiner, men trenger 39. Hvor mange mangler hun?** = **12** _(Les og regn ut)_ — feilsvar: 66, 22, 2, 13  
   Forklaring: 39 − 27 = 12  
   Hint: Hvor mange til trenger du? Regn forskjellen  
   _fakta-id: story:missing:m_
4. **Nora har 5 kuler. Emil har 2. Hvor mange flere har Nora?** = **3** _(Les og regn ut)_ — feilsvar: 7, 13, 2, 4  
   Forklaring: 5 − 2 = 3  
   Hint: Hvor mye større er det ene? Regn forskjellen (minus)  
   _fakta-id: story:diff:s_
5. **Lars har 8 ballonger, men trenger 16. Hvor mange mangler han?** = **8** _(Les og regn ut)_ — feilsvar: 24, 18, 9  
   Forklaring: 16 − 8 = 8  
   Hint: Hvor mange til trenger du? Regn forskjellen  
   _fakta-id: story:missing:s_
6. **Mia har 37 steiner. Sara har 22. Hvor mange flere har Mia?** = **15** _(Les og regn ut)_ — feilsvar: 59, 25, 14, 16  
   Forklaring: 37 − 22 = 15  
   Hint: Hvor mye større er det ene? Regn forskjellen (minus)  
   _fakta-id: story:diff:m_
7. **Lars har 45 fotballkort. Han gir bort 25. Hvor mange har han igjen?** = **20** _(Les og regn ut)_ — feilsvar: 70, 30, 10, 21  
   Forklaring: 45 − 25 = 20  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:m_
8. **Mia har 12 klosser. Oliver har 5. Hvor mange flere har Mia?** = **7** _(Les og regn ut)_ — feilsvar: 17, 6, 8  
   Forklaring: 12 − 5 = 7  
   Hint: Hvor mye større er det ene? Regn forskjellen (minus)  
   _fakta-id: story:diff:s_
9. **Det er 5 poser med 5 kuler i hver. Hvor mange kuler er det til sammen?** = **25** _(Les og regn ut)_ — feilsvar: 10, 30, 20, 35  
   Forklaring: 5 · 5 = 25  
   Hint: Like store grupper – gang  
   _fakta-id: story:groups:s_
10. **Magnus har 11 steiner. Ida har 4. Hvor mange flere har Magnus?** = **7** _(Les og regn ut)_ — feilsvar: 15, 17, 6, 8  
   Forklaring: 11 − 4 = 7  
   Hint: Hvor mye større er det ene? Regn forskjellen (minus)  
   _fakta-id: story:diff:s_

## 🐲 Portvokteren (portvokter: blander alt)

376 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **Filip har 12 blyanter. Han får 4 til. Hvor mange har han nå?** = **16** _(Les og regn ut)_ — feilsvar: 8, 26, 6, 48  
   Forklaring: 12 + 4 = 16  
   Hint: Får flere – legg sammen  
   _fakta-id: story:join:s_
2. **96 − 28** = **68** — feilsvar: 72, 78, 58, 69  
   Forklaring: 96 − 20 = 76, 76 − 8 = 68  
   Hint: Trekk fra 20 først, så 8  
   _fakta-id: sub:21-99-11-59:ones:60-99_
3. **1 + 7** = **8** — feilsvar: 9, 7, 18  
   Forklaring: 1 + 7 = 8  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:1+7_
4. **24 : 4** = **6** — feilsvar: 7, 5, 4, 8  
   Forklaring: 24 : 4 = 6, fordi 4 · 6 = 24  
   Hint: Hvilket tall ganger 4 blir 24?  
   _fakta-id: div:24:4_
5. **Ida har 27 bøker. Hun får 29 til. Hvor mange har hun nå?** = **56** _(Les og regn ut)_ — feilsvar: 2, 66, 46, 783  
   Forklaring: 27 + 29 = 56  
   Hint: Får flere – legg sammen  
   _fakta-id: story:join:m_
6. **9 : 3** = **3** — feilsvar: 4, 2, 5, 1  
   Forklaring: 9 : 3 = 3, fordi 3 · 3 = 9  
   Hint: Hvilket tall ganger 3 blir 9?  
   _fakta-id: div:9:3_
7. **28, 30, ?, 34, 36** = **32** _(Hvilket tall mangler?)_ — feilsvar: 33, 31, 37, 34  
   Forklaring: 30 + 2 = 32  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:mid:0-44_
8. **? + 8 = 10** = **2** _(Hva mangler?)_ — feilsvar: 8, 3, 1, 4  
   Forklaring: 8 + 2 = 10  
   Hint: Tenk tiervenner: hvor mange til 10?  
   _fakta-id: bond:10:2-8_
9. **13 − 5** = **8** — feilsvar: 12, 18, 9, 7  
   Forklaring: 13 − 5 = 8 (13 − 3 = 10, så 2 til)  
   Hint: Gå ned til hel tier: 13 − 3 = 10, så 2 til  
   _fakta-id: sub:13-5_
10. **53 + 2** = **55** — feilsvar: 56, 54, 65, 45  
   Forklaring: 53 + 2 = 55  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:50-89_

