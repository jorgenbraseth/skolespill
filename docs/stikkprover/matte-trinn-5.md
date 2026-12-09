# Stikkprøver: Vulkanriket (matte-5, 5. trinn)

Generert automatisk med `node tools/stikkprover.mjs`. Kjør på nytt for nye tilfeldige oppgaver.

Mål for dette trinnet:
1. Store tall: plassverdi, sammenligning og avrunding til 100 000 og mer
2. Overslag og regning med store tall (pluss og minus)
3. Gange og dele: gangetabellen, med 10, 100 og 1000, flersifrede tall og rest
4. Brøk som del av en mengde, like store brøker, sammenligne og regne med brøk
5. Desimaltall: plassverdi, sammenligning, pluss og minus
6. Regnerekkefølge, enkle likninger og tekstoppgaver

# Grein: 🔢 Store tall

## 🔟 Store tall: siffer og verdi

Kompetansemål: 1. Store tall: plassverdi, sammenligning og avrunding til 100 000 og mer

Generator: `{"type":"place","digits":[5,6],"modes":["digit","value","count"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **Verdien av 5 i 256 183** = **50000** _(Hva er verdien?)_ — feilsvar: 5, 500 000, 5000  
   Forklaring: 5 står på titusenplassen, så verdien er 50 000  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:6d_
2. **Verdien av 3 i 53 412** = **3000** _(Hva er verdien?)_ — feilsvar: 3, 30 000, 300  
   Forklaring: 3 står på tusenplassen, så verdien er 3000  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:5d_
3. **757 328** = **757** _(Hvor mange hele tusener er det i tallet?)_ — feilsvar: 7, 75, 7573, 328  
   Forklaring: 757 328 : 1000 = 757 (rest 328)  
   Hint: Se bort fra sifrene til høyre for tusenplassen  
   _fakta-id: place:count:6d_
4. **Verdien av 3 i 260 348** = **300** _(Hva er verdien?)_ — feilsvar: 3, 3000, 30  
   Forklaring: 3 står på hundreplassen, så verdien er 300  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:6d_
5. **Verdien av 8 i 87 951** = **80000** _(Hva er verdien?)_ — feilsvar: 8, 800 000, 8000  
   Forklaring: 8 står på titusenplassen, så verdien er 80 000  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:5d_
6. **57 843** = **5** _(Hvor mange hele titusener er det i tallet?)_ — feilsvar: 0, 57, 7843  
   Forklaring: 57 843 : 10 000 = 5 (rest 7843)  
   Hint: Se bort fra sifrene til høyre for titusenplassen  
   _fakta-id: place:count:5d_
7. **Verdien av 5 i 35 401** = **5000** _(Hva er verdien?)_ — feilsvar: 5, 50 000, 500  
   Forklaring: 5 står på tusenplassen, så verdien er 5000  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:5d_
8. **570 457** = **5704** _(Hvor mange hele hundrere er det i tallet?)_ — feilsvar: 4, 570, 57 045, 57  
   Forklaring: 570 457 : 100 = 5704 (rest 57)  
   Hint: Se bort fra sifrene til høyre for hundreplassen  
   _fakta-id: place:count:6d_
9. **Verdien av 1 i 16 387** = **10000** _(Hva er verdien?)_ — feilsvar: 1, 100 000, 1000  
   Forklaring: 1 står på titusenplassen, så verdien er 10 000  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:5d_
10. **36 379** = **7** _(Hvilket siffer står på tierplassen?)_ — feilsvar: 3, 9, 6  
   Forklaring: I 36 379 står 7 på tierplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:5d_

## ⚖️ Størst eller minst?

Kompetansemål: 1. Store tall: plassverdi, sammenligning og avrunding til 100 000 og mer

Generator: `{"type":"compare","kind":"int","digits":[4,5,6]}`

15 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **112 874 ? 112 870** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 112 874 > 112 870  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:6d:late_
2. **1835 ? 1836** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1835 < 1836  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:late_
3. **9588 ? 237** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 9588 > 237  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:4d:len_
4. **56 643 ? 912 778** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 56 643 < 912 778  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:6d:len_
5. **963 527 ? 90 411** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 963 527 > 90 411  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:6d:len_
6. **6726 ? 6729** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 6726 < 6729  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:late_
7. **351 496 ? 682 444** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 351 496 < 682 444  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:6d:head_
8. **4805 ? 9547** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 4805 < 9547  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:head_
9. **90 267 ? 90 627** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 90 267 < 90 627  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:5d:swap_
10. **971 714 ? 656 896** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 971 714 > 656 896  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:6d:head_

## 🎯 Rund av

Kompetansemål: 1. Store tall: plassverdi, sammenligning og avrunding til 100 000 og mer

Generator: `{"type":"round","to":[10,100,1000],"range":[100,99999]}`

12 fakta. Stasjonens oppgavetekst: «Avrunding»

1. **Rund av 5897 til nærmeste tier** = **5900** _(Avrunding)_ — feilsvar: 5890, 5897  
   Forklaring: 5897 ligger nærmest 5900  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:carry_
2. **Rund av 1017 til nærmeste tier** = **1020** _(Avrunding)_ — feilsvar: 1010, 1017  
   Forklaring: 1017 ligger nærmest 1020  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:up_
3. **Rund av 61 459 til nærmeste tusen** = **61 000** _(Avrunding)_ — feilsvar: 62 000, 61 500, 60 000, 61 450  
   Forklaring: 61 459 ligger nærmest 61 000  
   Hint: Se på sifferet til høyre for tusenplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1000:down_
4. **Rund av 5850 til nærmeste hundre** = **5900** _(Avrunding)_ — feilsvar: 5800, 5850, 6000  
   Forklaring: 5850 ligger midt mellom 5900: 5 eller mer runder opp  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:half_
5. **Rund av 69 500 til nærmeste tusen** = **70 000** _(Avrunding)_ — feilsvar: 69 000, 69 500  
   Forklaring: 69 500 ligger midt mellom 70 000: 5 eller mer runder opp  
   Hint: Se på sifferet til høyre for tusenplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1000:half_
6. **Rund av 2178 til nærmeste tier** = **2180** _(Avrunding)_ — feilsvar: 2170, 2178  
   Forklaring: 2178 ligger nærmest 2180  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:up_
7. **Rund av 3970 til nærmeste hundre** = **4000** _(Avrunding)_ — feilsvar: 3900, 3970  
   Forklaring: 3970 ligger nærmest 4000  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:carry_
8. **Rund av 68 500 til nærmeste tusen** = **69 000** _(Avrunding)_ — feilsvar: 68 000, 68 500, 70 000  
   Forklaring: 68 500 ligger midt mellom 69 000: 5 eller mer runder opp  
   Hint: Se på sifferet til høyre for tusenplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1000:half_
9. **Rund av 66 356 til nærmeste tusen** = **66 000** _(Avrunding)_ — feilsvar: 67 000, 66 400, 70 000, 66 350  
   Forklaring: 66 356 ligger nærmest 66 000  
   Hint: Se på sifferet til høyre for tusenplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1000:down_
10. **Rund av 2865 til nærmeste tier** = **2870** _(Avrunding)_ — feilsvar: 2860, 2865  
   Forklaring: 2865 ligger midt mellom 2870: 5 eller mer runder opp  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:half_

## 🔭 Overslag

Kompetansemål: 2. Overslag og regning med store tall (pluss og minus)

Generator: `{"type":"estimate","kinds":["add2","sub2","add3","sub3"]}`

4 fakta. Stasjonens oppgavetekst: «Hvilket overslag passer best?»

1. **482 − 251 ≈ ?** = **200** _(Hvilket overslag passer best?)_ — valg: 20 200 400 700  
   Forklaring: 482 ≈ 500 og 251 ≈ 300, så 500 − 300 = 200  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_
2. **69 − 56 ≈ ?** = **10** _(Hvilket overslag passer best?)_ — valg: 10 30 40 60  
   Forklaring: 69 ≈ 70 og 56 ≈ 60, så 70 − 60 = 10  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:sub2_
3. **440 − 201 ≈ ?** = **200** _(Hvilket overslag passer best?)_ — valg: 20 200 400 2000  
   Forklaring: 440 ≈ 400 og 201 ≈ 200, så 400 − 200 = 200  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_
4. **51 + 64 ≈ ?** = **110** _(Hvilket overslag passer best?)_ — valg: 110 220 610 1100  
   Forklaring: 51 ≈ 50 og 64 ≈ 60, så 50 + 60 = 110  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:add2_
5. **39 + 36 ≈ ?** = **80** _(Hvilket overslag passer best?)_ — valg: 8 50 80 110  
   Forklaring: 39 ≈ 40 og 36 ≈ 40, så 40 + 40 = 80  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:add2_
6. **66 + 18 ≈ ?** = **90** _(Hvilket overslag passer best?)_ — valg: 9 40 90 120  
   Forklaring: 66 ≈ 70 og 18 ≈ 20, så 70 + 20 = 90  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:add2_
7. **82 + 83 ≈ ?** = **160** _(Hvilket overslag passer best?)_ — valg: 16 160 360 1600  
   Forklaring: 82 ≈ 80 og 83 ≈ 80, så 80 + 80 = 160  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:add2_
8. **249 + 711 ≈ ?** = **900** _(Hvilket overslag passer best?)_ — valg: 600 700 900 1400  
   Forklaring: 249 ≈ 200 og 711 ≈ 700, så 200 + 700 = 900  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:add3_
9. **589 − 494 ≈ ?** = **100** _(Hvilket overslag passer best?)_ — valg: 100 200 300 600  
   Forklaring: 589 ≈ 600 og 494 ≈ 500, så 600 − 500 = 100  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_
10. **873 + 270 ≈ ?** = **1200** _(Hvilket overslag passer best?)_ — valg: 120 1200 3200 12 000  
   Forklaring: 873 ≈ 900 og 270 ≈ 300, så 900 + 300 = 1200  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:add3_

## 🎲 Blandet: tall (blandestasjon)

Blander: Store tall: siffer og verdi, Størst eller minst?, Rund av, Overslag

37 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **Rund av 4053 til nærmeste hundre** = **4100** _(Avrunding)_ — feilsvar: 4000, 4050  
   Forklaring: 4053 ligger nærmest 4100  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:up_
2. **Rund av 7691 til nærmeste tier** = **7690** _(Avrunding)_ — feilsvar: 7700, 7691  
   Forklaring: 7691 ligger nærmest 7690  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:down_
3. **743 515 ? 743 155** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 743 515 > 743 155  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:6d:swap_
4. **3927 ? 9794** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3927 < 9794  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:head_
5. **Rund av 7791 til nærmeste tier** = **7790** _(Avrunding)_ — feilsvar: 7800, 7791  
   Forklaring: 7791 ligger nærmest 7790  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:down_
6. **51 866 ? 936 022** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 51 866 < 936 022  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:6d:len_
7. **Rund av 89 515 til nærmeste tusen** = **90 000** _(Avrunding)_ — feilsvar: 89 000, 89 500, 89 510  
   Forklaring: 89 515 ligger nærmest 90 000  
   Hint: Se på sifferet til høyre for tusenplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1000:carry_
8. **37 − 28 ≈ ?** = **10** _(Hvilket overslag passer best?)_ — valg: 10 40 60 100  
   Forklaring: 37 ≈ 40 og 28 ≈ 30, så 40 − 30 = 10  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:sub2_
9. **84 129 ? 917 054** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 84 129 < 917 054  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:6d:len_
10. **240 165** = **2401** _(Hvor mange hele hundrere er det i tallet?)_ — feilsvar: 1, 240, 24 016, 65  
   Forklaring: 240 165 : 100 = 2401 (rest 65)  
   Hint: Se bort fra sifrene til høyre for hundreplassen  
   _fakta-id: place:count:6d_

# Grein: ➕ Pluss og minus

## 🌋 Pluss med store tall

Kompetansemål: 2. Overslag og regning med store tall (pluss og minus)

Generator: `{"type":"add","a":[1001,8999],"b":[101,8999],"cross":["no","ones","tens"],"maxSum":9999}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2717 + 2135** = **4852** — feilsvar: 4842, 4862, 4853, 4851  
   Forklaring: 2717 + 2000 = 4717, 4717 + 100 = 4817, 4817 + 30 = 4847, 4847 + 5 = 4852  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:ones:1001-4999_
