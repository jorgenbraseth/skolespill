# Stikkprøver: Skogriket (matte-2, 2. trinn)

Generert automatisk med `node tools/stikkprover.mjs`. Kjør på nytt for nye tilfeldige oppgaver.

Mål for dette trinnet:
1. Telle til 100 og forstå tiere og enere; sammenligne tall
2. Pluss og minus til 20 med strategier: via 10, dobbelt og nesten dobbelt, tallvenner
3. Pluss og minus til 100: hele tiere og med tierovergang
4. Like store grupper: begynnende gange (2, 5 og 10), dobbelt og halvparten
5. Penger og enkle tekstoppgaver

# Grein: 🔢 Tall til 100

## 🐸 Telle med hopp

Kompetansemål: 1. Telle til 100 og forstå tiere og enere; sammenligne tall

Generator: `{"type":"seq","steps":[2,5,10],"range":[0,100],"modes":["next","mid"]}`

12 fakta. Stasjonens oppgavetekst: «Fortsett tallrekka»

1. **30, 35, ?, 45, 50** = **40** _(Hvilket tall mangler?)_ — feilsvar: 41, 39, 51, 45  
   Forklaring: 35 + 5 = 40  
   Hint: Hopp 5 om gangen – du legger til 5 hver gang  
   _fakta-id: seq:s5:up:mid:0-49_
2. **50, 55, 60, ?** = **65** _(Hvilket tall kommer så?)_ — feilsvar: 66, 64, 61, 70  
   Forklaring: 60 + 5 = 65  
   Hint: Hopp 5 om gangen – du legger til 5 hver gang  
   _fakta-id: seq:s5:up:next:0-49_
3. **60, 70, ?, 90, 100** = **80** _(Hvilket tall mangler?)_ — feilsvar: 81, 79, 90, 101  
   Forklaring: 70 + 10 = 80  
   Hint: Hopp 10 om gangen – du legger til 10 hver gang  
   _fakta-id: seq:s10:up:mid:50-100_
4. **20, 25, 30, ?** = **35** _(Hvilket tall kommer så?)_ — feilsvar: 36, 34, 31, 40  
   Forklaring: 30 + 5 = 35  
   Hint: Hopp 5 om gangen – du legger til 5 hver gang  
   _fakta-id: seq:s5:up:next:0-49_
5. **30, 40, ?, 60, 70** = **50** _(Hvilket tall mangler?)_ — feilsvar: 51, 49, 60, 71  
   Forklaring: 40 + 10 = 50  
   Hint: Hopp 10 om gangen – du legger til 10 hver gang  
   _fakta-id: seq:s10:up:mid:0-49_
6. **60, 70, ?, 90, 100** = **80** _(Hvilket tall mangler?)_ — feilsvar: 81, 79, 90, 101  
   Forklaring: 70 + 10 = 80  
   Hint: Hopp 10 om gangen – du legger til 10 hver gang  
   _fakta-id: seq:s10:up:mid:50-100_
7. **50, 52, ?, 56, 58** = **54** _(Hvilket tall mangler?)_ — feilsvar: 55, 53, 59, 56  
   Forklaring: 52 + 2 = 54  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:mid:50-100_
8. **60, 62, ?, 66, 68** = **64** _(Hvilket tall mangler?)_ — feilsvar: 65, 63, 69, 66  
   Forklaring: 62 + 2 = 64  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:mid:50-100_
9. **38, 40, 42, ?** = **44** _(Hvilket tall kommer så?)_ — feilsvar: 45, 43, 46  
   Forklaring: 42 + 2 = 44  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:next:0-49_
10. **0, 5, ?, 15, 20** = **10** _(Hvilket tall mangler?)_ — feilsvar: 11, 9, 21, 15  
   Forklaring: 5 + 5 = 10  
   Hint: Hopp 5 om gangen – du legger til 5 hver gang  
   _fakta-id: seq:s5:up:mid:0-49_

## 👉 Tallet før og etter

Kompetansemål: 1. Telle til 100 og forstå tiere og enere; sammenligne tall

Generator: `{"type":"neighbor","range":[10,99],"modes":["next","prev","p10","m10"],"variants":["plain","cross"]}`

7 fakta. Stasjonens oppgavetekst: «Finn tallet»

1. **Tallet rett før 16** = **15** _(Finn tallet)_ — feilsvar: 6, 116, 17, 26  
   Forklaring: 16 − 1 = 15  
   Hint: Tell ett steg videre eller tilbake  
   _fakta-id: nb:prev:plain:10-99_
2. **Tallet rett etter 65** = **66** _(Finn tallet)_ — feilsvar: 165, 75, 55, 64  
   Forklaring: 65 + 1 = 66  
   Hint: Tell ett steg videre eller tilbake  
   _fakta-id: nb:next:plain:10-99_
3. **10 mer enn 15** = **25** _(Finn tallet)_ — feilsvar: 115, 16, 5, 14  
   Forklaring: 15 + 10 = 25  
   Hint: Bare sifferet på tierplassen endrer seg  
   _fakta-id: nb:p10:plain:10-99_
4. **Tallet rett etter 89** = **90** _(Finn tallet)_ — feilsvar: 99, 189, 79, 88  
   Forklaring: 89 + 1 = 90  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:next:cross:10-99_
5. **10 mer enn 81** = **91** _(Finn tallet)_ — feilsvar: 82, 181, 71, 80  
   Forklaring: 81 + 10 = 91  
   Hint: Bare sifferet på tierplassen endrer seg  
   _fakta-id: nb:p10:plain:10-99_
6. **10 mer enn 92** = **102** _(Finn tallet)_ — feilsvar: 192, 93, 82, 91  
   Forklaring: 92 + 10 = 102  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:p10:cross:10-99_
7. **Tallet rett etter 29** = **30** _(Finn tallet)_ — feilsvar: 39, 129, 19, 28  
   Forklaring: 29 + 1 = 30  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:next:cross:10-99_
8. **Tallet rett etter 54** = **55** _(Finn tallet)_ — feilsvar: 154, 64, 53, 44  
   Forklaring: 54 + 1 = 55  
   Hint: Tell ett steg videre eller tilbake  
   _fakta-id: nb:next:plain:10-99_
9. **Tallet rett etter 43** = **44** _(Finn tallet)_ — feilsvar: 143, 53, 42, 33  
   Forklaring: 43 + 1 = 44  
   Hint: Tell ett steg videre eller tilbake  
   _fakta-id: nb:next:plain:10-99_
10. **10 mindre enn 88** = **78** _(Finn tallet)_ — feilsvar: 87, 98, 89, 188  
   Forklaring: 88 − 10 = 78  
   Hint: Bare sifferet på tierplassen endrer seg  
   _fakta-id: nb:m10:plain:10-99_

## 🔟 Tiere og enere

Kompetansemål: 1. Telle til 100 og forstå tiere og enere; sammenligne tall

Generator: `{"type":"place","digits":[2],"modes":["digit","value","count","compose","decompose"]}`

5 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **41 = ? + 1** = **40** _(Hva mangler?)_ — feilsvar: 4, 400, 50  
   Forklaring: 40 + 1 = 41  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:2d_
2. **46** = **4** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 0, 46, 6  
   Forklaring: 46 : 10 = 4 (rest 6)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:2d_
3. **73** = **7** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 0, 73, 3  
   Forklaring: 73 : 10 = 7 (rest 3)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:2d_
4. **1 + 30** = **31** _(Skriv som ett tall)_ — feilsvar: 13, 310, 41  
   Forklaring: 1 + 30 = 31  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:2d_
5. **7 + 20** = **27** _(Skriv som ett tall)_ — feilsvar: 72, 270, 37  
   Forklaring: 7 + 20 = 27  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:2d_
6. **Verdien av 3 i 38** = **30** _(Hva er verdien?)_ — feilsvar: 3, 300  
   Forklaring: 3 står på tierplassen, så verdien er 30  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:2d_
7. **45** = **4** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 0, 45, 5  
   Forklaring: 45 : 10 = 4 (rest 5)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:2d_
8. **48 = 40 + ?** = **8** _(Hva mangler?)_ — feilsvar: 80, 9  
   Forklaring: 40 + 8 = 48  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:2d_
9. **73** = **3** _(Hvilket siffer står på enerplassen?)_ — feilsvar: 7  
   Forklaring: I 73 står 3 på enerplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:2d_
10. **Verdien av 5 i 53** = **50** _(Hva er verdien?)_ — feilsvar: 5, 500  
   Forklaring: 5 står på tierplassen, så verdien er 50  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:2d_

## ⚖️ Størst eller minst?

Kompetansemål: 1. Telle til 100 og forstå tiere og enere; sammenligne tall

