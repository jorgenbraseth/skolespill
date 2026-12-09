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

1. **10 mer enn 9792** = **9802** _(Finn tallet)_ — feilsvar: 9793, 9892, 9782, 9692  
   Forklaring: 9792 + 10 = 9802  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:p10:cross:1000-9999_
2. **10 mer enn 8155** = **8165** _(Finn tallet)_ — feilsvar: 8156, 8255, 8055, 8154  
   Forklaring: 8155 + 10 = 8165  
   Hint: Bare sifferet på tierplassen endrer seg  
   _fakta-id: nb:p10:plain:1000-9999_
3. **10 mindre enn 8858** = **8848** _(Finn tallet)_ — feilsvar: 8857, 8758, 8958, 8868  
   Forklaring: 8858 − 10 = 8848  
   Hint: Bare sifferet på tierplassen endrer seg  
   _fakta-id: nb:m10:plain:1000-9999_
4. **10 mer enn 8499** = **8509** _(Finn tallet)_ — feilsvar: 8500, 8599, 8489, 8498  
   Forklaring: 8499 + 10 = 8509  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:p10:cross:1000-9999_
5. **100 mindre enn 8247** = **8147** _(Finn tallet)_ — feilsvar: 8246, 8237, 8248, 8347  
   Forklaring: 8247 − 100 = 8147  
   Hint: Bare sifferet på hundreplassen endrer seg  
   _fakta-id: nb:m100:plain:1000-9999_
6. **10 mindre enn 8016** = **8006** _(Finn tallet)_ — feilsvar: 8015, 7916, 8017, 8026  
   Forklaring: 8016 − 10 = 8006  
   Hint: Bare sifferet på tierplassen endrer seg  
   _fakta-id: nb:m10:plain:1000-9999_
7. **10 mer enn 9498** = **9508** _(Finn tallet)_ — feilsvar: 9499, 9598, 9488, 9497  
   Forklaring: 9498 + 10 = 9508  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:p10:cross:1000-9999_
8. **10 mer enn 8784** = **8794** _(Finn tallet)_ — feilsvar: 8785, 8884, 8684, 8783  
   Forklaring: 8784 + 10 = 8794  
   Hint: Bare sifferet på tierplassen endrer seg  
   _fakta-id: nb:p10:plain:1000-9999_
9. **Tallet rett etter 7869** = **7870** _(Finn tallet)_ — feilsvar: 7969, 7879, 7859, 7769  
   Forklaring: 7869 + 1 = 7870  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:next:cross:1000-9999_
10. **Tallet rett før 7920** = **7919** _(Finn tallet)_ — feilsvar: 7820, 7910, 7930, 7921  
   Forklaring: 7920 − 1 = 7919  
   Hint: Når et siffer er 9 og får 1 mer, blir det 0 og sifferet til venstre blir 1 større  
   _fakta-id: nb:prev:cross:1000-9999_

## 🔟 Siffer og verdi

Kompetansemål: 1. Plassverdisystemet for hele tall til 10 000: sammenligne, runde av og bygge tall