2. **1160 + 7826** = **8986** — feilsvar: 8987, 8985, 8996, 8976  
   Forklaring: 1160 + 7000 = 8160, 8160 + 800 = 8960, 8960 + 20 = 8980, 8980 + 6 = 8986  
   Hint: Legg til tierne først  
   _fakta-id: add:1001-8999+101-8999:no:1001-4999_
3. **3378 + 2221** = **5599** — feilsvar: 5600, 5598, 5609, 5589  
   Forklaring: 3378 + 2000 = 5378, 5378 + 200 = 5578, 5578 + 20 = 5598, 5598 + 1 = 5599  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:no:1001-4999_
4. **6962 + 2108** = **9070** — feilsvar: 8060, 9060, 9080, 9071  
   Forklaring: 6962 + 2000 = 8962, 8962 + 100 = 9062, 9062 + 8 = 9070  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:tens:5000-8999_
5. **1506 + 3285** = **4791** — feilsvar: 4781, 4801, 4792, 4790  
   Forklaring: 1506 + 3000 = 4506, 4506 + 200 = 4706, 4706 + 80 = 4786, 4786 + 5 = 4791  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:ones:1001-4999_
6. **3355 + 1840** = **5195** — feilsvar: 4195, 5185, 5205, 5196  
   Forklaring: 3355 + 1000 = 4355, 4355 + 800 = 5155, 5155 + 40 = 5195  
   Hint: Legg til tierne først  
   _fakta-id: add:1001-8999+101-8999:tens:1001-4999_
7. **1995 + 3104** = **5099** — feilsvar: 4099, 5089, 5109, 5100  
   Forklaring: 1995 + 3000 = 4995, 4995 + 100 = 5095, 5095 + 4 = 5099  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:tens:1001-4999_
8. **6593 + 2934** = **9527** — feilsvar: 8427, 9517, 9537, 9528  
   Forklaring: 6593 + 2000 = 8593, 8593 + 900 = 9493, 9493 + 30 = 9523, 9523 + 4 = 9527  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:tens:5000-8999_
9. **5702 + 1195** = **6897** — feilsvar: 6898, 6896, 6907, 6887  
   Forklaring: 5702 + 1000 = 6702, 6702 + 100 = 6802, 6802 + 90 = 6892, 6892 + 5 = 6897  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:no:5000-8999_
10. **7603 + 2070** = **9673** — feilsvar: 9674, 9672, 9683, 9663  
   Forklaring: 7603 + 2000 = 9603, 9603 + 70 = 9673  
   Hint: Legg til tierne først  
   _fakta-id: add:1001-8999+101-8999:no:5000-8999_

## 🔥 Minus med store tall

Kompetansemål: 2. Overslag og regning med store tall (pluss og minus)