Generator: `{"type":"compare","kind":"int","digits":[2]}`

4 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **95 ? 94** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 95 > 94  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:late_
2. **16 ? 19** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 16 < 19  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:late_
3. **92 ? 8** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 92 > 8  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:2d:len_
4. **81 ? 57** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 81 > 57  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:head_
5. **75 ? 8** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 75 > 8  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:2d:len_
6. **29 ? 80** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 29 < 80  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:head_
7. **24 ? 91** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 24 < 91  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:head_
8. **6 ? 85** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 6 < 85  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:2d:len_
9. **22 ? 32** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 22 < 32  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:head_
10. **71 ? 77** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 71 < 77  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:late_

## 🎲 Blandet: tall (blandestasjon)

Blander: Telle med hopp, Tallet før og etter, Tiere og enere, Størst eller minst?

28 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **50 + 9** = **59** _(Skriv som ett tall)_ — feilsvar: 95, 590, 60  
   Forklaring: 50 + 9 = 59  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:2d_
2. **34, 36, 38, ?** = **40** _(Hvilket tall kommer så?)_ — feilsvar: 41, 39, 42  
   Forklaring: 38 + 2 = 40  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:next:0-49_
3. **37 ? 99** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 37 < 99  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:head_
4. **80, 82, 84, ?** = **86** _(Hvilket tall kommer så?)_ — feilsvar: 87, 85, 88  
   Forklaring: 84 + 2 = 86  
   Hint: Hopp 2 om gangen – du legger til 2 hver gang  
   _fakta-id: seq:s2:up:next:50-100_
5. **85 ? 15** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 85 > 15  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:2d:head_
6. **Tallet rett før 54** = **53** _(Finn tallet)_ — feilsvar: 44, 154, 64, 55  
   Forklaring: 54 − 1 = 53  
   Hint: Tell ett steg videre eller tilbake  
   _fakta-id: nb:prev:plain:10-99_
7. **10 mer enn 99** = **109** _(Finn tallet)_ — feilsvar: 199, 100, 98, 89  
   Forklaring: 99 + 10 = 109  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:p10:cross:10-99_
8. **10 mer enn 95** = **105** _(Finn tallet)_ — feilsvar: 96, 195, 94, 85  
   Forklaring: 95 + 10 = 105  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:p10:cross:10-99_
9. **10 mer enn 90** = **100** _(Finn tallet)_ — feilsvar: 91, 190, 89, 80  
   Forklaring: 90 + 10 = 100  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:p10:cross:10-99_
10. **Tallet rett før 83** = **82** _(Finn tallet)_ — feilsvar: 73, 93, 84, 183  
   Forklaring: 83 − 1 = 82  
   Hint: Tell ett steg videre eller tilbake  
   _fakta-id: nb:prev:plain:10-99_

## 👫 Partall og oddetall

Kompetansemål: 1. Telle til 100 og forstå tiere og enere; sammenligne tall

Generator: `{"type":"parity","range":[1,100]}`

4 fakta. Stasjonens oppgavetekst: «Partall eller oddetall?»

1. **Er 99 partall eller oddetall?** = **oddetall** _(Partall eller oddetall?)_ — valg: partall oddetall  
   Forklaring: 99 kan ikke deles i to like deler uten rest: oddetall  
   Hint: Se på sifferet på enerplassen: 0, 2, 4, 6, 8 er partall  
   _fakta-id: parity:76-100_
2. **Er 92 partall eller oddetall?** = **partall** _(Partall eller oddetall?)_ — valg: partall oddetall  
   Forklaring: 92 kan deles i to like deler: partall  
   Hint: Se på sifferet på enerplassen: 0, 2, 4, 6, 8 er partall  
   _fakta-id: parity:76-100_
3. **Er 21 partall eller oddetall?** = **oddetall** _(Partall eller oddetall?)_ — valg: partall oddetall  
   Forklaring: 21 kan ikke deles i to like deler uten rest: oddetall  
   Hint: Se på sifferet på enerplassen: 0, 2, 4, 6, 8 er partall  
   _fakta-id: parity:1-25_
4. **Er 28 partall eller oddetall?** = **partall** _(Partall eller oddetall?)_ — valg: partall oddetall  
   Forklaring: 28 kan deles i to like deler: partall  
   Hint: Se på sifferet på enerplassen: 0, 2, 4, 6, 8 er partall  
   _fakta-id: parity:26-50_
5. **Er 65 partall eller oddetall?** = **oddetall** _(Partall eller oddetall?)_ — valg: partall oddetall  
   Forklaring: 65 kan ikke deles i to like deler uten rest: oddetall  
   Hint: Se på sifferet på enerplassen: 0, 2, 4, 6, 8 er partall  
   _fakta-id: parity:51-75_
6. **Er 35 partall eller oddetall?** = **oddetall** _(Partall eller oddetall?)_ — valg: partall oddetall  
   Forklaring: 35 kan ikke deles i to like deler uten rest: oddetall  
   Hint: Se på sifferet på enerplassen: 0, 2, 4, 6, 8 er partall  
   _fakta-id: parity:26-50_
7. **Er 25 partall eller oddetall?** = **oddetall** _(Partall eller oddetall?)_ — valg: partall oddetall  
   Forklaring: 25 kan ikke deles i to like deler uten rest: oddetall  
   Hint: Se på sifferet på enerplassen: 0, 2, 4, 6, 8 er partall  
   _fakta-id: parity:1-25_
8. **Er 44 partall eller oddetall?** = **partall** _(Partall eller oddetall?)_ — valg: partall oddetall  
   Forklaring: 44 kan deles i to like deler: partall  
   Hint: Se på sifferet på enerplassen: 0, 2, 4, 6, 8 er partall  
   _fakta-id: parity:26-50_
9. **Er 11 partall eller oddetall?** = **oddetall** _(Partall eller oddetall?)_ — valg: partall oddetall  
   Forklaring: 11 kan ikke deles i to like deler uten rest: oddetall  
   Hint: Se på sifferet på enerplassen: 0, 2, 4, 6, 8 er partall  
   _fakta-id: parity:1-25_
10. **Er 44 partall eller oddetall?** = **partall** _(Partall eller oddetall?)_ — valg: partall oddetall  
   Forklaring: 44 kan deles i to like deler: partall  
   Hint: Se på sifferet på enerplassen: 0, 2, 4, 6, 8 er partall  
   _fakta-id: parity:26-50_

# Grein: ➕ Pluss og minus til 20

## 👯 Dobbelt og nesten dobbelt

Kompetansemål: 2. Pluss og minus til 20 med strategier: via 10, dobbelt og nesten dobbelt, tallvenner

Generator: `{"type":"add","a":[3,10],"b":[3,10],"only":"dn","maxSum":20}`

15 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **4 + 4** = **8** — feilsvar: 9, 7, 18, 4  
   Forklaring: 4 + 4 = 8  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:4+4_
2. **4 + 3** = **7** — feilsvar: 8, 6, 17, 4  
   Forklaring: 4 + 3 = 7  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:3+4_
3. **7 + 6** = **13** — feilsvar: 3, 23, 14, 12  
   Forklaring: 7 + 6 = 13 (7 + 3 = 10, så 3 til)  
   Hint: Fyll opp til hel tier: 7 + 3 = 10, så 3 til  
   _fakta-id: add:6+7_
4. **7 + 6** = **13** — feilsvar: 3, 23, 14, 12  
   Forklaring: 7 + 6 = 13 (7 + 3 = 10, så 3 til)  
   Hint: Fyll opp til hel tier: 7 + 3 = 10, så 3 til  
   _fakta-id: add:6+7_
5. **9 + 10** = **19** — feilsvar: 20, 18, 29, 9  
   Forklaring: 9 + 10 = 19  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:9+10_
6. **6 + 5** = **11** — feilsvar: 1, 21, 12, 10  
   Forklaring: 6 + 5 = 11 (6 + 4 = 10, så 1 til)  
   Hint: Fyll opp til hel tier: 6 + 4 = 10, så 1 til  
   _fakta-id: add:5+6_
7. **9 + 9** = **18** — feilsvar: 8, 28, 19, 17  
   Forklaring: 9 + 9 = 18 (9 + 1 = 10, så 8 til)  
   Hint: Fyll opp til hel tier: 9 + 1 = 10, så 8 til  
   _fakta-id: add:9+9_
8. **4 + 5** = **9** — feilsvar: 10, 8, 19, 5  
   Forklaring: 4 + 5 = 9  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:4+5_
9. **7 + 7** = **14** — feilsvar: 4, 24, 15, 13  
   Forklaring: 7 + 7 = 14 (7 + 3 = 10, så 4 til)  
   Hint: Fyll opp til hel tier: 7 + 3 = 10, så 4 til  
   _fakta-id: add:7+7_
