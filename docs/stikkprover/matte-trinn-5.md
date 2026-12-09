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

1. **66 024** = **2** _(Hvilket siffer står på tierplassen?)_ — feilsvar: 0, 4, 6  
   Forklaring: I 66 024 står 2 på tierplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:5d_
2. **39 966** = **6** _(Hvilket siffer står på tierplassen?)_ — feilsvar: 9  
   Forklaring: I 39 966 står 6 på tierplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:5d_
3. **79 338** = **3** _(Hvilket siffer står på tierplassen?)_ — feilsvar: 8, 9  
   Forklaring: I 79 338 står 3 på tierplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:5d_
4. **58 355** = **8** _(Hvilket siffer står på tusenplassen?)_ — feilsvar: 5, 3  
   Forklaring: I 58 355 står 8 på tusenplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:5d_
5. **Verdien av 7 i 51 793** = **700** _(Hva er verdien?)_ — feilsvar: 7, 7000, 70  
   Forklaring: 7 står på hundreplassen, så verdien er 700  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:5d_
6. **75 837** = **8** _(Hvilket siffer står på hundreplassen?)_ — feilsvar: 5, 3, 7  
   Forklaring: I 75 837 står 8 på hundreplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:5d_
7. **80 148** = **8** _(Hvilket siffer står på titusenplassen?)_ — feilsvar: 0  
   Forklaring: I 80 148 står 8 på titusenplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:5d_
8. **Verdien av 5 i 958 607** = **50 000** _(Hva er verdien?)_ — feilsvar: 5, 500 000, 5000  
   Forklaring: 5 står på titusenplassen, så verdien er 50 000  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:6d_
9. **46 556** = **46** _(Hvor mange hele tusener er det i tallet?)_ — feilsvar: 6, 4, 465, 556  
   Forklaring: 46 556 : 1000 = 46 (rest 556)  
   Hint: Se bort fra sifrene til høyre for tusenplassen  
   _fakta-id: place:count:5d_
10. **85 425** = **5** _(Hvilket siffer står på tusenplassen?)_ — feilsvar: 8, 4  
   Forklaring: I 85 425 står 5 på tusenplassen  
   Hint: Tell plassene fra høyre: ener, tier, hundrere …  
   _fakta-id: place:digit:5d_

## ⚖️ Størst eller minst?

Kompetansemål: 1. Store tall: plassverdi, sammenligning og avrunding til 100 000 og mer

Generator: `{"type":"compare","kind":"int","digits":[4,5,6]}`

15 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **8577 ? 8537** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 8577 > 8537  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:5d:mid_
2. **28 032 ? 82 032** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 28 032 < 82 032  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:5d:swap_
3. **52 817 ? 52 811** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 52 817 > 52 811  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:5d:late_
4. **6172 ? 1672** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 6172 > 1672  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:swap_
5. **2355 ? 2005** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 2355 > 2005  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:mid_
6. **185 957 ? 815 957** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 185 957 < 815 957  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:6d:swap_
7. **9660 ? 9120** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 9660 > 9120  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:6d:mid_
8. **8588 ? 83 473** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 8588 < 83 473  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:5d:len_
9. **45 014 ? 45 017** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 45 014 < 45 017  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:5d:late_
10. **38 848 ? 38 840** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 38 848 > 38 840  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:5d:late_

## 🎯 Rund av

Kompetansemål: 1. Store tall: plassverdi, sammenligning og avrunding til 100 000 og mer

Generator: `{"type":"round","to":[10,100,1000],"range":[100,99999]}`

12 fakta. Stasjonens oppgavetekst: «Avrunding»

1. **Rund av 4695 til nærmeste tier** = **4700** _(Avrunding)_ — feilsvar: 4690, 4695  
   Forklaring: 4695 ligger midt mellom 4690 og 4700. 5 eller mer runder opp, til 4700  
   Hint: Se på sifferet til høyre for tierplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:10:carry_
2. **Rund av 49 899 til nærmeste tusen** = **50 000** _(Avrunding)_ — feilsvar: 49 000, 49 900, 49 890  
   Forklaring: 49 899 ligger nærmest 50 000  
   Hint: Se på sifferet til høyre for tusenplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1000:carry_
3. **Rund av 5250 til nærmeste hundre** = **5300** _(Avrunding)_ — feilsvar: 5200, 5250, 5000  
   Forklaring: 5250 ligger midt mellom 5200 og 5300. 5 eller mer runder opp, til 5300  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:half_
4. **Rund av 19 794 til nærmeste tusen** = **20 000** _(Avrunding)_ — feilsvar: 19 000, 19 800, 19 790  
   Forklaring: 19 794 ligger nærmest 20 000  
   Hint: Se på sifferet til høyre for tusenplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1000:up_
5. **Rund av 4835 til nærmeste hundre** = **4800** _(Avrunding)_ — feilsvar: 4900, 4840, 5000, 4830  
   Forklaring: 4835 ligger nærmest 4800  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:down_
6. **Rund av 1234 til nærmeste hundre** = **1200** _(Avrunding)_ — feilsvar: 1300, 1230, 1000  
   Forklaring: 1234 ligger nærmest 1200  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:down_
7. **Rund av 979 til nærmeste hundre** = **1000** _(Avrunding)_ — feilsvar: 900, 980, 970  
   Forklaring: 979 ligger nærmest 1000  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:carry_
8. **Rund av 9733 til nærmeste tusen** = **10 000** _(Avrunding)_ — feilsvar: 9000, 9700, 9730  
   Forklaring: 9733 ligger nærmest 10 000  
   Hint: Se på sifferet til høyre for tusenplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1000:carry_
9. **Rund av 60 500 til nærmeste tusen** = **61 000** _(Avrunding)_ — feilsvar: 60 000, 60 500  
   Forklaring: 60 500 ligger midt mellom 60 000 og 61 000. 5 eller mer runder opp, til 61 000  
   Hint: Se på sifferet til høyre for tusenplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1000:half_
10. **Rund av 2667 til nærmeste hundre** = **2700** _(Avrunding)_ — feilsvar: 2600, 2670, 3000, 2660  
   Forklaring: 2667 ligger nærmest 2700  
   Hint: Se på sifferet til høyre for hundreplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:100:up_

## 🔭 Overslag

Kompetansemål: 2. Overslag og regning med store tall (pluss og minus)

Generator: `{"type":"estimate","kinds":["add2","sub2","add3","sub3"]}`

4 fakta. Stasjonens oppgavetekst: «Hvilket overslag passer best?»

1. **66 + 80 ≈ ?** = **150** _(Hvilket overslag passer best?)_ — valg: 15 150 450 650  
   Forklaring: 66 ≈ 70 og 80 ≈ 80, så 70 + 80 = 150  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:add2_
2. **72 − 19 ≈ ?** = **50** _(Hvilket overslag passer best?)_ — valg: 30 50 100 500  
   Forklaring: 72 ≈ 70 og 19 ≈ 20, så 70 − 20 = 50  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:sub2_
3. **81 − 61 ≈ ?** = **20** _(Hvilket overslag passer best?)_ — valg: 2 20 40 200  
   Forklaring: 81 ≈ 80 og 61 ≈ 60, så 80 − 60 = 20  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:sub2_
4. **465 − 304 ≈ ?** = **200** _(Hvilket overslag passer best?)_ — valg: 20 200 400 700  
   Forklaring: 465 ≈ 500 og 304 ≈ 300, så 500 − 300 = 200  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_
5. **91 − 76 ≈ ?** = **10** _(Hvilket overslag passer best?)_ — valg: 1 10 60 100  
   Forklaring: 91 ≈ 90 og 76 ≈ 80, så 90 − 80 = 10  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:sub2_
6. **41 + 63 ≈ ?** = **100** _(Hvilket overslag passer best?)_ — valg: 100 200 300 1000  
   Forklaring: 41 ≈ 40 og 63 ≈ 60, så 40 + 60 = 100  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:add2_
7. **434 + 407 ≈ ?** = **800** _(Hvilket overslag passer best?)_ — valg: 800 1000 1100 1600  
   Forklaring: 434 ≈ 400 og 407 ≈ 400, så 400 + 400 = 800  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:add3_
8. **253 − 178 ≈ ?** = **100** _(Hvilket overslag passer best?)_ — valg: 10 100 300 600  
   Forklaring: 253 ≈ 300 og 178 ≈ 200, så 300 − 200 = 100  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_
9. **214 + 708 ≈ ?** = **900** _(Hvilket overslag passer best?)_ — valg: 90 400 900 1100  
   Forklaring: 214 ≈ 200 og 708 ≈ 700, så 200 + 700 = 900  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:add3_