Generator: `{"type":"sub","a":[1001,9999],"b":[101,8999],"cross":["no","ones","tens"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **8855 − 4444** = **4411** — feilsvar: 4412, 4410, 4421, 4401  
   Forklaring: 8855 − 4000 = 4855, 4855 − 400 = 4455, 4455 − 40 = 4415, 4415 − 4 = 4411  
   Hint: Trekk fra 4440 først, så 4  
   _fakta-id: sub:1001-9999-101-8999:no:5500-9999_
2. **1908 − 1641** = **267** — feilsvar: 347, 277, 257, 268  
   Forklaring: 1908 − 1000 = 908, 908 − 600 = 308, 308 − 40 = 268, 268 − 1 = 267  
   Hint: Trekk fra 1640 først, så 1  
   _fakta-id: sub:1001-9999-101-8999:tens:1001-5499_
3. **7745 − 3534** = **4211** — feilsvar: 4212, 4210, 4221, 4201  
   Forklaring: 7745 − 3000 = 4745, 4745 − 500 = 4245, 4245 − 30 = 4215, 4215 − 4 = 4211  
   Hint: Trekk fra 3530 først, så 4  
   _fakta-id: sub:1001-9999-101-8999:no:5500-9999_
4. **4881 − 3628** = **1253** — feilsvar: 1267, 1263, 1243, 1254  
   Forklaring: 4881 − 3000 = 1881, 1881 − 600 = 1281, 1281 − 20 = 1261, 1261 − 8 = 1253  
   Hint: Trekk fra 3620 først, så 8  
   _fakta-id: sub:1001-9999-101-8999:ones:1001-5499_
5. **6699 − 5246** = **1453** — feilsvar: 1454, 1452, 1463, 1443  
   Forklaring: 6699 − 5000 = 1699, 1699 − 200 = 1499, 1499 − 40 = 1459, 1459 − 6 = 1453  
   Hint: Trekk fra 5240 først, så 6  
   _fakta-id: sub:1001-9999-101-8999:no:5500-9999_
6. **4600 − 4353** = **247** — feilsvar: 353, 257, 237, 248  
   Forklaring: 4600 − 4000 = 600, 600 − 300 = 300, 300 − 50 = 250, 250 − 3 = 247  
   Hint: Trekk fra 4350 først, så 3  
   _fakta-id: sub:1001-9999-101-8999:tens:1001-5499_
7. **7879 − 4126** = **3753** — feilsvar: 3754, 3752, 3763, 3743  
   Forklaring: 7879 − 4000 = 3879, 3879 − 100 = 3779, 3779 − 20 = 3759, 3759 − 6 = 3753  
   Hint: Trekk fra 4120 først, så 6  
   _fakta-id: sub:1001-9999-101-8999:no:5500-9999_
8. **3097 − 1274** = **1823** — feilsvar: 2223, 1833, 1813, 1824  
   Forklaring: 3097 − 1000 = 2097, 2097 − 200 = 1897, 1897 − 70 = 1827, 1827 − 4 = 1823  
   Hint: Trekk fra 1270 først, så 4  
   _fakta-id: sub:1001-9999-101-8999:tens:1001-5499_
9. **4427 − 1467** = **2960** — feilsvar: 3040, 2970, 2950, 2961  
   Forklaring: 4427 − 1000 = 3427, 3427 − 400 = 3027, 3027 − 60 = 2967, 2967 − 7 = 2960  
   Hint: Trekk fra 1460 først, så 7  
   _fakta-id: sub:1001-9999-101-8999:tens:1001-5499_
10. **5300 − 3769** = **1531** — feilsvar: 2469, 1541, 1521, 1532  
   Forklaring: 5300 − 3000 = 2300, 2300 − 700 = 1600, 1600 − 60 = 1540, 1540 − 9 = 1531  
   Hint: Trekk fra 3760 først, så 9  
   _fakta-id: sub:1001-9999-101-8999:tens:1001-5499_

# Grein: ✖️ Gange og dele

## 🔁 Repetisjon: gangetabellen

Kompetansemål: 3. Gange og dele: gangetabellen, med 10, 100 og 1000, flersifrede tall og rest

Generator: `{"type":"mul","a":[2,9],"b":[2,9]}`

36 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **5 · 5** = **25** — feilsvar: 30, 20, 24, 10  
   Forklaring: 5 · 5 = 25 (10 · 5 = 50, og halvparten er 25)  
   Hint: Tenk halvparten av 10 · 5  
   _fakta-id: mul:5x5_
2. **8 · 2** = **16** — feilsvar: 24, 8, 18, 14  
   Forklaring: 8 · 2 = 16 (4 · 2 = 8, og dobbelt av 8 er 16)  
   Hint: Tenk dobbelt av 4 · 2  
   _fakta-id: mul:2x8_
3. **7 · 5** = **35** — feilsvar: 42, 28, 40, 30  
   Forklaring: 7 · 5 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_
4. **9 · 7** = **63** — feilsvar: 72, 54, 70, 56  
   Forklaring: 9 · 7 = 63 (45 + 18 = 63)  
   Hint: Tenk 5 · 9 + 2 · 9  
   _fakta-id: mul:7x9_
5. **2 · 6** = **12** — feilsvar: 14, 10, 18, 6  
   Forklaring: 2 · 6 = 12 (3 · 2 = 6, og dobbelt av 6 er 12)  
   Hint: Tenk dobbelt av 3 · 2  
   _fakta-id: mul:2x6_
6. **3 · 3** = **9** — feilsvar: 12, 6, 8  
   Forklaring: 3 · 3 = 9 (6 + 3 = 9)  
   Hint: Tenk 2 · 3 + 3  
   _fakta-id: mul:3x3_
7. **8 · 8** = **64** — feilsvar: 72, 56, 63, 16  
   Forklaring: 8 · 8 = 64 (4 · 8 = 32, og dobbelt av 32 er 64)  
   Hint: Tenk dobbelt av 4 · 8  
   _fakta-id: mul:8x8_
8. **6 · 6** = **36** — feilsvar: 42, 30, 35, 12  
   Forklaring: 6 · 6 = 36 (3 · 6 = 18, og dobbelt av 18 er 36)  
   Hint: Tenk dobbelt av 3 · 6  
   _fakta-id: mul:6x6_
9. **9 · 8** = **72** — feilsvar: 81, 63, 80, 64  
   Forklaring: 9 · 8 = 72 (4 · 9 = 36, og dobbelt av 36 er 72)  
   Hint: Tenk dobbelt av 4 · 9  
   _fakta-id: mul:8x9_
10. **4 · 5** = **20** — feilsvar: 24, 16, 25, 15  
   Forklaring: 4 · 5 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_

## 💯 Gange og dele med 10, 100, 1000

Kompetansemål: 3. Gange og dele: gangetabellen, med 10, 100 og 1000, flersifrede tall og rest

Generator: `{"type":"mul10","k":[10,100,1000],"dir":["mul","div"]}`

12 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2000 : 100** = **20** — feilsvar: 200, 2, 21, 19  
   Forklaring: 2000 : 100 = 20: sifrene flytter 2 plasser til høyre  
   Hint: Stryk 2 nuller (sifrene flytter til høyre)  
   _fakta-id: mul10:d100:z_
2. **36 · 1000** = **36000** — feilsvar: 360 000, 3600, 1036, 36 001  
   Forklaring: 36 · 1000 = 36 000: sifrene flytter 3 plasser til venstre  
   Hint: Legg til 3 nuller (sifrene flytter til venstre)  
   _fakta-id: mul10:x1000_
3. **5200 : 100** = **52** — feilsvar: 520, 5, 53, 51  
   Forklaring: 5200 : 100 = 52: sifrene flytter 2 plasser til høyre  
   Hint: Stryk 2 nuller (sifrene flytter til høyre)  
   _fakta-id: mul10:d100_
4. **200 : 100** = **2** — feilsvar: 20, 3, 1  
   Forklaring: 200 : 100 = 2: sifrene flytter 2 plasser til høyre  
   Hint: Stryk 2 nuller (sifrene flytter til høyre)  
   _fakta-id: mul10:d100_
5. **40 · 100** = **4000** — feilsvar: 40 000, 400, 140, 4001  
   Forklaring: 40 · 100 = 4000: sifrene flytter 2 plasser til venstre  
   Hint: Legg til 2 nuller (sifrene flytter til venstre)  
   _fakta-id: mul10:x100:z_
6. **630 : 10** = **63** — feilsvar: 630, 6, 64, 62  
   Forklaring: 630 : 10 = 63: sifrene flytter 1 plass til høyre  
   Hint: Stryk en null (sifrene flytter til høyre)  
   _fakta-id: mul10:d10_
7. **80 · 10** = **800** — feilsvar: 8000, 80, 90, 801  
   Forklaring: 80 · 10 = 800: sifrene flytter 1 plass til venstre  
   Hint: Legg til en null (sifrene flytter til venstre)  
   _fakta-id: mul10:x10:z_
8. **9000 : 100** = **90** — feilsvar: 900, 9, 91, 89  
   Forklaring: 9000 : 100 = 90: sifrene flytter 2 plasser til høyre  
   Hint: Stryk 2 nuller (sifrene flytter til høyre)  
   _fakta-id: mul10:d100:z_
9. **9 · 100** = **900** — feilsvar: 9000, 90, 109, 901  
   Forklaring: 9 · 100 = 900: sifrene flytter 2 plasser til venstre  
   Hint: Legg til 2 nuller (sifrene flytter til venstre)  
   _fakta-id: mul10:x100_
10. **970 : 10** = **97** — feilsvar: 970, 9, 98, 96  
   Forklaring: 970 : 10 = 97: sifrene flytter 1 plass til høyre  
   Hint: Stryk en null (sifrene flytter til høyre)  
   _fakta-id: mul10:d10_

## 🧮 Gange: store tall

Kompetansemål: 3. Gange og dele: gangetabellen, med 10, 100 og 1000, flersifrede tall og rest

Generator: `{"type":"mulbig","a":[11,99],"b":[2,9],"bands":3}`

5 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **22 · 4** = **88** — feilsvar: 16, 98, 78  
   Forklaring: 22 · 4 = 88 (20 · 4 = 80, 2 · 4 = 8, til sammen 88)  
   Hint: Del opp 22: 20 + 2  
   _fakta-id: mulbig:11-99x2-9:no:11-39_
2. **59 · 3** = **177** — feilsvar: 57, 42, 187, 167  
   Forklaring: 59 · 3 = 177 (50 · 3 = 150, 9 · 3 = 27, til sammen 177)  
   Hint: Del opp 59: 50 + 9  
   _fakta-id: mulbig:11-99x2-9:yes:40-69_
3. **43 · 2** = **86** — feilsvar: 14, 96, 76  
   Forklaring: 43 · 2 = 86 (40 · 2 = 80, 3 · 2 = 6, til sammen 86)  
   Hint: Del opp 43: 40 + 3  
   _fakta-id: mulbig:11-99x2-9:no:40-69_
4. **97 · 8** = **776** — feilsvar: 26, 128, 786, 766  
   Forklaring: 97 · 8 = 776 (90 · 8 = 720, 7 · 8 = 56, til sammen 776)  
   Hint: Del opp 97: 90 + 7  
   _fakta-id: mulbig:11-99x2-9:yes:70-99_
5. **43 · 2** = **86** — feilsvar: 14, 96, 76  
   Forklaring: 43 · 2 = 86 (40 · 2 = 80, 3 · 2 = 6, til sammen 86)  
   Hint: Del opp 43: 40 + 3  
   _fakta-id: mulbig:11-99x2-9:no:40-69_
6. **24 · 2** = **48** — feilsvar: 12, 58, 38  
   Forklaring: 24 · 2 = 48 (20 · 2 = 40, 4 · 2 = 8, til sammen 48)  
   Hint: Del opp 24: 20 + 4  
   _fakta-id: mulbig:11-99x2-9:no:11-39_
7. **34 · 2** = **68** — feilsvar: 14, 78, 58  
   Forklaring: 34 · 2 = 68 (30 · 2 = 60, 4 · 2 = 8, til sammen 68)  
   Hint: Del opp 34: 30 + 4  
   _fakta-id: mulbig:11-99x2-9:no:11-39_
8. **32 · 7** = **224** — feilsvar: 14, 35, 234, 214  
   Forklaring: 32 · 7 = 224 (30 · 7 = 210, 2 · 7 = 14, til sammen 224)  
   Hint: Del opp 32: 30 + 2  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
9. **88 · 9** = **792** — feilsvar: 22, 144, 802, 782  
   Forklaring: 88 · 9 = 792 (80 · 9 = 720, 8 · 9 = 72, til sammen 792)  
   Hint: Del opp 88: 80 + 8  
   _fakta-id: mulbig:11-99x2-9:yes:70-99_
10. **41 · 2** = **82** — feilsvar: 10, 92, 72  
   Forklaring: 41 · 2 = 82 (40 · 2 = 80, 1 · 2 = 2, til sammen 82)  
   Hint: Del opp 41: 40 + 1  
   _fakta-id: mulbig:11-99x2-9:no:40-69_

## 🪓 Dele: store tall

Kompetansemål: 3. Gange og dele: gangetabellen, med 10, 100 og 1000, flersifrede tall og rest

Generator: `{"type":"divbig","divisor":[2,9],"quotient":[11,99],"bands":3}`

5 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **91 : 7** = **13** — feilsvar: 14, 12, 23, 3  
   Forklaring: 91 : 7 = 13 (70 : 7 = 10, 21 : 7 = 3)  
   Hint: Del opp: 70 + 21 : 7  
   _fakta-id: divbig:23456789:11-99:carry:11-39_
2. **84 : 4** = **21** — feilsvar: 22, 20, 31, 11  
   Forklaring: 84 : 4 = 21 (80 : 4 = 20, 4 : 4 = 1)  
   Hint: Del opp: 80 + 4 : 4  
   _fakta-id: divbig:23456789:11-99:easy:11-39_
3. **164 : 2** = **82** — feilsvar: 83, 81, 92, 72  
   Forklaring: 164 : 2 = 82 (160 : 2 = 80, 4 : 2 = 2)  
   Hint: Del opp: 160 + 4 : 2  
   _fakta-id: divbig:23456789:11-99:carry:70-99_
4. **268 : 4** = **67** — feilsvar: 68, 66, 77, 57  
   Forklaring: 268 : 4 = 67 (240 : 4 = 60, 28 : 4 = 7)  
   Hint: Del opp: 240 + 28 : 4  
   _fakta-id: divbig:23456789:11-99:carry:40-69_
5. **82 : 2** = **41** — feilsvar: 42, 40, 51, 31  
   Forklaring: 82 : 2 = 41 (80 : 2 = 40, 2 : 2 = 1)  
   Hint: Del opp: 80 + 2 : 2  
   _fakta-id: divbig:23456789:11-99:easy:40-69_
6. **33 : 3** = **11** — feilsvar: 12, 10, 21, 1  
   Forklaring: 33 : 3 = 11 (30 : 3 = 10, 3 : 3 = 1)  
   Hint: Del opp: 30 + 3 : 3  
   _fakta-id: divbig:23456789:11-99:easy:11-39_
7. **45 : 3** = **15** — feilsvar: 16, 14, 25, 5  
   Forklaring: 45 : 3 = 15 (30 : 3 = 10, 15 : 3 = 5)  
   Hint: Del opp: 30 + 15 : 3  
   _fakta-id: divbig:23456789:11-99:carry:11-39_
8. **215 : 5** = **43** — feilsvar: 44, 42, 53, 33  
   Forklaring: 215 : 5 = 43 (200 : 5 = 40, 15 : 5 = 3)  
   Hint: Del opp: 200 + 15 : 5  
   _fakta-id: divbig:23456789:11-99:carry:40-69_
9. **82 : 2** = **41** — feilsvar: 42, 40, 51, 31  
   Forklaring: 82 : 2 = 41 (80 : 2 = 40, 2 : 2 = 1)  
   Hint: Del opp: 80 + 2 : 2  
   _fakta-id: divbig:23456789:11-99:easy:40-69_
10. **558 : 9** = **62** — feilsvar: 63, 61, 72, 52  
   Forklaring: 558 : 9 = 62 (540 : 9 = 60, 18 : 9 = 2)  
   Hint: Del opp: 540 + 18 : 9  
   _fakta-id: divbig:23456789:11-99:carry:40-69_

## 🧩 Dele med rest

Kompetansemål: 3. Gange og dele: gangetabellen, med 10, 100 og 1000, flersifrede tall og rest

Generator: `{"type":"divrem","divisor":[2,9],"quotient":[2,12]}`

16 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **Hvor mange 8-ere går opp i 87?** = **10** _(Hele ganger)_ — feilsvar: 11, 9, 7, 17  
   Forklaring: 8 · 10 = 80, og 87 − 80 = 7 er til overs  
   Hint: Hvor langt kommer du i tabellen uten å gå forbi?  
   _fakta-id: divrem:quot:8:2-12_
2. **14 : 3 = 4 og rest ?** = **2** _(Hva er resten?)_ — feilsvar: 4, 1, 3  
   Forklaring: 3 · 4 = 12, og 14 − 12 = 2  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:3:2-12_
3. **41 : 6 = 6 og rest ?** = **5** _(Hva er resten?)_ — feilsvar: 6, 1, 4  
   Forklaring: 6 · 6 = 36, og 41 − 36 = 5  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:6:2-12_
4. **46 : 4 = 11 og rest ?** = **2** _(Hva er resten?)_ — feilsvar: 11, 3, 1, 4  
   Forklaring: 4 · 11 = 44, og 46 − 44 = 2  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:4:2-12_
5. **Hvor mange 2-ere går opp i 15?** = **7** _(Hele ganger)_ — feilsvar: 8, 6, 1, 2  
   Forklaring: 2 · 7 = 14, og 15 − 14 = 1 er til overs  
   Hint: Hvor langt kommer du i tabellen uten å gå forbi?  
   _fakta-id: divrem:quot:2:2-12_
6. **Hvor mange 2-ere går opp i 21?** = **10** _(Hele ganger)_ — feilsvar: 11, 9, 1, 2  
   Forklaring: 2 · 10 = 20, og 21 − 20 = 1 er til overs  
   Hint: Hvor langt kommer du i tabellen uten å gå forbi?  
   _fakta-id: divrem:quot:2:2-12_
7. **78 : 9 = 8 og rest ?** = **6** _(Hva er resten?)_ — feilsvar: 8, 3, 7, 5  
   Forklaring: 9 · 8 = 72, og 78 − 72 = 6  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:9:2-12_
8. **45 : 6 = 7 og rest ?** = **3** _(Hva er resten?)_ — feilsvar: 7, 4, 2, 6  
   Forklaring: 6 · 7 = 42, og 45 − 42 = 3  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:6:2-12_
9. **33 : 5 = 6 og rest ?** = **3** _(Hva er resten?)_ — feilsvar: 6, 2, 4, 5  
   Forklaring: 5 · 6 = 30, og 33 − 30 = 3  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:5:2-12_
10. **32 : 5 = 6 og rest ?** = **2** _(Hva er resten?)_ — feilsvar: 6, 3, 1, 5  
   Forklaring: 5 · 6 = 30, og 32 − 30 = 2  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:5:2-12_

## 🎲 Blandet gange og dele (blandestasjon)

Blander: Repetisjon: gangetabellen, Gange og dele med 10, 100, 1000, Gange: store tall, Dele: store tall, Dele med rest

74 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **7 · 4** = **28** — feilsvar: 35, 21, 32, 24  
   Forklaring: 7 · 4 = 28 (20 + 8 = 28)  
   Hint: Tenk 5 · 4 + 2 · 4  
   _fakta-id: mul:4x7_
2. **Hvor mange 2-ere går opp i 5?** = **2** _(Hele ganger)_ — feilsvar: 3, 1  
   Forklaring: 2 · 2 = 4, og 5 − 4 = 1 er til overs  
   Hint: Hvor langt kommer du i tabellen uten å gå forbi?  
   _fakta-id: divrem:quot:2:2-12_
3. **26 · 2** = **52** — feilsvar: 42, 16, 62  
   Forklaring: 26 · 2 = 52 (20 · 2 = 40, 6 · 2 = 12, til sammen 52)  
   Hint: Del opp 26: 20 + 6  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
4. **2 · 4** = **8** — feilsvar: 10, 6, 12, 4  
   Forklaring: 2 · 4 = 8 (2 · 2 = 4, og dobbelt av 4 er 8)  
   Hint: Tenk dobbelt av 2 · 2  
   _fakta-id: mul:2x4_
5. **6 · 6** = **36** — feilsvar: 42, 30, 35, 12  
   Forklaring: 6 · 6 = 36 (3 · 6 = 18, og dobbelt av 18 er 36)  
   Hint: Tenk dobbelt av 3 · 6  
   _fakta-id: mul:6x6_
6. **37 · 8** = **296** — feilsvar: 46, 80, 306, 286  
   Forklaring: 37 · 8 = 296 (30 · 8 = 240, 7 · 8 = 56, til sammen 296)  
   Hint: Del opp 37: 30 + 7  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
7. **5 · 9** = **45** — feilsvar: 50, 40, 54, 36  
   Forklaring: 5 · 9 = 45 (50 − 5 = 45)  
   Hint: Tenk 10 · 5 − 5  
   _fakta-id: mul:5x9_
8. **33 · 5** = **165** — feilsvar: 55, 30, 175, 155  
   Forklaring: 33 · 5 = 165 (30 · 5 = 150, 3 · 5 = 15, til sammen 165)  
   Hint: Del opp 33: 30 + 3  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
9. **7 · 7** = **49** — feilsvar: 56, 42, 48, 14  
   Forklaring: 7 · 7 = 49 (35 + 14 = 49)  
   Hint: Tenk 5 · 7 + 2 · 7  
   _fakta-id: mul:7x7_
10. **80 · 10** = **800** — feilsvar: 8000, 80, 90, 801  
   Forklaring: 80 · 10 = 800: sifrene flytter 1 plass til venstre  
   Hint: Legg til en null (sifrene flytter til venstre)  
   _fakta-id: mul10:x10:z_

# Grein: 🧩 Brøk og desimaltall

## 🍕 Brøk av mengde

Kompetansemål: 4. Brøk som del av en mengde, like store brøker, sammenligne og regne med brøk

Generator: `{"type":"fracof","den":[2,6]}`

15 fakta. Stasjonens oppgavetekst: «Brøk av mengde»

1. **1/5 av 5** = **1** _(Brøk av mengde)_ — feilsvar: 25, 4, 2, 5  
   Forklaring: 5 : 5 = 1  
   Hint: Del 5 i 5 like deler  
   _fakta-id: fracof:1/5_
2. **3/4 av 4** = **3** _(Brøk av mengde)_ — feilsvar: 1, 12, 4, 2  
   Forklaring: 4 : 4 = 1, og 1 · 3 = 3  
   Hint: Del 4 i 4 like deler, ta 3 av dem  
   _fakta-id: fracof:3/4_
3. **3/6 av 18** = **9** _(Brøk av mengde)_ — feilsvar: 3, 54, 12, 6  
   Forklaring: 18 : 6 = 3, og 3 · 3 = 9  
   Hint: Del 18 i 6 like deler, ta 3 av dem  
   _fakta-id: fracof:3/6_
4. **1/5 av 10** = **2** _(Brøk av mengde)_ — feilsvar: 50, 8, 3, 5  
   Forklaring: 10 : 5 = 2  
   Hint: Del 10 i 5 like deler  
   _fakta-id: fracof:1/5_
5. **4/6 av 12** = **8** _(Brøk av mengde)_ — feilsvar: 2, 4, 48, 10  
   Forklaring: 12 : 6 = 2, og 2 · 4 = 8  
   Hint: Del 12 i 6 like deler, ta 4 av dem  
   _fakta-id: fracof:4/6_
6. **2/4 av 8** = **4** _(Brøk av mengde)_ — feilsvar: 2, 16, 6  
   Forklaring: 8 : 4 = 2, og 2 · 2 = 4  
   Hint: Del 8 i 4 like deler, ta 2 av dem  
   _fakta-id: fracof:2/4_
7. **2/3 av 18** = **12** _(Brøk av mengde)_ — feilsvar: 6, 36, 18  
   Forklaring: 18 : 3 = 6, og 6 · 2 = 12  
   Hint: Del 18 i 3 like deler, ta 2 av dem  
   _fakta-id: fracof:2/3_
8. **4/5 av 20** = **16** _(Brøk av mengde)_ — feilsvar: 4, 80, 20, 12  
   Forklaring: 20 : 5 = 4, og 4 · 4 = 16  
   Hint: Del 20 i 5 like deler, ta 4 av dem  
   _fakta-id: fracof:4/5_
9. **3/5 av 10** = **6** _(Brøk av mengde)_ — feilsvar: 2, 4, 30, 8  
   Forklaring: 10 : 5 = 2, og 2 · 3 = 6  
   Hint: Del 10 i 5 like deler, ta 3 av dem  
   _fakta-id: fracof:3/5_
10. **2/5 av 25** = **10** _(Brøk av mengde)_ — feilsvar: 5, 15, 50  
   Forklaring: 25 : 5 = 5, og 5 · 2 = 10  
   Hint: Del 25 i 5 like deler, ta 2 av dem  
   _fakta-id: fracof:2/5_

## 🟰 Like store brøker

Kompetansemål: 4. Brøk som del av en mengde, like store brøker, sammenligne og regne med brøk

Generator: `{"type":"fraceq","den":[2,6],"dir":"both"}`

11 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2/3 = 6/?** = **9** _(Utvid brøken)_ — feilsvar: 7, 10, 8, 6  
   Forklaring: Gang teller og nevner med 3: 2/3 = 6/9  
   Hint: Gang både øverst og nederst med 3  
   _fakta-id: fraceq:2/3:both_
2. **2/5 = ?/15** = **6** _(Utvid brøken)_ — feilsvar: 12, 7, 5, 15  
   Forklaring: Gang teller og nevner med 3: 2/5 = 6/15  
   Hint: Gang både øverst og nederst med 3  
   _fakta-id: fraceq:2/5:both_
3. **12/15 = 4/?** = **5** _(Forkort brøken)_ — feilsvar: 6, 4, 15, 12  
   Forklaring: Del teller og nevner med 3: 12/15 = 4/5  
   Hint: Del både øverst og nederst med 3  
   _fakta-id: fraceq:4/5:both_
4. **1/6 = ?/24** = **4** _(Utvid brøken)_ — feilsvar: 19, 5, 3, 24  
   Forklaring: Gang teller og nevner med 4: 1/6 = 4/24  
   Hint: Gang både øverst og nederst med 4  
   _fakta-id: fraceq:1/6:both_
5. **3/6 = 1/?** = **2** _(Forkort brøken)_ — feilsvar: 3, 1, 6  
   Forklaring: Del teller og nevner med 3: 3/6 = 1/2  
   Hint: Del både øverst og nederst med 3  
   _fakta-id: fraceq:1/2:both_
6. **1/6 = ?/12** = **2** _(Utvid brøken)_ — feilsvar: 7, 3, 1, 12  
   Forklaring: Gang teller og nevner med 2: 1/6 = 2/12  
   Hint: Gang både øverst og nederst med 2  
   _fakta-id: fraceq:1/6:both_
7. **12/16 = 3/?** = **4** _(Forkort brøken)_ — feilsvar: 5, 3, 16, 12  
   Forklaring: Del teller og nevner med 4: 12/16 = 3/4  
   Hint: Del både øverst og nederst med 4  
   _fakta-id: fraceq:3/4:both_
8. **20/24 = 5/?** = **6** _(Forkort brøken)_ — feilsvar: 7, 5, 24, 20  
   Forklaring: Del teller og nevner med 4: 20/24 = 5/6  
   Hint: Del både øverst og nederst med 4  
   _fakta-id: fraceq:5/6:both_
9. **1/2 = 2/?** = **4** _(Utvid brøken)_ — feilsvar: 3, 5, 2  
   Forklaring: Gang teller og nevner med 2: 1/2 = 2/4  
   Hint: Gang både øverst og nederst med 2  
   _fakta-id: fraceq:1/2:both_
10. **3/18 = 1/?** = **6** _(Forkort brøken)_ — feilsvar: 7, 5, 18, 3  
   Forklaring: Del teller og nevner med 3: 3/18 = 1/6  
   Hint: Del både øverst og nederst med 3  
   _fakta-id: fraceq:1/6:both_

## ⚖️ Størst brøk?

Kompetansemål: 4. Brøk som del av en mengde, like store brøker, sammenligne og regne med brøk

Generator: `{"type":"compare","kind":"frac"}`

4 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **1/2 ? 2/10** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1/2 > 2/10  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_
2. **13/16 ? 3/4** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 13/16 > 3/4  
   Hint: Gjør brøkene like: utvid den ene  
   _fakta-id: cmp:frac:equiv_
3. **1/2 ? 4/6** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1/2 < 4/6  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_
4. **1/3 ? 2/3** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1/3 < 2/3  
   Hint: Like store deler – flest deler er størst  
   _fakta-id: cmp:frac:samden_
5. **3/7 ? 3/9** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3/7 > 3/9  
   Hint: Jo flere deler helheten er delt i, jo mindre er hver del  
   _fakta-id: cmp:frac:samnum_
6. **2/3 ? 5/6** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 2/3 < 5/6  
   Hint: Gjør brøkene like: utvid den ene  
   _fakta-id: cmp:frac:equiv_
7. **3/5 ? 1/5** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3/5 > 1/5  
   Hint: Like store deler – flest deler er størst  
   _fakta-id: cmp:frac:samden_
8. **5/8 ? 1/2** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 5/8 > 1/2  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_
9. **5/10 ? 2/5** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 5/10 > 2/5  
   Hint: Gjør brøkene like: utvid den ene  
   _fakta-id: cmp:frac:equiv_
10. **7/8 ? 1/2** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 7/8 > 1/2  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_

## ➕ Brøk pluss og minus

Kompetansemål: 4. Brøk som del av en mengde, like store brøker, sammenligne og regne med brøk

Generator: `{"type":"fracadd","den":[3,10]}`

16 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2/4 + 1/4** = **3/4** — feilsvar: 3/8, 4/4, 2/4  
   Forklaring: Nevneren er lik, så vi regner bare teller: 2 + 1 = 3, altså 3/4  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:4_
2. **2/5 + 1/5** = **3/5** — feilsvar: 3/10, 4/5, 2/5  
   Forklaring: Nevneren er lik, så vi regner bare teller: 2 + 1 = 3, altså 3/5  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:5_
3. **6/7 − 1/7** = **5/7** — feilsvar: 5/14, 6/7, 4/7  
   Forklaring: Nevneren er lik, så vi regner bare teller: 6 − 1 = 5, altså 5/7  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:7_
4. **7/8 − 6/8** = **1/8** — feilsvar: 1/16, 2/8  
   Forklaring: Nevneren er lik, så vi regner bare teller: 7 − 6 = 1, altså 1/8  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:8_
5. **2/6 + 3/6** = **5/6** — feilsvar: 5/12, 6/6, 4/6  
   Forklaring: Nevneren er lik, så vi regner bare teller: 2 + 3 = 5, altså 5/6  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:6_
6. **2/3 − 1/3** = **1/3** — feilsvar: 1/6, 2/3  
   Forklaring: Nevneren er lik, så vi regner bare teller: 2 − 1 = 1, altså 1/3  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:3_
7. **1/3 + 1/3** = **2/3** — feilsvar: 2/6, 3/3  
   Forklaring: Nevneren er lik, så vi regner bare teller: 1 + 1 = 2, altså 2/3  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:3_
8. **4/8 − 3/8** = **1/8** — feilsvar: 1/16, 2/8  
   Forklaring: Nevneren er lik, så vi regner bare teller: 4 − 3 = 1, altså 1/8  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:8_
9. **2/5 − 1/5** = **1/5** — feilsvar: 1/10, 2/5  
   Forklaring: Nevneren er lik, så vi regner bare teller: 2 − 1 = 1, altså 1/5  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:5_
10. **4/6 + 1/6** = **5/6** — feilsvar: 5/12, 6/6, 4/6  
   Forklaring: Nevneren er lik, så vi regner bare teller: 4 + 1 = 5, altså 5/6  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:6_

## 🎲 Blandet brøk (blandestasjon)

Blander: Brøk av mengde, Like store brøker, Størst brøk?, Brøk pluss og minus

46 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **1/6 av 24** = **4** _(Brøk av mengde)_ — feilsvar: 144, 20, 5, 6  
   Forklaring: 24 : 6 = 4  
   Hint: Del 24 i 6 like deler  
   _fakta-id: fracof:1/6_
2. **3/5 av 5** = **3** _(Brøk av mengde)_ — feilsvar: 1, 2, 15, 4  
   Forklaring: 5 : 5 = 1, og 1 · 3 = 3  
   Hint: Del 5 i 5 like deler, ta 3 av dem  
   _fakta-id: fracof:3/5_
3. **2/5 ? 7/20** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 2/5 > 7/20  
   Hint: Gjør brøkene like: utvid den ene  
   _fakta-id: cmp:frac:equiv_
4. **1/4 ? 1/2** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1/4 < 1/2  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_
5. **3/6 av 18** = **9** _(Brøk av mengde)_ — feilsvar: 3, 54, 12, 6  
   Forklaring: 18 : 6 = 3, og 3 · 3 = 9  
   Hint: Del 18 i 6 like deler, ta 3 av dem  
   _fakta-id: fracof:3/6_
6. **4/6 av 18** = **12** _(Brøk av mengde)_ — feilsvar: 3, 6, 72, 15  
   Forklaring: 18 : 6 = 3, og 3 · 4 = 12  
   Hint: Del 18 i 6 like deler, ta 4 av dem  
   _fakta-id: fracof:4/6_
7. **3/5 = ?/15** = **9** _(Utvid brøken)_ — feilsvar: 13, 10, 8, 15  
   Forklaring: Gang teller og nevner med 3: 3/5 = 9/15  
   Hint: Gang både øverst og nederst med 3  
   _fakta-id: fraceq:3/5:both_
8. **1/3 + 1/3** = **2/3** — feilsvar: 2/6, 3/3  
   Forklaring: Nevneren er lik, så vi regner bare teller: 1 + 1 = 2, altså 2/3  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:3_
9. **5/6 av 6** = **5** _(Brøk av mengde)_ — feilsvar: 1, 30, 6, 4  
   Forklaring: 6 : 6 = 1, og 1 · 5 = 5  
   Hint: Del 6 i 6 like deler, ta 5 av dem  
   _fakta-id: fracof:5/6_
10. **5/9 − 1/9** = **4/9** — feilsvar: 4/18, 5/9, 3/9  
   Forklaring: Nevneren er lik, så vi regner bare teller: 5 − 1 = 4, altså 4/9  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:9_

## 🔬 Desimaltall: plassverdi

Kompetansemål: 5. Desimaltall: plassverdi, sammenligning, pluss og minus

Generator: `{"type":"decplace","modes":["digit","value","compose","count"],"dp":[1,2]}`

7 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **6,1** = **6** _(Hvilket siffer står på enerplassen?)_ — feilsvar: 1  
   Forklaring: I 6,1 står 6 på enerplassen  
   Hint: Etter kommaet: tideplassen, så hundredeplassen  
   _fakta-id: decplace:digit:1_
2. **1,1** = **1** _(Hvilket siffer står på enerplassen?)_  
   Forklaring: I 1,1 står 1 på enerplassen  
   Hint: Etter kommaet: tideplassen, så hundredeplassen  
   _fakta-id: decplace:digit:1_
3. **Verdien av 3 i 6,31** = **0,3** _(Hva er verdien?)_ — feilsvar: 3, 0,03  
   Forklaring: 3 står på tideplassen, så verdien er 0,3  
   Hint: Tideplassen: sifferet delt på 10  
   _fakta-id: decplace:value:2_
4. **7 + 0,8 + 0,05** = **7,85** _(Skriv som ett tall)_ — feilsvar: 7805, 0,785, 78,5, 7,86  
   Forklaring: 7 + 0,8 + 0,05 = 7,85  
   Hint: Hele tall før kommaet, tideler og hundredeler etter  
   _fakta-id: decplace:compose:2_
5. **7,8** = **8** _(Hvilket siffer står på tideplassen?)_ — feilsvar: 7  
   Forklaring: I 7,8 står 8 på tideplassen  
   Hint: Etter kommaet: tideplassen, så hundredeplassen  
   _fakta-id: decplace:digit:1_
6. **Verdien av 6 i 9,6** = **0,6** _(Hva er verdien?)_ — feilsvar: 6, 0,06  
   Forklaring: 6 står på tideplassen, så verdien er 0,6  
   Hint: Tideplassen: sifferet delt på 10  
   _fakta-id: decplace:value:1_
7. **8,24** = **2** _(Hvilket siffer står på tideplassen?)_ — feilsvar: 4, 8  
   Forklaring: I 8,24 står 2 på tideplassen  
   Hint: Etter kommaet: tideplassen, så hundredeplassen  
   _fakta-id: decplace:digit:2_
8. **Hvor mange tideler er 6,7?** = **67** _(Tell desimaler)_ — feilsvar: 6, 7, 670  
   Forklaring: 6,7 = 67 tideler  
   Hint: 1 hel er 10 tideler  
   _fakta-id: decplace:count:1_
9. **Hvor mange tideler er 6,4?** = **64** _(Tell desimaler)_ — feilsvar: 6, 4, 640  
   Forklaring: 6,4 = 64 tideler  
   Hint: 1 hel er 10 tideler  
   _fakta-id: decplace:count:1_
10. **9,85** = **5** _(Hvilket siffer står på hundredeplassen?)_ — feilsvar: 8  
   Forklaring: I 9,85 står 5 på hundredeplassen  
   Hint: Etter kommaet: tideplassen, så hundredeplassen  
   _fakta-id: decplace:digit:2_

## ⚖️ Størst desimaltall?

Kompetansemål: 5. Desimaltall: plassverdi, sammenligning, pluss og minus

Generator: `{"type":"compare","kind":"dec"}`

5 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **4,9 ? 4,09** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 4,90 > 4,09 (like mange desimaler)  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:zero_
2. **8,5 ? 8,7** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 8,5 < 8,7  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:tenths_
3. **8,09 ? 8,9** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 8,09 < 8,90 (like mange desimaler)  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:zero_
4. **8,3 ? 8,8** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 8,3 < 8,8  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:tenths_
5. **0,69 ? 0,96** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 0,69 < 0,96  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:swap2_
6. **8,9 ? 8,09** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 8,90 > 8,09 (like mange desimaler)  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:zero_
7. **0,64 ? 0,46** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 0,64 > 0,46  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:swap2_
8. **2,03 ? 2,3** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 2,03 < 2,30 (like mange desimaler)  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:zero_
9. **4,2 ? 4,08** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 4,20 > 4,08 (like mange desimaler)  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:longer_
10. **7,82 ? 7,28** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 7,82 > 7,28  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:swap2_

## 🌡️ Pluss med desimaltall

Kompetansemål: 5. Desimaltall: plassverdi, sammenligning, pluss og minus

Generator: `{"type":"decop","op":"add","dp":[1,2],"cross":["no","yes"]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **8,76 + 13,15** = **21,91** — feilsvar: 2,191, 22,01, 21,81, 219,1  
   Forklaring: 8,76 + 13,15 = 21,91  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_
2. **5,6 + 11,9** = **17,5** — feilsvar: 16,15, 1,75, 17,6, 17,4  
   Forklaring: 5,6 + 11,9 = 17,5  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:1dp:yes_
3. **7,25 + 19,32** = **26,57** — feilsvar: 2,657, 26,67, 26,47, 265,7  
   Forklaring: 7,25 + 19,32 = 26,57  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_
4. **1,1 + 8,8** = **9,9** — feilsvar: 0,99, 10, 9,8, 99  
   Forklaring: 1,1 + 8,8 = 9,9  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:1dp:no_
5. **18,7 + 5,2** = **23,9** — feilsvar: 2,39, 24, 23,8, 239  
   Forklaring: 18,7 + 5,2 = 23,9  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:1dp:no_
6. **18,2 + 9,4** = **27,6** — feilsvar: 2,76, 27,7, 27,5, 276  
   Forklaring: 18,2 + 9,4 = 27,6  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:1dp:no_
7. **9,47 + 10,53** = **20** — feilsvar: 2, 20,1, 19,9, 200  
   Forklaring: 9,47 + 10,53 = 20  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:yes_
8. **5,62 + 8,02** = **13,64** — feilsvar: 1,364, 13,74, 13,54, 136,4  
   Forklaring: 5,62 + 8,02 = 13,64  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_
9. **10,4 + 18,2** = **28,6** — feilsvar: 2,86, 28,7, 28,5, 286  
   Forklaring: 10,4 + 18,2 = 28,6  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:1dp:no_
10. **12,2 + 20,9** = **33,1** — feilsvar: 32,11, 3,31, 33,2, 33  
   Forklaring: 12,2 + 20,9 = 33,1  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:1dp:yes_

## 🧪 Minus med desimaltall

Kompetansemål: 5. Desimaltall: plassverdi, sammenligning, pluss og minus

Generator: `{"type":"decop","op":"sub","dp":[1,2],"cross":["no","yes"]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **20,01 − 7,15** = **12,86** — feilsvar: 13,14, 13,86, 12,76, 12,96  
   Forklaring: 20,01 − 7,15 = 12,86  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:yes_
2. **19,8 − 5,3** = **14,5** — feilsvar: 15,5, 14,4, 14,6  
   Forklaring: 19,8 − 5,3 = 14,5  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:1dp:no_
3. **16,1 − 2,4** = **13,7** — feilsvar: 14,3, 14,7, 13,6, 13,8  
   Forklaring: 16,1 − 2,4 = 13,7  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:1dp:yes_
4. **14,08 − 9,98** = **4,1** — feilsvar: 5,9, 5,1, 4, 4,2  
   Forklaring: 14,08 − 9,98 = 4,1  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:yes_
5. **19,9 − 14,9** = **5** — feilsvar: 6, 4,9, 5,1  
   Forklaring: 19,9 − 14,9 = 5  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:1dp:no_
6. **18,04 − 11,89** = **6,15** — feilsvar: 7,85, 7,15, 6,05, 6,25  
   Forklaring: 18,04 − 11,89 = 6,15  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:yes_
7. **10,5 − 7,6** = **2,9** — feilsvar: 3,1, 3,9, 2,8, 3  
   Forklaring: 10,5 − 7,6 = 2,9  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:1dp:yes_
8. **20,18 − 7,24** = **12,94** — feilsvar: 13,06, 13,94, 12,84, 13,04  
   Forklaring: 20,18 − 7,24 = 12,94  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:yes_
9. **17,66 − 3,39** = **14,27** — feilsvar: 15,27, 14,17, 14,37  
   Forklaring: 17,66 − 3,39 = 14,27  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:no_
10. **19,5 − 15,2** = **4,3** — feilsvar: 5,3, 4,2, 4,4  
   Forklaring: 19,5 − 15,2 = 4,3  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:1dp:no_

# Grein: 📖 Regneregler og tekst

## 📏 Regnerekkefølge

Kompetansemål: 6. Regnerekkefølge, enkle likninger og tekstoppgaver

Generator: `{"type":"order","kinds":["mulfirst","mulfirst2","paren","divfirst"],"sizes":["s","m"]}`

8 fakta. Stasjonens oppgavetekst: «Regn ut (husk regnerekkefølgen)»

1. **12 + 6 : 2** = **15** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 9, 16, 14  
   Forklaring: Dele før pluss: 6 : 2 = 3, så 12 + 3 = 15  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:divfirst:s_
2. **37 − 6 · 5** = **7** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 155, 8, 6  
   Forklaring: Gange før minus: 6 · 5 = 30, så 37 − 30 = 7  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:mulfirst2:m_
3. **2 + 3 · 2** = **8** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 10, 9, 7  
   Forklaring: Gange før pluss: 3 · 2 = 6, så 2 + 6 = 8  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:mulfirst:s_
4. **38 + 36 : 6** = **44** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 45, 43  
   Forklaring: Dele før pluss: 36 : 6 = 6, så 38 + 6 = 44  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:divfirst:m_
5. **(39 + 5) · 5** = **220** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 64, 221, 219  
   Forklaring: Parentes først: 39 + 5 = 44, så 44 · 5 = 220  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:paren:m_
6. **6 · 2 + 3** = **15** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 30, 16, 14  
   Forklaring: Gange før pluss: 6 · 2 = 12, så 3 + 12 = 15  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:mulfirst:m_
7. **19 − 5 · 2** = **9** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 28, 10, 8  
   Forklaring: Gange før minus: 5 · 2 = 10, så 19 − 10 = 9  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:mulfirst2:m_
8. **28 + 40 : 5** = **36** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 37, 35  
   Forklaring: Dele før pluss: 40 : 5 = 8, så 28 + 8 = 36  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:divfirst:m_
9. **14 − 4 · 2** = **6** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 20, 7, 5  
   Forklaring: Gange før minus: 4 · 2 = 8, så 14 − 8 = 6  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:mulfirst2:m_
10. **9 ·(25 + 9)** = **306** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 234, 307, 305  
   Forklaring: Parentes først: 25 + 9 = 34, så 34 · 9 = 306  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:paren:m_

## 🕵️ Finn x

Kompetansemål: 6. Regnerekkefølge, enkle likninger og tekstoppgaver

Generator: `{"type":"eq","forms":["xplus","xminus","timesx","xdiv"]}`

8 fakta. Stasjonens oppgavetekst: «Finn x»

1. **34 + x = 59** = **25** _(Finn x)_ — feilsvar: 93, 60, 26  
   Forklaring: x = 59 − 34 = 25  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:l_
2. **x : 2 = 10** = **20** _(Finn x)_ — feilsvar: 5, 22, 12, 18  
   Forklaring: x = 10 · 2 = 20  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xdiv:l_
3. **x : 5 = 2** = **10** _(Finn x)_ — feilsvar: 15, 7, 5  
   Forklaring: x = 2 · 5 = 10  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xdiv:s_
4. **7 + x = 17** = **10** _(Finn x)_ — feilsvar: 24, 18, 11  
   Forklaring: x = 17 − 7 = 10  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:s_
5. **x : 3 = 4** = **12** _(Finn x)_ — feilsvar: 15, 7, 9  
   Forklaring: x = 4 · 3 = 12  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xdiv:s_
6. **47 + x = 72** = **25** _(Finn x)_ — feilsvar: 119, 73, 26  
   Forklaring: x = 72 − 47 = 25  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:l_
7. **x : 6 = 2** = **12** _(Finn x)_ — feilsvar: 18, 8, 6  
   Forklaring: x = 2 · 6 = 12  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xdiv:l_
8. **x · 2 = 14** = **7** _(Finn x)_ — feilsvar: 12, 16, 8, 6  
   Forklaring: x = 14 : 2 = 7  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:timesx:s_
9. **x · 5 = 10** = **2** _(Finn x)_ — feilsvar: 5, 15, 3, 1  
   Forklaring: x = 10 : 5 = 2  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:timesx:s_
10. **2 + x = 8** = **6** _(Finn x)_ — feilsvar: 10, 9, 7  
   Forklaring: x = 8 − 2 = 6  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:s_

## 📝 Tekstoppgaver

Kompetansemål: 6. Regnerekkefølge, enkle likninger og tekstoppgaver

Generator: `{"type":"story","ops":["join","take","buy2","muladd","groups","share","packs","rest","fracof","decsub"],"sizes":["m"]}`

10 fakta. Stasjonens oppgavetekst: «Les og regn ut»

1. **Magnus har 28 steiner. Han gir bort 18. Hvor mange har han igjen?** = **10** _(Les og regn ut)_ — feilsvar: 46, 20, 0, 11  
   Forklaring: 28 − 18 = 10  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:m_
2. **Et tau er 6,9 m. Nora klipper av 4,3 m. Hvor mange meter er igjen?** = **2,6** _(Les og regn ut)_ — feilsvar: 11,2, 3,6, 1,6, 26  
   Forklaring: 6,9 − 4,3 = 2,6  
   Hint: Sett kommaene under hverandre  
   _fakta-id: story:decsub:m_
3. **56 fotballkort pakkes i esker med 8 i hver. Hvor mange esker trengs?** = **7** _(Les og regn ut)_ — feilsvar: 8, 48, 6, 64  
   Forklaring: 56 : 8 = 7  
   Hint: Hvor mange ganger går tallet opp? Del  
   _fakta-id: story:packs:m_
4. **Ella har 57 blyanter. Hun gir bort 32. Hvor mange har hun igjen?** = **25** _(Les og regn ut)_ — feilsvar: 89, 35, 15, 26  
   Forklaring: 57 − 32 = 25  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:m_
5. **Sara har 23 fotballkort. Hun får 31 til. Hvor mange har hun nå?** = **54** _(Les og regn ut)_ — feilsvar: 8, 64, 44, 713  
   Forklaring: 23 + 31 = 54  
   Hint: Får flere – legg sammen  
   _fakta-id: story:join:m_
6. **Jonas har 64 ballonger. Han gir bort 36. Hvor mange har han igjen?** = **28** _(Les og regn ut)_ — feilsvar: 100, 38, 18, 29  
   Forklaring: 64 − 36 = 28  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:m_
7. **Emil har 36 klistremerker. Han gir bort 2/4 av dem. Hvor mange gir han bort?** = **18** _(Les og regn ut)_ — feilsvar: 9, 72, 27, 19  
   Forklaring: 36 : 4 = 9, og 9 · 2 = 18  
   Hint: Del i 4 like deler  
   _fakta-id: story:fracof:m_
8. **En pakke har 7 ballonger. Lars kjøper 7 pakker og får 7 ballonger i tillegg. Hvor mange har han nå?** = **56** _(Les og regn ut)_ — feilsvar: 49, 98, 21, 42  
   Forklaring: 7 · 7 = 49, og 49 + 7 = 56  
   Hint: Først gange, så pluss  
   _fakta-id: story:muladd:m_
9. **Sara har 25 fotballkort. Hun gir bort 12. Hvor mange har hun igjen?** = **13** _(Les og regn ut)_ — feilsvar: 37, 23, 3, 14  
   Forklaring: 25 − 12 = 13  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:m_
10. **15 fotballkort pakkes i kasser med 5 i hver. Hvor mange kasser trengs?** = **3** _(Les og regn ut)_ — feilsvar: 5, 10, 4, 2  
   Forklaring: 15 : 5 = 3  
   Hint: Hvor mange ganger går tallet opp? Del  
   _fakta-id: story:packs:m_

## 🐉 Ilddragen (portvokter: blander alt)

215 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **3/10 − 2/10** = **1/10** — feilsvar: 1/20, 2/10  
   Forklaring: Nevneren er lik, så vi regner bare teller: 3 − 2 = 1, altså 1/10  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:10_
2. **16,6 − 14,6** = **2** — feilsvar: 3, 1,9, 2,1  
   Forklaring: 16,6 − 14,6 = 2  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:1dp:no_
3. **42 : 2** = **21** — feilsvar: 22, 20, 31, 11  
   Forklaring: 42 : 2 = 21 (40 : 2 = 20, 2 : 2 = 1)  
   Hint: Del opp: 40 + 2 : 2  
   _fakta-id: divbig:23456789:11-99:easy:11-39_
4. **5 · 4** = **20** — feilsvar: 25, 15, 24, 16  
   Forklaring: 5 · 4 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_
5. **2 · 7** = **14** — feilsvar: 16, 12, 21, 7  
   Forklaring: 2 · 7 = 14 (10 + 4 = 14)  
   Hint: Tenk 5 · 2 + 2 · 2  
   _fakta-id: mul:2x7_
6. **Rund av 75 095 til nærmeste tusen** = **75 000** _(Avrunding)_ — feilsvar: 76 000, 75 100, 80 000, 75 090  
   Forklaring: 75 095 ligger nærmest 75 000  
   Hint: Se på sifferet til høyre for tusenplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1000:down_
7. **30 · 1000** = **30000** — feilsvar: 300 000, 3000, 1030, 30 001  
   Forklaring: 30 · 1000 = 30 000: sifrene flytter 3 plasser til venstre  
   Hint: Legg til 3 nuller (sifrene flytter til venstre)  
   _fakta-id: mul10:x1000:z_
8. **Hvor mange 8-ere går opp i 101?** = **12** _(Hele ganger)_ — feilsvar: 13, 11, 5, 17  
   Forklaring: 8 · 12 = 96, og 101 − 96 = 5 er til overs  
   Hint: Hvor langt kommer du i tabellen uten å gå forbi?  
   _fakta-id: divrem:quot:8:2-12_
9. **5/9 − 1/9** = **4/9** — feilsvar: 4/18, 5/9, 3/9  
   Forklaring: Nevneren er lik, så vi regner bare teller: 5 − 1 = 4, altså 4/9  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:9_
10. **x : 3 = 7** = **21** _(Finn x)_ — feilsvar: 24, 10, 18  
   Forklaring: x = 7 · 3 = 21  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xdiv:s_