10. **6 + 6** = **12** — feilsvar: 2, 22, 13, 11  
   Forklaring: 6 + 6 = 12 (6 + 4 = 10, så 2 til)  
   Hint: Fyll opp til hel tier: 6 + 4 = 10, så 2 til  
   _fakta-id: add:6+6_

## 🤝 Venner til 20

Kompetansemål: 2. Pluss og minus til 20 med strategier: via 10, dobbelt og nesten dobbelt, tallvenner

Generator: `{"type":"bond","total":20}`

10 fakta. Stasjonens oppgavetekst: «Hva mangler til 20?»

1. **? + 2 = 20** = **18** _(Hva mangler?)_ — feilsvar: 2, 19, 17, 20  
   Forklaring: 2 + 18 = 20  
   Hint: Hvor mye mangler til 20?  
   _fakta-id: bond:20:2-18_
2. **1 + ? = 20** = **19** _(Hva mangler?)_ — feilsvar: 1, 20, 18, 21  
   Forklaring: 1 + 19 = 20  
   Hint: Hvor mye mangler til 20?  
   _fakta-id: bond:20:1-19_
3. **? + 17 = 20** = **3** _(Hva mangler?)_ — feilsvar: 17, 4, 2, 5  
   Forklaring: 17 + 3 = 20  
   Hint: Hvor mye mangler til 20?  
   _fakta-id: bond:20:3-17_
4. **9 + ? = 20** = **11** _(Hva mangler?)_ — feilsvar: 9, 12, 10, 13  
   Forklaring: 9 + 11 = 20  
   Hint: Hvor mye mangler til 20?  
   _fakta-id: bond:20:9-11_
5. **? + 16 = 20** = **4** _(Hva mangler?)_ — feilsvar: 16, 5, 3, 6  
   Forklaring: 16 + 4 = 20  
   Hint: Hvor mye mangler til 20?  
   _fakta-id: bond:20:4-16_
6. **18 + ? = 20** = **2** _(Hva mangler?)_ — feilsvar: 18, 3, 1, 4  
   Forklaring: 18 + 2 = 20  
   Hint: Hvor mye mangler til 20?  
   _fakta-id: bond:20:2-18_
7. **5 + ? = 20** = **15** _(Hva mangler?)_ — feilsvar: 5, 16, 14, 17  
   Forklaring: 5 + 15 = 20  
   Hint: Hvor mye mangler til 20?  
   _fakta-id: bond:20:5-15_
8. **? + 2 = 20** = **18** _(Hva mangler?)_ — feilsvar: 2, 19, 17, 20  
   Forklaring: 2 + 18 = 20  
   Hint: Hvor mye mangler til 20?  
   _fakta-id: bond:20:2-18_
9. **8 + ? = 20** = **12** _(Hva mangler?)_ — feilsvar: 8, 13, 11, 14  
   Forklaring: 8 + 12 = 20  
   Hint: Hvor mye mangler til 20?  
   _fakta-id: bond:20:8-12_
10. **11 + ? = 20** = **9** _(Hva mangler?)_ — feilsvar: 11, 10, 8, 7  
   Forklaring: 11 + 9 = 20  
   Hint: Hvor mye mangler til 20?  
   _fakta-id: bond:20:9-11_

## 🦊 Pluss over tieren

Kompetansemål: 2. Pluss og minus til 20 med strategier: via 10, dobbelt og nesten dobbelt, tallvenner

Generator: `{"type":"add","a":[6,9],"b":[5,9],"only":"cross"}`

14 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **8 + 8** = **16** — feilsvar: 6, 26, 17, 15  
   Forklaring: 8 + 8 = 16 (8 + 2 = 10, så 6 til)  
   Hint: Fyll opp til hel tier: 8 + 2 = 10, så 6 til  
   _fakta-id: add:8+8_
2. **6 + 9** = **15** — feilsvar: 5, 25, 16, 14  
   Forklaring: 6 + 9 = 15 (9 + 1 = 10, så 5 til)  
   Hint: Fyll opp til hel tier: 9 + 1 = 10, så 5 til  
   _fakta-id: add:6+9_
3. **6 + 6** = **12** — feilsvar: 2, 22, 13, 11  
   Forklaring: 6 + 6 = 12 (6 + 4 = 10, så 2 til)  
   Hint: Fyll opp til hel tier: 6 + 4 = 10, så 2 til  
   _fakta-id: add:6+6_
4. **8 + 6** = **14** — feilsvar: 4, 24, 15, 13  
   Forklaring: 8 + 6 = 14 (8 + 2 = 10, så 4 til)  
   Hint: Fyll opp til hel tier: 8 + 2 = 10, så 4 til  
   _fakta-id: add:6+8_
5. **9 + 8** = **17** — feilsvar: 7, 27, 18, 16  
   Forklaring: 9 + 8 = 17 (9 + 1 = 10, så 7 til)  
   Hint: Fyll opp til hel tier: 9 + 1 = 10, så 7 til  
   _fakta-id: add:8+9_
6. **6 + 6** = **12** — feilsvar: 2, 22, 13, 11  
   Forklaring: 6 + 6 = 12 (6 + 4 = 10, så 2 til)  
   Hint: Fyll opp til hel tier: 6 + 4 = 10, så 2 til  
   _fakta-id: add:6+6_
7. **5 + 8** = **13** — feilsvar: 3, 23, 14, 12  
   Forklaring: 5 + 8 = 13 (8 + 2 = 10, så 3 til)  
   Hint: Fyll opp til hel tier: 8 + 2 = 10, så 3 til  
   _fakta-id: add:5+8_
8. **6 + 8** = **14** — feilsvar: 4, 24, 15, 13  
   Forklaring: 6 + 8 = 14 (8 + 2 = 10, så 4 til)  
   Hint: Fyll opp til hel tier: 8 + 2 = 10, så 4 til  
   _fakta-id: add:6+8_
9. **7 + 5** = **12** — feilsvar: 2, 22, 13, 11  
   Forklaring: 7 + 5 = 12 (7 + 3 = 10, så 2 til)  
   Hint: Fyll opp til hel tier: 7 + 3 = 10, så 2 til  
   _fakta-id: add:5+7_
10. **7 + 8** = **15** — feilsvar: 5, 25, 16, 14  
   Forklaring: 7 + 8 = 15 (8 + 2 = 10, så 5 til)  
   Hint: Fyll opp til hel tier: 8 + 2 = 10, så 5 til  
   _fakta-id: add:7+8_

## 🦉 Minus over tieren

Kompetansemål: 2. Pluss og minus til 20 med strategier: via 10, dobbelt og nesten dobbelt, tallvenner

Generator: `{"type":"sub","a":[11,18],"b":[3,9],"only":"cross"}`

35 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **14 − 5** = **9** — feilsvar: 11, 19, 10, 8  
   Forklaring: 14 − 5 = 9 (14 − 4 = 10, så 1 til)  
   Hint: Gå ned til hel tier: 14 − 4 = 10, så 1 til  
   _fakta-id: sub:14-5_
2. **16 − 7** = **9** — feilsvar: 11, 19, 10, 8  
   Forklaring: 16 − 7 = 9 (16 − 6 = 10, så 1 til)  
   Hint: Gå ned til hel tier: 16 − 6 = 10, så 1 til  
   _fakta-id: sub:16-7_
3. **16 − 9** = **7** — feilsvar: 13, 17, 8, 6  
   Forklaring: 16 − 9 = 7 (16 − 6 = 10, så 3 til)  
   Hint: Gå ned til hel tier: 16 − 6 = 10, så 3 til  
   _fakta-id: sub:16-9_
4. **13 − 6** = **7** — feilsvar: 13, 17, 8, 6  
   Forklaring: 13 − 6 = 7 (13 − 3 = 10, så 3 til)  
   Hint: Gå ned til hel tier: 13 − 3 = 10, så 3 til  
   _fakta-id: sub:13-6_
5. **17 − 8** = **9** — feilsvar: 11, 19, 10, 8  
   Forklaring: 17 − 8 = 9 (17 − 7 = 10, så 1 til)  
   Hint: Gå ned til hel tier: 17 − 7 = 10, så 1 til  
   _fakta-id: sub:17-8_
6. **13 − 6** = **7** — feilsvar: 13, 17, 8, 6  
   Forklaring: 13 − 6 = 7 (13 − 3 = 10, så 3 til)  
   Hint: Gå ned til hel tier: 13 − 3 = 10, så 3 til  
   _fakta-id: sub:13-6_