10. **77 + 42 ≈ ?** = **120** _(Hvilket overslag passer best?)_ — valg: 12 120 240 420  
   Forklaring: 77 ≈ 80 og 42 ≈ 40, så 80 + 40 = 120  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:add2_

## 🎲 Blandet: tall (blandestasjon)

Blander: Store tall: siffer og verdi, Størst eller minst?, Rund av, Overslag

37 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **7446 ? 52 775** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 7446 < 52 775  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:5d:len_
2. **854 590** = **8** _(Hvor mange hele hundretusener er det i tallet?)_ — feilsvar: 0, 85, 54 590  
   Forklaring: 854 590 : 100 000 = 8 (rest 54 590)  
   Hint: Se bort fra sifrene til høyre for hundretusenplassen  
   _fakta-id: place:count:6d_
3. **800 511 ? 334 755** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 800 511 > 334 755  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:6d:head_
4. **468 005 ? 468 000** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 468 005 > 468 000  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:6d:late_
5. **6572 ? 96 465** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 6572 < 96 465  
   Hint: Flest siffer betyr størst tall  
   _fakta-id: cmp:int:5d:len_
6. **8577 ? 6422** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 8577 > 6422  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:head_
7. **7105 ? 7435** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 7105 < 7435  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:6d:mid_
8. **263 − 147 ≈ ?** = **200** _(Hvilket overslag passer best?)_ — valg: 200 500 700 2000  
   Forklaring: 263 ≈ 300 og 147 ≈ 100, så 300 − 100 = 200  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_
9. **7067 ? 7076** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 7067 < 7076  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:4d:swap_
10. **94 701 ? 94 707** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 94 701 < 94 707  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:5d:late_

# Grein: ➕ Pluss og minus

## 🌋 Pluss med store tall

Kompetansemål: 2. Overslag og regning med store tall (pluss og minus)