Generator: `{"type":"place","digits":[3,4],"modes":["digit","value","count"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **9599** = **959** _(Hvor mange hele tiere er det i tallet?)_ — feilsvar: 9, 95, 9599  
   Forklaring: 9599 : 10 = 959 (rest 9)  
   Hint: Se bort fra sifrene til høyre for tierplassen  
   _fakta-id: place:count:4d_
2. **5517** = **5** _(Hvor mange hele tusener er det i tallet?)_ — feilsvar: 0, 55, 517  
   Forklaring: 5517 : 1000 = 5 (rest 517)  
   Hint: Se bort fra sifrene til høyre for tusenplassen  
   _fakta-id: place:count:4d_
3. **516** = **5** _(Hvor mange hele hundrere er det i tallet?)_ — feilsvar: 0, 51, 16  
   Forklaring: 516 : 100 = 5 (rest 16)  
   Hint: Se bort fra sifrene til høyre for hundreplassen  
   _fakta-id: place:count:3d_
4. **735** = **5** _(Hvilket siffer står på enerplassen?)_ — feilsvar: 3, 7  
   Forklaring: I 735 står 5 på enerplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:3d_
5. **2264** = **6** _(Hvilket siffer står på tierplassen?)_ — feilsvar: 2, 4  
   Forklaring: I 2264 står 6 på tierplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:4d_
6. **1123** = **1** _(Hvilket siffer står på tusenplassen?)_ — feilsvar: 3  
   Forklaring: I 1123 står 1 på tusenplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:4d_
7. **Verdien av 8 i 2481** = **80** _(Hva er verdien?)_ — feilsvar: 8, 800  
   Forklaring: 8 står på tierplassen, så verdien er 80  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:4d_
8. **2865** = **28** _(Hvor mange hele hundrere er det i tallet?)_ — feilsvar: 8, 2, 286, 65  
   Forklaring: 2865 : 100 = 28 (rest 65)  
   Hint: Se bort fra sifrene til høyre for hundreplassen  
   _fakta-id: place:count:4d_
9. **Verdien av 2 i 923** = **20** _(Hva er verdien?)_ — feilsvar: 2, 200  
   Forklaring: 2 står på tierplassen, så verdien er 20  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:3d_
10. **7683** = **76** _(Hvor mange hele hundrere er det i tallet?)_ — feilsvar: 6, 7, 768, 83  
   Forklaring: 7683 : 100 = 76 (rest 83)  
   Hint: Se bort fra sifrene til høyre for hundreplassen  
   _fakta-id: place:count:4d_

## 🧱 Bygg tall

Kompetansemål: 1. Plassverdisystemet for hele tall til 10 000: sammenligne, runde av og bygge tall

Generator: `{"type":"place","digits":[3,4],"modes":["compose","compose0","decompose"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **549 = 500 + ? + 9** = **40** _(Hva mangler?)_ — feilsvar: 4, 400, 50  
   Forklaring: 500 + 40 + 9 = 549  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:3d_
2. **6597 = 6000 + ? + 90 + 7** = **500** _(Hva mangler?)_ — feilsvar: 50, 5000, 5, 600  
   Forklaring: 6000 + 500 + 90 + 7 = 6597  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:4d_
3. **6799 = 6000 + 700 + ? + 9** = **90** _(Hva mangler?)_ — feilsvar: 9, 900, 100  
   Forklaring: 6000 + 700 + 90 + 9 = 6799  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:4d_
4. **823 = 800 + 20 + ?** = **3** _(Hva mangler?)_ — feilsvar: 30, 4  
   Forklaring: 800 + 20 + 3 = 823  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:3d_
5. **400 + 90 + 8** = **498** _(Skriv som ett tall)_ — feilsvar: 894, 4980, 499  
   Forklaring: 400 + 90 + 8 = 498  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:3d_
6. **400 + 10** = **410** _(Skriv som ett tall)_ — feilsvar: 41, 14, 4100, 420  
   Forklaring: 400 + 10 = 410  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:3d_
7. **900 + 10** = **910** _(Skriv som ett tall)_ — feilsvar: 91, 19, 9100, 920  
   Forklaring: 900 + 10 = 910  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:3d_
8. **9000 + 100 + 3** = **9103** _(Skriv som ett tall)_ — feilsvar: 913, 3019, 91 030, 9104  
   Forklaring: 9000 + 100 + 3 = 9103  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose:4d_
9. **2126 = ? + 100 + 20 + 6** = **2000** _(Hva mangler?)_ — feilsvar: 200, 20 000, 2, 3000  
   Forklaring: 2000 + 100 + 20 + 6 = 2126  
   Hint: Se på hvilket siffer og hvilken plass som mangler  
   _fakta-id: place:decompose:4d_
10. **50 + 4000 + 6** = **4056** _(Skriv som ett tall)_ — feilsvar: 546, 6504, 40 560, 4057  
   Forklaring: 50 + 4000 + 6 = 4056  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:4d_

## ⚖️ Størst eller minst?

Kompetansemål: 1. Plassverdisystemet for hele tall til 10 000: sammenligne, runde av og bygge tall

Generator: `{"type":"compare","kind":"int","digits":[3,4]}`

10 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **443 ? 940** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 443 < 940  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:head_
2. **261 ? 211** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 261 > 211  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:mid_
3. **302 ? 9539** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 302 < 9539  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:4d:len_
4. **7729 ? 354** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 7729 > 354  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:4d:len_
5. **4091 ? 4019** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 4091 > 4019  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:swap_
6. **4958 ? 4598** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 4958 > 4598  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:swap_
7. **641 ? 645** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 641 < 645  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:late_
8. **4577 ? 4757** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 4577 < 4757  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:swap_
9. **3608 ? 8056** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3608 < 8056  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:head_
10. **97 ? 553** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 97 < 553  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:3d:len_

## 🎯 Rund av

Kompetansemål: 1. Plassverdisystemet for hele tall til 10 000: sammenligne, runde av og bygge tall

Generator: `{"type":"round","to":[10,100],"range":[10,9999]}`

8 fakta. Stasjonens oppgavetekst: «Avrunding»

1. **Rund av 6959 til nærmeste hundre** = **7000** _(Avrunding)_ — feilsvar: 6900, 6960, 6950  
   Forklaring: 6959 ligger nærmest 7000  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:carry_
2. **Rund av 8953 til nærmeste tier** = **8950** _(Avrunding)_ — feilsvar: 8960, 8953  
   Forklaring: 8953 ligger nærmest 8950  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:down_
3. **Rund av 9418 til nærmeste hundre** = **9400** _(Avrunding)_ — feilsvar: 9500, 9420, 9000, 9410  
   Forklaring: 9418 ligger nærmest 9400  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:down_
4. **Rund av 5967 til nærmeste hundre** = **6000** _(Avrunding)_ — feilsvar: 5900, 5970, 5960  
   Forklaring: 5967 ligger nærmest 6000  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:carry_
5. **Rund av 1222 til nærmeste hundre** = **1200** _(Avrunding)_ — feilsvar: 1300, 1220, 1000  
   Forklaring: 1222 ligger nærmest 1200  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:down_
6. **Rund av 4396 til nærmeste tier** = **4400** _(Avrunding)_ — feilsvar: 4390, 4396  
   Forklaring: 4396 ligger nærmest 4400  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:carry_
7. **Rund av 7366 til nærmeste hundre** = **7400** _(Avrunding)_ — feilsvar: 7300, 7370, 7000, 7360  
   Forklaring: 7366 ligger nærmest 7400  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:up_
8. **Rund av 2902 til nærmeste tier** = **2900** _(Avrunding)_ — feilsvar: 2910, 2902  
   Forklaring: 2902 ligger nærmest 2900  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:down_
9. **Rund av 4195 til nærmeste tier** = **4200** _(Avrunding)_ — feilsvar: 4190, 4195  
   Forklaring: 4195 ligger midt mellom 4190 og 4200. 5 eller mer runder opp, til 4200  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:half_
10. **Rund av 6546 til nærmeste hundre** = **6500** _(Avrunding)_ — feilsvar: 6600, 6550, 7000, 6540  
   Forklaring: 6546 ligger nærmest 6500  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:down_

## 🎲 Blandet: tall (blandestasjon)

Blander: Siffer og verdi, Bygg tall, Størst eller minst?, Rund av

30 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **3952 ? 3592** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3952 > 3592  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:swap_
2. **8207** = **0** _(Hvilket siffer står på tierplassen?)_ — feilsvar: 2, 7, 8  
   Forklaring: I 8207 står 0 på tierplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:4d_
3. **Rund av 5393 til nærmeste tier** = **5390** _(Avrunding)_ — feilsvar: 5400, 5393  
   Forklaring: 5393 ligger nærmest 5390  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:down_
4. **756 ? 765** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 756 < 765  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:swap_
5. **Rund av 4488 til nærmeste tier** = **4490** _(Avrunding)_ — feilsvar: 4480, 4488  
   Forklaring: 4488 ligger nærmest 4490  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:up_
6. **1306 ? 3106** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1306 < 3106  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:swap_
7. **5228** = **5** _(Hvilket siffer står på tusenplassen?)_ — feilsvar: 2, 8  
   Forklaring: I 5228 står 5 på tusenplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:4d_
8. **Verdien av 8 i 873** = **800** _(Hva er verdien?)_ — feilsvar: 8, 8000, 80  
   Forklaring: 8 står på hundreplassen, så verdien er 800  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:3d_
9. **9 + 900** = **909** _(Skriv som ett tall)_ — feilsvar: 99, 9090, 1009  
   Forklaring: 9 + 900 = 909  
   Hint: Hvert tall hører til sin plass – null der det mangler  
   _fakta-id: place:compose0:3d_
10. **647 ? 674** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 647 < 674  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:3d:swap_

# Grein: ➕ Pluss og minus

## 🪜 Pluss med tierovergang

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"add","a":[21,99],"b":[11,89],"cross":["no","ones","tens"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **35 + 42** = **77** — feilsvar: 78, 76, 87, 67  
   Forklaring: 35 + 40 = 75, 75 + 2 = 77  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:no:21-59_
2. **43 + 34** = **77** — feilsvar: 78, 76, 87, 67  
   Forklaring: 43 + 30 = 73, 73 + 4 = 77  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:no:21-59_
3. **69 + 49** = **118** — feilsvar: 8, 108, 128, 119  
   Forklaring: 69 + 40 = 109, 109 + 9 = 118  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:tens:60-99_
4. **96 + 40** = **136** — feilsvar: 36, 126, 146, 137  
   Forklaring: 96 + 40 = 136  
   Hint: Legg til tierne først  
   _fakta-id: add:21-99+11-89:tens:60-99_
5. **61 + 11** = **72** — feilsvar: 73, 71, 82, 62  
   Forklaring: 61 + 10 = 71, 71 + 1 = 72  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:no:60-99_
6. **66 + 22** = **88** — feilsvar: 89, 87, 98, 78  
   Forklaring: 66 + 20 = 86, 86 + 2 = 88  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:no:60-99_
7. **31 + 13** = **44** — feilsvar: 45, 43, 54, 34  
   Forklaring: 31 + 10 = 41, 41 + 3 = 44  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:no:21-59_
8. **37 + 11** = **48** — feilsvar: 49, 47, 58, 38  
   Forklaring: 37 + 10 = 47, 47 + 1 = 48  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:no:21-59_
9. **74 + 22** = **96** — feilsvar: 97, 95, 106, 86  
   Forklaring: 74 + 20 = 94, 94 + 2 = 96  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:no:60-99_
10. **87 + 71** = **158** — feilsvar: 58, 148, 168, 159  
   Forklaring: 87 + 70 = 157, 157 + 1 = 158  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:tens:60-99_

## 🪂 Minus med lån

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"sub","a":[31,99],"b":[11,89],"cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **77 − 34** = **43** — feilsvar: 44, 42, 53, 33  
   Forklaring: 77 − 30 = 47, 47 − 4 = 43  
   Hint: Trekk fra 30 først, så 4  
   _fakta-id: sub:31-99-11-89:no:65-99_
2. **62 − 16** = **46** — feilsvar: 54, 56, 36, 47  
   Forklaring: 62 − 10 = 52, 52 − 6 = 46  
   Hint: Trekk fra 10 først, så 6  
   _fakta-id: sub:31-99-11-89:ones:31-64_
3. **72 − 47** = **25** — feilsvar: 35, 15, 26, 24  
   Forklaring: 72 − 40 = 32, 32 − 7 = 25  
   Hint: Trekk fra 40 først, så 7  
   _fakta-id: sub:31-99-11-89:ones:65-99_
4. **36 − 16** = **20** — feilsvar: 21, 19, 30, 10  
   Forklaring: 36 − 10 = 26, 26 − 6 = 20  
   Hint: Trekk fra 10 først, så 6  
   _fakta-id: sub:31-99-11-89:no:31-64_
5. **50 − 18** = **32** — feilsvar: 48, 42, 22, 33  
   Forklaring: 50 − 10 = 40, 40 − 8 = 32  
   Hint: Trekk fra 10 først, så 8  
   _fakta-id: sub:31-99-11-89:ones:31-64_
6. **41 − 35** = **6** — feilsvar: 14, 16, 7, 5  
   Forklaring: 41 − 30 = 11, 11 − 5 = 6  
   Hint: Trekk fra 30 først, så 5  
   _fakta-id: sub:31-99-11-89:ones:31-64_
7. **50 − 46** = **4** — feilsvar: 16, 14, 5, 3  
   Forklaring: 50 − 40 = 10, 10 − 6 = 4  
   Hint: Trekk fra 40 først, så 6  
   _fakta-id: sub:31-99-11-89:ones:31-64_
8. **89 − 53** = **36** — feilsvar: 37, 35, 46, 26  
   Forklaring: 89 − 50 = 39, 39 − 3 = 36  
   Hint: Trekk fra 50 først, så 3  
   _fakta-id: sub:31-99-11-89:no:65-99_
9. **62 − 33** = **29** — feilsvar: 31, 39, 19, 30  
   Forklaring: 62 − 30 = 32, 32 − 3 = 29  
   Hint: Trekk fra 30 først, så 3  
   _fakta-id: sub:31-99-11-89:ones:31-64_
10. **89 − 79** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 89 − 70 = 19, 19 − 9 = 10  
   Hint: Trekk fra 70 først, så 9  
   _fakta-id: sub:31-99-11-89:no:65-99_

## ⛏️ Pluss til 1000

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"add","a":[101,899],"b":[11,899],"cross":["no","ones","tens"],"maxSum":1000}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **753 + 27** = **780** — feilsvar: 770, 790, 781, 779  
   Forklaring: 753 + 20 = 773, 773 + 7 = 780  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:ones:500-899_
2. **594 + 402** = **996** — feilsvar: 997, 995, 1006, 986  
   Forklaring: 594 + 400 = 994, 994 + 2 = 996  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:no:500-899_
3. **152 + 316** = **468** — feilsvar: 469, 467, 478, 458  
   Forklaring: 152 + 300 = 452, 452 + 10 = 462, 462 + 6 = 468  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:no:101-499_
4. **209 + 667** = **876** — feilsvar: 866, 886, 877, 875  
   Forklaring: 209 + 600 = 809, 809 + 60 = 869, 869 + 7 = 876  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:ones:101-499_
5. **546 + 22** = **568** — feilsvar: 569, 567, 578, 558  
   Forklaring: 546 + 20 = 566, 566 + 2 = 568  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:no:500-899_
6. **800 + 151** = **951** — feilsvar: 952, 950, 961, 941  
   Forklaring: 800 + 100 = 900, 900 + 50 = 950, 950 + 1 = 951  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:no:500-899_
7. **439 + 210** = **649** — feilsvar: 650, 648, 659, 639  
   Forklaring: 439 + 200 = 639, 639 + 10 = 649  
   Hint: Legg til tierne først  
   _fakta-id: add:101-899+11-899:no:101-499_
8. **613 + 167** = **780** — feilsvar: 770, 790, 781, 779  
   Forklaring: 613 + 100 = 713, 713 + 60 = 773, 773 + 7 = 780  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:ones:500-899_
9. **470 + 115** = **585** — feilsvar: 586, 584, 595, 575  
   Forklaring: 470 + 100 = 570, 570 + 10 = 580, 580 + 5 = 585  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:no:101-499_
10. **343 + 590** = **933** — feilsvar: 833, 923, 943, 934  
   Forklaring: 343 + 500 = 843, 843 + 90 = 933  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:tens:101-499_

## 🔦 Minus til 1000

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"sub","a":[101,999],"b":[11,899],"cross":["no","ones","tens"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **497 − 41** = **456** — feilsvar: 457, 455, 466, 446  
   Forklaring: 497 − 40 = 457, 457 − 1 = 456  
   Hint: Trekk fra 40 først, så 1  
   _fakta-id: sub:101-999-11-899:no:101-549_
2. **947 − 483** = **464** — feilsvar: 544, 474, 454, 465  
   Forklaring: 947 − 400 = 547, 547 − 80 = 467, 467 − 3 = 464  
   Hint: Trekk fra 480 først, så 3  
   _fakta-id: sub:101-999-11-899:tens:550-999_
3. **592 − 184** = **408** — feilsvar: 412, 418, 398, 409  
   Forklaring: 592 − 100 = 492, 492 − 80 = 412, 412 − 4 = 408  
   Hint: Trekk fra 180 først, så 4  
   _fakta-id: sub:101-999-11-899:ones:550-999_
4. **791 − 226** = **565** — feilsvar: 575, 555, 566, 564  
   Forklaring: 791 − 200 = 591, 591 − 20 = 571, 571 − 6 = 565  
   Hint: Trekk fra 220 først, så 6  
   _fakta-id: sub:101-999-11-899:ones:550-999_
5. **455 − 167** = **288** — feilsvar: 312, 298, 278, 289  
   Forklaring: 455 − 100 = 355, 355 − 60 = 295, 295 − 7 = 288  
   Hint: Trekk fra 160 først, så 7  
   _fakta-id: sub:101-999-11-899:tens:101-549_
6. **822 − 704** = **118** — feilsvar: 122, 128, 108, 119  
   Forklaring: 822 − 700 = 122, 122 − 4 = 118  
   Hint: Trekk fra 700 først, så 4  
   _fakta-id: sub:101-999-11-899:ones:550-999_
7. **478 − 107** = **371** — feilsvar: 372, 370, 381, 361  
   Forklaring: 478 − 100 = 378, 378 − 7 = 371  
   Hint: Trekk fra 100 først, så 7  
   _fakta-id: sub:101-999-11-899:no:101-549_
8. **791 − 509** = **282** — feilsvar: 298, 292, 272, 283  
   Forklaring: 791 − 500 = 291, 291 − 9 = 282  
   Hint: Trekk fra 500 først, så 9  
   _fakta-id: sub:101-999-11-899:ones:550-999_
9. **806 − 494** = **312** — feilsvar: 492, 322, 302, 313  
   Forklaring: 806 − 400 = 406, 406 − 90 = 316, 316 − 4 = 312  
   Hint: Trekk fra 490 først, så 4  
   _fakta-id: sub:101-999-11-899:tens:550-999_
10. **536 − 102** = **434** — feilsvar: 435, 433, 444, 424  
   Forklaring: 536 − 100 = 436, 436 − 2 = 434  
   Hint: Trekk fra 100 først, så 2  
   _fakta-id: sub:101-999-11-899:no:101-549_

## 🎲 Blandet pluss og minus (blandestasjon)

Blander: Pluss med tierovergang, Minus med lån, Pluss til 1000, Minus til 1000

22 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **21 + 48** = **69** — feilsvar: 70, 68, 79, 59  
   Forklaring: 21 + 40 = 61, 61 + 8 = 69  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:no:21-59_
2. **78 + 59** = **137** — feilsvar: 27, 127, 147, 138  
   Forklaring: 78 + 50 = 128, 128 + 9 = 137  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:tens:60-99_
3. **316 + 208** = **524** — feilsvar: 514, 534, 525, 523  
   Forklaring: 316 + 200 = 516, 516 + 8 = 524  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:ones:101-499_
4. **69 − 59** = **10** — feilsvar: 11, 9, 20, 0  
   Forklaring: 69 − 50 = 19, 19 − 9 = 10  
   Hint: Trekk fra 50 først, så 9  
   _fakta-id: sub:31-99-11-89:no:65-99_
5. **38 + 72** = **110** — feilsvar: 0, 100, 120, 111  
   Forklaring: 38 + 70 = 108, 108 + 2 = 110  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:21-99+11-89:tens:21-59_
6. **45 − 43** = **2** — feilsvar: 3, 1, 12, 45  
   Forklaring: 45 − 40 = 5, 5 − 3 = 2  
   Hint: Trekk fra 40 først, så 3  
   _fakta-id: sub:31-99-11-89:no:31-64_
7. **112 + 770** = **882** — feilsvar: 883, 881, 892, 872  
   Forklaring: 112 + 700 = 812, 812 + 70 = 882  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:no:101-499_
8. **458 + 479** = **937** — feilsvar: 827, 927, 947, 938  
   Forklaring: 458 + 400 = 858, 858 + 70 = 928, 928 + 9 = 937  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:101-899+11-899:tens:101-499_
9. **47 − 38** = **9** — feilsvar: 11, 19, 10, 8  
   Forklaring: 47 − 30 = 17, 17 − 8 = 9  
   Hint: Trekk fra 30 først, så 8  
   _fakta-id: sub:31-99-11-89:ones:31-64_
10. **43 − 12** = **31** — feilsvar: 32, 30, 41, 21  
   Forklaring: 43 − 10 = 33, 33 − 2 = 31  
   Hint: Trekk fra 10 først, så 2  
   _fakta-id: sub:31-99-11-89:no:31-64_

## 🔎 Finn det som mangler

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"add","a":[11,89],"b":[11,89],"form":"gap","cross":["no","ones"],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Hva mangler?»

1. **70 + ? = 97** = **27** _(Hva mangler?)_ — feilsvar: 167, 28, 26, 37  
   Forklaring: 97 − 70 = 27  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:no:50-89_
2. **? + 11 = 97** = **86** _(Hva mangler?)_ — feilsvar: 108, 87, 85, 96  
   Forklaring: 97 − 11 = 86  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:no:50-89_
3. **17 + ? = 85** = **68** _(Hva mangler?)_ — feilsvar: 102, 69, 67, 78  
   Forklaring: 85 − 17 = 68  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:ones:11-49_
4. **63 + ? = 77** = **14** _(Hva mangler?)_ — feilsvar: 140, 15, 13, 24  
   Forklaring: 77 − 63 = 14  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:no:50-89_
5. **68 + ? = 99** = **31** _(Hva mangler?)_ — feilsvar: 167, 32, 30, 41  
   Forklaring: 99 − 68 = 31  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:no:50-89_
6. **? + 60 = 83** = **23** _(Hva mangler?)_ — feilsvar: 143, 24, 22, 33  
   Forklaring: 83 − 60 = 23  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:no:11-49_
7. **13 + ? = 79** = **66** _(Hva mangler?)_ — feilsvar: 92, 67, 65, 76  
   Forklaring: 79 − 13 = 66  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:no:11-49_
8. **48 + ? = 67** = **19** _(Hva mangler?)_ — feilsvar: 115, 20, 18, 29  
   Forklaring: 67 − 48 = 19  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:ones:11-49_
9. **? + 36 = 90** = **54** _(Hva mangler?)_ — feilsvar: 126, 55, 53, 64  
   Forklaring: 90 − 36 = 54  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:ones:50-89_
10. **? + 14 = 91** = **77** _(Hva mangler?)_ — feilsvar: 105, 78, 76, 87  
   Forklaring: 91 − 14 = 77  
   Hint: Tenk: hvor mye må legges til? Regn minus  
   _fakta-id: addgap:11-89+11-89:ones:50-89_

## 🤝 Hundrevenner

Kompetansemål: 2. Pluss og minus med tosifrede og tresifrede tall, og finne det som mangler

Generator: `{"type":"bond","total":100,"step":5}`

10 fakta. Stasjonens oppgavetekst: «Hva mangler til 100?»

1. **45 + ? = 100** = **55** _(Hva mangler?)_ — feilsvar: 45, 56, 54, 65  
   Forklaring: 45 + 55 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:45-55_
2. **? + 80 = 100** = **20** _(Hva mangler?)_ — feilsvar: 80, 21, 19, 30  
   Forklaring: 80 + 20 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:20-80_
3. **? + 40 = 100** = **60** _(Hva mangler?)_ — feilsvar: 40, 61, 59, 70  
   Forklaring: 40 + 60 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:40-60_
4. **? + 65 = 100** = **35** _(Hva mangler?)_ — feilsvar: 65, 36, 34, 45  
   Forklaring: 65 + 35 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:35-65_
5. **25 + ? = 100** = **75** _(Hva mangler?)_ — feilsvar: 25, 76, 74, 85  
   Forklaring: 25 + 75 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:25-75_
6. **75 + ? = 100** = **25** _(Hva mangler?)_ — feilsvar: 75, 26, 24, 35  
   Forklaring: 75 + 25 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:25-75_
7. **? + 35 = 100** = **65** _(Hva mangler?)_ — feilsvar: 35, 66, 64, 75  
   Forklaring: 35 + 65 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:35-65_
8. **? + 45 = 100** = **55** _(Hva mangler?)_ — feilsvar: 45, 56, 54, 65  
   Forklaring: 45 + 55 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:45-55_
9. **75 + ? = 100** = **25** _(Hva mangler?)_ — feilsvar: 75, 26, 24, 35  
   Forklaring: 75 + 25 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:25-75_
10. **45 + ? = 100** = **55** _(Hva mangler?)_ — feilsvar: 45, 56, 54, 65  
   Forklaring: 45 + 55 = 100  
   Hint: Hvor mye mangler til 100?  
   _fakta-id: bond:100:45-55_

# Grein: ✖️ Gangetabellen

## 🔁 Repetisjon: 2, 3, 4, 5 og 10

Kompetansemål: 3. Hele gangetabellen med strategier som dobling

Generator: `{"type":"mul","aList":[2,3,4,5,10],"b":[1,10]}`

40 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **3 · 8** = **24** — feilsvar: 27, 21, 32, 16  
   Forklaring: 3 · 8 = 24 (4 · 3 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 4 · 3  
   _fakta-id: mul:3x8_
2. **2 · 2** = **4** — feilsvar: 6, 2, 3  
   Forklaring: 2 · 2 = 4 (2 + 2 = 4)  
   Hint: Tenk dobbelt av 2  
   _fakta-id: mul:2x2_
3. **5 · 5** = **25** — feilsvar: 30, 20, 24, 10  
   Forklaring: 5 · 5 = 25 (10 · 5 = 50, og halvparten er 25)  
   Hint: Tenk halvparten av 10 · 5  
   _fakta-id: mul:5x5_
4. **4 · 7** = **28** — feilsvar: 32, 24, 35, 21  
   Forklaring: 4 · 7 = 28 (20 + 8 = 28)  
   Hint: Tenk 5 · 4 + 2 · 4  
   _fakta-id: mul:4x7_
5. **2 · 8** = **16** — feilsvar: 18, 14, 24, 8  
   Forklaring: 2 · 8 = 16 (4 · 2 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 4 · 2  
   _fakta-id: mul:2x8_
6. **4 · 4** = **16** — feilsvar: 20, 12, 15, 8  
   Forklaring: 4 · 4 = 16 (2 · 4 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 2 · 4  
   _fakta-id: mul:4x4_
7. **8 · 2** = **16** — feilsvar: 24, 8, 18, 14  
   Forklaring: 8 · 2 = 16 (4 · 2 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 4 · 2  
   _fakta-id: mul:2x8_
8. **10 · 1** = **10** — feilsvar: 20, 0, 11, 9  
   Forklaring: 10 · 1 = 10 (1 · 10 = 10)  
   Hint: Legg til en null  
   _fakta-id: mul:1x10_
9. **1 · 3** = **3** — feilsvar: 4, 2, 6, 0  
   Forklaring: 1 · 3 = 3 (2 + 1 = 3)  
   Hint: Tenk 2 · 1 + 1  
   _fakta-id: mul:1x3_
10. **3 · 6** = **18** — feilsvar: 21, 15, 24, 12  
   Forklaring: 3 · 6 = 18 (3 · 3 = 9, og dobbelt av 9 er 18)  
   Hint: Tenk dobbelt av 3 · 3  
   _fakta-id: mul:3x6_

## 6️⃣ 6-gangen

Kompetansemål: 3. Hele gangetabellen med strategier som dobling

Generator: `{"type":"mul","a":[6,6],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **10 · 6** = **60** — feilsvar: 70, 50, 66, 54  
   Forklaring: 10 · 6 = 60 (3 · 10 = 30, og dobbelt av 30 er 60)  
   Hint: Tenk dobbelt av 3 · 10  
   _fakta-id: mul:6x10_
2. **6 · 7** = **42** — feilsvar: 48, 36, 49, 35  
   Forklaring: 6 · 7 = 42 (30 + 12 = 42)  
   Hint: Tenk 5 · 6 + 2 · 6  
   _fakta-id: mul:6x7_
3. **6 · 9** = **54** — feilsvar: 60, 48, 63, 45  
   Forklaring: 6 · 9 = 54 (3 · 9 = 27, og dobbelt av 27 er 54)  
   Hint: Tenk dobbelt av 3 · 9  
   _fakta-id: mul:6x9_
4. **2 · 6** = **12** — feilsvar: 14, 10, 18, 6  
   Forklaring: 2 · 6 = 12 (3 · 2 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 3 · 2  
   _fakta-id: mul:2x6_
5. **6 · 1** = **6** — feilsvar: 12, 0, 7, 5  
   Forklaring: 6 · 1 = 6 (3 · 1 = 3, og dobbelt av 3 er 6)  
   Hint: Tenk dobbelt av 3 · 1  
   _fakta-id: mul:1x6_
6. **6 · 5** = **30** — feilsvar: 36, 24, 35, 25  
   Forklaring: 6 · 5 = 30 (3 · 5 = 15, og dobbelt av 15 er 30)  
   Hint: Tenk dobbelt av 3 · 5  
   _fakta-id: mul:5x6_
7. **6 · 8** = **48** — feilsvar: 54, 42, 56, 40  
   Forklaring: 6 · 8 = 48 (4 · 6 = 24, og dobbelt av 24 er 48)  
   Hint: Tenk dobbelt av 4 · 6  
   _fakta-id: mul:6x8_
8. **10 · 6** = **60** — feilsvar: 70, 50, 66, 54  
   Forklaring: 10 · 6 = 60 (3 · 10 = 30, og dobbelt av 30 er 60)  
   Hint: Tenk dobbelt av 3 · 10  
   _fakta-id: mul:6x10_
9. **5 · 6** = **30** — feilsvar: 35, 25, 36, 24  
   Forklaring: 5 · 6 = 30 (3 · 5 = 15, og dobbelt av 15 er 30)  
   Hint: Tenk dobbelt av 3 · 5  
   _fakta-id: mul:5x6_
10. **9 · 6** = **54** — feilsvar: 63, 45, 60, 48  
   Forklaring: 9 · 6 = 54 (3 · 9 = 27, og dobbelt av 27 er 54)  
   Hint: Tenk dobbelt av 3 · 9  
   _fakta-id: mul:6x9_

## 9️⃣ 9-gangen

Kompetansemål: 3. Hele gangetabellen med strategier som dobling

Generator: `{"type":"mul","a":[9,9],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **5 · 9** = **45** — feilsvar: 50, 40, 54, 36  
   Forklaring: 5 · 9 = 45 (50 − 5 = 45)  
   Hint: Tenk 10 · 5 − 5  
   _fakta-id: mul:5x9_
2. **9 · 7** = **63** — feilsvar: 72, 54, 70, 56  
   Forklaring: 9 · 7 = 63 (45 + 18 = 63)  
   Hint: Tenk 5 · 9 + 2 · 9  
   _fakta-id: mul:7x9_
3. **9 · 7** = **63** — feilsvar: 72, 54, 70, 56  
   Forklaring: 9 · 7 = 63 (45 + 18 = 63)  
   Hint: Tenk 5 · 9 + 2 · 9  
   _fakta-id: mul:7x9_
4. **6 · 9** = **54** — feilsvar: 60, 48, 63, 45  
   Forklaring: 6 · 9 = 54 (3 · 9 = 27, og dobbelt av 27 er 54)  
   Hint: Tenk dobbelt av 3 · 9  
   _fakta-id: mul:6x9_
5. **2 · 9** = **18** — feilsvar: 20, 16, 27, 9  
   Forklaring: 2 · 9 = 18 (20 − 2 = 18)  
   Hint: Tenk 10 · 2 − 2  
   _fakta-id: mul:2x9_
6. **9 · 1** = **9** — feilsvar: 18, 0, 10, 8  
   Forklaring: 9 · 1 = 9 (10 − 1 = 9)  
   Hint: Tenk 10 · 1 − 1  
   _fakta-id: mul:1x9_
7. **7 · 9** = **63** — feilsvar: 70, 56, 72, 54  
   Forklaring: 7 · 9 = 63 (45 + 18 = 63)  
   Hint: Tenk 5 · 9 + 2 · 9  
   _fakta-id: mul:7x9_
8. **9 · 4** = **36** — feilsvar: 45, 27, 40, 32  
   Forklaring: 9 · 4 = 36 (2 · 9 = 18, og dobbelt av 18 er 36)  
   Hint: Tenk dobbelt av 2 · 9  
   _fakta-id: mul:4x9_
9. **9 · 1** = **9** — feilsvar: 18, 0, 10, 8  
   Forklaring: 9 · 1 = 9 (10 − 1 = 9)  
   Hint: Tenk 10 · 1 − 1  
   _fakta-id: mul:1x9_
10. **7 · 9** = **63** — feilsvar: 70, 56, 72, 54  
   Forklaring: 7 · 9 = 63 (45 + 18 = 63)  
   Hint: Tenk 5 · 9 + 2 · 9  
   _fakta-id: mul:7x9_

## 8️⃣ 8-gangen

Kompetansemål: 3. Hele gangetabellen med strategier som dobling

Generator: `{"type":"mul","a":[8,8],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **9 · 8** = **72** — feilsvar: 81, 63, 80, 64  
   Forklaring: 9 · 8 = 72 (4 · 9 = 36, og dobbelt av 36 er 72)  
   Hint: Tenk dobbelt av 4 · 9  
   _fakta-id: mul:8x9_
2. **2 · 8** = **16** — feilsvar: 18, 14, 24, 8  
   Forklaring: 2 · 8 = 16 (4 · 2 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 4 · 2  
   _fakta-id: mul:2x8_
3. **5 · 8** = **40** — feilsvar: 45, 35, 48, 32  
   Forklaring: 5 · 8 = 40 (4 · 5 = 20, og dobbelt av 20 er 40)  
   Hint: Tenk dobbelt av 4 · 5  
   _fakta-id: mul:5x8_
4. **8 · 7** = **56** — feilsvar: 64, 48, 63, 49  
   Forklaring: 8 · 7 = 56 (40 + 16 = 56)  
   Hint: Tenk 5 · 8 + 2 · 8  
   _fakta-id: mul:7x8_
5. **8 · 6** = **48** — feilsvar: 56, 40, 54, 42  
   Forklaring: 8 · 6 = 48 (4 · 6 = 24, og dobbelt av 24 er 48)  
   Hint: Tenk dobbelt av 4 · 6  
   _fakta-id: mul:6x8_
6. **8 · 1** = **8** — feilsvar: 16, 0, 9, 7  
   Forklaring: 8 · 1 = 8 (4 · 1 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 4 · 1  
   _fakta-id: mul:1x8_
7. **4 · 8** = **32** — feilsvar: 36, 28, 40, 24  
   Forklaring: 4 · 8 = 32 (4 · 4 = 16, og dobbelt av 16 er 32)  
   Hint: Tenk dobbelt av 4 · 4  
   _fakta-id: mul:4x8_
8. **9 · 8** = **72** — feilsvar: 81, 63, 80, 64  
   Forklaring: 9 · 8 = 72 (4 · 9 = 36, og dobbelt av 36 er 72)  
   Hint: Tenk dobbelt av 4 · 9  
   _fakta-id: mul:8x9_
9. **8 · 7** = **56** — feilsvar: 64, 48, 63, 49  
   Forklaring: 8 · 7 = 56 (40 + 16 = 56)  
   Hint: Tenk 5 · 8 + 2 · 8  
   _fakta-id: mul:7x8_
10. **8 · 6** = **48** — feilsvar: 56, 40, 54, 42  
   Forklaring: 8 · 6 = 48 (4 · 6 = 24, og dobbelt av 24 er 48)  
   Hint: Tenk dobbelt av 4 · 6  
   _fakta-id: mul:6x8_

## 7️⃣ 7-gangen

Kompetansemål: 3. Hele gangetabellen med strategier som dobling

Generator: `{"type":"mul","a":[7,7],"b":[1,10]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **7 · 10** = **70** — feilsvar: 77, 63, 80, 60  
   Forklaring: 7 · 10 = 70 (50 + 20 = 70)  
   Hint: Tenk 5 · 10 + 2 · 10  
   _fakta-id: mul:7x10_
2. **10 · 7** = **70** — feilsvar: 80, 60, 77, 63  
   Forklaring: 10 · 7 = 70 (50 + 20 = 70)  
   Hint: Tenk 5 · 10 + 2 · 10  
   _fakta-id: mul:7x10_
3. **7 · 1** = **7** — feilsvar: 14, 0, 8, 6  
   Forklaring: 7 · 1 = 7 (5 + 2 = 7)  
   Hint: Tenk 5 · 1 + 2 · 1  
   _fakta-id: mul:1x7_
4. **7 · 8** = **56** — feilsvar: 63, 49, 64, 48  
   Forklaring: 7 · 8 = 56 (40 + 16 = 56)  
   Hint: Tenk 5 · 8 + 2 · 8  
   _fakta-id: mul:7x8_
5. **8 · 7** = **56** — feilsvar: 64, 48, 63, 49  
   Forklaring: 8 · 7 = 56 (40 + 16 = 56)  
   Hint: Tenk 5 · 8 + 2 · 8  
   _fakta-id: mul:7x8_
6. **7 · 8** = **56** — feilsvar: 63, 49, 64, 48  
   Forklaring: 7 · 8 = 56 (40 + 16 = 56)  
   Hint: Tenk 5 · 8 + 2 · 8  
   _fakta-id: mul:7x8_
7. **7 · 1** = **7** — feilsvar: 14, 0, 8, 6  
   Forklaring: 7 · 1 = 7 (5 + 2 = 7)  
   Hint: Tenk 5 · 1 + 2 · 1  
   _fakta-id: mul:1x7_
8. **4 · 7** = **28** — feilsvar: 32, 24, 35, 21  
   Forklaring: 4 · 7 = 28 (20 + 8 = 28)  
   Hint: Tenk 5 · 4 + 2 · 4  
   _fakta-id: mul:4x7_
9. **1 · 7** = **7** — feilsvar: 8, 6, 14, 0  
   Forklaring: 1 · 7 = 7 (5 + 2 = 7)  
   Hint: Tenk 5 · 1 + 2 · 1  
   _fakta-id: mul:1x7_
10. **7 · 7** = **49** — feilsvar: 56, 42, 48, 14  
   Forklaring: 7 · 7 = 49 (35 + 14 = 49)  
   Hint: Tenk 5 · 7 + 2 · 7  
   _fakta-id: mul:7x7_

## 🎲 Hele gangetabellen (blandestasjon)

Blander: Repetisjon: 2, 3, 4, 5 og 10, 6-gangen, 9-gangen, 8-gangen, 7-gangen

54 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **10 · 8** = **80** — feilsvar: 90, 70, 88, 72  
   Forklaring: 10 · 8 = 80 (4 · 10 = 40, og dobbelt av 40 er 80)  
   Hint: Tenk dobbelt av 4 · 10  
   _fakta-id: mul:8x10_
2. **4 · 6** = **24** — feilsvar: 28, 20, 30, 18  
   Forklaring: 4 · 6 = 24 (3 · 4 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 3 · 4  
   _fakta-id: mul:4x6_
3. **5 · 8** = **40** — feilsvar: 45, 35, 48, 32  
   Forklaring: 5 · 8 = 40 (4 · 5 = 20, og dobbelt av 20 er 40)  
   Hint: Tenk dobbelt av 4 · 5  
   _fakta-id: mul:5x8_
4. **3 · 8** = **24** — feilsvar: 27, 21, 32, 16  
   Forklaring: 3 · 8 = 24 (4 · 3 = 12, og dobbelt av 12 er 24)  
   Hint: Tenk dobbelt av 4 · 3  
   _fakta-id: mul:3x8_
5. **9 · 2** = **18** — feilsvar: 27, 9, 20, 16  
   Forklaring: 9 · 2 = 18 (20 − 2 = 18)  
   Hint: Tenk 10 · 2 − 2  
   _fakta-id: mul:2x9_
6. **5 · 6** = **30** — feilsvar: 35, 25, 36, 24  
   Forklaring: 5 · 6 = 30 (3 · 5 = 15, og dobbelt av 15 er 30)  
   Hint: Tenk dobbelt av 3 · 5  
   _fakta-id: mul:5x6_
7. **9 · 2** = **18** — feilsvar: 27, 9, 20, 16  
   Forklaring: 9 · 2 = 18 (20 − 2 = 18)  
   Hint: Tenk 10 · 2 − 2  
   _fakta-id: mul:2x9_
8. **5 · 5** = **25** — feilsvar: 30, 20, 24, 10  
   Forklaring: 5 · 5 = 25 (10 · 5 = 50, og halvparten er 25)  
   Hint: Tenk halvparten av 10 · 5  
   _fakta-id: mul:5x5_
9. **5 · 7** = **35** — feilsvar: 40, 30, 42, 28  
   Forklaring: 5 · 7 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_
10. **10 · 5** = **50** — feilsvar: 60, 40, 55, 45  
   Forklaring: 10 · 5 = 50 (10 · 10 = 100, og halvparten er 50)  
   Hint: Tenk halvparten av 10 · 10  
   _fakta-id: mul:5x10_

# Grein: ➗ Dele

## 🍕 Dele på 2, 3, 4, 5 og 10

Kompetansemål: 4. Divisjon som det omvendte av multiplikasjon

Generator: `{"type":"div","divisors":[2,3,4,5,10],"quotient":[1,10]}`

50 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2 : 2** = **1** — feilsvar: 2, 0, 3  
   Forklaring: 2 : 2 = 1, fordi 2 · 1 = 2  
   Hint: Hvilket tall ganger 2 blir 2?  
   _fakta-id: div:2:2_
2. **50 : 5** = **10** — feilsvar: 11, 9, 5, 12  
   Forklaring: 50 : 5 = 10, fordi 5 · 10 = 50  
   Hint: Hvilket tall ganger 5 blir 50?  
   _fakta-id: div:50:5_
3. **40 : 5** = **8** — feilsvar: 9, 7, 5, 10  
   Forklaring: 40 : 5 = 8, fordi 5 · 8 = 40  
   Hint: Hvilket tall ganger 5 blir 40?  
   _fakta-id: div:40:5_
4. **24 : 3** = **8** — feilsvar: 9, 7, 3, 10  
   Forklaring: 24 : 3 = 8, fordi 3 · 8 = 24  
   Hint: Hvilket tall ganger 3 blir 24?  
   _fakta-id: div:24:3_
5. **6 : 3** = **2** — feilsvar: 3, 1, 4, 0  
   Forklaring: 6 : 3 = 2, fordi 3 · 2 = 6  
   Hint: Hvilket tall ganger 3 blir 6?  
   _fakta-id: div:6:3_
6. **10 : 10** = **1** — feilsvar: 2, 0, 10, 3  
   Forklaring: 10 : 10 = 1, fordi 10 · 1 = 10  
   Hint: Hvilket tall ganger 10 blir 10?  
   _fakta-id: div:10:10_
7. **8 : 2** = **4** — feilsvar: 5, 3, 2, 6  
   Forklaring: 8 : 2 = 4, fordi 2 · 4 = 8  
   Hint: Hvilket tall ganger 2 blir 8?  
   _fakta-id: div:8:2_
8. **8 : 2** = **4** — feilsvar: 5, 3, 2, 6  
   Forklaring: 8 : 2 = 4, fordi 2 · 4 = 8  
   Hint: Hvilket tall ganger 2 blir 8?  
   _fakta-id: div:8:2_
9. **20 : 4** = **5** — feilsvar: 6, 4, 7, 3  
   Forklaring: 20 : 4 = 5, fordi 4 · 5 = 20  
   Hint: Hvilket tall ganger 4 blir 20?  
   _fakta-id: div:20:4_
10. **25 : 5** = **5** — feilsvar: 6, 4, 7, 3  
   Forklaring: 25 : 5 = 5, fordi 5 · 5 = 25  
   Hint: Hvilket tall ganger 5 blir 25?  
   _fakta-id: div:25:5_

## 🍰 Dele på 6, 7, 8 og 9

Kompetansemål: 4. Divisjon som det omvendte av multiplikasjon

Generator: `{"type":"div","divisors":[6,7,8,9],"quotient":[1,10]}`

40 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **7 : 7** = **1** — feilsvar: 2, 0, 7, 3  
   Forklaring: 7 : 7 = 1, fordi 7 · 1 = 7  
   Hint: Hvilket tall ganger 7 blir 7?  
   _fakta-id: div:7:7_
2. **72 : 9** = **8** — feilsvar: 9, 7, 10, 6  
   Forklaring: 72 : 9 = 8, fordi 9 · 8 = 72  
   Hint: Hvilket tall ganger 9 blir 72?  
   _fakta-id: div:72:9_
3. **24 : 8** = **3** — feilsvar: 4, 2, 8, 5  
   Forklaring: 24 : 8 = 3, fordi 8 · 3 = 24  
   Hint: Hvilket tall ganger 8 blir 24?  
   _fakta-id: div:24:8_
4. **36 : 6** = **6** — feilsvar: 7, 5, 8, 4  
   Forklaring: 36 : 6 = 6, fordi 6 · 6 = 36  
   Hint: Hvilket tall ganger 6 blir 36?  
   _fakta-id: div:36:6_
5. **64 : 8** = **8** — feilsvar: 9, 7, 10, 6  
   Forklaring: 64 : 8 = 8, fordi 8 · 8 = 64  
   Hint: Hvilket tall ganger 8 blir 64?  
   _fakta-id: div:64:8_
6. **36 : 6** = **6** — feilsvar: 7, 5, 8, 4  
   Forklaring: 36 : 6 = 6, fordi 6 · 6 = 36  
   Hint: Hvilket tall ganger 6 blir 36?  
   _fakta-id: div:36:6_
7. **24 : 8** = **3** — feilsvar: 4, 2, 8, 5  
   Forklaring: 24 : 8 = 3, fordi 8 · 3 = 24  
   Hint: Hvilket tall ganger 8 blir 24?  
   _fakta-id: div:24:8_
8. **16 : 8** = **2** — feilsvar: 3, 1, 8, 4  
   Forklaring: 16 : 8 = 2, fordi 8 · 2 = 16  
   Hint: Hvilket tall ganger 8 blir 16?  
   _fakta-id: div:16:8_
9. **7 : 7** = **1** — feilsvar: 2, 0, 7, 3  
   Forklaring: 7 : 7 = 1, fordi 7 · 1 = 7  
   Hint: Hvilket tall ganger 7 blir 7?  
   _fakta-id: div:7:7_
10. **80 : 8** = **10** — feilsvar: 11, 9, 8, 12  
   Forklaring: 80 : 8 = 10, fordi 8 · 10 = 80  
   Hint: Hvilket tall ganger 8 blir 80?  
   _fakta-id: div:80:8_

# Grein: 📖 Gange mer og tekst

## 🔟 Gange med tiere

Kompetansemål: 5. Gange med tiere og gange et tosifret tall med et ensifret tall

Generator: `{"type":"multens","a":[2,9],"t":[2,9]}`

64 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **4 · 30** = **120** — feilsvar: 12, 1200, 34, 160  
   Forklaring: 4 · 3 = 12, og med 1 null bak blir det 120  
   Hint: Regn 4 · 3 først, og legg til nullene etterpå  
   _fakta-id: mult:4x30_
2. **40 · 6** = **240** — feilsvar: 24, 2400, 46, 300  
   Forklaring: 6 · 4 = 24, og med 1 null bak blir det 240  
   Hint: Regn 6 · 4 først, og legg til nullene etterpå  
   _fakta-id: mult:6x40_
3. **7 · 90** = **630** — feilsvar: 63, 6300, 97, 700  
   Forklaring: 7 · 9 = 63, og med 1 null bak blir det 630  
   Hint: Regn 7 · 9 først, og legg til nullene etterpå  
   _fakta-id: mult:7x90_
4. **9 · 80** = **720** — feilsvar: 72, 7200, 89, 810  
   Forklaring: 9 · 8 = 72, og med 1 null bak blir det 720  
   Hint: Regn 9 · 8 først, og legg til nullene etterpå  
   _fakta-id: mult:9x80_
5. **80 · 3** = **240** — feilsvar: 24, 2400, 83, 270  
   Forklaring: 3 · 8 = 24, og med 1 null bak blir det 240  
   Hint: Regn 3 · 8 først, og legg til nullene etterpå  
   _fakta-id: mult:3x80_
6. **9 · 30** = **270** — feilsvar: 27, 2700, 39, 360  
   Forklaring: 9 · 3 = 27, og med 1 null bak blir det 270  
   Hint: Regn 9 · 3 først, og legg til nullene etterpå  
   _fakta-id: mult:9x30_
7. **90 · 6** = **540** — feilsvar: 54, 5400, 96, 600  
   Forklaring: 6 · 9 = 54, og med 1 null bak blir det 540  
   Hint: Regn 6 · 9 først, og legg til nullene etterpå  
   _fakta-id: mult:6x90_
8. **20 · 3** = **60** — feilsvar: 6, 600, 23, 90  
   Forklaring: 3 · 2 = 6, og med 1 null bak blir det 60  
   Hint: Regn 3 · 2 først, og legg til nullene etterpå  
   _fakta-id: mult:3x20_
9. **8 · 50** = **400** — feilsvar: 40, 4000, 58, 480  
   Forklaring: 8 · 5 = 40, og med 1 null bak blir det 400  
   Hint: Regn 8 · 5 først, og legg til nullene etterpå  
   _fakta-id: mult:8x50_
10. **8 · 80** = **640** — feilsvar: 64, 6400, 88, 720  
   Forklaring: 8 · 8 = 64, og med 1 null bak blir det 640  
   Hint: Regn 8 · 8 først, og legg til nullene etterpå  
   _fakta-id: mult:8x80_

## 🧮 To-sifret · ett-sifret

Kompetansemål: 5. Gange med tiere og gange et tosifret tall med et ensifret tall

Generator: `{"type":"mulbig","a":[11,99],"b":[2,9],"bands":3}`

5 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **38 · 9** = **342** — feilsvar: 72, 99, 352, 332  
   Forklaring: 38 · 9 = 342 (30 · 9 = 270, 8 · 9 = 72, til sammen 342)  
   Hint: Del opp 38: 30 + 8  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
2. **31 · 3** = **93** — feilsvar: 12, 103, 83  
   Forklaring: 31 · 3 = 93 (30 · 3 = 90, 1 · 3 = 3, til sammen 93)  
   Hint: Del opp 31: 30 + 1  
   _fakta-id: mulbig:11-99x2-9:no:11-39_
3. **38 · 6** = **228** — feilsvar: 88, 66, 238, 218  
   Forklaring: 38 · 6 = 228 (30 · 6 = 180, 8 · 6 = 48, til sammen 228)  
   Hint: Del opp 38: 30 + 8  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
4. **41 · 2** = **82** — feilsvar: 10, 92, 72  
   Forklaring: 41 · 2 = 82 (40 · 2 = 80, 1 · 2 = 2, til sammen 82)  
   Hint: Del opp 41: 40 + 1  
   _fakta-id: mulbig:11-99x2-9:no:40-69_
5. **36 · 2** = **72** — feilsvar: 62, 18, 82  
   Forklaring: 36 · 2 = 72 (30 · 2 = 60, 6 · 2 = 12, til sammen 72)  
   Hint: Del opp 36: 30 + 6  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
6. **28 · 6** = **168** — feilsvar: 28, 60, 178, 158  
   Forklaring: 28 · 6 = 168 (20 · 6 = 120, 8 · 6 = 48, til sammen 168)  
   Hint: Del opp 28: 20 + 8  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
7. **31 · 2** = **62** — feilsvar: 8, 72, 52  
   Forklaring: 31 · 2 = 62 (30 · 2 = 60, 1 · 2 = 2, til sammen 62)  
   Hint: Del opp 31: 30 + 1  
   _fakta-id: mulbig:11-99x2-9:no:11-39_
8. **84 · 8** = **672** — feilsvar: 42, 96, 682, 662  
   Forklaring: 84 · 8 = 672 (80 · 8 = 640, 4 · 8 = 32, til sammen 672)  
   Hint: Del opp 84: 80 + 4  
   _fakta-id: mulbig:11-99x2-9:yes:70-99_
9. **12 · 5** = **60** — feilsvar: 50, 15, 70  
   Forklaring: 12 · 5 = 60 (10 · 5 = 50, 2 · 5 = 10, til sammen 60)  
   Hint: Del opp 12: 10 + 2  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
10. **13 · 2** = **26** — feilsvar: 8, 36, 16  
   Forklaring: 13 · 2 = 26 (10 · 2 = 20, 3 · 2 = 6, til sammen 26)  
   Hint: Del opp 13: 10 + 3  
   _fakta-id: mulbig:11-99x2-9:no:11-39_

## 📝 Tekstoppgaver

Kompetansemål: 6. Løse tekstoppgaver med flere regnearter

Generator: `{"type":"story","ops":["join","take","groups","share","buy2","change","muladd","packs"],"sizes":["m"]}`

8 fakta. Stasjonens oppgavetekst: «Les og regn ut»

1. **En pakke har 9 fotballkort. Nora kjøper 3 pakker og får 3 fotballkort i tillegg. Hvor mange har hun nå?** = **30** _(Les og regn ut)_ — feilsvar: 27, 54, 15, 24  
   Forklaring: 3 · 9 = 27, og 27 + 3 = 30  
   Hint: Først gange, så pluss  
   _fakta-id: story:muladd:m_
2. **27 fotballkort pakkes i kasser med 9 i hver. Hvor mange kasser trengs?** = **3** _(Les og regn ut)_ — feilsvar: 9, 18, 4, 2  
   Forklaring: 27 : 9 = 3  
   Hint: Hvor mange ganger går tallet opp? Del  
   _fakta-id: story:packs:m_
3. **Det er 4 esker med 5 bøker i hver. Hvor mange bøker er det til sammen?** = **20** _(Les og regn ut)_ — feilsvar: 9, 25, 15, 30  
   Forklaring: 4 · 5 = 20  
   Hint: Like store grupper – gang  
   _fakta-id: story:groups:m_
4. **En pakke har 7 ballonger. Ida kjøper 4 pakker og får 9 ballonger i tillegg. Hvor mange har hun nå?** = **37** _(Les og regn ut)_ — feilsvar: 28, 91, 20, 19  
   Forklaring: 4 · 7 = 28, og 28 + 9 = 37  
   Hint: Først gange, så pluss  
   _fakta-id: story:muladd:m_
5. **Ballen koster 108 kr. Emil betaler med 200 kr. Hvor mye får han tilbake?** = **92** _(Les og regn ut)_ — feilsvar: 308, 102, 82, 108  
   Forklaring: 200 − 108 = 92 kr  
   Hint: Hvor mye er det igjen av pengene?  
   _fakta-id: story:change:m_
6. **Det er 7 poser med 3 bøker i hver. Hvor mange bøker er det til sammen?** = **21** _(Les og regn ut)_ — feilsvar: 10, 24, 18, 31  
   Forklaring: 7 · 3 = 21  
   Hint: Like store grupper – gang  
   _fakta-id: story:groups:m_
7. **En pakke har 8 fotballkort. Sara kjøper 7 pakker og får 2 fotballkort i tillegg. Hvor mange har hun nå?** = **58** _(Les og regn ut)_ — feilsvar: 56, 72, 17, 54  
   Forklaring: 7 · 8 = 56, og 56 + 2 = 58  
   Hint: Først gange, så pluss  
   _fakta-id: story:muladd:m_
8. **En pakke har 4 ballonger. Theo kjøper 9 pakker og får 6 ballonger i tillegg. Hvor mange har han nå?** = **42** _(Les og regn ut)_ — feilsvar: 36, 60, 19, 30  
   Forklaring: 9 · 4 = 36, og 36 + 6 = 42  
   Hint: Først gange, så pluss  
   _fakta-id: story:muladd:m_
9. **Ballen koster 41 kr. Magnus betaler med 100 kr. Hvor mye får han tilbake?** = **59** _(Les og regn ut)_ — feilsvar: 141, 69, 49, 41  
   Forklaring: 100 − 41 = 59 kr  
   Hint: Hvor mye er det igjen av pengene?  
   _fakta-id: story:change:m_
10. **Ella har 40 fotballkort. Hun får 21 til. Hvor mange har hun nå?** = **61** _(Les og regn ut)_ — feilsvar: 19, 71, 51, 62  
   Forklaring: 40 + 21 = 61  
   Hint: Får flere – legg sammen  
   _fakta-id: story:join:m_

## 🧌 Grottetrollet (portvokter: blander alt)

299 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **9 · 30** = **270** — feilsvar: 27, 2700, 39, 360  
   Forklaring: 9 · 3 = 27, og med 1 null bak blir det 270  
   Hint: Regn 9 · 3 først, og legg til nullene etterpå  
   _fakta-id: mult:9x30_
2. **5 · 60** = **300** — feilsvar: 30, 3000, 65, 350  
   Forklaring: 5 · 6 = 30, og med 1 null bak blir det 300  
   Hint: Regn 5 · 6 først, og legg til nullene etterpå  
   _fakta-id: mult:5x60_
3. **2 · 2** = **4** — feilsvar: 6, 2, 3  
   Forklaring: 2 · 2 = 4 (2 + 2 = 4)  
   Hint: Tenk dobbelt av 2  
   _fakta-id: mul:2x2_
4. **5 : 5** = **1** — feilsvar: 2, 0, 5, 3  
   Forklaring: 5 : 5 = 1, fordi 5 · 1 = 5  
   Hint: Hvilket tall ganger 5 blir 5?  
   _fakta-id: div:5:5_
5. **6 : 2** = **3** — feilsvar: 4, 2, 5, 1  
   Forklaring: 6 : 2 = 3, fordi 2 · 3 = 6  
   Hint: Hvilket tall ganger 2 blir 6?  
   _fakta-id: div:6:2_
6. **35 : 5** = **7** — feilsvar: 8, 6, 5, 9  
   Forklaring: 35 : 5 = 7, fordi 5 · 7 = 35  
   Hint: Hvilket tall ganger 5 blir 35?  
   _fakta-id: div:35:5_
7. **Nora har 37 ballonger. Hun gir bort 31. Hvor mange har hun igjen?** = **6** _(Les og regn ut)_ — feilsvar: 68, 16, 7  
   Forklaring: 37 − 31 = 6  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:m_
8. **Verdien av 8 i 7185** = **80** _(Hva er verdien?)_ — feilsvar: 8, 800  
   Forklaring: 8 står på tierplassen, så verdien er 80  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:4d_
9. **4 · 60** = **240** — feilsvar: 24, 2400, 64, 280  
   Forklaring: 4 · 6 = 24, og med 1 null bak blir det 240  
   Hint: Regn 4 · 6 først, og legg til nullene etterpå  
   _fakta-id: mult:4x60_
10. **24 : 3** = **8** — feilsvar: 9, 7, 3, 10  
   Forklaring: 24 : 3 = 8, fordi 3 · 8 = 24  
   Hint: Hvilket tall ganger 3 blir 24?  
   _fakta-id: div:24:3_

