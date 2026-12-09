# Stikkprøver: Grotteriket (matte-4, 4. trinn)

Generert automatisk med `node tools/stikkprover.mjs`. Kjør på nytt for nye tilfeldige oppgaver.

Mål for dette trinnet:
1. Plassverdisystemet for hele tall til 10 000: sammenligne, runde av og bygge tall
2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler
3. Hele gangetabellen med strategier som dobling
4. Divisjon som det omvendte av multiplikasjon
5. Gange med tiere og gange et tosifret tall med et ensifret tall
6. Løse tekstoppgaver med flere regnearter

# Grein: 🔢 Tall til 10 000

## 🏘️ Naboer til 10 000

Kompetansemål: 1. Plassverdisystemet for hele tall til 10 000: sammenligne, runde av og bygge tall

Generator: `{"type":"neighbor","range":[1000,9999],"modes":["next","prev","p10","m10","p100","m100"]}`

12 fakta. Stasjonens oppgavetekst: «Finn tallet»

1. **10 mindre enn 6906** = **6896** _(Finn tallet)_ — feilsvar: 6806, 6905, 6907, 6916  
   Forklaring: 6906 − 10 = 6896  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:m10:cross:1000-9999_
2. **100 mer enn 1558** = **1658** _(Finn tallet)_ — feilsvar: 1568, 1559, 1548, 1557  
   Forklaring: 1558 + 100 = 1658  
   Hint: Bare sifferet på hundreplassen endrer seg  
   _fakta-id: nb:p100:plain:1000-9999_
3. **100 mer enn 9900** = **10000** _(Finn tallet)_ — feilsvar: 9901, 9910, 9800, 9899  
   Forklaring: 9900 + 100 = 10 000  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:p100:cross:1000-9999_
4. **10 mindre enn 8407** = **8397** _(Finn tallet)_ — feilsvar: 8406, 8307, 8408, 8507  
   Forklaring: 8407 − 10 = 8397  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:m10:cross:1000-9999_
5. **10 mer enn 6002** = **6012** _(Finn tallet)_ — feilsvar: 6102, 6003, 5902, 6001  
   Forklaring: 6002 + 10 = 6012  
   Hint: Bare sifferet på tierplassen endrer seg  
   _fakta-id: nb:p10:plain:1000-9999_
6. **10 mer enn 3296** = **3306** _(Finn tallet)_ — feilsvar: 3297, 3396, 3286, 3295  
   Forklaring: 3296 + 10 = 3306  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:p10:cross:1000-9999_
7. **10 mindre enn 5749** = **5739** _(Finn tallet)_ — feilsvar: 5748, 5649, 5759, 5849  
   Forklaring: 5749 − 10 = 5739  
   Hint: Bare sifferet på tierplassen endrer seg  
   _fakta-id: nb:m10:plain:1000-9999_
8. **Tallet rett før 6892** = **6891** _(Finn tallet)_ — feilsvar: 6792, 6882, 6992, 6902  
   Forklaring: 6892 − 1 = 6891  
   Hint: Tell ett steg videre eller tilbake  
   _fakta-id: nb:prev:plain:1000-9999_
9. **10 mer enn 2930** = **2940** _(Finn tallet)_ — feilsvar: 2931, 3030, 2929, 2920  
   Forklaring: 2930 + 10 = 2940  
   Hint: Bare sifferet på tierplassen endrer seg  
   _fakta-id: nb:p10:plain:1000-9999_
10. **10 mindre enn 2544** = **2534** _(Finn tallet)_ — feilsvar: 2543, 2444, 2644, 2554  
   Forklaring: 2544 − 10 = 2534  
   Hint: Bare sifferet på tierplassen endrer seg  
   _fakta-id: nb:m10:plain:1000-9999_

## 🔟 Siffer og verdi

Kompetansemål: 1. Plassverdisystemet for hele tall til 10 000: sammenligne, runde av og bygge tall