Generator: `{"type":"add","a":[1001,8999],"b":[101,8999],"cross":["no","ones","tens"],"maxSum":9999}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **1194 + 2108** = **3302** — feilsvar: 3292, 3312, 3303, 3301  
   Forklaring: 1194 + 2000 = 3194, 3194 + 100 = 3294, 3294 + 8 = 3302  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:tens:1001-4999_
2. **5805 + 1127** = **6932** — feilsvar: 6922, 6942, 6933, 6931  
   Forklaring: 5805 + 1000 = 6805, 6805 + 100 = 6905, 6905 + 20 = 6925, 6925 + 7 = 6932  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:ones:5000-8999_
3. **1709 + 4583** = **6292** — feilsvar: 5282, 6282, 6302, 6293  
   Forklaring: 1709 + 4000 = 5709, 5709 + 500 = 6209, 6209 + 80 = 6289, 6289 + 3 = 6292  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:tens:1001-4999_
4. **1419 + 1234** = **2653** — feilsvar: 2643, 2663, 2654, 2652  
   Forklaring: 1419 + 1000 = 2419, 2419 + 200 = 2619, 2619 + 30 = 2649, 2649 + 4 = 2653  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:ones:1001-4999_
5. **3729 + 6028** = **9757** — feilsvar: 9747, 9767, 9758, 9756  
   Forklaring: 3729 + 6000 = 9729, 9729 + 20 = 9749, 9749 + 8 = 9757  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:ones:1001-4999_
6. **5953 + 2018** = **7971** — feilsvar: 7961, 7981, 7972, 7970  
   Forklaring: 5953 + 2000 = 7953, 7953 + 10 = 7963, 7963 + 8 = 7971  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:ones:5000-8999_
7. **3171 + 2220** = **5391** — feilsvar: 5392, 5390, 5401, 5381  
   Forklaring: 3171 + 2000 = 5171, 5171 + 200 = 5371, 5371 + 20 = 5391  
   Hint: Legg til tierne først  
   _fakta-id: add:1001-8999+101-8999:no:1001-4999_
8. **4120 + 4335** = **8455** — feilsvar: 8456, 8454, 8465, 8445  
   Forklaring: 4120 + 4000 = 8120, 8120 + 300 = 8420, 8420 + 30 = 8450, 8450 + 5 = 8455  
   Hint: Legg til tierne først  
   _fakta-id: add:1001-8999+101-8999:no:1001-4999_
9. **2028 + 3022** = **5050** — feilsvar: 5040, 5060, 5051, 5049  
   Forklaring: 2028 + 3000 = 5028, 5028 + 20 = 5048, 5048 + 2 = 5050  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:ones:1001-4999_
10. **1122 + 1542** = **2664** — feilsvar: 2665, 2663, 2674, 2654  
   Forklaring: 1122 + 1000 = 2122, 2122 + 500 = 2622, 2622 + 40 = 2662, 2662 + 2 = 2664  
   Hint: Legg til tierne først, så enerne  
   _fakta-id: add:1001-8999+101-8999:no:1001-4999_

## 🔥 Minus med store tall

Kompetansemål: 2. Overslag og regning med store tall (pluss og minus)

Generator: `{"type":"sub","a":[1001,9999],"b":[101,8999],"cross":["no","ones","tens"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **4006 − 2926** = **1080** — feilsvar: 2920, 1090, 1070, 1081  
   Forklaring: 4006 − 2000 = 2006, 2006 − 900 = 1106, 1106 − 20 = 1086, 1086 − 6 = 1080  
   Hint: Trekk fra 2920 først, så 6  
   _fakta-id: sub:1001-9999-101-8999:tens:1001-5499_
2. **2589 − 1195** = **1394** — feilsvar: 1414, 1404, 1384, 1395  
   Forklaring: 2589 − 1000 = 1589, 1589 − 100 = 1489, 1489 − 90 = 1399, 1399 − 5 = 1394  
   Hint: Trekk fra 1190 først, så 5  
   _fakta-id: sub:1001-9999-101-8999:tens:1001-5499_
3. **8130 − 3272** = **4858** — feilsvar: 5142, 4868, 4848, 4859  
   Forklaring: 8130 − 3000 = 5130, 5130 − 200 = 4930, 4930 − 70 = 4860, 4860 − 2 = 4858  
   Hint: Trekk fra 3270 først, så 2  
   _fakta-id: sub:1001-9999-101-8999:tens:5500-9999_
4. **9867 − 2536** = **7331** — feilsvar: 7332, 7330, 7341, 7321  
   Forklaring: 9867 − 2000 = 7867, 7867 − 500 = 7367, 7367 − 30 = 7337, 7337 − 6 = 7331  
   Hint: Trekk fra 2530 først, så 6  
   _fakta-id: sub:1001-9999-101-8999:no:5500-9999_
5. **7073 − 5221** = **1852** — feilsvar: 2252, 1862, 1842, 1853  
   Forklaring: 7073 − 5000 = 2073, 2073 − 200 = 1873, 1873 − 20 = 1853, 1853 − 1 = 1852  
   Hint: Trekk fra 5220 først, så 1  
   _fakta-id: sub:1001-9999-101-8999:tens:5500-9999_
6. **1680 − 353** = **1327** — feilsvar: 1333, 1337, 1317, 1328  
   Forklaring: 1680 − 300 = 1380, 1380 − 50 = 1330, 1330 − 3 = 1327  
   Hint: Trekk fra 350 først, så 3  
   _fakta-id: sub:1001-9999-101-8999:ones:1001-5499_
7. **9897 − 5607** = **4290** — feilsvar: 4291, 4289, 4300, 4280  
   Forklaring: 9897 − 5000 = 4897, 4897 − 600 = 4297, 4297 − 7 = 4290  
   Hint: Trekk fra 5600 først, så 7  
   _fakta-id: sub:1001-9999-101-8999:no:5500-9999_
8. **3143 − 112** = **3031** — feilsvar: 3032, 3030, 3041, 3021  
   Forklaring: 3143 − 100 = 3043, 3043 − 10 = 3033, 3033 − 2 = 3031  
   Hint: Trekk fra 110 først, så 2  
   _fakta-id: sub:1001-9999-101-8999:no:1001-5499_
9. **4307 − 599** = **3708** — feilsvar: 4292, 3718, 3698, 3709  
   Forklaring: 4307 − 500 = 3807, 3807 − 90 = 3717, 3717 − 9 = 3708  
   Hint: Trekk fra 590 først, så 9  
   _fakta-id: sub:1001-9999-101-8999:tens:1001-5499_
10. **2464 − 1430** = **1034** — feilsvar: 1035, 1033, 1044, 1024  
   Forklaring: 2464 − 1000 = 1464, 1464 − 400 = 1064, 1064 − 30 = 1034  
   Hint: Trekk fra tierne først  
   _fakta-id: sub:1001-9999-101-8999:no:1001-5499_

# Grein: ✖️ Gange og dele

## 🔁 Repetisjon: gangetabellen

Kompetansemål: 3. Gange og dele: gangetabellen, med 10, 100 og 1000, flersifrede tall og rest

Generator: `{"type":"mul","a":[2,9],"b":[2,9]}`

36 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **5 · 8** = **40** — feilsvar: 45, 35, 48, 32  
   Forklaring: 5 · 8 = 40 (4 · 5 = 20, og dobbelt av 20 er 40)  
   Hint: Tenk dobbelt av 4 · 5  
   _fakta-id: mul:5x8_
2. **7 · 7** = **49** — feilsvar: 56, 42, 48, 14  
   Forklaring: 7 · 7 = 49 (35 + 14 = 49)  
   Hint: Tenk 5 · 7 + 2 · 7  
   _fakta-id: mul:7x7_
3. **2 · 5** = **10** — feilsvar: 12, 8, 15, 5  
   Forklaring: 2 · 5 = 10 (5 + 5 = 10)  
   Hint: Tenk dobbelt av 5  
   _fakta-id: mul:2x5_
4. **6 · 7** = **42** — feilsvar: 48, 36, 49, 35  
   Forklaring: 6 · 7 = 42 (30 + 12 = 42)  
   Hint: Tenk 5 · 6 + 2 · 6  
   _fakta-id: mul:6x7_
5. **5 · 7** = **35** — feilsvar: 40, 30, 42, 28  
   Forklaring: 5 · 7 = 35 (25 + 10 = 35)  
   Hint: Tenk 5 · 5 + 2 · 5  
   _fakta-id: mul:5x7_
6. **4 · 5** = **20** — feilsvar: 24, 16, 25, 15  
   Forklaring: 4 · 5 = 20 (2 · 5 = 10, og dobbelt av 10 er 20)  
   Hint: Tenk dobbelt av 2 · 5  
   _fakta-id: mul:4x5_
7. **6 · 6** = **36** — feilsvar: 42, 30, 35, 12  
   Forklaring: 6 · 6 = 36 (3 · 6 = 18, og dobbelt av 18 er 36)  
   Hint: Tenk dobbelt av 3 · 6  
   _fakta-id: mul:6x6_
8. **6 · 8** = **48** — feilsvar: 54, 42, 56, 40  
   Forklaring: 6 · 8 = 48 (4 · 6 = 24, og dobbelt av 24 er 48)  
   Hint: Tenk dobbelt av 4 · 6  
   _fakta-id: mul:6x8_
9. **9 · 5** = **45** — feilsvar: 54, 36, 50, 40  
   Forklaring: 9 · 5 = 45 (50 − 5 = 45)  
   Hint: Tenk 10 · 5 − 5  
   _fakta-id: mul:5x9_
10. **5 · 3** = **15** — feilsvar: 20, 10, 18, 12  
   Forklaring: 5 · 3 = 15 (10 + 5 = 15)  
   Hint: Tenk 2 · 5 + 5  
   _fakta-id: mul:3x5_

## 💯 Gange og dele med 10, 100, 1000

Kompetansemål: 3. Gange og dele: gangetabellen, med 10, 100 og 1000, flersifrede tall og rest

Generator: `{"type":"mul10","k":[10,100,1000],"dir":["mul","div"]}`

12 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **40 000 : 1000** = **40** — feilsvar: 400, 4, 41, 39  
   Forklaring: 40 000 : 1000 = 40: sifrene flytter 3 plasser til høyre  
   Hint: Stryk 3 nuller (sifrene flytter til høyre)  
   _fakta-id: mul10:d1000:z_
2. **19 · 10** = **190** — feilsvar: 1900, 19, 29, 191  
   Forklaring: 19 · 10 = 190: sifrene flytter 1 plass til venstre  
   Hint: Legg til en null (sifrene flytter til venstre)  
   _fakta-id: mul10:x10_
3. **920 : 10** = **92** — feilsvar: 920, 9, 93, 91  
   Forklaring: 920 : 10 = 92: sifrene flytter 1 plass til høyre  
   Hint: Stryk en null (sifrene flytter til høyre)  
   _fakta-id: mul10:d10_
4. **92 · 10** = **920** — feilsvar: 9200, 92, 102, 921  
   Forklaring: 92 · 10 = 920: sifrene flytter 1 plass til venstre  
   Hint: Legg til en null (sifrene flytter til venstre)  
   _fakta-id: mul10:x10_
5. **40 : 10** = **4** — feilsvar: 40, 5, 3  
   Forklaring: 40 : 10 = 4: sifrene flytter 1 plass til høyre  
   Hint: Stryk en null (sifrene flytter til høyre)  
   _fakta-id: mul10:d10_
6. **70 · 100** = **7000** — feilsvar: 70 000, 700, 170, 7001  
   Forklaring: 70 · 100 = 7000: sifrene flytter 2 plasser til venstre  
   Hint: Legg til 2 nuller (sifrene flytter til venstre)  
   _fakta-id: mul10:x100:z_
7. **10 · 100** = **1000** — feilsvar: 10 000, 100, 110, 1001  
   Forklaring: 10 · 100 = 1000: sifrene flytter 2 plasser til venstre  
   Hint: Legg til 2 nuller (sifrene flytter til venstre)  
   _fakta-id: mul10:x100:z_
8. **760 : 10** = **76** — feilsvar: 760, 7, 77, 75  
   Forklaring: 760 : 10 = 76: sifrene flytter 1 plass til høyre  
   Hint: Stryk en null (sifrene flytter til høyre)  
   _fakta-id: mul10:d10_
9. **380 : 10** = **38** — feilsvar: 380, 3, 39, 37  
   Forklaring: 380 : 10 = 38: sifrene flytter 1 plass til høyre  
   Hint: Stryk en null (sifrene flytter til høyre)  
   _fakta-id: mul10:d10_
10. **39 000 : 1000** = **39** — feilsvar: 390, 3, 40, 38  
   Forklaring: 39 000 : 1000 = 39: sifrene flytter 3 plasser til høyre  
   Hint: Stryk 3 nuller (sifrene flytter til høyre)  
   _fakta-id: mul10:d1000_

## 🧮 Gange: store tall

Kompetansemål: 3. Gange og dele: gangetabellen, med 10, 100 og 1000, flersifrede tall og rest

Generator: `{"type":"mulbig","a":[11,99],"b":[2,9],"bands":3}`

5 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **23 · 2** = **46** — feilsvar: 10, 56, 36  
   Forklaring: 23 · 2 = 46 (20 · 2 = 40, 3 · 2 = 6, til sammen 46)  
   Hint: Del opp 23: 20 + 3  
   _fakta-id: mulbig:11-99x2-9:no:11-39_
2. **15 · 2** = **30** — feilsvar: 20, 12, 40  
   Forklaring: 15 · 2 = 30 (10 · 2 = 20, 5 · 2 = 10, til sammen 30)  
   Hint: Del opp 15: 10 + 5  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
3. **29 · 5** = **145** — feilsvar: 5, 55, 155, 135  
   Forklaring: 29 · 5 = 145 (20 · 5 = 100, 9 · 5 = 45, til sammen 145)  
   Hint: Del opp 29: 20 + 9  
   _fakta-id: mulbig:11-99x2-9:yes:11-39_
4. **55 · 7** = **385** — feilsvar: 55, 70, 395, 375  
   Forklaring: 55 · 7 = 385 (50 · 7 = 350, 5 · 7 = 35, til sammen 385)  
   Hint: Del opp 55: 50 + 5  
   _fakta-id: mulbig:11-99x2-9:yes:40-69_
5. **61 · 4** = **244** — feilsvar: 44, 28, 254, 234  
   Forklaring: 61 · 4 = 244 (60 · 4 = 240, 1 · 4 = 4, til sammen 244)  
   Hint: Del opp 61: 60 + 1  
   _fakta-id: mulbig:11-99x2-9:yes:40-69_
6. **41 · 2** = **82** — feilsvar: 10, 92, 72  
   Forklaring: 41 · 2 = 82 (40 · 2 = 80, 1 · 2 = 2, til sammen 82)  
   Hint: Del opp 41: 40 + 1  
   _fakta-id: mulbig:11-99x2-9:no:40-69_
7. **99 · 4** = **396** — feilsvar: 66, 72, 406, 386  
   Forklaring: 99 · 4 = 396 (90 · 4 = 360, 9 · 4 = 36, til sammen 396)  
   Hint: Del opp 99: 90 + 9  
   _fakta-id: mulbig:11-99x2-9:yes:70-99_
8. **14 · 2** = **28** — feilsvar: 10, 38, 18  
   Forklaring: 14 · 2 = 28 (10 · 2 = 20, 4 · 2 = 8, til sammen 28)  
   Hint: Del opp 14: 10 + 4  
   _fakta-id: mulbig:11-99x2-9:no:11-39_
9. **67 · 3** = **201** — feilsvar: 81, 39, 211, 191  
   Forklaring: 67 · 3 = 201 (60 · 3 = 180, 7 · 3 = 21, til sammen 201)  
   Hint: Del opp 67: 60 + 7  
   _fakta-id: mulbig:11-99x2-9:yes:40-69_
10. **96 · 3** = **288** — feilsvar: 78, 45, 298, 278  
   Forklaring: 96 · 3 = 288 (90 · 3 = 270, 6 · 3 = 18, til sammen 288)  
   Hint: Del opp 96: 90 + 6  
   _fakta-id: mulbig:11-99x2-9:yes:70-99_

## 🪓 Dele: store tall

Kompetansemål: 3. Gange og dele: gangetabellen, med 10, 100 og 1000, flersifrede tall og rest

Generator: `{"type":"divbig","divisor":[2,9],"quotient":[11,99],"bands":3}`

5 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **630 : 7** = **90** — feilsvar: 91, 89, 100, 80  
   Forklaring: 630 : 7 = 90 (630 : 7 = 90)  
   Hint: Del opp: 630 : 7  
   _fakta-id: divbig:23456789:11-99:carry:70-99_
2. **208 : 4** = **52** — feilsvar: 53, 51, 62, 42  
   Forklaring: 208 : 4 = 52 (200 : 4 = 50, 8 : 4 = 2)  
   Hint: Del opp: 200 + 8 : 4  
   _fakta-id: divbig:23456789:11-99:carry:40-69_
3. **99 : 3** = **33** — feilsvar: 34, 32, 43, 23  
   Forklaring: 99 : 3 = 33 (90 : 3 = 30, 9 : 3 = 3)  
   Hint: Del opp: 90 + 9 : 3  
   _fakta-id: divbig:23456789:11-99:easy:11-39_
4. **84 : 2** = **42** — feilsvar: 43, 41, 52, 32  
   Forklaring: 84 : 2 = 42 (80 : 2 = 40, 4 : 2 = 2)  
   Hint: Del opp: 80 + 4 : 2  
   _fakta-id: divbig:23456789:11-99:easy:40-69_
5. **365 : 5** = **73** — feilsvar: 74, 72, 83, 63  
   Forklaring: 365 : 5 = 73 (350 : 5 = 70, 15 : 5 = 3)  
   Hint: Del opp: 350 + 15 : 5  
   _fakta-id: divbig:23456789:11-99:carry:70-99_
6. **84 : 2** = **42** — feilsvar: 43, 41, 52, 32  
   Forklaring: 84 : 2 = 42 (80 : 2 = 40, 4 : 2 = 2)  
   Hint: Del opp: 80 + 4 : 2  
   _fakta-id: divbig:23456789:11-99:easy:40-69_
7. **426 : 6** = **71** — feilsvar: 72, 70, 81, 61  
   Forklaring: 426 : 6 = 71 (420 : 6 = 70, 6 : 6 = 1)  
   Hint: Del opp: 420 + 6 : 6  
   _fakta-id: divbig:23456789:11-99:carry:70-99_
8. **180 : 5** = **36** — feilsvar: 37, 35, 46, 26  
   Forklaring: 180 : 5 = 36 (150 : 5 = 30, 30 : 5 = 6)  
   Hint: Del opp: 150 + 30 : 5  
   _fakta-id: divbig:23456789:11-99:carry:11-39_
9. **84 : 4** = **21** — feilsvar: 22, 20, 31, 11  
   Forklaring: 84 : 4 = 21 (80 : 4 = 20, 4 : 4 = 1)  
   Hint: Del opp: 80 + 4 : 4  
   _fakta-id: divbig:23456789:11-99:easy:11-39_
10. **240 : 4** = **60** — feilsvar: 61, 59, 70, 50  
   Forklaring: 240 : 4 = 60 (240 : 4 = 60)  
   Hint: Del opp: 240 : 4  
   _fakta-id: divbig:23456789:11-99:carry:40-69_

## 🧩 Dele med rest

Kompetansemål: 3. Gange og dele: gangetabellen, med 10, 100 og 1000, flersifrede tall og rest

Generator: `{"type":"divrem","divisor":[2,9],"quotient":[2,12]}`

16 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **33 : 6 = 5 og rest ?** = **3** _(Hva er resten?)_ — feilsvar: 5, 4, 2, 6  
   Forklaring: 6 · 5 = 30, og 33 − 30 = 3  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:6:2-12_
2. **Hvor mange 3-ere går opp i 23?** = **7** _(Hele ganger)_ — feilsvar: 8, 6, 2, 9  
   Forklaring: 3 · 7 = 21, og 23 − 21 = 2 er til overs  
   Hint: Hvor langt kommer du i tabellen uten å gå forbi?  
   _fakta-id: divrem:quot:3:2-12_
3. **23 : 6 = 3 og rest ?** = **5** _(Hva er resten?)_ — feilsvar: 3, 1, 6, 4  
   Forklaring: 6 · 3 = 18, og 23 − 18 = 5  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:6:2-12_
4. **Hvor mange 7-ere går opp i 40?** = **5** _(Hele ganger)_ — feilsvar: 6, 4, 10, 7  
   Forklaring: 7 · 5 = 35, og 40 − 35 = 5 er til overs  
   Hint: Hvor langt kommer du i tabellen uten å gå forbi?  
   _fakta-id: divrem:quot:7:2-12_
5. **Hvor mange 3-ere går opp i 38?** = **12** _(Hele ganger)_ — feilsvar: 13, 11, 2, 14  
   Forklaring: 3 · 12 = 36, og 38 − 36 = 2 er til overs  
   Hint: Hvor langt kommer du i tabellen uten å gå forbi?  
   _fakta-id: divrem:quot:3:2-12_
6. **Hvor mange 4-ere går opp i 29?** = **7** _(Hele ganger)_ — feilsvar: 8, 6, 1, 4  
   Forklaring: 4 · 7 = 28, og 29 − 28 = 1 er til overs  
   Hint: Hvor langt kommer du i tabellen uten å gå forbi?  
   _fakta-id: divrem:quot:4:2-12_
7. **93 : 8 = 11 og rest ?** = **5** _(Hva er resten?)_ — feilsvar: 11, 3, 6, 4  
   Forklaring: 8 · 11 = 88, og 93 − 88 = 5  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:8:2-12_
8. **71 : 6 = 11 og rest ?** = **5** _(Hva er resten?)_ — feilsvar: 11, 1, 6, 4  
   Forklaring: 6 · 11 = 66, og 71 − 66 = 5  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:6:2-12_
9. **Hvor mange 8-ere går opp i 43?** = **5** _(Hele ganger)_ — feilsvar: 6, 4, 3, 8  
   Forklaring: 8 · 5 = 40, og 43 − 40 = 3 er til overs  
   Hint: Hvor langt kommer du i tabellen uten å gå forbi?  
   _fakta-id: divrem:quot:8:2-12_
10. **22 : 4 = 5 og rest ?** = **2** _(Hva er resten?)_ — feilsvar: 5, 3, 1, 4  
   Forklaring: 4 · 5 = 20, og 22 − 20 = 2  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:4:2-12_

## 🎲 Blandet gange og dele (blandestasjon)

Blander: Repetisjon: gangetabellen, Gange og dele med 10, 100, 1000, Gange: store tall, Dele: store tall, Dele med rest

74 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **28 : 3 = 9 og rest ?** = **1** _(Hva er resten?)_ — feilsvar: 9, 2, 0, 3  
   Forklaring: 3 · 9 = 27, og 28 − 27 = 1  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:3:2-12_
2. **44 : 2** = **22** — feilsvar: 23, 21, 32, 12  
   Forklaring: 44 : 2 = 22 (40 : 2 = 20, 4 : 2 = 2)  
   Hint: Del opp: 40 + 4 : 2  
   _fakta-id: divbig:23456789:11-99:easy:11-39_
3. **41 : 7 = 5 og rest ?** = **6** _(Hva er resten?)_ — feilsvar: 5, 1, 7  
   Forklaring: 7 · 5 = 35, og 41 − 35 = 6  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:7:2-12_
4. **2 · 5** = **10** — feilsvar: 12, 8, 15, 5  
   Forklaring: 2 · 5 = 10 (5 + 5 = 10)  
   Hint: Tenk dobbelt av 5  
   _fakta-id: mul:2x5_
5. **328 : 4** = **82** — feilsvar: 83, 81, 92, 72  
   Forklaring: 328 : 4 = 82 (320 : 4 = 80, 8 : 4 = 2)  
   Hint: Del opp: 320 + 8 : 4  
   _fakta-id: divbig:23456789:11-99:carry:70-99_
6. **420 : 10** = **42** — feilsvar: 420, 4, 43, 41  
   Forklaring: 420 : 10 = 42: sifrene flytter 1 plass til høyre  
   Hint: Stryk en null (sifrene flytter til høyre)  
   _fakta-id: mul10:d10_
7. **94 : 9 = 10 og rest ?** = **4** _(Hva er resten?)_ — feilsvar: 10, 5, 3, 9  
   Forklaring: 9 · 10 = 90, og 94 − 90 = 4  
   Hint: Resten er det som er igjen, og er mindre enn tallet du deler med  
   _fakta-id: divrem:rem:9:2-12_
8. **9 · 6** = **54** — feilsvar: 63, 45, 60, 48  
   Forklaring: 9 · 6 = 54 (3 · 9 = 27, og dobbelt av 27 er 54)  
   Hint: Tenk dobbelt av 3 · 9  
   _fakta-id: mul:6x9_
9. **8 · 7** = **56** — feilsvar: 64, 48, 63, 49  
   Forklaring: 8 · 7 = 56 (40 + 16 = 56)  
   Hint: Tenk 5 · 8 + 2 · 8  
   _fakta-id: mul:7x8_
10. **97 · 10** = **970** — feilsvar: 9700, 97, 107, 971  
   Forklaring: 97 · 10 = 970: sifrene flytter 1 plass til venstre  
   Hint: Legg til en null (sifrene flytter til venstre)  
   _fakta-id: mul10:x10_

# Grein: 🧩 Brøk og desimaltall

## 🍕 Brøk av mengde

Kompetansemål: 4. Brøk som del av en mengde, like store brøker, sammenligne og regne med brøk

Generator: `{"type":"fracof","den":[2,6]}`

15 fakta. Stasjonens oppgavetekst: «Brøk av mengde»

1. **4/6 av 18** = **12** _(Brøk av mengde)_ — feilsvar: 3, 6, 72, 15  
   Forklaring: 18 : 6 = 3, og 3 · 4 = 12  
   Hint: Del 18 i 6 like deler, ta 4 av dem  
   _fakta-id: fracof:4/6_
2. **4/5 av 30** = **24** _(Brøk av mengde)_ — feilsvar: 6, 120, 30, 18  
   Forklaring: 30 : 5 = 6, og 6 · 4 = 24  
   Hint: Del 30 i 5 like deler, ta 4 av dem  
   _fakta-id: fracof:4/5_
3. **1/5 av 5** = **1** _(Brøk av mengde)_ — feilsvar: 25, 4, 2, 5  
   Forklaring: 5 : 5 = 1  
   Hint: Del 5 i 5 like deler  
   _fakta-id: fracof:1/5_
4. **2/3 av 3** = **2** _(Brøk av mengde)_ — feilsvar: 1, 6, 3  
   Forklaring: 3 : 3 = 1, og 1 · 2 = 2  
   Hint: Del 3 i 3 like deler, ta 2 av dem  
   _fakta-id: fracof:2/3_
5. **3/4 av 24** = **18** _(Brøk av mengde)_ — feilsvar: 6, 72, 24, 12  
   Forklaring: 24 : 4 = 6, og 6 · 3 = 18  
   Hint: Del 24 i 4 like deler, ta 3 av dem  
   _fakta-id: fracof:3/4_
6. **3/6 av 6** = **3** _(Brøk av mengde)_ — feilsvar: 1, 18, 4, 2  
   Forklaring: 6 : 6 = 1, og 1 · 3 = 3  
   Hint: Del 6 i 6 like deler, ta 3 av dem  
   _fakta-id: fracof:3/6_
7. **2/4 av 24** = **12** _(Brøk av mengde)_ — feilsvar: 6, 48, 18  
   Forklaring: 24 : 4 = 6, og 6 · 2 = 12  
   Hint: Del 24 i 4 like deler, ta 2 av dem  
   _fakta-id: fracof:2/4_
8. **1/3 av 6** = **2** _(Brøk av mengde)_ — feilsvar: 18, 4, 3, 1  
   Forklaring: 6 : 3 = 2  
   Hint: Del 6 i 3 like deler  
   _fakta-id: fracof:1/3_
9. **5/6 av 30** = **25** _(Brøk av mengde)_ — feilsvar: 5, 150, 30, 20  
   Forklaring: 30 : 6 = 5, og 5 · 5 = 25  
   Hint: Del 30 i 6 like deler, ta 5 av dem  
   _fakta-id: fracof:5/6_
10. **2/4 av 16** = **8** _(Brøk av mengde)_ — feilsvar: 4, 32, 12  
   Forklaring: 16 : 4 = 4, og 4 · 2 = 8  
   Hint: Del 16 i 4 like deler, ta 2 av dem  
   _fakta-id: fracof:2/4_

## 🟰 Like store brøker

Kompetansemål: 4. Brøk som del av en mengde, like store brøker, sammenligne og regne med brøk

Generator: `{"type":"fraceq","den":[2,6],"dir":"both"}`

11 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **12/20 = 3/?** = **5** _(Forkort brøken)_ — feilsvar: 6, 4, 20, 12  
   Forklaring: Del teller og nevner med 4: 12/20 = 3/5  
   Hint: Del både øverst og nederst med 4  
   _fakta-id: fraceq:3/5:both_
2. **4/5 = 8/?** = **10** _(Utvid brøken)_ — feilsvar: 9, 11, 8  
   Forklaring: Gang teller og nevner med 2: 4/5 = 8/10  
   Hint: Gang både øverst og nederst med 2  
   _fakta-id: fraceq:4/5:both_
3. **2/3 = ?/6** = **4** _(Utvid brøken)_ — feilsvar: 5, 3, 6  
   Forklaring: Gang teller og nevner med 2: 2/3 = 4/6  
   Hint: Gang både øverst og nederst med 2  
   _fakta-id: fraceq:2/3:both_
4. **2/3 = 4/?** = **6** _(Utvid brøken)_ — feilsvar: 5, 7, 4  
   Forklaring: Gang teller og nevner med 2: 2/3 = 4/6  
   Hint: Gang både øverst og nederst med 2  
   _fakta-id: fraceq:2/3:both_
5. **12/16 = 3/?** = **4** _(Forkort brøken)_ — feilsvar: 5, 3, 16, 12  
   Forklaring: Del teller og nevner med 4: 12/16 = 3/4  
   Hint: Del både øverst og nederst med 4  
   _fakta-id: fraceq:3/4:both_
6. **1/2 = ?/4** = **2** _(Utvid brøken)_ — feilsvar: 3, 1, 4  
   Forklaring: Gang teller og nevner med 2: 1/2 = 2/4  
   Hint: Gang både øverst og nederst med 2  
   _fakta-id: fraceq:1/2:both_
7. **5/6 = 15/?** = **18** _(Utvid brøken)_ — feilsvar: 16, 19, 17, 15  
   Forklaring: Gang teller og nevner med 3: 5/6 = 15/18  
   Hint: Gang både øverst og nederst med 3  
   _fakta-id: fraceq:5/6:both_
8. **4/10 = 2/?** = **5** _(Forkort brøken)_ — feilsvar: 6, 4, 10, 8  
   Forklaring: Del teller og nevner med 2: 4/10 = 2/5  
   Hint: Del både øverst og nederst med 2  
   _fakta-id: fraceq:2/5:both_
9. **8/12 = ?/3** = **2** _(Forkort brøken)_ — feilsvar: 3, 1, 8  
   Forklaring: Del teller og nevner med 4: 8/12 = 2/3  
   Hint: Del både øverst og nederst med 4  
   _fakta-id: fraceq:2/3:both_
10. **2/5 = 8/?** = **20** _(Utvid brøken)_ — feilsvar: 11, 21, 19, 8  
   Forklaring: Gang teller og nevner med 4: 2/5 = 8/20  
   Hint: Gang både øverst og nederst med 4  
   _fakta-id: fraceq:2/5:both_

## ⚖️ Størst brøk?

Kompetansemål: 4. Brøk som del av en mengde, like store brøker, sammenligne og regne med brøk

Generator: `{"type":"compare","kind":"frac"}`

4 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **7/9 ? 3/9** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 7/9 > 3/9  
   Hint: Like store deler – flest deler er størst  
   _fakta-id: cmp:frac:samden_
2. **3/7 ? 3/8** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3/7 > 3/8  
   Hint: Jo flere deler helheten er delt i, jo mindre er hver del  
   _fakta-id: cmp:frac:samnum_
3. **1/2 ? 7/10** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1/2 < 7/10  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_
4. **2/6 ? 4/6** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 2/6 < 4/6  
   Hint: Like store deler – flest deler er størst  
   _fakta-id: cmp:frac:samden_
5. **3/4 ? 1/2** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3/4 > 1/2  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_
6. **3/12 ? 1/3** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3/12 < 1/3  
   Hint: Gjør brøkene like: utvid den ene  
   _fakta-id: cmp:frac:equiv_
7. **3/16 ? 1/4** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3/16 < 1/4  
   Hint: Gjør brøkene like: utvid den ene  
   _fakta-id: cmp:frac:equiv_
8. **4/6 ? 3/6** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 4/6 > 3/6  
   Hint: Like store deler – flest deler er størst  
   _fakta-id: cmp:frac:samden_
9. **2/8 ? 4/8** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 2/8 < 4/8  
   Hint: Like store deler – flest deler er størst  
   _fakta-id: cmp:frac:samden_
10. **4/6 ? 1/2** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 4/6 > 1/2  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_

## ➕ Brøk pluss og minus

Kompetansemål: 4. Brøk som del av en mengde, like store brøker, sammenligne og regne med brøk

Generator: `{"type":"fracadd","den":[3,10]}`

16 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **6/10 − 3/10** = **3/10** — feilsvar: 3/20, 4/10, 2/10  
   Forklaring: Nevneren er lik, så vi regner bare teller: 6 − 3 = 3, altså 3/10  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:10_
2. **3/9 + 2/9** = **5/9** — feilsvar: 5/18, 6/9, 4/9  
   Forklaring: Nevneren er lik, så vi regner bare teller: 3 + 2 = 5, altså 5/9  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:9_
3. **6/10 + 3/10** = **9/10** — feilsvar: 9/20, 8/10  
   Forklaring: Nevneren er lik, så vi regner bare teller: 6 + 3 = 9, altså 9/10  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:10_
4. **2/3 − 1/3** = **1/3** — feilsvar: 1/6, 2/3  
   Forklaring: Nevneren er lik, så vi regner bare teller: 2 − 1 = 1, altså 1/3  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:3_
5. **4/8 − 3/8** = **1/8** — feilsvar: 1/16, 2/8  
   Forklaring: Nevneren er lik, så vi regner bare teller: 4 − 3 = 1, altså 1/8  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:8_
6. **1/3 + 1/3** = **2/3** — feilsvar: 2/6  
   Forklaring: Nevneren er lik, så vi regner bare teller: 1 + 1 = 2, altså 2/3  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:3_
7. **2/5 + 2/5** = **4/5** — feilsvar: 4/10, 3/5  
   Forklaring: Nevneren er lik, så vi regner bare teller: 2 + 2 = 4, altså 4/5  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:5_
8. **1/4 + 2/4** = **3/4** — feilsvar: 3/8, 2/4  
   Forklaring: Nevneren er lik, så vi regner bare teller: 1 + 2 = 3, altså 3/4  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:4_
9. **5/8 + 2/8** = **7/8** — feilsvar: 7/16, 6/8  
   Forklaring: Nevneren er lik, så vi regner bare teller: 5 + 2 = 7, altså 7/8  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:8_
10. **1/9 + 4/9** = **5/9** — feilsvar: 5/18, 6/9, 4/9  
   Forklaring: Nevneren er lik, så vi regner bare teller: 1 + 4 = 5, altså 5/9  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:9_

## 🎲 Blandet brøk (blandestasjon)

Blander: Brøk av mengde, Like store brøker, Størst brøk?, Brøk pluss og minus

46 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **3/8 ? 1/2** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3/8 < 1/2  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_
2. **8/12 = ?/3** = **2** _(Forkort brøken)_ — feilsvar: 3, 1, 8  
   Forklaring: Del teller og nevner med 4: 8/12 = 2/3  
   Hint: Del både øverst og nederst med 4  
   _fakta-id: fraceq:2/3:both_
3. **2/10 ? 2/9** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 2/10 < 2/9  
   Hint: Jo flere deler helheten er delt i, jo mindre er hver del  
   _fakta-id: cmp:frac:samnum_
4. **9/15 = ?/5** = **3** _(Forkort brøken)_ — feilsvar: 4, 2, 9, 12  
   Forklaring: Del teller og nevner med 3: 9/15 = 3/5  
   Hint: Del både øverst og nederst med 3  
   _fakta-id: fraceq:3/5:both_
5. **5/9 − 3/9** = **2/9** — feilsvar: 2/18, 3/9  
   Forklaring: Nevneren er lik, så vi regner bare teller: 5 − 3 = 2, altså 2/9  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:9_
6. **1/3 av 9** = **3** _(Brøk av mengde)_ — feilsvar: 27, 6, 4, 2  
   Forklaring: 9 : 3 = 3  
   Hint: Del 9 i 3 like deler  
   _fakta-id: fracof:1/3_
7. **3/9 + 5/9** = **8/9** — feilsvar: 8/18, 7/9  
   Forklaring: Nevneren er lik, så vi regner bare teller: 3 + 5 = 8, altså 8/9  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:9_
8. **4/8 + 3/8** = **7/8** — feilsvar: 7/16, 6/8  
   Forklaring: Nevneren er lik, så vi regner bare teller: 4 + 3 = 7, altså 7/8  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracadd:8_
9. **1/3 = 3/?** = **9** _(Utvid brøken)_ — feilsvar: 5, 10, 8, 3  
   Forklaring: Gang teller og nevner med 3: 1/3 = 3/9  
   Hint: Gang både øverst og nederst med 3  
   _fakta-id: fraceq:1/3:both_
10. **4/5 av 15** = **12** _(Brøk av mengde)_ — feilsvar: 3, 60, 15, 9  
   Forklaring: 15 : 5 = 3, og 3 · 4 = 12  
   Hint: Del 15 i 5 like deler, ta 4 av dem  
   _fakta-id: fracof:4/5_

## 🔬 Desimaltall: plassverdi

Kompetansemål: 5. Desimaltall: plassverdi, sammenligning, pluss og minus

Generator: `{"type":"decplace","modes":["digit","value","compose","count"],"dp":[1,2]}`

7 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **Verdien av 3 i 4,32** = **0,3** _(Hva er verdien?)_ — feilsvar: 3, 0,03  
   Forklaring: 3 står på tideplassen, så verdien er 0,3  
   Hint: Tideplassen: sifferet delt på 10  
   _fakta-id: decplace:value:2_
2. **Verdien av 2 i 3,72** = **0,02** _(Hva er verdien?)_ — feilsvar: 2, 0,2, 0,002  
   Forklaring: 2 står på hundredeplassen, så verdien er 0,02  
   Hint: Hundredeplassen: sifferet delt på 100  
   _fakta-id: decplace:value:2_
3. **Verdien av 7 i 4,7** = **0,7** _(Hva er verdien?)_ — feilsvar: 7, 0,07  
   Forklaring: 7 står på tideplassen, så verdien er 0,7  
   Hint: Tideplassen: sifferet delt på 10  
   _fakta-id: decplace:value:1_
4. **Verdien av 1 i 5,17** = **0,1** _(Hva er verdien?)_ — feilsvar: 1, 0,01  
   Forklaring: 1 står på tideplassen, så verdien er 0,1  
   Hint: Tideplassen: sifferet delt på 10  
   _fakta-id: decplace:value:2_
5. **4,91** = **1** _(Hvilket siffer står på hundredeplassen?)_ — feilsvar: 9  
   Forklaring: I 4,91 står 1 på hundredeplassen  
   Hint: Etter kommaet: tideplassen, så hundredeplassen  
   _fakta-id: decplace:digit:2_
6. **7 + 0,3 + 0,05** = **7,35** _(Skriv som ett tall)_ — feilsvar: 7305, 0,735, 73,5, 7,36  
   Forklaring: 7 + 0,3 + 0,05 = 7,35  
   Hint: Hele tall før kommaet, tideler og hundredeler etter  
   _fakta-id: decplace:compose:2_
7. **Hvor mange hundredeler er 6,03?** = **603** _(Tell desimaler)_ — feilsvar: 6, 0, 6030, 60  
   Forklaring: 6,03 = 603 hundredeler  
   Hint: 1 hel er 100 hundredeler, 1 tidel er 10 hundredeler  
   _fakta-id: decplace:count:2_
8. **9,59** = **9** _(Hvilket siffer står på enerplassen?)_ — feilsvar: 5  
   Forklaring: I 9,59 står 9 på enerplassen  
   Hint: Etter kommaet: tideplassen, så hundredeplassen  
   _fakta-id: decplace:digit:2_
9. **7 + 0,8 + 0,03** = **7,83** _(Skriv som ett tall)_ — feilsvar: 7803, 0,783, 78,3, 7,84  
   Forklaring: 7 + 0,8 + 0,03 = 7,83  
   Hint: Hele tall før kommaet, tideler og hundredeler etter  
   _fakta-id: decplace:compose:2_
10. **Verdien av 5 i 3,45** = **0,05** _(Hva er verdien?)_ — feilsvar: 5, 0,5, 0,005  
   Forklaring: 5 står på hundredeplassen, så verdien er 0,05  
   Hint: Hundredeplassen: sifferet delt på 100  
   _fakta-id: decplace:value:2_

## ⚖️ Størst desimaltall?

Kompetansemål: 5. Desimaltall: plassverdi, sammenligning, pluss og minus

Generator: `{"type":"compare","kind":"dec"}`

5 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **9,05 ? 9,5** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 9,05 < 9,50 (like mange desimaler)  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:zero_
2. **9,13 ? 9,31** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 9,13 < 9,31  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:swap2_
3. **5,95 ? 6,3** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 5,95 < 6,30 (like mange desimaler)  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:whole_
4. **2,6 ? 2,75** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 2,60 < 2,75 (like mange desimaler)  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:longer_
5. **9,9 ? 9,83** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 9,90 > 9,83 (like mange desimaler)  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:longer_
6. **2,8 ? 2,2** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 2,8 > 2,2  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:tenths_
7. **6,9 ? 6,5** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 6,9 > 6,5  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:tenths_
8. **8,54 ? 8,45** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 8,54 > 8,45  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:swap2_
9. **0,59 ? 1,3** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 0,59 < 1,30 (like mange desimaler)  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:whole_
10. **6,29 ? 6,92** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 6,29 < 6,92  
   Hint: Gjør tallene like lange: 0,5 er det samme som 0,50  
   _fakta-id: cmp:dec:swap2_

## 🌡️ Pluss med desimaltall

Kompetansemål: 5. Desimaltall: plassverdi, sammenligning, pluss og minus

Generator: `{"type":"decop","op":"add","dp":[1,2],"cross":["no","yes"]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **6,5 + 2,6** = **9,1** — feilsvar: 8,11, 0,91, 9,2, 9  
   Forklaring: 6,5 + 2,6 = 9,1  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:1dp:yes_
2. **17,2 + 17,8** = **35** — feilsvar: 34,10, 3,5, 35,1, 34,9  
   Forklaring: 17,2 + 17,8 = 35  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:1dp:yes_
3. **4,85 + 12,14** = **16,99** — feilsvar: 1,699, 17,09, 16,89, 169,9  
   Forklaring: 4,85 + 12,14 = 16,99  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_
4. **10,87 + 12,05** = **22,92** — feilsvar: 2,292, 23,02, 22,82, 229,2  
   Forklaring: 10,87 + 12,05 = 22,92  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_
5. **17,09 + 13,56** = **30,65** — feilsvar: 3,065, 30,75, 30,55, 306,5  
   Forklaring: 17,09 + 13,56 = 30,65  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_
6. **1,51 + 2,52** = **4,03** — feilsvar: 0,403, 4,13, 3,93, 40,3  
   Forklaring: 1,51 + 2,52 = 4,03  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:yes_
7. **17,6 + 14,7** = **32,3** — feilsvar: 31,13, 3,23, 32,4, 32,2  
   Forklaring: 17,6 + 14,7 = 32,3  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:1dp:yes_
8. **20,43 + 17,08** = **37,51** — feilsvar: 3,751, 37,61, 37,41, 375,1  
   Forklaring: 20,43 + 17,08 = 37,51  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_
9. **10,4 + 13,8** = **24,2** — feilsvar: 23,12, 2,42, 24,3, 24,1  
   Forklaring: 10,4 + 13,8 = 24,2  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:1dp:yes_
10. **1,21 + 16,64** = **17,85** — feilsvar: 1,785, 17,95, 17,75, 178,5  
   Forklaring: 1,21 + 16,64 = 17,85  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_

## 🧪 Minus med desimaltall

Kompetansemål: 5. Desimaltall: plassverdi, sammenligning, pluss og minus

Generator: `{"type":"decop","op":"sub","dp":[1,2],"cross":["no","yes"]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **6,85 − 5,34** = **1,51** — feilsvar: 2,51, 1,41, 1,61  
   Forklaring: 6,85 − 5,34 = 1,51  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:no_
2. **9,55 − 9,13** = **0,42** — feilsvar: 1,42, 0,32, 0,52  
   Forklaring: 9,55 − 9,13 = 0,42  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:no_
3. **15,6 − 6,4** = **9,2** — feilsvar: 10,2, 9,1, 9,3  
   Forklaring: 15,6 − 6,4 = 9,2  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:1dp:no_
4. **17,06 − 3,81** = **13,25** — feilsvar: 14,75, 14,25, 13,15, 13,35  
   Forklaring: 17,06 − 3,81 = 13,25  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:yes_
5. **20,1 − 12,2** = **7,9** — feilsvar: 8,1, 8,9, 7,8, 8  
   Forklaring: 20,1 − 12,2 = 7,9  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:1dp:yes_
6. **20,26 − 10,54** = **9,72** — feilsvar: 10,28, 10,72, 9,62, 9,82  
   Forklaring: 20,26 − 10,54 = 9,72  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:yes_
7. **8,89 − 2,97** = **5,92** — feilsvar: 6,08, 6,92, 5,82, 6,02  
   Forklaring: 8,89 − 2,97 = 5,92  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:yes_
8. **11,9 − 4,6** = **7,3** — feilsvar: 8,3, 7,2, 7,4  
   Forklaring: 11,9 − 4,6 = 7,3  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:1dp:no_
9. **20,85 − 17,63** = **3,22** — feilsvar: 4,22, 3,12, 3,32  
   Forklaring: 20,85 − 17,63 = 3,22  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:no_
10. **17,8 − 13,1** = **4,7** — feilsvar: 5,7, 4,6, 4,8  
   Forklaring: 17,8 − 13,1 = 4,7  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:1dp:no_

# Grein: 📖 Regneregler og tekst

## 📏 Regnerekkefølge

Kompetansemål: 6. Regnerekkefølge, enkle likninger og tekstoppgaver

Generator: `{"type":"order","kinds":["mulfirst","mulfirst2","paren","divfirst"],"sizes":["s","m"]}`

8 fakta. Stasjonens oppgavetekst: «Regn ut (husk regnerekkefølgen)»

1. **4 + 4 : 2** = **6** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 4, 7, 5  
   Forklaring: Dele før pluss: 4 : 2 = 2, så 4 + 2 = 6  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:divfirst:s_
2. **3 + 16 : 4** = **7** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 8, 6  
   Forklaring: Dele før pluss: 16 : 4 = 4, så 3 + 4 = 7  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:divfirst:s_
3. **22 − 4 · 3** = **10** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 54, 11, 9  
   Forklaring: Gange før minus: 4 · 3 = 12, så 22 − 12 = 10  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:mulfirst2:m_
4. **11 − 2 · 3** = **5** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 27, 6, 4  
   Forklaring: Gange før minus: 2 · 3 = 6, så 11 − 6 = 5  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:mulfirst2:s_
5. **9 + 6 : 3** = **11** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 5, 12, 10  
   Forklaring: Dele før pluss: 6 : 3 = 2, så 9 + 2 = 11  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:divfirst:s_
6. **40 − 6 · 5** = **10** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 170, 11, 9  
   Forklaring: Gange før minus: 6 · 5 = 30, så 40 − 30 = 10  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:mulfirst2:m_
7. **12 + 2 · 7** = **26** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 98, 27, 25  
   Forklaring: Gange før pluss: 2 · 7 = 14, så 12 + 14 = 26  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:mulfirst:m_
8. **(9 + 3) · 2** = **24** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 15, 25, 23  
   Forklaring: Parentes først: 9 + 3 = 12, så 12 · 2 = 24  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:paren:s_
9. **2 + 5 · 4** = **22** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 28, 23, 21  
   Forklaring: Gange før pluss: 5 · 4 = 20, så 2 + 20 = 22  
   Hint: Gange og dele kommer før pluss og minus  
   _fakta-id: order:mulfirst:s_
10. **5 · (2 + 5)** = **35** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 15, 36, 34  
   Forklaring: Parentes først: 2 + 5 = 7, så 7 · 5 = 35  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:paren:s_

## 🕵️ Finn x

Kompetansemål: 6. Regnerekkefølge, enkle likninger og tekstoppgaver

Generator: `{"type":"eq","forms":["xplus","xminus","timesx","xdiv"]}`

8 fakta. Stasjonens oppgavetekst: «Finn x»

1. **x + 15 = 55** = **40** _(Finn x)_ — feilsvar: 70, 56, 41  
   Forklaring: x = 55 − 15 = 40  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:l_
2. **x + 10 = 22** = **12** _(Finn x)_ — feilsvar: 32, 23, 13  
   Forklaring: x = 22 − 10 = 12  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:s_
3. **x + 2 = 10** = **8** _(Finn x)_ — feilsvar: 12, 11, 9  
   Forklaring: x = 10 − 2 = 8  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:s_
4. **4 · x = 8** = **2** _(Finn x)_ — feilsvar: 4, 12, 3, 1  
   Forklaring: x = 8 : 4 = 2  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:timesx:l_
5. **7 + x = 11** = **4** _(Finn x)_ — feilsvar: 18, 12, 5  
   Forklaring: x = 11 − 7 = 4  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:s_
6. **x + 34 = 80** = **46** _(Finn x)_ — feilsvar: 114, 81, 47  
   Forklaring: x = 80 − 34 = 46  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:l_
7. **x − 4 = 10** = **14** _(Finn x)_ — feilsvar: 6, 15, 13, 24  
   Forklaring: x = 10 + 4 = 14  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xminus:s_
8. **5 · x = 50** = **10** _(Finn x)_ — feilsvar: 45, 55, 11, 9  
   Forklaring: x = 50 : 5 = 10  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:timesx:s_
9. **x − 24 = 25** = **49** _(Finn x)_ — feilsvar: 1, 50, 48, 59  
   Forklaring: x = 25 + 24 = 49  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xminus:l_
10. **x − 11 = 11** = **22** _(Finn x)_ — feilsvar: 23, 21, 32  
   Forklaring: x = 11 + 11 = 22  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xminus:s_

## 📝 Tekstoppgaver

Kompetansemål: 6. Regnerekkefølge, enkle likninger og tekstoppgaver

Generator: `{"type":"story","ops":["join","take","buy2","muladd","groups","share","packs","rest","fracof","decsub"],"sizes":["m"]}`

10 fakta. Stasjonens oppgavetekst: «Les og regn ut»

1. **Filip har 53 epler. Han gir bort 11. Hvor mange har han igjen?** = **42** _(Les og regn ut)_ — feilsvar: 64, 52, 32, 43  
   Forklaring: 53 − 11 = 42  
   Hint: Gir bort – trekk fra  
   _fakta-id: story:take:m_
2. **En pakke har 7 blyanter. Filip kjøper 7 pakker og får 5 blyanter i tillegg. Hvor mange har han nå?** = **54** _(Les og regn ut)_ — feilsvar: 49, 84, 19, 44  
   Forklaring: 7 · 7 = 49, og 49 + 5 = 54  
   Hint: Først gange, så pluss  
   _fakta-id: story:muladd:m_
3. **21 kuler deles likt mellom 5 barn. Hvor mange blir til overs?** = **1** _(Les og regn ut)_ — feilsvar: 4, 2, 5, 0  
   Forklaring: 5 · 4 = 20, og 21 − 20 = 1 blir til overs  
   Hint: Del så langt det går – resten er det som er igjen  
   _fakta-id: story:rest:m_
4. **Emil har 83 kr. Han kjøper en is til 25 kr og et blad til 12 kr. Hvor mye har han igjen?** = **46** _(Les og regn ut)_ — feilsvar: 58, 71, 120, 37  
   Forklaring: 25 + 12 = 37, og 83 − 37 = 46 kr  
   Hint: Legg sammen det hun betaler, og trekk fra  
   _fakta-id: story:buy2:m_
5. **Maja har 50 blyanter. Hun får 11 til. Hvor mange har hun nå?** = **61** _(Les og regn ut)_ — feilsvar: 39, 71, 51, 62  
   Forklaring: 50 + 11 = 61  
   Hint: Får flere – legg sammen  
   _fakta-id: story:join:m_
6. **21 fotballkort deles likt mellom 7 barn. Hvor mange får hvert barn?** = **3** _(Les og regn ut)_ — feilsvar: 14, 7, 4, 2  
   Forklaring: 21 : 7 = 3  
   Hint: Dele likt – del  
   _fakta-id: story:share:m_
7. **19 blyanter deles likt mellom 3 barn. Hvor mange blir til overs?** = **1** _(Les og regn ut)_ — feilsvar: 6, 2, 3, 0  
   Forklaring: 3 · 6 = 18, og 19 − 18 = 1 blir til overs  
   Hint: Del så langt det går – resten er det som er igjen  
   _fakta-id: story:rest:m_
8. **En pakke har 9 fotballkort. Lars kjøper 9 pakker og får 2 fotballkort i tillegg. Hvor mange har han nå?** = **83** _(Les og regn ut)_ — feilsvar: 81, 99, 20, 79  
   Forklaring: 9 · 9 = 81, og 81 + 2 = 83  
   Hint: Først gange, så pluss  
   _fakta-id: story:muladd:m_
9. **Et tau er 6,3 m. Ella klipper av 1,0 m. Hvor mange meter er igjen?** = **5,3** _(Les og regn ut)_ — feilsvar: 7,3, 6,3, 4,3, 53  
   Forklaring: 6,3 − 1,0 = 5,3  
   Hint: Sett kommaene under hverandre  
   _fakta-id: story:decsub:m_
10. **Et tau er 6,6 m. Lars klipper av 1,6 m. Hvor mange meter er igjen?** = **5** _(Les og regn ut)_ — feilsvar: 8,2, 6, 4, 50  
   Forklaring: 6,6 − 1,6 = 5  
   Hint: Sett kommaene under hverandre  
   _fakta-id: story:decsub:m_

## 🐉 Ilddragen (portvokter: blander alt)

215 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **4/7 − 1/7** = **3/7** — feilsvar: 3/14, 4/7, 2/7  
   Forklaring: Nevneren er lik, så vi regner bare teller: 4 − 1 = 3, altså 3/7  
   Hint: Like nevnere: regn bare med tellerne, nevneren blir lik  
   _fakta-id: fracsub:7_
2. **20,78 + 19,47** = **40,25** — feilsvar: 4,025, 40,35, 40,15, 402,5  
   Forklaring: 20,78 + 19,47 = 40,25  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:yes_
3. **5 · (13 + 5)** = **90** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 70, 91, 89  
   Forklaring: Parentes først: 13 + 5 = 18, så 18 · 5 = 90  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:paren:m_
4. **93 141 ? 91 341** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 93 141 > 91 341  
   Hint: Sammenlign sifrene fra venstre mot høyre  
   _fakta-id: cmp:int:5d:swap_
5. **Verdien av 6 i 8,6** = **0,6** _(Hva er verdien?)_ — feilsvar: 6, 0,06  
   Forklaring: 6 står på tideplassen, så verdien er 0,6  
   Hint: Tideplassen: sifferet delt på 10  
   _fakta-id: decplace:value:1_
6. **18,63 − 7,76** = **10,87** — feilsvar: 11,13, 11,87, 10,77, 10,97  
   Forklaring: 18,63 − 7,76 = 10,87  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:yes_
7. **Hvor mange tideler er 1,7?** = **17** _(Tell desimaler)_ — feilsvar: 1, 7, 170  
   Forklaring: 1,7 = 17 tideler  
   Hint: 1 hel er 10 tideler  
   _fakta-id: decplace:count:1_
8. **72 · 4** = **288** — feilsvar: 88, 36, 298, 278  
   Forklaring: 72 · 4 = 288 (70 · 4 = 280, 2 · 4 = 8, til sammen 288)  
   Hint: Del opp 72: 70 + 2  
   _fakta-id: mulbig:11-99x2-9:yes:70-99_
9. **x − 34 = 25** = **59** _(Finn x)_ — feilsvar: 60, 58, 69  
   Forklaring: x = 25 + 34 = 59  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xminus:l_
10. **Verdien av 7 i 17 238** = **7000** _(Hva er verdien?)_ — feilsvar: 7, 70 000, 700  
   Forklaring: 7 står på tusenplassen, så verdien er 7000  
   Hint: Sifferet ganger plassverdien  
   _fakta-id: place:value:5d_