7. **14 − 8** = **6** — feilsvar: 14, 16, 7, 5  
   Forklaring: 14 − 8 = 6 (14 − 4 = 10, så 4 til)  
   Hint: Gå ned til hel tier: 14 − 4 = 10, så 4 til  
   _fakta-id: sub:14-8_
8. **12 − 4** = **8** — feilsvar: 12, 18, 9, 7  
   Forklaring: 12 − 4 = 8 (12 − 2 = 10, så 2 til)  
   Hint: Gå ned til hel tier: 12 − 2 = 10, så 2 til  
   _fakta-id: sub:12-4_
9. **14 − 8** = **6** — feilsvar: 14, 16, 7, 5  
   Forklaring: 14 − 8 = 6 (14 − 4 = 10, så 4 til)  
   Hint: Gå ned til hel tier: 14 − 4 = 10, så 4 til  
   _fakta-id: sub:14-8_
10. **14 − 5** = **9** — feilsvar: 11, 19, 10, 8  
   Forklaring: 14 − 5 = 9 (14 − 4 = 10, så 1 til)  
   Hint: Gå ned til hel tier: 14 − 4 = 10, så 1 til  
   _fakta-id: sub:14-5_

## 🎲 Blandet: til 20 (blandestasjon)

Blander: Dobbelt og nesten dobbelt, Venner til 20, Pluss over tieren, Minus over tieren

66 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **5 + 4** = **9** — feilsvar: 10, 8, 19, 5  
   Forklaring: 5 + 4 = 9  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:4+5_
2. **5 + 6** = **11** — feilsvar: 1, 21, 12, 10  
   Forklaring: 5 + 6 = 11 (6 + 4 = 10, så 1 til)  
   Hint: Fyll opp til hel tier: 6 + 4 = 10, så 1 til  
   _fakta-id: add:5+6_
3. **4 + 4** = **8** — feilsvar: 9, 7, 18, 4  
   Forklaring: 4 + 4 = 8  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:4+4_
4. **6 + 6** = **12** — feilsvar: 2, 22, 13, 11  
   Forklaring: 6 + 6 = 12 (6 + 4 = 10, så 2 til)  
   Hint: Fyll opp til hel tier: 6 + 4 = 10, så 2 til  
   _fakta-id: add:6+6_
5. **2 + ? = 20** = **18** _(Hva mangler?)_ — feilsvar: 2, 19, 17, 20  
   Forklaring: 2 + 18 = 20  
   Hint: Hvor mye mangler til 20?  
   _fakta-id: bond:20:2-18_
6. **12 − 5** = **7** — feilsvar: 13, 17, 8, 6  
   Forklaring: 12 − 5 = 7 (12 − 2 = 10, så 3 til)  
   Hint: Gå ned til hel tier: 12 − 2 = 10, så 3 til  
   _fakta-id: sub:12-5_
7. **5 + 6** = **11** — feilsvar: 1, 21, 12, 10  
   Forklaring: 5 + 6 = 11 (6 + 4 = 10, så 1 til)  
   Hint: Fyll opp til hel tier: 6 + 4 = 10, så 1 til  
   _fakta-id: add:5+6_
8. **12 − 7** = **5** — feilsvar: 15, 6, 4, 105  
   Forklaring: 12 − 7 = 5 (12 − 2 = 10, så 5 til)  
   Hint: Gå ned til hel tier: 12 − 2 = 10, så 5 til  
   _fakta-id: sub:12-7_
9. **14 − 7** = **7** — feilsvar: 13, 17, 8, 6  
   Forklaring: 14 − 7 = 7 (14 − 4 = 10, så 3 til)  
   Hint: Gå ned til hel tier: 14 − 4 = 10, så 3 til  
   _fakta-id: sub:14-7_
10. **12 − 4** = **8** — feilsvar: 12, 18, 9, 7  
   Forklaring: 12 − 4 = 8 (12 − 2 = 10, så 2 til)  
   Hint: Gå ned til hel tier: 12 − 2 = 10, så 2 til  
   _fakta-id: sub:12-4_

# Grein: 🍄 Pluss og minus til 100

## 🍂 Pluss med hele tiere

Kompetansemål: 3. Pluss og minus til 100: hele tiere og med tierovergang

Generator: `{"type":"add","a":[10,90],"b":[10,90],"unit":10,"maxSum":100,"bands":4}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **50 + 20** = **70** — feilsvar: 71, 69, 80, 60  
   Forklaring: 50 + 20 = 70  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:50-69_
2. **20 + 60** = **80** — feilsvar: 81, 79, 90, 70  
   Forklaring: 20 + 60 = 80  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:10-29_
3. **50 + 10** = **60** — feilsvar: 61, 59, 70, 50  
   Forklaring: 50 + 10 = 60  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:50-69_
4. **50 + 10** = **60** — feilsvar: 61, 59, 70, 50  
   Forklaring: 50 + 10 = 60  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:50-69_
5. **40 + 30** = **70** — feilsvar: 71, 69, 80, 60  
   Forklaring: 40 + 30 = 70  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:30-49_
6. **10 + 30** = **40** — feilsvar: 41, 39, 50, 30  
   Forklaring: 10 + 30 = 40  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:10-29_
7. **50 + 10** = **60** — feilsvar: 61, 59, 70, 50  
   Forklaring: 50 + 10 = 60  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:50-69_
8. **30 + 40** = **70** — feilsvar: 71, 69, 80, 60  
   Forklaring: 30 + 40 = 70  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:30-49_
9. **80 + 10** = **90** — feilsvar: 91, 89, 100, 80  
   Forklaring: 80 + 10 = 90  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:70-90_
10. **20 + 80** = **100** — feilsvar: 0, 90, 110, 101  
   Forklaring: 20 + 80 = 100  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:10-29_

## 🍁 Minus med hele tiere

Kompetansemål: 3. Pluss og minus til 100: hele tiere og med tierovergang

Generator: `{"type":"sub","a":[20,100],"b":[10,90],"unit":10,"bands":4}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **80 − 30** = **50** — feilsvar: 51, 49, 60, 40  
   Forklaring: 80 − 30 = 50  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:20-100-10-90u10:any:80-100_
2. **80 − 40** = **40** — feilsvar: 41, 39, 50, 30  
   Forklaring: 80 − 40 = 40  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:20-100-10-90u10:any:80-100_
3. **20 − 10** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 20 − 10 = 10  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:20-100-10-90u10:any:20-39_
4. **40 − 20** = **20** — feilsvar: 21, 19, 30, 10  
   Forklaring: 40 − 20 = 20  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:20-100-10-90u10:any:40-59_
5. **20 − 10** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 20 − 10 = 10  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:20-100-10-90u10:any:20-39_
6. **90 − 30** = **60** — feilsvar: 61, 59, 70, 50  
   Forklaring: 90 − 30 = 60  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:20-100-10-90u10:any:80-100_
7. **40 − 20** = **20** — feilsvar: 21, 19, 30, 10  
   Forklaring: 40 − 20 = 20  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:20-100-10-90u10:any:40-59_
8. **30 − 10** = **20** — feilsvar: 21, 19, 30, 10  
   Forklaring: 30 − 10 = 20  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:20-100-10-90u10:any:20-39_
9. **50 − 40** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 50 − 40 = 10  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:20-100-10-90u10:any:40-59_
10. **70 − 50** = **20** — feilsvar: 21, 19, 30, 10  
   Forklaring: 70 − 50 = 20  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:20-100-10-90u10:any:60-79_

## 🌰 Pluss med enere

Kompetansemål: 3. Pluss og minus til 100: hele tiere og med tierovergang