Generator: `{"type":"place","digits":[3,4],"modes":["digit","value","count"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **Verdien av 2 i 2850** = **2000** _(Hva er verdien?)_ — feilsvar: 2, 20 000, 200  
   Forklaring: 2 står på tusenplassen, så verdien er 2000  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:4d_
2. **Verdien av 5 i 3852** = **50** _(Hva er verdien?)_ — feilsvar: 5, 500  
   Forklaring: 5 står på tierplassen, så verdien er 50  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:4d_
3. **Verdien av 5 i 359** = **50** _(Hva er verdien?)_ — feilsvar: 5, 500  
   Forklaring: 5 står på tierplassen, så verdien er 50  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:3d_
4. **783** = **7** _(Hvilket siffer står på hundreplassen?)_ — feilsvar: 8, 3  
   Forklaring: I 783 står 7 på hundreplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:3d_
5. **Verdien av 6 i 1608** = **600** _(Hva er verdien?)_ — feilsvar: 6, 6000, 60  
   Forklaring: 6 står på hundreplassen, så verdien er 600  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:4d_
6. **Verdien av 3 i 635** = **30** _(Hva er verdien?)_ — feilsvar: 3, 300  
   Forklaring: 3 står på tierplassen, så verdien er 30  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:3d_
7. **7561** = **7** _(Hvor mange hele tusener er det i tallet?)_ — feilsvar: 0, 75, 561  
   Forklaring: 7561 : 1000 = 7 (rest 561)  
   Hint: Se bort fra sifrene til høyre for tusenplassen  
   _fakta-id: place:count:4d_
8. **399** = **9** _(Hvilket siffer står på tierplassen?)_ — feilsvar: 3  
   Forklaring: I 399 står 9 på tierplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:3d_
9. **651** = **6** _(Hvor mange hele hundrere er det i tallet?)_ — feilsvar: 0, 65, 51  
   Forklaring: 651 : 100 = 6 (rest 51)  
   Hint: Se bort fra sifrene til høyre for hundreplassen  
   _fakta-id: place:count:3d_
10. **Verdien av 7 i 2718** = **700** _(Hva er verdien?)_ — feilsvar: 7, 7000, 70  
   Forklaring: 7 står på hundreplassen, så verdien er 700  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:4d_

## 🧱 Bygg tall

Kompetansemål: 1. Plassverdisystemet for hele tall til 10 000: sammenligne, runde av og bygge tall

Generator: `{"type":"place","digits":[3,4],"modes":["compose","compose0","decompose"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **300 + 20** = **320** _(Skriv som ett tall)_ — feilsvar: 32, 23, 3200, 330  
   Forklaring: 300 + 20 = 320  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:3d_
2. **7000 + 100 + 70 + 3** = **7173** _(Skriv som ett tall)_ — feilsvar: 3717, 71 730, 7174  
   Forklaring: 7000 + 100 + 70 + 3 = 7173  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:4d_
3. **40 + 1000** = **1040** _(Skriv som ett tall)_ — feilsvar: 41, 401, 10 400, 2040  
   Forklaring: 40 + 1000 = 1040  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:4d_
4. **9000 + 1 + 900** = **9901** _(Skriv som ett tall)_ — feilsvar: 919, 1099, 99 010, 10 001  
   Forklaring: 9000 + 1 + 900 = 9901  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:4d_
5. **300 + 80** = **380** _(Skriv som ett tall)_ — feilsvar: 38, 83, 3800, 390  
   Forklaring: 300 + 80 = 380  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:3d_
6. **700 + 7** = **707** _(Skriv som ett tall)_ — feilsvar: 77, 7070, 708  
   Forklaring: 700 + 7 = 707  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:3d_
7. **800 + 60 + 5** = **865** _(Skriv som ett tall)_ — feilsvar: 568, 8650, 866  
   Forklaring: 800 + 60 + 5 = 865  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:3d_
8. **183 = 100 + 80 + ?** = **3** _(Hva mangler?)_ — feilsvar: 30, 4  
   Forklaring: 100 + 80 + 3 = 183  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:3d_
9. **500 + 70 + 7** = **577** _(Skriv som ett tall)_ — feilsvar: 775, 5770, 578  
   Forklaring: 500 + 70 + 7 = 577  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:3d_
10. **6332 = 6000 + ? + 30 + 2** = **300** _(Hva mangler?)_ — feilsvar: 30, 3000, 3, 400  
   Forklaring: 6000 + 300 + 30 + 2 = 6332  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:4d_

## ⚖️ Størst eller minst?

Kompetansemål: 1. Plassverdisystemet for hele tall til 10 000: sammenligne, runde av og bygge tall

Generator: `{"type":"compare","kind":"int","digits":[3,4]}`

10 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **607 ? 670** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 607 < 670  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:swap_
2. **920 ? 940** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 920 < 940  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:mid_
3. **9027 ? 9021** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 9027 > 9021  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:late_
4. **30 ? 974** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 30 < 974  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:3d:len_
5. **918 ? 6128** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 918 < 6128  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:4d:len_
6. **525 ? 552** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 525 < 552  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:swap_
7. **590 ? 210** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 590 > 210  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:head_
8. **134 ? 137** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 134 < 137  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:late_
9. **9419 ? 3982** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 9419 > 3982  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:head_
10. **122 ? 129** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 122 < 129  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:late_

## 🎯 Rund av

Kompetansemål: 1. Plassverdisystemet for hele tall til 10 000: sammenligne, runde av og bygge tall

Generator: `{"type":"round","to":[10,100],"range":[10,9999]}`

8 fakta. Stasjonens oppgavetekst: «Avrunding»

1. **Rund av 965 til nærmeste hundre** = **1000** _(Avrunding)_ — feilsvar: 900, 970, 960  
   Forklaring: 965 ligger nærmest 1000  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:carry_
2. **Rund av 7048 til nærmeste tier** = **7050** _(Avrunding)_ — feilsvar: 7040, 7048  
   Forklaring: 7048 ligger nærmest 7050  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:up_
3. **Rund av 1981 til nærmeste hundre** = **2000** _(Avrunding)_ — feilsvar: 1900, 1980  
   Forklaring: 1981 ligger nærmest 2000  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:carry_
4. **Rund av 4958 til nærmeste hundre** = **5000** _(Avrunding)_ — feilsvar: 4900, 4960, 4950  
   Forklaring: 4958 ligger nærmest 5000  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:carry_
5. **Rund av 2596 til nærmeste tier** = **2600** _(Avrunding)_ — feilsvar: 2590, 2596  
   Forklaring: 2596 ligger nærmest 2600  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:carry_
6. **Rund av 5675 til nærmeste hundre** = **5700** _(Avrunding)_ — feilsvar: 5600, 5680, 6000, 5670  
   Forklaring: 5675 ligger nærmest 5700  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:up_
7. **Rund av 8762 til nærmeste tier** = **8760** _(Avrunding)_ — feilsvar: 8770, 8762  
   Forklaring: 8762 ligger nærmest 8760  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:down_
8. **Rund av 835 til nærmeste tier** = **840** _(Avrunding)_ — feilsvar: 830, 835  
   Forklaring: 835 ligger midt mellom 840: 5 eller mer runder opp  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:half_
9. **Rund av 3617 til nærmeste hundre** = **3600** _(Avrunding)_ — feilsvar: 3700, 3620, 4000, 3610  
   Forklaring: 3617 ligger nærmest 3600  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:down_
10. **Rund av 2199 til nærmeste tier** = **2200** _(Avrunding)_ — feilsvar: 2190, 2199  
   Forklaring: 2199 ligger nærmest 2200  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:carry_

## 🎲 Blandet: tall (blandestasjon)

Blander: Siffer og verdi, Bygg tall, Størst eller minst?, Rund av

30 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **Rund av 9975 til nærmeste tier** = **9980** _(Avrunding)_ — feilsvar: 9970, 9975  
   Forklaring: 9975 ligger midt mellom 9980: 5 eller mer runder opp  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:half_
2. **Rund av 8150 til nærmeste hundre** = **8200** _(Avrunding)_ — feilsvar: 8100, 8150, 8000  
   Forklaring: 8150 ligger midt mellom 8200: 5 eller mer runder opp  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:half_
3. **725 ? 765** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 725 < 765  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:mid_
4. **291 ? 141** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 291 > 141  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:head_
5. **Rund av 2531 til nærmeste tier** = **2530** _(Avrunding)_ — feilsvar: 2540, 2531  
   Forklaring: 2531 ligger nærmest 2530  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:down_
6. **Rund av 1199 til nærmeste hundre** = **1200** _(Avrunding)_ — feilsvar: 1100, 1000, 1190  
   Forklaring: 1199 ligger nærmest 1200  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:up_
7. **1993 ? 9126** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1993 < 9126  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:head_
8. **Rund av 4393 til nærmeste tier** = **4390** _(Avrunding)_ — feilsvar: 4400, 4393  
   Forklaring: 4393 ligger nærmest 4390  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:down_
9. **Rund av 174 til nærmeste hundre** = **200** _(Avrunding)_ — feilsvar: 100, 170, 0  
   Forklaring: 174 ligger nærmest 200  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:up_
10. **6758** = **8** _(Hvilket siffer står på enerplassen?)_ — feilsvar: 5, 7  
   Forklaring: I 6758 står 8 på enerplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:4d_

# Grein: ➕ Pluss og minus

## 🪜 Pluss med tierovergang

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"add","a":[21,99],"b":[11,89],"cross":["no","ones","tens"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **95 + 87** = **182** — feilsvar: 72, 172, 192, 183  
   Forklaring: 95 + 80 = 175, 175 + 7 = 182  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:tens:60-99_
2. **60 + 26** = **86** — feilsvar: 87, 85, 96, 76  
   Forklaring: 60 + 20 = 80, 80 + 6 = 86  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:no:60-99_
3. **26 + 29** = **55** — feilsvar: 45, 65, 56, 54  
   Forklaring: 26 + 20 = 46, 46 + 9 = 55  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:ones:21-59_
4. **37 + 25** = **62** — feilsvar: 52, 72, 63, 61  
   Forklaring: 37 + 20 = 57, 57 + 5 = 62  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:ones:21-59_
5. **47 + 30** = **77** — feilsvar: 78, 76, 87, 67  
   Forklaring: 47 + 30 = 77  
   Hint: Legg til tierne først  
   _fakta-id: add:21-99+11-89:no:21-59_
6. **25 + 59** = **84** — feilsvar: 74, 94, 85, 83  
   Forklaring: 25 + 50 = 75, 75 + 9 = 84  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:ones:21-59_
7. **58 + 41** = **99** — feilsvar: 100, 98, 109, 89  
   Forklaring: 58 + 40 = 98, 98 + 1 = 99  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:no:21-59_
8. **75 + 17** = **92** — feilsvar: 82, 102, 93, 91  
   Forklaring: 75 + 10 = 85, 85 + 7 = 92  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:ones:60-99_
9. **46 + 26** = **72** — feilsvar: 62, 82, 73, 71  
   Forklaring: 46 + 20 = 66, 66 + 6 = 72  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:ones:21-59_
10. **68 + 24** = **92** — feilsvar: 82, 102, 93, 91  
   Forklaring: 68 + 20 = 88, 88 + 4 = 92  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:ones:60-99_

## 🪂 Minus med lån

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"sub","a":[31,99],"b":[11,89],"cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **96 − 75** = **21** — feilsvar: 22, 20, 31, 11  
   Forklaring: 96 − 70 = 26, 26 − 5 = 21  
   Hint: Trekk fra 70 først, så 5  
   _fakta-id: sub:31-99-11-89:no:65-99_
2. **62 − 28** = **34** — feilsvar: 46, 44, 24, 35  
   Forklaring: 62 − 20 = 42, 42 − 8 = 34  
   Hint: Trekk fra 20 først, så 8  
   _fakta-id: sub:31-99-11-89:ones:31-64_
3. **99 − 27** = **72** — feilsvar: 73, 71, 82, 62  
   Forklaring: 99 − 20 = 79, 79 − 7 = 72  
   Hint: Trekk fra 20 først, så 7  
   _fakta-id: sub:31-99-11-89:no:65-99_
4. **91 − 29** = **62** — feilsvar: 78, 72, 52, 63  
   Forklaring: 91 − 20 = 71, 71 − 9 = 62  
   Hint: Trekk fra 20 først, så 9  
   _fakta-id: sub:31-99-11-89:ones:65-99_
5. **79 − 60** = **19** — feilsvar: 20, 18, 29, 9  
   Forklaring: 79 − 60 = 19  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:31-99-11-89:no:65-99_
6. **54 − 11** = **43** — feilsvar: 44, 42, 53, 33  
   Forklaring: 54 − 10 = 44, 44 − 1 = 43  
   Hint: Trekk fra 10 først, så 1  
   _fakta-id: sub:31-99-11-89:no:31-64_
7. **76 − 75** = **1** — feilsvar: 2, 0, 11, 76  
   Forklaring: 76 − 70 = 6, 6 − 5 = 1  
   Hint: Trekk fra 70 først, så 5  
   _fakta-id: sub:31-99-11-89:no:65-99_
8. **63 − 18** = **45** — feilsvar: 55, 35, 46, 44  
   Forklaring: 63 − 10 = 53, 53 − 8 = 45  
   Hint: Trekk fra 10 først, så 8  
   _fakta-id: sub:31-99-11-89:ones:31-64_
9. **57 − 49** = **8** — feilsvar: 12, 18, 9, 7  
   Forklaring: 57 − 40 = 17, 17 − 9 = 8  
   Hint: Trekk fra 40 først, så 9  
   _fakta-id: sub:31-99-11-89:ones:31-64_
10. **67 − 49** = **18** — feilsvar: 22, 28, 8, 19  
   Forklaring: 67 − 40 = 27, 27 − 9 = 18  
   Hint: Trekk fra 40 først, så 9  
   _fakta-id: sub:31-99-11-89:ones:65-99_

## ⛏️ Pluss til 1000

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"add","a":[101,899],"b":[11,899],"cross":["no","ones","tens"],"maxSum":1000}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **500 + 458** = **958** — feilsvar: 959, 957, 968, 948  
   Forklaring: 500 + 400 = 900, 900 + 50 = 950, 950 + 8 = 958  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:no:500-899_
2. **745 + 26** = **771** — feilsvar: 761, 781, 772, 770  
   Forklaring: 745 + 20 = 765, 765 + 6 = 771  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:ones:500-899_
3. **582 + 302** = **884** — feilsvar: 885, 883, 894, 874  
   Forklaring: 582 + 300 = 882, 882 + 2 = 884  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:no:500-899_
4. **493 + 460** = **953** — feilsvar: 853, 943, 963, 954  
   Forklaring: 493 + 400 = 893, 893 + 60 = 953  
   Hint: Legg til tierne først  
   _fakta-id: add:101-899+11-899:tens:101-499_
5. **728 + 227** = **955** — feilsvar: 945, 965, 956, 954  
   Forklaring: 728 + 200 = 928, 928 + 20 = 948, 948 + 7 = 955  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:ones:500-899_
6. **292 + 566** = **858** — feilsvar: 758, 848, 868, 859  
   Forklaring: 292 + 500 = 792, 792 + 60 = 852, 852 + 6 = 858  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:tens:101-499_
7. **724 + 130** = **854** — feilsvar: 855, 853, 864, 844  
   Forklaring: 724 + 100 = 824, 824 + 30 = 854  
   Hint: Legg til tierne først  
   _fakta-id: add:101-899+11-899:no:500-899_
8. **354 + 419** = **773** — feilsvar: 763, 783, 774, 772  
   Forklaring: 354 + 400 = 754, 754 + 10 = 764, 764 + 9 = 773  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:ones:101-499_
9. **287 + 558** = **845** — feilsvar: 735, 835, 855, 846  
   Forklaring: 287 + 500 = 787, 787 + 50 = 837, 837 + 8 = 845  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:tens:101-499_
10. **118 + 170** = **288** — feilsvar: 289, 287, 298, 278  
   Forklaring: 118 + 100 = 218, 218 + 70 = 288  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:no:101-499_

## 🔦 Minus til 1000

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"sub","a":[101,999],"b":[11,899],"cross":["no","ones","tens"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **345 − 164** = **181** — feilsvar: 221, 191, 171, 182  
   Forklaring: 345 − 100 = 245, 245 − 60 = 185, 185 − 4 = 181  
   Hint: Trekk fra 160 først, så 4  
   _fakta-id: sub:101-999-11-899:tens:101-549_
2. **258 − 123** = **135** — feilsvar: 136, 134, 145, 125  
   Forklaring: 258 − 100 = 158, 158 − 20 = 138, 138 − 3 = 135  
   Hint: Trekk fra 120 først, så 3  
   _fakta-id: sub:101-999-11-899:no:101-549_
3. **443 − 247** = **196** — feilsvar: 204, 206, 186, 197  
   Forklaring: 443 − 200 = 243, 243 − 40 = 203, 203 − 7 = 196  
   Hint: Trekk fra 240 først, så 7  
   _fakta-id: sub:101-999-11-899:tens:101-549_
4. **772 − 438** = **334** — feilsvar: 346, 344, 324, 335  
   Forklaring: 772 − 400 = 372, 372 − 30 = 342, 342 − 8 = 334  
   Hint: Trekk fra 430 først, så 8  
   _fakta-id: sub:101-999-11-899:ones:550-999_
5. **973 − 528** = **445** — feilsvar: 455, 435, 446, 444  
   Forklaring: 973 − 500 = 473, 473 − 20 = 453, 453 − 8 = 445  
   Hint: Trekk fra 520 først, så 8  
   _fakta-id: sub:101-999-11-899:ones:550-999_
6. **325 − 219** = **106** — feilsvar: 114, 116, 96, 107  
   Forklaring: 325 − 200 = 125, 125 − 10 = 115, 115 − 9 = 106  
   Hint: Trekk fra 210 først, så 9  
   _fakta-id: sub:101-999-11-899:ones:101-549_
7. **294 − 87** = **207** — feilsvar: 213, 217, 197, 208  
   Forklaring: 294 − 80 = 214, 214 − 7 = 207  
   Hint: Trekk fra 80 først, så 7  
   _fakta-id: sub:101-999-11-899:ones:101-549_
8. **434 − 228** = **206** — feilsvar: 214, 216, 196, 207  
   Forklaring: 434 − 200 = 234, 234 − 20 = 214, 214 − 8 = 206  
   Hint: Trekk fra 220 først, så 8  
   _fakta-id: sub:101-999-11-899:ones:101-549_
9. **742 − 370** = **372** — feilsvar: 432, 382, 362, 373  
   Forklaring: 742 − 300 = 442, 442 − 70 = 372  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:101-999-11-899:tens:550-999_
10. **190 − 15** = **175** — feilsvar: 185, 165, 176, 174  
   Forklaring: 190 − 10 = 180, 180 − 5 = 175  
   Hint: Trekk fra 10 først, så 5  
   _fakta-id: sub:101-999-11-899:ones:101-549_

## 🎲 Blandet pluss og minus (blandestasjon)

Blander: Pluss med tierovergang, Minus med lån, Pluss til 1000, Minus til 1000

22 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **614 + 368** = **982** — feilsvar: 972, 992, 983, 981  
   Forklaring: 614 + 300 = 914, 914 + 60 = 974, 974 + 8 = 982  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:ones:500-899_
2. **38 + 32** = **70** — feilsvar: 60, 80, 71, 69  
   Forklaring: 38 + 30 = 68, 68 + 2 = 70  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:ones:21-59_
3. **26 + 32** = **58** — feilsvar: 59, 57, 68, 48  
   Forklaring: 26 + 30 = 56, 56 + 2 = 58  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:no:21-59_
4. **672 − 404** = **268** — feilsvar: 272, 278, 258, 269  
   Forklaring: 672 − 400 = 272, 272 − 4 = 268  
   Hint: Trekk fra 400 først, så 4  
   _fakta-id: sub:101-999-11-899:ones:550-999_
5. **212 + 92** = **304** — feilsvar: 204, 294, 314, 305  
   Forklaring: 212 + 90 = 302, 302 + 2 = 304  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:tens:101-499_
6. **73 − 59** = **14** — feilsvar: 26, 24, 4, 15  
   Forklaring: 73 − 50 = 23, 23 − 9 = 14  
   Hint: Trekk fra 50 først, så 9  
   _fakta-id: sub:31-99-11-89:ones:65-99_
7. **753 − 332** = **421** — feilsvar: 422, 420, 431, 411  
   Forklaring: 753 − 300 = 453, 453 − 30 = 423, 423 − 2 = 421  
   Hint: Trekk fra 330 først, så 2  
   _fakta-id: sub:101-999-11-899:no:550-999_
8. **666 − 85** = **581** — feilsvar: 621, 591, 571, 582  
   Forklaring: 666 − 80 = 586, 586 − 5 = 581  
   Hint: Trekk fra 80 først, så 5  
   _fakta-id: sub:101-999-11-899:tens:550-999_
9. **124 + 466** = **590** — feilsvar: 580, 600, 591, 589  
   Forklaring: 124 + 400 = 524, 524 + 60 = 584, 584 + 6 = 590  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:ones:101-499_
10. **389 − 349** = **40** — feilsvar: 41, 39, 50, 30  
   Forklaring: 389 − 300 = 89, 89 − 40 = 49, 49 − 9 = 40  
   Hint: Trekk fra 340 først, så 9  
   _fakta-id: sub:101-999-11-899:no:101-549_

## 🔎 Finn det som mangler

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"add","a":[11,89],"b":[11,89],"form":"gap","cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Hva mangler?»

1. **? + 39 = 98** = **59** _(Hva mangler?)_ — feilsvar: 137, 60, 58, 69  
   Forklaring: 98 − 39 = 59  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:ones:50-89_
2. **17 + ? = 38** = **21** _(Hva mangler?)_ — feilsvar: 55, 22, 20, 31  
   Forklaring: 38 − 17 = 21  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:no:11-49_
3. **? + 22 = 99** = **77** _(Hva mangler?)_ — feilsvar: 121, 78, 76, 87  
   Forklaring: 99 − 22 = 77  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:no:50-89_
4. **? + 72 = 86** = **14** _(Hva mangler?)_ — feilsvar: 158, 15, 13, 24  
   Forklaring: 86 − 72 = 14  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:no:11-49_
5. **43 + ? = 69** = **26** _(Hva mangler?)_ — feilsvar: 112, 27, 25, 36  
   Forklaring: 69 − 43 = 26  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:no:11-49_
6. **? + 21 = 90** = **69** _(Hva mangler?)_ — feilsvar: 111, 70, 68, 79  
   Forklaring: 90 − 21 = 69  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:ones:50-89_
7. **55 + ? = 74** = **19** _(Hva mangler?)_ — feilsvar: 129, 20, 18, 29  
   Forklaring: 74 − 55 = 19  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:ones:50-89_
8. **? + 25 = 73** = **48** _(Hva mangler?)_ — feilsvar: 98, 49, 47, 58  
   Forklaring: 73 − 25 = 48  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:ones:11-49_
9. **? + 46 = 72** = **26** _(Hva mangler?)_ — feilsvar: 118, 27, 25, 36  
   Forklaring: 72 − 46 = 26  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:ones:11-49_
10. **? + 53 = 64** = **11** _(Hva mangler?)_ — feilsvar: 117, 12, 10, 21  
   Forklaring: 64 − 53 = 11  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:no:11-49_

## 🤝 Hundrevenner

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"bond","total":100,"step":5}`

10 fakta. Stasjonens oppgavetekst: «Hva mangler til 100?»

1. **? + 40 = 100** = **60** _(Hva mangler?)_ — feilsvar: 40, 61, 59, 70  
   Forklaring: 40 + 60 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:40-60_
2. **20 + ? = 100** = **80** _(Hva mangler?)_ — feilsvar: 20, 81, 79, 90  
   Forklaring: 20 + 80 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:20-80_
3. **? + 20 = 100** = **80** _(Hva mangler?)_ — feilsvar: 20, 81, 79, 90  
   Forklaring: 20 + 80 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:20-80_
4. **? + 80 = 100** = **20** _(Hva mangler?)_ — feilsvar: 80, 21, 19, 30  
   Forklaring: 80 + 20 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:20-80_
5. **90 + ? = 100** = **10** _(Hva mangler?)_ — feilsvar: 90, 11, 9, 20  
   Forklaring: 90 + 10 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:10-90_
6. **? + 95 = 100** = **5** _(Hva mangler?)_ — feilsvar: 95, 6, 4, 15  
   Forklaring: 95 + 5 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:5-95_
7. **? + 60 = 100** = **40** _(Hva mangler?)_ — feilsvar: 60, 41, 39, 50  
   Forklaring: 60 + 40 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:40-60_
8. **? + 15 = 100** = **85** _(Hva mangler?)_ — feilsvar: 15, 86, 84, 95  
   Forklaring: 15 + 85 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:15-85_
9. **80 + ? = 100** = **20** _(Hva mangler?)_ — feilsvar: 80, 21, 19, 30  
   Forklaring: 80 + 20 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:20-80_
10. **35 + ? = 100** = **65** _(Hva mangler?)_ — feilsvar: 35, 66, 64, 75  
   Forklaring: 35 + 65 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:35-65_

# Grein: ✖️ Gangetabellen

## 🔁 Repetisjon: 2, 3, 4, 5 og 10

Kompetansemål: 3. Hele gangetabellen med strategier som dobling

Generator: `{"type":"mul","aList":[2,3,4,5,10],"b":[1,10]}`

40 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **1 · 5** = **5** — feilsvar: 6, 4, 10, 0  
   Forklaring: 1 · 5 = 5 (10 · 1 = 10, og halvparten er 5)  
   Hint: Tenk halvparten av 10 · 1  
   _fakta-id: mul:1x5_
2. **5 · 3** = **15** — feilsvar: 20, 10, 18, 12  
   Forklaring: 5 · 3 = 15 (10 + 5 = 15)  
   Hint: Tenk 2 · 5 + 5  
   _fakta-id: mul:3x5_
3. **10 · 5** = **50** — feilsvar: 60, 40, 55, 45  
   Forklaring: 10 · 5 = 50 (10 · 10 = 100, og halvparten er 50)  
   Hint: Tenk halvparten av 10 · 10  
   _fakta-id: mul:5x10_
4. **5 · 4** = **20** — feilsvar: 25, 15, 24, 16  
   Forklaring: 5 · 4 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_
5. **3 · 1** = **3** — feilsvar: 6, 0, 4, 2  
   Forklaring: 3 · 1 = 3 (2 + 1 = 3)  
   Hint: Tenk 2 · 1 + 1  
   _fakta-id: mul:1x3_
6. **2 · 6** = **12** — feilsvar: 14, 10, 18, 6  
   Forklaring: 2 · 6 = 12 (3 · 2 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 3 · 2  
   _fakta-id: mul:2x6_
7. **10 · 3** = **30** — feilsvar: 40, 20, 33, 27  
   Forklaring: 10 · 3 = 30 (20 + 10 = 30)  
   Hint: Tenk 2 · 10 + 10  
   _fakta-id: mul:3x10_
8. **5 · 7** = **35** — feilsvar: 40, 30, 42, 28  
   Forklaring: 5 · 7 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_
9. **5 · 1** = **5** — feilsvar: 10, 0, 6, 4  
   Forklaring: 5 · 1 = 5 (10 · 1 = 10, og halvparten er 5)  
   Hint: Tenk halvparten av 10 · 1  
   _fakta-id: mul:1x5_
10. **2 · 7** = **14** — feilsvar: 16, 12, 21, 7  
   Forklaring: 2 · 7 = 14 (10 + 4 = 14)  
   Hint: Tenk 5 · 2 + 2 · 2  
   _fakta-id: mul:2x7_

## 6️⃣ 6-gangen

Kompetansemål: 3. Hele gangetabellen med strategier som dobling

Generator: `{"type":"mul","a":[6,6],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **1 · 6** = **6** — feilsvar: 7, 5, 12, 0  
   Forklaring: 1 · 6 = 6 (3 · 1 = 3, og dobbelt av 3 er 6)  
   Hint: Tenk dobbelt av 3 · 1  
   _fakta-id: mul:1x6_
2. **4 · 6** = **24** — feilsvar: 28, 20, 30, 18  
   Forklaring: 4 · 6 = 24 (3 · 4 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 3 · 4  
   _fakta-id: mul:4x6_
3. **7 · 6** = **42** — feilsvar: 49, 35, 48, 36  
   Forklaring: 7 · 6 = 42 (30 + 12 = 42)  
   Hint: Tenk 5 · 6 + 2 · 6  
   _fakta-id: mul:6x7_
4. **6 · 6** = **36** — feilsvar: 42, 30, 35, 12  
   Forklaring: 6 · 6 = 36 (3 · 6 = 18, og dobbelt av 18 er 36)  
   Hint: Tenk dobbelt av 3 · 6  
   _fakta-id: mul:6x6_
5. **4 · 6** = **24** — feilsvar: 28, 20, 30, 18  
   Forklaring: 4 · 6 = 24 (3 · 4 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 3 · 4  
   _fakta-id: mul:4x6_
6. **6 · 10** = **60** — feilsvar: 66, 54, 70, 50  
   Forklaring: 6 · 10 = 60 (3 · 10 = 30, og dobbelt av 30 er 60)  
   Hint: Tenk dobbelt av 3 · 10  
   _fakta-id: mul:6x10_
7. **2 · 6** = **12** — feilsvar: 14, 10, 18, 6  
   Forklaring: 2 · 6 = 12 (3 · 2 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 3 · 2  
   _fakta-id: mul:2x6_
8. **2 · 6** = **12** — feilsvar: 14, 10, 18, 6  
   Forklaring: 2 · 6 = 12 (3 · 2 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 3 · 2  
   _fakta-id: mul:2x6_
9. **10 · 6** = **60** — feilsvar: 70, 50, 66, 54  
   Forklaring: 10 · 6 = 60 (3 · 10 = 30, og dobbelt av 30 er 60)  
   Hint: Tenk dobbelt av 3 · 10  
   _fakta-id: mul:6x10_
10. **6 · 4** = **24** — feilsvar: 30, 18, 28, 20  
   Forklaring: 6 · 4 = 24 (3 · 4 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 3 · 4  
   _fakta-id: mul:4x6_

## 9️⃣ 9-gangen

Kompetansemål: 3. Hele gangetabellen med strategier som dobling

Generator: `{"type":"mul","a":[9,9],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **9 · 10** = **90** — feilsvar: 99, 81, 100, 80  
   Forklaring: 9 · 10 = 90 (100 − 10 = 90)  
   Hint: Tenk 10 · 10 − 10  
   _fakta-id: mul:9x10_
2. **5 · 9** = **45** — feilsvar: 50, 40, 54, 36  
   Forklaring: 5 · 9 = 45 (50 − 5 = 45)  
   Hint: Tenk 10 · 5 − 5  
   _fakta-id: mul:5x9_
3. **9 · 4** = **36** — feilsvar: 45, 27, 40, 32  
   Forklaring: 9 · 4 = 36 (2 · 9 = 18, og dobbelt av 18 er 36)  
   Hint: Tenk dobbelt av 2 · 9  
   _fakta-id: mul:4x9_
4. **9 · 8** = **72** — feilsvar: 81, 63, 80, 64  
   Forklaring: 9 · 8 = 72 (4 · 9 = 36, og dobbelt av 36 er 72)  
   Hint: Tenk dobbelt av 4 · 9  
   _fakta-id: mul:8x9_
5. **5 · 9** = **45** — feilsvar: 50, 40, 54, 36  
   Forklaring: 5 · 9 = 45 (50 − 5 = 45)  
   Hint: Tenk 10 · 5 − 5  
   _fakta-id: mul:5x9_
6. **9 · 9** = **81** — feilsvar: 90, 72, 80, 18  
   Forklaring: 9 · 9 = 81 (90 − 9 = 81)  
   Hint: Tenk 10 · 9 − 9  
   _fakta-id: mul:9x9_
7. **3 · 9** = **27** — feilsvar: 30, 24, 36, 18  
   Forklaring: 3 · 9 = 27 (18 + 9 = 27)  
   Hint: Tenk 2 · 9 + 9  
   _fakta-id: mul:3x9_
8. **6 · 9** = **54** — feilsvar: 60, 48, 63, 45  
   Forklaring: 6 · 9 = 54 (3 · 9 = 27, og dobbelt av 27 er 54)  
   Hint: Tenk dobbelt av 3 · 9  
   _fakta-id: mul:6x9_
9. **2 · 9** = **18** — feilsvar: 20, 16, 27, 9  
   Forklaring: 2 · 9 = 18 (20 − 2 = 18)  
   Hint: Tenk 10 · 2 − 2  
   _fakta-id: mul:2x9_
10. **9 · 5** = **45** — feilsvar: 54, 36, 50, 40  
   Forklaring: 9 · 5 = 45 (50 − 5 = 45)  
   Hint: Tenk 10 · 5 − 5  
   _fakta-id: mul:5x9_

## 8️⃣ 8-gangen

Kompetansemål: 3. Hele gangetabellen med strategier som dobling

Generator: `{"type":"mul","a":[8,8],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **6 · 8** = **48** — feilsvar: 54, 42, 56, 40  
   Forklaring: 6 · 8 = 48 (4 · 6 = 24, og dobbelt av 24 er 48)  
   Hint: Tenk dobbelt av 4 · 6  
   _fakta-id: mul:6x8_
2. **8 · 6** = **48** — feilsvar: 56, 40, 54, 42  
   Forklaring: 8 · 6 = 48 (4 · 6 = 24, og dobbelt av 24 er 48)  
   Hint: Tenk dobbelt av 4 · 6  
   _fakta-id: mul:6x8_
3. **6 · 8** = **48** — feilsvar: 54, 42, 56, 40  
   Forklaring: 6 · 8 = 48 (4 · 6 = 24, og dobbelt av 24 er 48)  
   Hint: Tenk dobbelt av 4 · 6  
   _fakta-id: mul:6x8_
4. **8 · 8** = **64** — feilsvar: 72, 56, 63, 16  
   Forklaring: 8 · 8 = 64 (4 · 8 = 32, og dobbelt av 32 er 64)  
   Hint: Tenk dobbelt av 4 · 8  
   _fakta-id: mul:8x8_
5. **8 · 5** = **40** — feilsvar: 48, 32, 45, 35  
   Forklaring: 8 · 5 = 40 (4 · 5 = 20, og dobbelt av 20 er 40)  
   Hint: Tenk dobbelt av 4 · 5  
   _fakta-id: mul:5x8_
6. **8 · 3** = **24** — feilsvar: 32, 16, 27, 21  
   Forklaring: 8 · 3 = 24 (4 · 3 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 4 · 3  
   _fakta-id: mul:3x8_
7. **10 · 8** = **80** — feilsvar: 90, 70, 88, 72  
   Forklaring: 10 · 8 = 80 (4 · 10 = 40, og dobbelt av 40 er 80)  
   Hint: Tenk dobbelt av 4 · 10  
   _fakta-id: mul:8x10_
8. **2 · 8** = **16** — feilsvar: 18, 14, 24, 8  
   Forklaring: 2 · 8 = 16 (4 · 2 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 4 · 2  
   _fakta-id: mul:2x8_
9. **7 · 8** = **56** — feilsvar: 63, 49, 64, 48  
   Forklaring: 7 · 8 = 56 (40 + 16 = 56)  
   Hint: Tenk 5 · 8 + 2 · 8  
   _fakta-id: mul:7x8_
10. **4 · 8** = **32** — feilsvar: 36, 28, 40, 24  
   Forklaring: 4 · 8 = 32 (4 · 4 = 16, og dobbelt av 16 er 32)  
   Hint: Tenk dobbelt av 4 · 4  
   _fakta-id: mul:4x8_

## 7️⃣ 7-gangen

Kompetansemål: 3. Hele gangetabellen med strategier som dobling

Generator: `{"type":"mul","a":[7,7],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **7 · 8** = **56** — feilsvar: 63, 49, 64, 48  
   Forklaring: 7 · 8 = 56 (40 + 16 = 56)  
   Hint: Tenk 5 · 8 + 2 · 8  
   _fakta-id: mul:7x8_
2. **5 · 7** = **35** — feilsvar: 40, 30, 42, 28  
   Forklaring: 5 · 7 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_
3. **3 · 7** = **21** — feilsvar: 24, 18, 28, 14  
   Forklaring: 3 · 7 = 21 (15 + 6 = 21)  
   Hint: Tenk 5 · 3 + 2 · 3  
   _fakta-id: mul:3x7_
4. **6 · 7** = **42** — feilsvar: 48, 36, 49, 35  
   Forklaring: 6 · 7 = 42 (30 + 12 = 42)  
   Hint: Tenk 5 · 6 + 2 · 6  
   _fakta-id: mul:6x7_
5. **7 · 5** = **35** — feilsvar: 42, 28, 40, 30  
   Forklaring: 7 · 5 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_
6. **7 · 7** = **49** — feilsvar: 56, 42, 48, 14  
   Forklaring: 7 · 7 = 49 (35 + 14 = 49)  
   Hint: Tenk 5 · 7 + 2 · 7  
   _fakta-id: mul:7x7_
7. **10 · 7** = **70** — feilsvar: 80, 60, 77, 63  
   Forklaring: 10 · 7 = 70 (50 + 20 = 70)  
   Hint: Tenk 5 · 10 + 2 · 10  
   _fakta-id: mul:7x10_
8. **4 · 7** = **28** — feilsvar: 32, 24, 35, 21  
   Forklaring: 4 · 7 = 28 (20 + 8 = 28)  
   Hint: Tenk 5 · 4 + 2 · 4  
   _fakta-id: mul:4x7_
9. **7 · 5** = **35** — feilsvar: 42, 28, 40, 30  
   Forklaring: 7 · 5 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_
10. **4 · 7** = **28** — feilsvar: 32, 24, 35, 21  
   Forklaring: 4 · 7 = 28 (20 + 8 = 28)  
   Hint: Tenk 5 · 4 + 2 · 4  
   _fakta-id: mul:4x7_

## 🎲 Hele gangetabellen (blandestasjon)

Blander: Repetisjon: 2, 3, 4, 5 og 10, 6-gangen, 9-gangen, 8-gangen, 7-gangen

54 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **6 · 6** = **36** — feilsvar: 42, 30, 35, 12  
   Forklaring: 6 · 6 = 36 (3 · 6 = 18, og dobbelt av 18 er 36)  
   Hint: Tenk dobbelt av 3 · 6  
   _fakta-id: mul:6x6_
2. **5 · 3** = **15** — feilsvar: 20, 10, 18, 12  
   Forklaring: 5 · 3 = 15 (10 + 5 = 15)  
   Hint: Tenk 2 · 5 + 5  
   _fakta-id: mul:3x5_
3. **6 · 7** = **42** — feilsvar: 48, 36, 49, 35  
   Forklaring: 6 · 7 = 42 (30 + 12 = 42)  
   Hint: Tenk 5 · 6 + 2 · 6  
   _fakta-id: mul:6x7_
4. **10 · 10** = **100** — feilsvar: 110, 90, 99, 20  
   Forklaring: 10 · 10 = 100 (10 · 10 = 100)  
   Hint: Legg til en null  
   _fakta-id: mul:10x10_
5. **8 · 1** = **8** — feilsvar: 16, 0, 9, 7  
   Forklaring: 8 · 1 = 8 (4 · 1 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 4 · 1  
   _fakta-id: mul:1x8_
6. **1 · 4** = **4** — feilsvar: 5, 3, 8, 0  
   Forklaring: 1 · 4 = 4 (2 · 1 = 2, og dobbelt av 2 er 4)  
   Hint: Tenk dobbelt av 2 · 1  
   _fakta-id: mul:1x4_
7. **3 · 1** = **3** — feilsvar: 6, 0, 4, 2  
   Forklaring: 3 · 1 = 3 (2 + 1 = 3)  
   Hint: Tenk 2 · 1 + 1  
   _fakta-id: mul:1x3_
8. **10 · 9** = **90** — feilsvar: 100, 80, 99, 81  
   Forklaring: 10 · 9 = 90 (100 − 10 = 90)  
   Hint: Tenk 10 · 10 − 10  
   _fakta-id: mul:9x10_
9. **5 · 7** = **35** — feilsvar: 40, 30, 42, 28  
   Forklaring: 5 · 7 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_
10. **3 · 4** = **12** — feilsvar: 15, 9, 16, 8  
   Forklaring: 3 · 4 = 12 (2 · 3 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 2 · 3  
   _fakta-id: mul:3x4_

# Grein: ➗ Dele

## 🍕 Dele på 2, 3, 4, 5 og 10

Kompetansemål: 4. Divisjon som det omvendte av multiplikasjon

Generator: `{"type":"div","divisors":[2,3,4,5,10],"quotient":[1,10]}`

50 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **12 : 4** = **3** — feilsvar: 4, 2, 5, 1  
   Forklaring: 12 : 4 = 3, fordi 4 · 3 = 12  
   Hint: Hvilket tall ganger 4 blir 12?  
   _fakta-id: div:12:4_
2. **16 : 2** = **8** — feilsvar: 9, 7, 2, 10  
   Forklaring: 16 : 2 = 8, fordi 2 · 8 = 16  
   Hint: Hvilket tall ganger 2 blir 16?  
   _fakta-id: div:16:2_
3. **6 : 3** = **2** — feilsvar: 3, 1, 4, 0  
   Forklaring: 6 : 3 = 2, fordi 3 · 2 = 6  
   Hint: Hvilket tall ganger 3 blir 6?  
   _fakta-id: div:6:3_
4. **9 : 3** = **3** — feilsvar: 4, 2, 5, 1  
   Forklaring: 9 : 3 = 3, fordi 3 · 3 = 9  
   Hint: Hvilket tall ganger 3 blir 9?  
   _fakta-id: div:9:3_
5. **30 : 3** = **10** — feilsvar: 11, 9, 3, 12  
   Forklaring: 30 : 3 = 10, fordi 3 · 10 = 30  
   Hint: Hvilket tall ganger 3 blir 30?  
   _fakta-id: div:30:3_
6. **15 : 3** = **5** — feilsvar: 6, 4, 3, 7  
   Forklaring: 15 : 3 = 5, fordi 3 · 5 = 15  
   Hint: Hvilket tall ganger 3 blir 15?  
   _fakta-id: div:15:3_
7. **12 : 2** = **6** — feilsvar: 7, 5, 2, 8  
   Forklaring: 12 : 2 = 6, fordi 2 · 6 = 12  
   Hint: Hvilket tall ganger 2 blir 12?  
   _fakta-id: div:12:2_
8. **10 : 5** = **2** — feilsvar: 3, 1, 5, 4  
   Forklaring: 10 : 5 = 2, fordi 5 · 2 = 10  
   Hint: Hvilket tall ganger 5 blir 10?  
   _fakta-id: div:10:5_
9. **30 : 3** = **10** — feilsvar: 11, 9, 3, 12  
   Forklaring: 30 : 3 = 10, fordi 3 · 10 = 30  
   Hint: Hvilket tall ganger 3 blir 30?  
   _fakta-id: div:30:3_
10. **14 : 2** = **7** — feilsvar: 8, 6, 2, 9  
   Forklaring: 14 : 2 = 7, fordi 2 · 7 = 14  
   Hint: Hvilket tall ganger 2 blir 14?  
   _fakta-id: div:14:2_

## 🍰 Dele på 6, 7, 8 og 9

Kompetansemål: 4. Divisjon som det omvendte av multiplikasjon

Generator: `{"type":"div","divisors":[6,7,8,9],"quotient":[1,10]}`

40 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **24 : 6** = **4** — feilsvar: 5, 3, 6, 2  
   Forklaring: 24 : 6 = 4, fordi 6 · 4 = 24  
   Hint: Hvilket tall ganger 6 blir 24?  
   _fakta-id: div:24:6_
2. **56 : 7** = **8** — feilsvar: 9, 7, 10, 6  
   Forklaring: 56 : 7 = 8, fordi 7 · 8 = 56  
   Hint: Hvilket tall ganger 7 blir 56?  
   _fakta-id: div:56:7_
3. **32 : 8** = **4** — feilsvar: 5, 3, 8, 6  
   Forklaring: 32 : 8 = 4, fordi 8 · 4 = 32  
   Hint: Hvilket tall ganger 8 blir 32?  
   _fakta-id: div:32:8_
4. **56 : 8** = **7** — feilsvar: 8, 6, 9, 5  
   Forklaring: 56 : 8 = 7, fordi 8 · 7 = 56  
   Hint: Hvilket tall ganger 8 blir 56?  
   _fakta-id: div:56:8_
5. **80 : 8** = **10** — feilsvar: 11, 9, 8, 12  
   Forklaring: 80 : 8 = 10, fordi 8 · 10 = 80  
   Hint: Hvilket tall ganger 8 blir 80?  
   _fakta-id: div:80:8_
6. **9 : 9** = **1** — feilsvar: 2, 0, 9, 3  
   Forklaring: 9 : 9 = 1, fordi 9 · 1 = 9  
   Hint: Hvilket tall ganger 9 blir 9?  
   _fakta-id: div:9:9_
7. **21 : 7** = **3** — feilsvar: 4, 2, 7, 5  
   Forklaring: 21 : 7 = 3, fordi 7 · 3 = 21  
   Hint: Hvilket tall ganger 7 blir 21?  
   _fakta-id: div:21:7_
8. **18 : 9** = **2** — feilsvar: 3, 1, 9, 4  
   Forklaring: 18 : 9 = 2, fordi 9 · 2 = 18  
   Hint: Hvilket tall ganger 9 blir 18?  
   _fakta-id: div:18:9_
9. **70 : 7** = **10** — feilsvar: 11, 9, 7, 12  
   Forklaring: 70 : 7 = 10, fordi 7 · 10 = 70  
   Hint: Hvilket tall ganger 7 blir 70?  
   _fakta-id: div:70:7_
10. **14 : 7** = **2** — feilsvar: 3, 1, 7, 4  
   Forklaring: 14 : 7 = 2, fordi 7 · 2 = 14  
   Hint: Hvilket tall ganger 7 blir 14?  
   _fakta-id: div:14:7_

# Grein: 📖 Gange mer og tekst

## 🔟 Gange med tiere

Kompetansemål: 5. Gange med tiere og gange et tosifret tall med et ensifret tall

Generator: `{"type":"multens","a":[2,9],"t":[2,9]}`

64 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **4 · 50** = **200** — feilsvar: 20, 2000, 54, 240  
   Forklaring: 4 · 5 = 20, og med 1 null bak blir det 200  
   Hint: Regn 4 · 5 først, og legg til nullene etterpå  
   _fakta-id: mult:4x50_
2. **50 · 8** = **400** — feilsvar: 40, 4000, 58, 480  
   Forklaring: 8 · 5 = 40, og med 1 null bak blir det 400  
   Hint: Regn 8 · 5 først, og legg til nullene etterpå  
   _fakta-id: mult:8x50_
3. **70 · 8** = **560** — feilsvar: 56, 5600, 78, 640  
   Forklaring: 8 · 7 = 56, og med 1 null bak blir det 560  
   Hint: Regn 8 · 7 først, og legg til nullene etterpå  
   _fakta-id: mult:8x70_
4. **5 · 30** = **150** — feilsvar: 15, 1500, 35, 200  
   Forklaring: 5 · 3 = 15, og med 1 null bak blir det 150  
   Hint: Regn 5 · 3 først, og legg til nullene etterpå  
   _fakta-id: mult:5x30_
5. **5 · 50** = **250** — feilsvar: 25, 2500, 55, 300  
   Forklaring: 5 · 5 = 25, og med 1 null bak blir det 250  
   Hint: Regn 5 · 5 først, og legg til nullene etterpå  
   _fakta-id: mult:5x50_
6. **2 · 90** = **180** — feilsvar: 18, 1800, 92, 200  
   Forklaring: 2 · 9 = 18, og med 1 null bak blir det 180  
   Hint: Regn 2 · 9 først, og legg til nullene etterpå  
   _fakta-id: mult:2x90_
7. **50 · 9** = **450** — feilsvar: 45, 4500, 59, 540  
   Forklaring: 9 · 5 = 45, og med 1 null bak blir det 450  
   Hint: Regn 9 · 5 først, og legg til nullene etterpå  
   _fakta-id: mult:9x50_
8. **30 · 9** = **270** — feilsvar: 27, 2700, 39, 360  
   Forklaring: 9 · 3 = 27, og med 1 null bak blir det 270  
   Hint: Regn 9 · 3 først, og legg til nullene etterpå  
   _fakta-id: mult:9x30_
9. **60 · 3** = **180** — feilsvar: 18, 1800, 63, 210  
   Forklaring: 3 · 6 = 18, og med 1 null bak blir det 180  
   Hint: Regn 3 · 6 først, og legg til nullene etterpå  
   _fakta-id: mult:3x60_
10. **40 · 4** = **160** — feilsvar: 16, 1600, 44, 200  
   Forklaring: 4 · 4 = 16, og med 1 null bak blir det 160  
   Hint: Regn 4 · 4 først, og legg til nullene etterpå  
   _fakta-id: mult:4x40_

## 🧮 To-sifret · ett-sifret

Kompetansemål: 5. Gange med tiere og gange et tosifret tall med et ensifret tall

Generator: `{"type":"mulbig","a":[11,99],"b":[2,9],"bands":3}`

5 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **22 · 4** = **88** — feilsvar: 16, 98, 78  
   Forklaring: 22 · 4 = 88 (20 · 4 = 80, 2 · 4 = 8, til sammen 88)  
   Hint: Del opp 22: 20 + 2  
   _fakta-id: mulbig:11-99x2-9:no:11-39_
2. **44 · 2** = **88** — feilsvar: 16, 98, 78  
   Forklaring: 44 · 2 = 88 (40 · 2 = 80, 4 · 2 = 8, til sammen 88)  
   Hint: Del opp 44: 40 + 4  
   _fakta-id: mulbig:11-99x2-9:no:40-69_
3. **23 · 7** = **161** — feilsvar: 41, 35, 171, 151  
   Forklaring: 23 · 7 = 161 (20 · 7 = 140, 3 · 7 = 21, til sammen 161)  
   Hint: Del opp 23: 20 + 3  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
4. **11 · 3** = **33** — feilsvar: 6, 43, 23  
   Forklaring: 11 · 3 = 33 (10 · 3 = 30, 1 · 3 = 3, til sammen 33)  
   Hint: Del opp 11: 10 + 1  
   _fakta-id: mulbig:11-99x2-9:no:11-39_
5. **41 · 2** = **82** — feilsvar: 10, 92, 72  
   Forklaring: 41 · 2 = 82 (40 · 2 = 80, 1 · 2 = 2, til sammen 82)  
   Hint: Del opp 41: 40 + 1  
   _fakta-id: mulbig:11-99x2-9:no:40-69_
6. **33 · 2** = **66** — feilsvar: 12, 76, 56  
   Forklaring: 33 · 2 = 66 (30 · 2 = 60, 3 · 2 = 6, til sammen 66)  
   Hint: Del opp 33: 30 + 3  
   _fakta-id: mulbig:11-99x2-9:no:11-39_
7. **43 · 2** = **86** — feilsvar: 14, 96, 76  
   Forklaring: 43 · 2 = 86 (40 · 2 = 80, 3 · 2 = 6, til sammen 86)  
   Hint: Del opp 43: 40 + 3  
   _fakta-id: mulbig:11-99x2-9:no:40-69_
8. **75 · 8** = **600** — feilsvar: 60, 96, 610, 590  
   Forklaring: 75 · 8 = 600 (70 · 8 = 560, 5 · 8 = 40, til sammen 600)  
   Hint: Del opp 75: 70 + 5  
   _fakta-id: mulbig:11-99x2-9:yes:70-99_
9. **77 · 3** = **231** — feilsvar: 11, 42, 241, 221  
   Forklaring: 77 · 3 = 231 (70 · 3 = 210, 7 · 3 = 21, til sammen 231)  
   Hint: Del opp 77: 70 + 7  
   _fakta-id: mulbig:11-99x2-9:yes:70-99_
10. **43 · 2** = **86** — feilsvar: 14, 96, 76  
   Forklaring: 43 · 2 = 86 (40 · 2 = 80, 3 · 2 = 6, til sammen 86)  
   Hint: Del opp 43: 40 + 3  
   _fakta-id: mulbig:11-99x2-9:no:40-69_

## 📝 Tekstoppgaver

Kompetansemål: 6. Løse tekstoppgaver med flere regnearter

Generator: `{"type":"story","ops":["join","take","groups","share","buy2","change","muladd","packs"],"sizes":["m"]}`

8 fakta. Stasjonens oppgavetekst: «Les og regn ut»

1. **28 blyanter deles likt mellom 4 barn. Hvor mange får hvert barn?** = **7** _(Les og regn ut)_ — feilsvar: 24, 4, 8, 6  
   Forklaring: 28 : 4 = 7  
   Hint: Dele likt – del  
   _fakta-id: story:share:m_
2. **Theo har 98 kr. Han kjøper en bok til 24 kr og en ball til 25 kr. Hvor mye har han igjen?** = **49** _(Les og regn ut)_ — feilsvar: 74, 73, 147, 59  
   Forklaring: 24 + 25 = 49, og 98 − 49 = 49 kr  
   Hint: Legg sammen det hun betaler, og trekk fra  
   _fakta-id: story:buy2:m_
3. **En pakke har 6 ballonger. Maja kjøper 3 pakker og får 3 ballonger i tillegg. Hvor mange har hun nå?** = **21** _(Les og regn ut)_ — feilsvar: 18, 36, 12, 15  
   Forklaring: 3 · 6 = 18, og 18 + 3 = 21  
   Hint: Først gange, så pluss  
   _fakta-id: story:muladd:m_
4. **Selma har 79 kr. Hun kjøper en is til 29 kr og et blad til 21 kr. Hvor mye har hun igjen?** = **29** _(Les og regn ut)_ — feilsvar: 50, 58, 129, 39  
   Forklaring: 29 + 21 = 50, og 79 − 50 = 29 kr  
   Hint: Legg sammen det hun betaler, og trekk fra  
   _fakta-id: story:buy2:m_
5. **Nora har 78 kr. Hun kjøper en is til 39 kr og et blad til 9 kr. Hvor mye har hun igjen?** = **30** _(Les og regn ut)_ — feilsvar: 39, 69, 126, 48  
   Forklaring: 39 + 9 = 48, og 78 − 48 = 30 kr  
   Hint: Legg sammen det hun betaler, og trekk fra  
   _fakta-id: story:buy2:m_
6. **40 steiner deles likt mellom 5 barn. Hvor mange får hvert barn?** = **8** _(Les og regn ut)_ — feilsvar: 35, 5, 9, 7  
   Forklaring: 40 : 5 = 8  
   Hint: Dele likt – del  
   _fakta-id: story:share:m_
7. **Emil har 42 klosser. Han gir bort 15. Hvor mange har han igjen?** = **27** _(Les og regn ut)_ — feilsvar: 57, 37, 17, 28  
   Forklaring: 42 − 15 = 27  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:m_
8. **Ella har 92 kr. Hun kjøper en bok til 16 kr og en ball til 15 kr. Hvor mye har hun igjen?** = **61** _(Les og regn ut)_ — feilsvar: 76, 77, 123, 31  
   Forklaring: 16 + 15 = 31, og 92 − 31 = 61 kr  
   Hint: Legg sammen det hun betaler, og trekk fra  
   _fakta-id: story:buy2:m_
9. **18 ballonger pakkes i poser med 6 i hver. Hvor mange poser trengs?** = **3** _(Les og regn ut)_ — feilsvar: 6, 12, 4, 2  
   Forklaring: 18 : 6 = 3  
   Hint: Hvor mange ganger går tallet opp? Del  
   _fakta-id: story:packs:m_
10. **En pakke har 5 klosser. Maja kjøper 9 pakker og får 2 klosser i tillegg. Hvor mange har hun nå?** = **47** _(Les og regn ut)_ — feilsvar: 45, 55, 16, 43  
   Forklaring: 9 · 5 = 45, og 45 + 2 = 47  
   Hint: Først gange, så pluss  
   _fakta-id: story:muladd:m_

## 🧌 Grottetrollet (portvokter: blander alt)

299 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **64 : 8** = **8** — feilsvar: 9, 7, 10, 6  
   Forklaring: 64 : 8 = 8, fordi 8 · 8 = 64  
   Hint: Hvilket tall ganger 8 blir 64?  
   _fakta-id: div:64:8_
2. **3387** = **3** _(Hvor mange hele tusener er det i tallet?)_ — feilsvar: 0, 33, 387  
   Forklaring: 3387 : 1000 = 3 (rest 387)  
   Hint: Se bort fra sifrene til høyre for tusenplassen  
   _fakta-id: place:count:4d_
3. **10 · 6** = **60** — feilsvar: 70, 50, 66, 54  
   Forklaring: 10 · 6 = 60 (3 · 10 = 30, og dobbelt av 30 er 60)  
   Hint: Tenk dobbelt av 3 · 10  
   _fakta-id: mul:6x10_
4. **42 : 7** = **6** — feilsvar: 7, 5, 8, 4  
   Forklaring: 42 : 7 = 6, fordi 7 · 6 = 42  
   Hint: Hvilket tall ganger 7 blir 42?  
   _fakta-id: div:42:7_
5. **17 + ? = 31** = **14** _(Hva mangler?)_ — feilsvar: 48, 15, 13, 24  
   Forklaring: 31 − 17 = 14  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:ones:11-49_
6. **384 = 300 + 80 + ?** = **4** _(Hva mangler?)_ — feilsvar: 40, 5  
   Forklaring: 300 + 80 + 4 = 384  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:3d_
7. **441 ? 414** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 441 > 414  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:swap_
8. **56 : 8** = **7** — feilsvar: 8, 6, 9, 5  
   Forklaring: 56 : 8 = 7, fordi 8 · 7 = 56  
   Hint: Hvilket tall ganger 8 blir 56?  
   _fakta-id: div:56:8_
9. **555 ? 45** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 555 > 45  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:3d:len_
10. **2 · 3** = **6** — feilsvar: 8, 4, 9, 3  
   Forklaring: 2 · 3 = 6 (4 + 2 = 6)  
   Hint: Tenk 2 · 2 + 2  
   _fakta-id: mul:2x3_