Generator: `{"type":"add","a":[11,89],"b":[2,9],"cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **36 + 3** = **39** — feilsvar: 40, 38, 49, 29  
   Forklaring: 36 + 3 = 39  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:11-49_
2. **23 + 8** = **31** — feilsvar: 21, 41, 32, 30  
   Forklaring: 23 + 8 = 31 (23 + 7 = 30, så 1 til)  
   Hint: Fyll opp til hel tier: 23 + 7 = 30, så 1 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
3. **21 + 5** = **26** — feilsvar: 27, 25, 36, 16  
   Forklaring: 21 + 5 = 26  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:11-49_
4. **18 + 5** = **23** — feilsvar: 13, 33, 24, 22  
   Forklaring: 18 + 5 = 23 (18 + 2 = 20, så 3 til)  
   Hint: Fyll opp til hel tier: 18 + 2 = 20, så 3 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
5. **49 + 6** = **55** — feilsvar: 45, 65, 56, 54  
   Forklaring: 49 + 6 = 55 (49 + 1 = 50, så 5 til)  
   Hint: Fyll opp til hel tier: 49 + 1 = 50, så 5 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
6. **82 + 4** = **86** — feilsvar: 87, 85, 96, 76  
   Forklaring: 82 + 4 = 86  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:50-89_
7. **12 + 2** = **14** — feilsvar: 15, 13, 24, 4  
   Forklaring: 12 + 2 = 14  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:11-49_
8. **80 + 2** = **82** — feilsvar: 83, 81, 92, 72  
   Forklaring: 80 + 2 = 82  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:50-89_
9. **36 + 5** = **41** — feilsvar: 31, 51, 42, 40  
   Forklaring: 36 + 5 = 41 (36 + 4 = 40, så 1 til)  
   Hint: Fyll opp til hel tier: 36 + 4 = 40, så 1 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
10. **65 + 5** = **70** — feilsvar: 60, 80, 71, 69  
   Forklaring: 65 + 5 = 70  
   Hint: Tiervenner! Hvor mange mangler til 10?  
   _fakta-id: add:11-89+2-9:ones:50-89_

## 🐿️ Minus med enere

Kompetansemål: 3. Pluss og minus til 100: hele tiere og med tierovergang

Generator: `{"type":"sub","a":[11,99],"b":[2,9],"cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **35 − 9** = **26** — feilsvar: 34, 36, 16, 27  
   Forklaring: 35 − 9 = 26 (35 − 5 = 30, så 4 til)  
   Hint: Gå ned til hel tier: 35 − 5 = 30, så 4 til  
   _fakta-id: sub:11-99-2-9:ones:11-54_
2. **61 − 7** = **54** — feilsvar: 66, 64, 44, 55  
   Forklaring: 61 − 7 = 54 (61 − 1 = 60, så 6 til)  
   Hint: Gå ned til hel tier: 61 − 1 = 60, så 6 til  
   _fakta-id: sub:11-99-2-9:ones:55-99_
3. **62 − 7** = **55** — feilsvar: 65, 45, 56, 54  
   Forklaring: 62 − 7 = 55 (62 − 2 = 60, så 5 til)  
   Hint: Gå ned til hel tier: 62 − 2 = 60, så 5 til  
   _fakta-id: sub:11-99-2-9:ones:55-99_
4. **58 − 8** = **50** — feilsvar: 51, 49, 60, 40  
   Forklaring: 58 − 8 = 50  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:55-99_
5. **50 − 8** = **42** — feilsvar: 58, 52, 32, 43  
   Forklaring: 50 − 8 = 42, fordi 8 + 42 = 50  
   Hint: Tenk: hva må legges til 8 for å få 50?  
   _fakta-id: sub:11-99-2-9:ones:11-54_
6. **14 − 6** = **8** — feilsvar: 12, 18, 9, 7  
   Forklaring: 14 − 6 = 8 (14 − 4 = 10, så 2 til)  
   Hint: Gå ned til hel tier: 14 − 4 = 10, så 2 til  
   _fakta-id: sub:11-99-2-9:ones:11-54_
7. **25 − 4** = **21** — feilsvar: 22, 20, 31, 11  
   Forklaring: 25 − 4 = 21  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_
8. **29 − 3** = **26** — feilsvar: 27, 25, 36, 16  
   Forklaring: 29 − 3 = 26  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_
9. **89 − 7** = **82** — feilsvar: 83, 81, 92, 72  
   Forklaring: 89 − 7 = 82  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:55-99_
10. **49 − 6** = **43** — feilsvar: 44, 42, 53, 33  
   Forklaring: 49 − 6 = 43  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_

## 🎲 Blandet: til 100 (blandestasjon)

Blander: Pluss med hele tiere, Minus med hele tiere, Pluss med enere, Minus med enere

16 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **14 − 9** = **5** — feilsvar: 15, 6, 4, 105  
   Forklaring: 14 − 9 = 5 (14 − 4 = 10, så 5 til)  
   Hint: Gå ned til hel tier: 14 − 4 = 10, så 5 til  
   _fakta-id: sub:11-99-2-9:ones:11-54_
2. **12 − 7** = **5** — feilsvar: 15, 6, 4, 105  
   Forklaring: 12 − 7 = 5 (12 − 2 = 10, så 5 til)  
   Hint: Gå ned til hel tier: 12 − 2 = 10, så 5 til  
   _fakta-id: sub:11-99-2-9:ones:11-54_
3. **79 + 8** = **87** — feilsvar: 77, 97, 88, 86  
   Forklaring: 79 + 8 = 87 (79 + 1 = 80, så 7 til)  
   Hint: Fyll opp til hel tier: 79 + 1 = 80, så 7 til  
   _fakta-id: add:11-89+2-9:ones:50-89_
4. **18 − 3** = **15** — feilsvar: 16, 14, 25, 5  
   Forklaring: 18 − 3 = 15  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_
5. **83 + 3** = **86** — feilsvar: 87, 85, 96, 76  
   Forklaring: 83 + 3 = 86  
   Hint: Tell videre fra det største tallet  
   _fakta-id: add:11-89+2-9:no:50-89_
6. **46 + 8** = **54** — feilsvar: 44, 64, 55, 53  
   Forklaring: 46 + 8 = 54 (46 + 4 = 50, så 4 til)  
   Hint: Fyll opp til hel tier: 46 + 4 = 50, så 4 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
7. **39 − 5** = **34** — feilsvar: 35, 33, 44, 24  
   Forklaring: 39 − 5 = 34  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_
8. **30 − 20** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 30 − 20 = 10  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:20-100-10-90u10:any:20-39_
9. **17 + 9** = **26** — feilsvar: 16, 36, 27, 25  
   Forklaring: 17 + 9 = 26 (17 + 3 = 20, så 6 til)  
   Hint: Fyll opp til hel tier: 17 + 3 = 20, så 6 til  
   _fakta-id: add:11-89+2-9:ones:11-49_
10. **70 + 30** = **100** — feilsvar: 0, 90, 110, 101  
   Forklaring: 70 + 30 = 100  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:70-90_

# Grein: ✖️ Like grupper

## 🧺 Like store grupper

Kompetansemål: 4. Like store grupper: begynnende gange (2, 5 og 10), dobbelt og halvparten

Generator: `{"type":"groupmul","sizes":[2,5,10]}`

9 fakta. Stasjonens oppgavetekst: «Hvor mange til sammen?»

1. **3 rader med 10** = **30** _(Hvor mange til sammen?)_ — feilsvar: 13, 40, 20, 31  
   Forklaring: 3 rader med 10: 10 + 10 + 10 = 30  
   Hint: Tell 10 om gangen  
   _fakta-id: grp:rows:10_
2. **5 + 5** = **10** _(Hvor mye er det?)_ — feilsvar: 7, 15, 5, 11  
   Forklaring: 5 + 5 = 10, og det er 2 · 5  
   Hint: Legg til 5 hver gang  
   _fakta-id: grp:add:5_
3. **5 + 5 + 5** = **15** _(Hvor mye er det?)_ — feilsvar: 8, 20, 10, 16  
   Forklaring: 5 + 5 + 5 = 15, og det er 3 · 5  
   Hint: Legg til 5 hver gang  
   _fakta-id: grp:add:5_
4. **2 grupper med 2** = **4** _(Hvor mange til sammen?)_ — feilsvar: 6, 2, 5, 3  
   Forklaring: 2 grupper med 2: 2 + 2 = 4  
   Hint: Tell 2 om gangen  
   _fakta-id: grp:groups:2_
5. **5 grupper med 10** = **50** _(Hvor mange til sammen?)_ — feilsvar: 15, 60, 40, 51  
   Forklaring: 5 grupper med 10: 10 + 10 + 10 + 10 + 10 = 50  
   Hint: Tell 10 om gangen  
   _fakta-id: grp:groups:10_
6. **5 + 5 + 5 + 5** = **20** _(Hvor mye er det?)_ — feilsvar: 9, 25, 15, 21  
   Forklaring: 5 + 5 + 5 + 5 = 20, og det er 4 · 5  
   Hint: Legg til 5 hver gang  
   _fakta-id: grp:add:5_
7. **3 rader med 10** = **30** _(Hvor mange til sammen?)_ — feilsvar: 13, 40, 20, 31  
   Forklaring: 3 rader med 10: 10 + 10 + 10 = 30  
   Hint: Tell 10 om gangen  
   _fakta-id: grp:rows:10_
8. **4 rader med 5** = **20** _(Hvor mange til sammen?)_ — feilsvar: 9, 25, 15, 21  
   Forklaring: 4 rader med 5: 5 + 5 + 5 + 5 = 20  
   Hint: Tell 5 om gangen  
   _fakta-id: grp:rows:5_
9. **2 + 2** = **4** _(Hvor mye er det?)_ — feilsvar: 6, 2, 5, 3  
   Forklaring: 2 + 2 = 4, og det er 2 · 2  
   Hint: Legg til 2 hver gang  
   _fakta-id: grp:add:2_
10. **2 + 2 + 2** = **6** _(Hvor mye er det?)_ — feilsvar: 5, 8, 4, 7  
   Forklaring: 2 + 2 + 2 = 6, og det er 3 · 2  
   Hint: Legg til 2 hver gang  
   _fakta-id: grp:add:2_

## 2️⃣ 2-gangen

Kompetansemål: 4. Like store grupper: begynnende gange (2, 5 og 10), dobbelt og halvparten

Generator: `{"type":"mul","a":[2,2],"b":[1,5]}`

5 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2 · 1** = **2** — feilsvar: 4, 0, 3, 1  
   Forklaring: 2 · 1 = 2 (1 + 1 = 2)  
   Hint: Tenk dobbelt av 1  
   _fakta-id: mul:1x2_
2. **2 · 2** = **4** — feilsvar: 6, 2, 3  
   Forklaring: 2 · 2 = 4 (2 + 2 = 4)  
   Hint: Tenk dobbelt av 2  
   _fakta-id: mul:2x2_
3. **4 · 2** = **8** — feilsvar: 12, 4, 10, 6  
   Forklaring: 4 · 2 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
4. **3 · 2** = **6** — feilsvar: 9, 3, 8, 4  
   Forklaring: 3 · 2 = 6 (4 + 2 = 6)  
   Hint: Tenk 2 · 2 + 2  
   _fakta-id: mul:2x3_
5. **2 · 4** = **8** — feilsvar: 10, 6, 12, 4  
   Forklaring: 2 · 4 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
6. **2 · 4** = **8** — feilsvar: 10, 6, 12, 4  
   Forklaring: 2 · 4 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
7. **2 · 5** = **10** — feilsvar: 12, 8, 15, 5  
   Forklaring: 2 · 5 = 10 (5 + 5 = 10)  
   Hint: Tenk dobbelt av 5  
   _fakta-id: mul:2x5_
8. **2 · 4** = **8** — feilsvar: 10, 6, 12, 4  
   Forklaring: 2 · 4 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
9. **4 · 2** = **8** — feilsvar: 12, 4, 10, 6  
   Forklaring: 4 · 2 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
10. **2 · 2** = **4** — feilsvar: 6, 2, 3  
   Forklaring: 2 · 2 = 4 (2 + 2 = 4)  
   Hint: Tenk dobbelt av 2  
   _fakta-id: mul:2x2_

## 5️⃣ 5-gangen

Kompetansemål: 4. Like store grupper: begynnende gange (2, 5 og 10), dobbelt og halvparten

Generator: `{"type":"mul","a":[5,5],"b":[1,5]}`

5 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2 · 5** = **10** — feilsvar: 12, 8, 15, 5  
   Forklaring: 2 · 5 = 10 (5 + 5 = 10)  
   Hint: Tenk dobbelt av 5  
   _fakta-id: mul:2x5_
2. **4 · 5** = **20** — feilsvar: 24, 16, 25, 15  
   Forklaring: 4 · 5 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_
3. **1 · 5** = **5** — feilsvar: 6, 4, 10, 0  
   Forklaring: 1 · 5 = 5 (10 · 1 = 10, og halvparten er 5)  
   Hint: Tenk halvparten av 10 · 1  
   _fakta-id: mul:1x5_
4. **5 · 4** = **20** — feilsvar: 25, 15, 24, 16  
   Forklaring: 5 · 4 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_
5. **5 · 5** = **25** — feilsvar: 30, 20, 24, 10  
   Forklaring: 5 · 5 = 25 (10 · 5 = 50, og halvparten er 25)  
   Hint: Tenk halvparten av 10 · 5  
   _fakta-id: mul:5x5_
6. **5 · 1** = **5** — feilsvar: 10, 0, 6, 4  
   Forklaring: 5 · 1 = 5 (10 · 1 = 10, og halvparten er 5)  
   Hint: Tenk halvparten av 10 · 1  
   _fakta-id: mul:1x5_
7. **5 · 3** = **15** — feilsvar: 20, 10, 18, 12  
   Forklaring: 5 · 3 = 15 (10 + 5 = 15)  
   Hint: Tenk 2 · 5 + 5  
   _fakta-id: mul:3x5_
8. **5 · 5** = **25** — feilsvar: 30, 20, 24, 10  
   Forklaring: 5 · 5 = 25 (10 · 5 = 50, og halvparten er 25)  
   Hint: Tenk halvparten av 10 · 5  
   _fakta-id: mul:5x5_
9. **5 · 5** = **25** — feilsvar: 30, 20, 24, 10  
   Forklaring: 5 · 5 = 25 (10 · 5 = 50, og halvparten er 25)  
   Hint: Tenk halvparten av 10 · 5  
   _fakta-id: mul:5x5_
10. **5 · 1** = **5** — feilsvar: 10, 0, 6, 4  
   Forklaring: 5 · 1 = 5 (10 · 1 = 10, og halvparten er 5)  
   Hint: Tenk halvparten av 10 · 1  
   _fakta-id: mul:1x5_

## 🔟 10-gangen

Kompetansemål: 4. Like store grupper: begynnende gange (2, 5 og 10), dobbelt og halvparten

Generator: `{"type":"mul","a":[10,10],"b":[1,5]}`

5 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **5 · 10** = **50** — feilsvar: 55, 45, 60, 40  
   Forklaring: 5 · 10 = 50 (10 · 10 = 100, og halvparten er 50)  
   Hint: Tenk halvparten av 10 · 10  
   _fakta-id: mul:5x10_
2. **10 · 2** = **20** — feilsvar: 30, 10, 22, 18  
   Forklaring: 10 · 2 = 20 (10 + 10 = 20)  
   Hint: Tenk dobbelt av 10  
   _fakta-id: mul:2x10_
3. **10 · 3** = **30** — feilsvar: 40, 20, 33, 27  
   Forklaring: 10 · 3 = 30 (20 + 10 = 30)  
   Hint: Tenk 2 · 10 + 10  
   _fakta-id: mul:3x10_
4. **5 · 10** = **50** — feilsvar: 55, 45, 60, 40  
   Forklaring: 5 · 10 = 50 (10 · 10 = 100, og halvparten er 50)  
   Hint: Tenk halvparten av 10 · 10  
   _fakta-id: mul:5x10_
5. **1 · 10** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 1 · 10 = 10 (1 · 10 = 10)  
   Hint: Legg til en null  
   _fakta-id: mul:1x10_
6. **10 · 5** = **50** — feilsvar: 60, 40, 55, 45  
   Forklaring: 10 · 5 = 50 (10 · 10 = 100, og halvparten er 50)  
   Hint: Tenk halvparten av 10 · 10  
   _fakta-id: mul:5x10_
7. **5 · 10** = **50** — feilsvar: 55, 45, 60, 40  
   Forklaring: 5 · 10 = 50 (10 · 10 = 100, og halvparten er 50)  
   Hint: Tenk halvparten av 10 · 10  
   _fakta-id: mul:5x10_
8. **1 · 10** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 1 · 10 = 10 (1 · 10 = 10)  
   Hint: Legg til en null  
   _fakta-id: mul:1x10_
9. **2 · 10** = **20** — feilsvar: 22, 18, 30, 10  
   Forklaring: 2 · 10 = 20 (10 + 10 = 20)  
   Hint: Tenk dobbelt av 10  
   _fakta-id: mul:2x10_
10. **5 · 10** = **50** — feilsvar: 55, 45, 60, 40  
   Forklaring: 5 · 10 = 50 (10 · 10 = 100, og halvparten er 50)  
   Hint: Tenk halvparten av 10 · 10  
   _fakta-id: mul:5x10_

## 🎲 Blandet: grupper (blandestasjon)

Blander: Like store grupper, 2-gangen, 5-gangen, 10-gangen

23 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **10 + 10 + 10 + 10** = **40** _(Hvor mye er det?)_ — feilsvar: 14, 50, 30, 41  
   Forklaring: 10 + 10 + 10 + 10 = 40, og det er 4 · 10  
   Hint: Legg til 10 hver gang  
   _fakta-id: grp:add:10_
2. **2 · 5** = **10** — feilsvar: 12, 8, 15, 5  
   Forklaring: 2 · 5 = 10 (5 + 5 = 10)  
   Hint: Tenk dobbelt av 5  
   _fakta-id: mul:2x5_
3. **5 + 5 + 5 + 5** = **20** _(Hvor mye er det?)_ — feilsvar: 9, 25, 15, 21  
   Forklaring: 5 + 5 + 5 + 5 = 20, og det er 4 · 5  
   Hint: Legg til 5 hver gang  
   _fakta-id: grp:add:5_
4. **1 · 5** = **5** — feilsvar: 6, 4, 10, 0  
   Forklaring: 1 · 5 = 5 (10 · 1 = 10, og halvparten er 5)  
   Hint: Tenk halvparten av 10 · 1  
   _fakta-id: mul:1x5_
5. **10 · 2** = **20** — feilsvar: 30, 10, 22, 18  
   Forklaring: 10 · 2 = 20 (10 + 10 = 20)  
   Hint: Tenk dobbelt av 10  
   _fakta-id: mul:2x10_
6. **2 · 10** = **20** — feilsvar: 22, 18, 30, 10  
   Forklaring: 2 · 10 = 20 (10 + 10 = 20)  
   Hint: Tenk dobbelt av 10  
   _fakta-id: mul:2x10_
7. **2 · 3** = **6** — feilsvar: 8, 4, 9, 3  
   Forklaring: 2 · 3 = 6 (4 + 2 = 6)  
   Hint: Tenk 2 · 2 + 2  
   _fakta-id: mul:2x3_
8. **2 + 2 + 2 + 2** = **8** _(Hvor mye er det?)_ — feilsvar: 6, 10, 9, 7  
   Forklaring: 2 + 2 + 2 + 2 = 8, og det er 4 · 2  
   Hint: Legg til 2 hver gang  
   _fakta-id: grp:add:2_
9. **5 · 1** = **5** — feilsvar: 10, 0, 6, 4  
   Forklaring: 5 · 1 = 5 (10 · 1 = 10, og halvparten er 5)  
   Hint: Tenk halvparten av 10 · 1  
   _fakta-id: mul:1x5_
10. **2 · 2** = **4** — feilsvar: 6, 2, 3  
   Forklaring: 2 · 2 = 4 (2 + 2 = 4)  
   Hint: Tenk dobbelt av 2  
   _fakta-id: mul:2x2_

## ✂️ Dobbelt og halvparten

Kompetansemål: 4. Like store grupper: begynnende gange (2, 5 og 10), dobbelt og halvparten

Generator: `{"type":"double","a":[1,20]}`

30 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **Dobbelt av 6** = **12** — feilsvar: 8, 14, 10, 22  
   Forklaring: 6 + 6 = 12  
   Hint: Tenk n + n  
   _fakta-id: dbl:6_
2. **Dobbelt av 3** = **6** — feilsvar: 5, 8, 4, 16  
   Forklaring: 3 + 3 = 6  
   Hint: Tenk n + n  
   _fakta-id: dbl:3_
3. **Halvparten av 20** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 20 : 2 = 10, fordi 10 + 10 = 20  
   Hint: Halver tierne og enerne hver for seg  
   _fakta-id: half:20_
4. **Halvparten av 10** = **5** — feilsvar: 6, 4, 15, 8  
   Forklaring: 10 : 2 = 5, fordi 5 + 5 = 10  
   Hint: Hvilket tall + seg selv blir dette?  
   _fakta-id: half:10_
5. **Dobbelt av 17** = **34** — feilsvar: 19, 36, 32, 44  
   Forklaring: Dobbelt av 17: 10 + 10 = 20, 7 + 7 = 14. Til sammen 34  
   Hint: Doble tierne og enerne hver for seg  
   _fakta-id: dbl:17_
6. **Dobbelt av 12** = **24** — feilsvar: 14, 26, 22, 34  
   Forklaring: Dobbelt av 12: 10 + 10 = 20, 2 + 2 = 4. Til sammen 24  
   Hint: Doble tierne og enerne hver for seg  
   _fakta-id: dbl:12_
7. **Dobbelt av 7** = **14** — feilsvar: 9, 16, 12, 24  
   Forklaring: 7 + 7 = 14  
   Hint: Tenk n + n  
   _fakta-id: dbl:7_
8. **Dobbelt av 12** = **24** — feilsvar: 14, 26, 22, 34  
   Forklaring: Dobbelt av 12: 10 + 10 = 20, 2 + 2 = 4. Til sammen 24  
   Hint: Doble tierne og enerne hver for seg  
   _fakta-id: dbl:12_
9. **Dobbelt av 15** = **30** — feilsvar: 17, 32, 28, 40  
   Forklaring: Dobbelt av 15: 10 + 10 = 20, 5 + 5 = 10. Til sammen 30  
   Hint: Doble tierne og enerne hver for seg  
   _fakta-id: dbl:15_
10. **Dobbelt av 9** = **18** — feilsvar: 11, 20, 16, 28  
   Forklaring: 9 + 9 = 18  
   Hint: Tenk n + n  
   _fakta-id: dbl:9_

# Grein: 🪙 Penger og tekst

## 🪙 Mynter og kroner

Kompetansemål: 5. Penger og enkle tekstoppgaver

Generator: `{"type":"coinsum","coins":[1,5,10,20],"max":50,"count":[2,5]}`

6 fakta. Stasjonens oppgavetekst: «Hvor mange kroner?»

1. **20 kr + 1 kr + 1 kr + 1 kr + 1 kr** = **24** _(Hvor mange kroner?)_ — feilsvar: 25, 23, 29, 19  
   Forklaring: 20 + 1 + 1 + 1 + 1 = 24 kr  
   Hint: Tell sammen. Begynn med den største mynten  
   _fakta-id: coin:20-10-5-1:two:lo_
2. **20 kr + 20 kr** = **40** _(Hvor mange kroner?)_ — feilsvar: 41, 39, 45, 35  
   Forklaring: 20 + 20 = 40 kr  
   Hint: Tell sammen. Begynn med den største mynten  
   _fakta-id: coin:20-10-5-1:same:hi_
3. **10 kr + 5 kr + 1 kr** = **16** _(Hvor mange kroner?)_ — feilsvar: 17, 15, 21, 11  
   Forklaring: 10 + 5 + 1 = 16 kr  
   Hint: Tell sammen. Begynn med den største mynten  
   _fakta-id: coin:20-10-5-1:three:lo_
4. **20 kr + 10 kr + 5 kr** = **35** _(Hvor mange kroner?)_ — feilsvar: 36, 34, 40, 30  
   Forklaring: 20 + 10 + 5 = 35 kr  
   Hint: Tell sammen. Begynn med den største mynten  
   _fakta-id: coin:20-10-5-1:three:hi_
5. **20 kr + 10 kr + 10 kr + 5 kr** = **45** _(Hvor mange kroner?)_ — feilsvar: 46, 44, 50, 40  
   Forklaring: 20 + 10 + 10 + 5 = 45 kr  
   Hint: Tell sammen. Begynn med den største mynten  
   _fakta-id: coin:20-10-5-1:three:hi_
6. **20 kr + 10 kr + 10 kr + 5 kr + 5 kr** = **50** _(Hvor mange kroner?)_ — feilsvar: 51, 49, 55, 45  
   Forklaring: 20 + 10 + 10 + 5 + 5 = 50 kr  
   Hint: Tell sammen. Begynn med den største mynten  
   _fakta-id: coin:20-10-5-1:three:hi_
7. **10 kr + 1 kr + 1 kr + 1 kr** = **13** _(Hvor mange kroner?)_ — feilsvar: 14, 12, 18, 8  
   Forklaring: 10 + 1 + 1 + 1 = 13 kr  
   Hint: Tell sammen. Begynn med den største mynten  
   _fakta-id: coin:20-10-5-1:two:lo_
8. **5 kr + 5 kr + 5 kr + 5 kr** = **20** _(Hvor mange kroner?)_ — feilsvar: 21, 19, 25, 15  
   Forklaring: 5 + 5 + 5 + 5 = 20 kr  
   Hint: Tell sammen. Begynn med den største mynten  
   _fakta-id: coin:20-10-5-1:same:lo_
9. **20 kr + 20 kr + 5 kr + 1 kr** = **46** _(Hvor mange kroner?)_ — feilsvar: 47, 45, 51, 41  
   Forklaring: 20 + 20 + 5 + 1 = 46 kr  
   Hint: Tell sammen. Begynn med den største mynten  
   _fakta-id: coin:20-10-5-1:three:hi_
10. **10 kr + 10 kr + 10 kr + 5 kr + 5 kr** = **40** _(Hvor mange kroner?)_ — feilsvar: 41, 39, 45, 35  
   Forklaring: 10 + 10 + 10 + 5 + 5 = 40 kr  
   Hint: Tell sammen. Begynn med den største mynten  
   _fakta-id: coin:20-10-5-1:two:hi_

## 🛒 Handle i butikken

Kompetansemål: 5. Penger og enkle tekstoppgaver

Generator: `{"type":"money","modes":["change","price"],"sizes":["s"],"pays":[10,20,50]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **Varen koster 3 kr. Du betaler 20 kr.** = **17** _(Hvor mye får du tilbake?)_ — feilsvar: 23, 27, 7, 18  
   Forklaring: 20 − 3 = 17 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s:p20_
2. **Varen koster 35 kr. Du betaler 50 kr.** = **15** _(Hvor mye får du tilbake?)_ — feilsvar: 85, 25, 5, 16  
   Forklaring: 50 − 35 = 15 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s:p50_
3. **Varen koster 4 kr. Du betaler 10 kr.** = **6** _(Hvor mye får du tilbake?)_ — feilsvar: 14, 16, 7, 5  
   Forklaring: 10 − 4 = 6 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s:p10_
4. **Varen koster 3 kr. Du betaler 10 kr.** = **7** _(Hvor mye får du tilbake?)_ — feilsvar: 13, 17, 8, 6  
   Forklaring: 10 − 3 = 7 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s:p10_
5. **Varen koster 12 kr. Du betaler 20 kr.** = **8** _(Hvor mye får du tilbake?)_ — feilsvar: 32, 18, 9, 7  
   Forklaring: 20 − 12 = 8 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s:p20_
6. **Varen koster 4 kr. Du betaler 10 kr.** = **6** _(Hvor mye får du tilbake?)_ — feilsvar: 14, 16, 7, 5  
   Forklaring: 10 − 4 = 6 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s:p10_
7. **Varen koster 3 kr. Du betaler 20 kr.** = **17** _(Hvor mye får du tilbake?)_ — feilsvar: 23, 27, 7, 18  
   Forklaring: 20 − 3 = 17 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s:p20_
8. **Varen koster 14 kr. Du betaler 20 kr.** = **6** _(Hvor mye får du tilbake?)_ — feilsvar: 34, 16, 7, 5  
   Forklaring: 20 − 14 = 6 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s:p20_
9. **5 ballonger à 6 kr** = **30** _(Hva koster det til sammen? (kr))_ — feilsvar: 11, 36, 24, 40  
   Forklaring: 5 · 6 = 30 kr  
   Hint: 5 ganger prisen for én  
   _fakta-id: money:price:s_
10. **Varen koster 6 kr. Du betaler 10 kr.** = **4** _(Hvor mye får du tilbake?)_ — feilsvar: 16, 14, 5, 3  
   Forklaring: 10 − 6 = 4 kr  
   Hint: Tell opp fra prisen til beløpet du betaler med  
   _fakta-id: money:change:s:p10_

## 📖 Tekstoppgaver

Kompetansemål: 5. Penger og enkle tekstoppgaver

Generator: `{"type":"story","ops":["join","take","diff","missing","groups"],"sizes":["s","m"]}`

10 fakta. Stasjonens oppgavetekst: «Les og regn ut»

1. **Mia har 5 perler. Hun gir bort 4. Hvor mange har hun igjen?** = **1** _(Les og regn ut)_ — feilsvar: 9, 11, 2  
   Forklaring: 5 − 4 = 1  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:s_
2. **Emil har 60 kuler. Han får 12 til. Hvor mange har han nå?** = **72** _(Les og regn ut)_ — feilsvar: 48, 82, 62, 73  
   Forklaring: 60 + 12 = 72  
   Hint: Får flere – legg sammen  
   _fakta-id: story:join:m_
3. **Maja har 42 steiner. Theo har 39. Hvor mange flere har Maja?** = **3** _(Les og regn ut)_ — feilsvar: 81, 13, 2, 4  
   Forklaring: 42 − 39 = 3  
   Hint: Hvor mye større er det ene? Regn forskjellen (minus)  
   _fakta-id: story:diff:m_
4. **Jonas har 12 fotballkort. Han gir bort 4. Hvor mange har han igjen?** = **8** _(Les og regn ut)_ — feilsvar: 16, 18, 9  
   Forklaring: 12 − 4 = 8  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:s_
5. **Maja har 8 kuler. Hun gir bort 5. Hvor mange har hun igjen?** = **3** _(Les og regn ut)_ — feilsvar: 13, 4  
   Forklaring: 8 − 5 = 3  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:s_
6. **Magnus har 11 klistremerker. Han får 3 til. Hvor mange har han nå?** = **14** _(Les og regn ut)_ — feilsvar: 8, 24, 4, 15  
   Forklaring: 11 + 3 = 14  
   Hint: Får flere – legg sammen  
   _fakta-id: story:join:s_
7. **Maja har 10 epler, men trenger 12. Hvor mange mangler hun?** = **2** _(Les og regn ut)_ — feilsvar: 22, 12, 3  
   Forklaring: 12 − 10 = 2  
   Hint: Hvor mange til trenger du? Regn forskjellen  
   _fakta-id: story:missing:s_
8. **Ida har 39 perler, men trenger 49. Hvor mange mangler hun?** = **10** _(Les og regn ut)_ — feilsvar: 88, 20, 0, 11  
   Forklaring: 49 − 39 = 10  
   Hint: Hvor mange til trenger du? Regn forskjellen  
   _fakta-id: story:missing:m_
9. **Det er 9 esker med 8 ballonger i hver. Hvor mange ballonger er det til sammen?** = **72** _(Les og regn ut)_ — feilsvar: 17, 80, 64, 82  
   Forklaring: 9 · 8 = 72  
   Hint: Like store grupper – gang  
   _fakta-id: story:groups:m_
10. **Theo har 70 kuler. Han får 11 til. Hvor mange har han nå?** = **81** _(Les og regn ut)_ — feilsvar: 59, 91, 71, 82  
   Forklaring: 70 + 11 = 81  
   Hint: Får flere – legg sammen  
   _fakta-id: story:join:m_

## 🦉 Gamle Ugla (portvokter: blander alt)

187 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **10 + 30** = **40** — feilsvar: 41, 39, 50, 30  
   Forklaring: 10 + 30 = 40  
   Hint: Legg til tierne først  
   _fakta-id: add:10-90+10-90u10:any:10-29_
2. **7 + 9** = **16** — feilsvar: 6, 26, 17, 15  
   Forklaring: 7 + 9 = 16 (9 + 1 = 10, så 6 til)  
   Hint: Fyll opp til hel tier: 9 + 1 = 10, så 6 til  
   _fakta-id: add:7+9_
3. **13 − 9** = **4** — feilsvar: 16, 14, 5, 3  
   Forklaring: 13 − 9 = 4 (13 − 3 = 10, så 6 til)  
   Hint: Gå ned til hel tier: 13 − 3 = 10, så 6 til  
   _fakta-id: sub:13-9_
4. **13 − 5** = **8** — feilsvar: 12, 18, 9, 7  
   Forklaring: 13 − 5 = 8 (13 − 3 = 10, så 2 til)  
   Hint: Gå ned til hel tier: 13 − 3 = 10, så 2 til  
   _fakta-id: sub:13-5_
5. **Dobbelt av 11** = **22** — feilsvar: 13, 24, 20, 32  
   Forklaring: Dobbelt av 11: 10 + 10 = 20, 1 + 1 = 2. Til sammen 22  
   Hint: Doble tierne og enerne hver for seg  
   _fakta-id: dbl:11_
6. **Halvparten av 6** = **3** — feilsvar: 4, 2, 13  
   Forklaring: 6 : 2 = 3, fordi 3 + 3 = 6  
   Hint: Hvilket tall + seg selv blir dette?  
   _fakta-id: half:6_
7. **9 + 7** = **16** — feilsvar: 6, 26, 17, 15  
   Forklaring: 9 + 7 = 16 (9 + 1 = 10, så 6 til)  
   Hint: Fyll opp til hel tier: 9 + 1 = 10, så 6 til  
   _fakta-id: add:7+9_
8. **10 kr + 5 kr + 1 kr** = **16** _(Hvor mange kroner?)_ — feilsvar: 17, 15, 21, 11  
   Forklaring: 10 + 5 + 1 = 16 kr  
   Hint: Tell sammen. Begynn med den største mynten  
   _fakta-id: coin:20-10-5-1:three:lo_
9. **Halvparten av 16** = **8** — feilsvar: 9, 7, 18, 14  
   Forklaring: Halvparten av 16: 10 : 2 = 5, 6 : 2 = 3. Til sammen 8  
   Hint: Hvilket tall + seg selv blir dette?  
   _fakta-id: half:16_
10. **45 − 4** = **41** — feilsvar: 42, 40, 51, 31  
   Forklaring: 45 − 4 = 41  
   Hint: Tell tilbake fra det største tallet  
   _fakta-id: sub:11-99-2-9:no:11-54_

