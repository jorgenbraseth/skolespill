# Stikkprøver: Isriket (matte-6, 6. trinn)

Generert automatisk med `node tools/stikkprover.mjs`. Kjør på nytt for nye tilfeldige oppgaver.

Mål for dette trinnet:
1. Desimaltall: plassverdi, tallinje, pluss og minus, gange og dele med 10, 100 og 1000 og med hele tall
2. Brøk: like store brøker, sammenligne, pluss og minus med ulik nevner, brøk av mengde, blandede tall
3. Negative tall på tallinja og regning med dem
4. Gange og dele med store tall og overslag
5. Regnerekkefølge, likninger, prosent og tekstoppgaver

# Grein: 🧊 Desimaltall

## 📏 Desimaltall på tallinja

Kompetansemål: 1. Desimaltall: plassverdi, tallinje, pluss og minus, gange og dele med 10, 100 og 1000 og med hele tall

Generator: `{"type":"decline"}`

12 fakta. Stasjonens oppgavetekst: «Finn tallet»

1. **Midt mellom 10 og 11** = **10,5** _(Hvilket tall ligger midt imellom?)_ — feilsvar: 10,1, 10,9, 10,6, 11  
   Forklaring: Midt mellom 10 og 11 er 10,5  
   Hint: Halvparten av 1 er 0,5  
   _fakta-id: decline:mid:w_
2. **0,1 mindre enn 7,0** = **6,9** _(Hvilket tall er det?)_ — feilsvar: 7,1, 5,9, 6, 0,69  
   Forklaring: 7,0 − 0,1 = 6,9  
   Hint: Hopp 0,1 nedover på tallinja  
   _fakta-id: decline:jump:t:down_
3. **0,1 mer enn 5,9** = **6** _(Hvilket tall er det?)_ — feilsvar: 5,8, 7, 6,9, 0,6  
   Forklaring: 5,9 + 0,1 = 6  
   Hint: Hopp 0,1 oppover på tallinja  
   _fakta-id: decline:jump:t:up_
4. **Midt mellom 4,4 og 5,2** = **4,8** _(Hvilket tall ligger midt imellom?)_ — feilsvar: 4,9, 4,7, 5,1, 4,85  
   Forklaring: (4,4 + 5,2) : 2 = 4,8  
   Hint: Legg sammen og del på 2  
   _fakta-id: decline:mid:t2_
5. **1,00; 1,25; 1,50; ?; 2,00** = **1,75** _(Hvilket tall mangler?)_ — feilsvar: 1,85, 1,65, 2,25, 1,5  
   Forklaring: Hvert tall er 0,25 større enn det forrige: 1,50 + 0,25 = 1,75  
   Hint: Hopp 0,25 om gangen  
   _fakta-id: decline:seq:h25_
6. **3,4; 3,6; ?; 4,0; 4,2** = **3,8** _(Hvilket tall mangler?)_ — feilsvar: 3,9, 3,7, 4,2, 3,6  
   Forklaring: Hvert tall er 0,2 større enn det forrige: 3,6 + 0,2 = 3,8  
   Hint: Hopp 0,2 om gangen  
   _fakta-id: decline:seq:t2_
7. **1,1; 1,2; ?; 1,4; 1,5** = **1,3** _(Hvilket tall mangler?)_ — feilsvar: 1,4, 1,2, 1,5, 2,3  
   Forklaring: Hvert tall er 0,1 større enn det forrige: 1,2 + 0,1 = 1,3  
   Hint: Hopp 0,1 om gangen  
   _fakta-id: decline:seq:t1_
8. **0,1 mer enn 9,9** = **10** _(Hvilket tall er det?)_ — feilsvar: 9,8, 11, 10,9, 1  
   Forklaring: 9,9 + 0,1 = 10  
   Hint: Hopp 0,1 oppover på tallinja  
   _fakta-id: decline:jump:t:up_
9. **0,0; 0,1; ?; 0,3; 0,4** = **0,2** _(Hvilket tall mangler?)_ — feilsvar: 0,3, 0,1, 0,4, 1,2  
   Forklaring: Hvert tall er 0,1 større enn det forrige: 0,1 + 0,1 = 0,2  
   Hint: Hopp 0,1 om gangen  
   _fakta-id: decline:seq:t1_
10. **0,01 mindre enn 0,51** = **0,5** _(Hvilket tall er det?)_ — feilsvar: 0,52, 0,4, 0,41, 0,05  
   Forklaring: 0,51 − 0,01 = 0,5  
   Hint: Hopp 0,01 nedover på tallinja  
   _fakta-id: decline:jump:h:down_

## 🧮 Pluss med desimaltall

Kompetansemål: 1. Desimaltall: plassverdi, tallinje, pluss og minus, gange og dele med 10, 100 og 1000 og med hele tall

Generator: `{"type":"decop","op":"add","dp":["mixed",2],"cross":["no","yes"],"range":[5,60]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **15,22 + 15,65** = **30,87** — feilsvar: 3,087, 30,97, 30,77, 308,7  
   Forklaring: 15,22 + 15,65 = 30,87  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_
2. **36,3 + 14,55** = **50,85** — feilsvar: 5,085, 50,95, 50,75, 508,5  
   Forklaring: 36,3 + 14,55 = 50,85 (36,30 + 14,55)  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:mixeddp:no_
3. **19,2 + 36,92** = **56,12** — feilsvar: 5,612, 56,22, 56,02, 561,2  
   Forklaring: 19,2 + 36,92 = 56,12 (19,20 + 36,92)  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:mixeddp:yes_
4. **17,66 + 2,23** = **19,89** — feilsvar: 1,989, 19,99, 19,79, 198,9  
   Forklaring: 17,66 + 2,23 = 19,89  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_
5. **24,4 + 39,88** = **64,28** — feilsvar: 6,428, 64,38, 64,18, 642,8  
   Forklaring: 24,4 + 39,88 = 64,28 (24,40 + 39,88)  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:mixeddp:yes_
6. **8,7 + 20,39** = **29,09** — feilsvar: 2,909, 29,19, 28,99, 290,9  
   Forklaring: 8,7 + 20,39 = 29,09 (8,70 + 20,39)  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:mixeddp:yes_
7. **13,21 + 3,24** = **16,45** — feilsvar: 1,645, 16,55, 16,35, 164,5  
   Forklaring: 13,21 + 3,24 = 16,45  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_
8. **2,36 + 20,38** = **22,74** — feilsvar: 2,274, 22,84, 22,64, 227,4  
   Forklaring: 2,36 + 20,38 = 22,74  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_
9. **7,92 + 16,88** = **24,8** — feilsvar: 2,48, 24,9, 24,7, 248  
   Forklaring: 7,92 + 16,88 = 24,8  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:yes_
10. **5,71 + 17,06** = **22,77** — feilsvar: 2,277, 22,87, 22,67, 227,7  
   Forklaring: 5,71 + 17,06 = 22,77  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:no_

## 🐧 Minus med desimaltall

Kompetansemål: 1. Desimaltall: plassverdi, tallinje, pluss og minus, gange og dele med 10, 100 og 1000 og med hele tall

Generator: `{"type":"decop","op":"sub","dp":["mixed",2],"cross":["no","yes"],"range":[5,60]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **7,55 − 5,23** = **2,32** — feilsvar: 3,32, 2,22, 2,42  
   Forklaring: 7,55 − 5,23 = 2,32  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:no_
2. **6,34 − 4,66** = **1,68** — feilsvar: 2,32, 2,68, 1,58, 1,78  
   Forklaring: 6,34 − 4,66 = 1,68  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:yes_
3. **19,94 − 4,82** = **15,12** — feilsvar: 16,12, 15,02, 15,22  
   Forklaring: 19,94 − 4,82 = 15,12  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:no_
4. **17,86 − 3,27** = **14,59** — feilsvar: 15,59, 14,49, 14,69  
   Forklaring: 17,86 − 3,27 = 14,59  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:no_
5. **18,83 − 9,84** = **8,99** — feilsvar: 9,01, 9,99, 8,89, 9,09  
   Forklaring: 18,83 − 9,84 = 8,99  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:yes_
6. **43,9 − 35,47** = **8,43** — feilsvar: 9,43, 8,33, 8,53  
   Forklaring: 43,9 − 35,47 = 8,43 (43,90 − 35,47)  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:mixeddp:no_
7. **13,89 − 12,39** = **1,5** — feilsvar: 2,5, 1,4, 1,6  
   Forklaring: 13,89 − 12,39 = 1,5  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:no_
8. **21,7 − 17,35** = **4,35** — feilsvar: 5,35, 4,25, 4,45  
   Forklaring: 21,7 − 17,35 = 4,35 (21,70 − 17,35)  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:mixeddp:no_
9. **28,6 − 20,78** = **7,82** — feilsvar: 8,18, 8,82, 7,72, 7,92  
   Forklaring: 28,6 − 20,78 = 7,82 (28,60 − 20,78)  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:mixeddp:yes_
10. **7,17 − 5,05** = **2,12** — feilsvar: 3,12, 2,02, 2,22  
   Forklaring: 7,17 − 5,05 = 2,12  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decsub:2dp:no_

## 💯 Gange og dele med 10, 100, 1000

Kompetansemål: 1. Desimaltall: plassverdi, tallinje, pluss og minus, gange og dele med 10, 100 og 1000 og med hele tall

Generator: `{"type":"mul10","dec":true,"k":[10,100,1000],"dir":["mul","div"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **6,72 · 1000** = **6720** — feilsvar: 0,00672, 67 200, 672  
   Forklaring: 6,72 · 1000 = 6720: kommaet flytter 3 plasser til høyre  
   Hint: Kommaet flytter mot høyre – like mange plasser som nuller  
   _fakta-id: mul10dec:x1000_
2. **98,9 · 100** = **9890** — feilsvar: 0,989, 98 900, 989  
   Forklaring: 98,9 · 100 = 9890: kommaet flytter 2 plasser til høyre  
   Hint: Kommaet flytter mot høyre – like mange plasser som nuller  
   _fakta-id: mul10dec:x100_
3. **889 : 1000** = **0,889** — feilsvar: 8,89, 0,0889  
   Forklaring: 889 : 1000 = 0,889: kommaet flytter 3 plasser til venstre  
   Hint: Kommaet flytter mot venstre – like mange plasser som nuller  
   _fakta-id: mul10dec:d1000_
4. **760 : 10** = **76** — feilsvar: 760, 7,6  
   Forklaring: 760 : 10 = 76: kommaet flytter 1 plass til venstre  
   Hint: Kommaet flytter mot venstre – like mange plasser som nuller  
   _fakta-id: mul10dec:d10_
5. **0,55 : 10** = **0,055** — feilsvar: 0,55, 0,0055, 5,5  
   Forklaring: 0,55 : 10 = 0,055: kommaet flytter 1 plass til venstre  
   Hint: Kommaet flytter mot venstre – like mange plasser som nuller  
   _fakta-id: mul10dec:d10_
6. **724 : 100** = **7,24** — feilsvar: 72,4, 0,724  
   Forklaring: 724 : 100 = 7,24: kommaet flytter 2 plasser til venstre  
   Hint: Kommaet flytter mot venstre – like mange plasser som nuller  
   _fakta-id: mul10dec:d100_
7. **62,3 · 1000** = **62 300** — feilsvar: 0,0623, 623 000, 6230  
   Forklaring: 62,3 · 1000 = 62 300: kommaet flytter 3 plasser til høyre  
   Hint: Kommaet flytter mot høyre – like mange plasser som nuller  
   _fakta-id: mul10dec:x1000_
8. **9,95 · 100** = **995** — feilsvar: 0,0995, 9950, 99,5  
   Forklaring: 9,95 · 100 = 995: kommaet flytter 2 plasser til høyre  
   Hint: Kommaet flytter mot høyre – like mange plasser som nuller  
   _fakta-id: mul10dec:x100_
9. **97,6 · 1000** = **97 600** — feilsvar: 0,0976, 976 000, 9760  
   Forklaring: 97,6 · 1000 = 97 600: kommaet flytter 3 plasser til høyre  
   Hint: Kommaet flytter mot høyre – like mange plasser som nuller  
   _fakta-id: mul10dec:x1000_
10. **51,8 · 100** = **5180** — feilsvar: 0,518, 51 800, 518  
   Forklaring: 51,8 · 100 = 5180: kommaet flytter 2 plasser til høyre  
   Hint: Kommaet flytter mot høyre – like mange plasser som nuller  
   _fakta-id: mul10dec:x100_

## 🎲 Blandet: desimaltall (blandestasjon)

Blander: Desimaltall på tallinja, Pluss med desimaltall, Minus med desimaltall, Gange og dele med 10, 100, 1000

26 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **7,0; 7,5; ?; 8,5; 9,0** = **8** _(Hvilket tall mangler?)_ — feilsvar: 8,1, 7,9, 9, 7,5  
   Forklaring: Hvert tall er 0,5 større enn det forrige: 7,5 + 0,5 = 8,0  
   Hint: Hopp 0,5 om gangen  
   _fakta-id: decline:seq:t5_
2. **13,64 + 12,64** = **26,28** — feilsvar: 2,628, 26,38, 26,18, 262,8  
   Forklaring: 13,64 + 12,64 = 26,28  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:yes_
3. **0,7; 0,8; ?; 1,0; 1,1** = **0,9** _(Hvilket tall mangler?)_ — feilsvar: 1, 0,8, 1,1, 1,9  
   Forklaring: Hvert tall er 0,1 større enn det forrige: 0,8 + 0,1 = 0,9  
   Hint: Hopp 0,1 om gangen  
   _fakta-id: decline:seq:t1_
4. **220 : 100** = **2,2** — feilsvar: 22, 0,22  
   Forklaring: 220 : 100 = 2,2: kommaet flytter 2 plasser til venstre  
   Hint: Kommaet flytter mot venstre – like mange plasser som nuller  
   _fakta-id: mul10dec:d100_
5. **0,8; 1,0; ?; 1,4; 1,6** = **1,2** _(Hvilket tall mangler?)_ — feilsvar: 1,3, 1,1, 1,6, 1  
   Forklaring: Hvert tall er 0,2 større enn det forrige: 1,0 + 0,2 = 1,2  
   Hint: Hopp 0,2 om gangen  
   _fakta-id: decline:seq:t2_
6. **6,5 + 26,97** = **33,47** — feilsvar: 3,347, 33,57, 33,37, 334,7  
   Forklaring: 6,5 + 26,97 = 33,47 (6,50 + 26,97)  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:mixeddp:yes_
7. **28,8 + 33,61** = **62,41** — feilsvar: 6,241, 62,51, 62,31, 624,1  
   Forklaring: 28,8 + 33,61 = 62,41 (28,80 + 33,61)  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:mixeddp:yes_
8. **7,52 · 10** = **75,2** — feilsvar: 0,752, 752, 7,52  
   Forklaring: 7,52 · 10 = 75,2: kommaet flytter 1 plass til høyre  
   Hint: Kommaet flytter mot høyre – like mange plasser som nuller  
   _fakta-id: mul10dec:x10_
9. **0,01 mer enn 1,47** = **1,48** _(Hvilket tall er det?)_ — feilsvar: 1,46, 1,58, 1,57, 0,148  
   Forklaring: 1,47 + 0,01 = 1,48  
   Hint: Hopp 0,01 oppover på tallinja  
   _fakta-id: decline:jump:h:up_
10. **Midt mellom 4 og 5** = **4,5** _(Hvilket tall ligger midt imellom?)_ — feilsvar: 4,1, 4,9, 4,6, 5  
   Forklaring: Midt mellom 4 og 5 er 4,5  
   Hint: Halvparten av 1 er 0,5  
   _fakta-id: decline:mid:w_

## ✖️ Desimaltall · heltall

Kompetansemål: 1. Desimaltall: plassverdi, tallinje, pluss og minus, gange og dele med 10, 100 og 1000 og med hele tall

Generator: `{"type":"decmul","f":[2,9],"dp":1}`

8 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **0,2 · 5** = **1** — feilsvar: 0,1, 10, 1,1, 0,9  
   Forklaring: 0,2 · 5 = 1 (2 · 5 = 10, så sett kommaet 1 plass fra høyre)  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: decmul:1dp:5_
2. **1,4 · 2** = **2,8** — feilsvar: 0,28, 28, 2,9, 2,7  
   Forklaring: 1,4 · 2 = 2,8 (14 · 2 = 28, så sett kommaet 1 plass fra høyre)  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: decmul:1dp:2_
3. **4,3 · 8** = **34,4** — feilsvar: 3,44, 344, 34,5, 34,3  
   Forklaring: 4,3 · 8 = 34,4 (43 · 8 = 344, så sett kommaet 1 plass fra høyre)  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: decmul:1dp:8_
4. **1,3 · 3** = **3,9** — feilsvar: 0,39, 39, 4, 3,8  
   Forklaring: 1,3 · 3 = 3,9 (13 · 3 = 39, så sett kommaet 1 plass fra høyre)  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: decmul:1dp:3_
5. **0,5 · 5** = **2,5** — feilsvar: 0,25, 25, 2,6, 2,4  
   Forklaring: 0,5 · 5 = 2,5 (5 · 5 = 25, så sett kommaet 1 plass fra høyre)  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: decmul:1dp:5_
6. **0,1 · 7** = **0,7** — feilsvar: 0,07, 7, 0,8, 0,6  
   Forklaring: 0,1 · 7 = 0,7 (1 · 7 = 7, så sett kommaet 1 plass fra høyre)  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: decmul:1dp:7_
7. **0,8 · 3** = **2,4** — feilsvar: 0,24, 24, 2,5, 2,3  
   Forklaring: 0,8 · 3 = 2,4 (8 · 3 = 24, så sett kommaet 1 plass fra høyre)  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: decmul:1dp:3_
8. **3,9 · 4** = **15,6** — feilsvar: 1,56, 156, 15,7, 15,5  
   Forklaring: 3,9 · 4 = 15,6 (39 · 4 = 156, så sett kommaet 1 plass fra høyre)  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: decmul:1dp:4_
9. **0,3 · 5** = **1,5** — feilsvar: 0,15, 15, 1,6, 1,4  
   Forklaring: 0,3 · 5 = 1,5 (3 · 5 = 15, så sett kommaet 1 plass fra høyre)  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: decmul:1dp:5_
10. **2,5 · 8** = **20** — feilsvar: 2, 200, 20,1, 19,9  
   Forklaring: 2,5 · 8 = 20 (25 · 8 = 200, så sett kommaet 1 plass fra høyre)  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: decmul:1dp:8_

## ➗ Desimaltall : heltall

Kompetansemål: 1. Desimaltall: plassverdi, tallinje, pluss og minus, gange og dele med 10, 100 og 1000 og med hele tall

Generator: `{"type":"decdiv2","modes":["whole"]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **0,60 : 5** = **0,12** — feilsvar: 0,012, 1,2, 0,13, 0,11  
   Forklaring: 0,60 : 5 = 0,12, fordi 5 · 0,12 = 0,60  
   Hint: Del som om det ikke var komma: 60 : 5. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:2:s_
2. **40,5 : 9** = **4,5** — feilsvar: 0,45, 45, 4,6, 4,4  
   Forklaring: 40,5 : 9 = 4,5, fordi 9 · 4,5 = 40,5  
   Hint: Del som om det ikke var komma: 405 : 9. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:1:l_
3. **1,6 : 2** = **0,8** — feilsvar: 0,08, 8, 0,9, 0,7  
   Forklaring: 1,6 : 2 = 0,8, fordi 2 · 0,8 = 1,6  
   Hint: Del som om det ikke var komma: 16 : 2. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:1:s_
4. **0,24 : 4** = **0,06** — feilsvar: 0,006, 0,6, 0,07, 0,05  
   Forklaring: 0,24 : 4 = 0,06, fordi 4 · 0,06 = 0,24  
   Hint: Del som om det ikke var komma: 24 : 4. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:2:s_
5. **13,3 : 7** = **1,9** — feilsvar: 0,19, 19, 2, 1,8  
   Forklaring: 13,3 : 7 = 1,9, fordi 7 · 1,9 = 13,3  
   Hint: Del som om det ikke var komma: 133 : 7. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:1:l_
6. **0,52 : 2** = **0,26** — feilsvar: 0,026, 2,6, 0,27, 0,25  
   Forklaring: 0,52 : 2 = 0,26, fordi 2 · 0,26 = 0,52  
   Hint: Del som om det ikke var komma: 52 : 2. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:2:s_
7. **31,8 : 6** = **5,3** — feilsvar: 0,53, 53, 5,4, 5,2  
   Forklaring: 31,8 : 6 = 5,3, fordi 6 · 5,3 = 31,8  
   Hint: Del som om det ikke var komma: 318 : 6. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:1:l_
8. **13,6 : 8** = **1,7** — feilsvar: 0,17, 17, 1,8, 1,6  
   Forklaring: 13,6 : 8 = 1,7, fordi 8 · 1,7 = 13,6  
   Hint: Del som om det ikke var komma: 136 : 8. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:1:l_
9. **16,8 : 6** = **2,8** — feilsvar: 0,28, 28, 2,9, 2,7  
   Forklaring: 16,8 : 6 = 2,8, fordi 6 · 2,8 = 16,8  
   Hint: Del som om det ikke var komma: 168 : 6. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:1:l_
10. **2,43 : 9** = **0,27** — feilsvar: 0,027, 2,7, 0,28, 0,26  
   Forklaring: 2,43 : 9 = 0,27, fordi 9 · 0,27 = 2,43  
   Hint: Del som om det ikke var komma: 243 : 9. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:2:l_

# Grein: 🧩 Brøk

## 🟰 Like store brøker

Kompetansemål: 2. Brøk: like store brøker, sammenligne, pluss og minus med ulik nevner, brøk av mengde, blandede tall

Generator: `{"type":"fraceq","den":[2,10],"dir":"both"}`

31 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **3/5 = ?/15** = **9** _(Utvid brøken)_ — feilsvar: 13, 10, 8, 15  
   Forklaring: Gang teller og nevner med 3: 3/5 = 9/15  
   Hint: Gang både øverst og nederst med 3  
   _fakta-id: fraceq:3/5:both_
2. **1/6 = 4/?** = **24** _(Utvid brøken)_ — feilsvar: 9, 25, 23, 4  
   Forklaring: Gang teller og nevner med 4: 1/6 = 4/24  
   Hint: Gang både øverst og nederst med 4  
   _fakta-id: fraceq:1/6:both_
3. **3/30 = 1/?** = **10** _(Forkort brøken)_ — feilsvar: 11, 9, 30, 3  
   Forklaring: Del teller og nevner med 3: 3/30 = 1/10  
   Hint: Del både øverst og nederst med 3  
   _fakta-id: fraceq:1/10:both_
4. **2/12 = ?/6** = **1** _(Forkort brøken)_ — feilsvar: 2, 0, 10  
   Forklaring: Del teller og nevner med 2: 2/12 = 1/6  
   Hint: Del både øverst og nederst med 2  
   _fakta-id: fraceq:1/6:both_
5. **16/20 = 4/?** = **5** _(Forkort brøken)_ — feilsvar: 6, 4, 20, 16  
   Forklaring: Del teller og nevner med 4: 16/20 = 4/5  
   Hint: Del både øverst og nederst med 4  
   _fakta-id: fraceq:4/5:both_
6. **1/8 = ?/32** = **4** _(Utvid brøken)_ — feilsvar: 25, 5, 3, 32  
   Forklaring: Gang teller og nevner med 4: 1/8 = 4/32  
   Hint: Gang både øverst og nederst med 4  
   _fakta-id: fraceq:1/8:both_
7. **2/3 = ?/9** = **6** _(Utvid brøken)_ — feilsvar: 8, 7, 5, 9  
   Forklaring: Gang teller og nevner med 3: 2/3 = 6/9  
   Hint: Gang både øverst og nederst med 3  
   _fakta-id: fraceq:2/3:both_
8. **12/16 = 3/?** = **4** _(Forkort brøken)_ — feilsvar: 5, 3, 16, 12  
   Forklaring: Del teller og nevner med 4: 12/16 = 3/4  
   Hint: Del både øverst og nederst med 4  
   _fakta-id: fraceq:3/4:both_
9. **2/12 = ?/6** = **1** _(Forkort brøken)_ — feilsvar: 2, 0, 10  
   Forklaring: Del teller og nevner med 2: 2/12 = 1/6  
   Hint: Del både øverst og nederst med 2  
   _fakta-id: fraceq:1/6:both_
10. **1/8 = ?/24** = **3** _(Utvid brøken)_ — feilsvar: 17, 4, 2, 24  
   Forklaring: Gang teller og nevner med 3: 1/8 = 3/24  
   Hint: Gang både øverst og nederst med 3  
   _fakta-id: fraceq:1/8:both_

## 🏔️ Størst brøk?

Kompetansemål: 2. Brøk: like store brøker, sammenligne, pluss og minus med ulik nevner, brøk av mengde, blandede tall

Generator: `{"type":"compare","kind":"frac"}`

4 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **1/3 ? 5/12** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1/3 < 5/12  
   Hint: Gjør brøkene like: utvid den ene  
   _fakta-id: cmp:frac:equiv_
2. **1/2 ? 3/10** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1/2 > 3/10  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_
3. **1/2 ? 3/6** = **=** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1/2 = 3/6  
   Hint: Gjør brøkene like: utvid den ene  
   _fakta-id: cmp:frac:equiv_
4. **3/4 ? 10/12** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3/4 < 10/12  
   Hint: Gjør brøkene like: utvid den ene  
   _fakta-id: cmp:frac:equiv_
5. **3/5 ? 3/8** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3/5 > 3/8  
   Hint: Jo flere deler helheten er delt i, jo mindre er hver del  
   _fakta-id: cmp:frac:samnum_
6. **1/2 ? 1/4** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1/2 > 1/4  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_
7. **4/6 ? 1/2** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 4/6 > 1/2  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_
8. **4/6 ? 1/2** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 4/6 > 1/2  
   Hint: Gjør brøkene like: utvid den ene  
   _fakta-id: cmp:frac:equiv_
9. **1/6 ? 1/2** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1/6 < 1/2  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_
10. **1/4 ? 1/2** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 1/4 < 1/2  
   Hint: Sammenlign med 1/2: halvparten av nevneren er telleren  
   _fakta-id: cmp:frac:half_

## 🧊 Pluss og minus: ulik nevner

Kompetansemål: 2. Brøk: like store brøker, sammenligne, pluss og minus med ulik nevner, brøk av mengde, blandede tall

Generator: `{"type":"fracadd2","kinds":["mult"],"ops":["add","sub"]}`

8 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2/3 + 1/9** = **7/9** — feilsvar: 7/12, 3/12, 8/9, 6/9  
   Forklaring: Felles nevner er 9: 6/9 + 1/9 = 7/9  
   Hint: Utvid brøkene så nevnerne blir like (9). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:add:3_
2. **5/8 − 1/2** = **1/8** — feilsvar: 1/10, 4/6, 2/8, 1/9  
   Forklaring: Felles nevner er 8: 5/8 − 4/8 = 1/8  
   Hint: Utvid brøkene så nevnerne blir like (8). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:sub:2_
3. **9/10 − 4/5** = **1/10** — feilsvar: 1/15, 2/10, 1/11  
   Forklaring: Felles nevner er 10: 9/10 − 8/10 = 1/10  
   Hint: Utvid brøkene så nevnerne blir like (10). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:sub:5_
4. **1/2 − 2/6** = **1/6** — feilsvar: 1/8, 1/4, 2/6, 1/7  
   Forklaring: Felles nevner er 6: 3/6 − 2/6 = 1/6  
   Hint: Utvid brøkene så nevnerne blir like (6). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:sub:2_
5. **9/10 − 1/5** = **7/10** — feilsvar: 7/15, 8/10, 6/10, 7/11  
   Forklaring: Felles nevner er 10: 9/10 − 2/10 = 7/10  
   Hint: Utvid brøkene så nevnerne blir like (10). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:sub:5_
6. **3/4 − 1/2** = **1/4** — feilsvar: 1/6, 2/4, 1/5  
   Forklaring: Felles nevner er 4: 3/4 − 2/4 = 1/4  
   Hint: Utvid brøkene så nevnerne blir like (4). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:sub:2_
7. **3/8 − 1/4** = **1/8** — feilsvar: 1/12, 2/4, 2/8, 1/9  
   Forklaring: Felles nevner er 8: 3/8 − 2/8 = 1/8  
   Hint: Utvid brøkene så nevnerne blir like (8). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:sub:4_
8. **4/9 + 1/3** = **7/9** — feilsvar: 7/12, 5/12, 8/9, 6/9  
   Forklaring: Felles nevner er 9: 4/9 + 3/9 = 7/9  
   Hint: Utvid brøkene så nevnerne blir like (9). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:add:3_
9. **5/8 + 1/4** = **7/8** — feilsvar: 7/12, 6/12, 6/8, 7/9  
   Forklaring: Felles nevner er 8: 5/8 + 2/8 = 7/8  
   Hint: Utvid brøkene så nevnerne blir like (8). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:add:4_
10. **1/2 + 2/6** = **5/6** — feilsvar: 5/8, 3/8, 4/6, 5/7  
   Forklaring: Felles nevner er 6: 3/6 + 2/6 = 5/6  
   Hint: Utvid brøkene så nevnerne blir like (6). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:add:2_

## 🍕 Brøk av mengde

Kompetansemål: 2. Brøk: like store brøker, sammenligne, pluss og minus med ulik nevner, brøk av mengde, blandede tall

Generator: `{"type":"fracof","den":[2,10]}`

45 fakta. Stasjonens oppgavetekst: «Brøk av mengde»

1. **8/9 av 54** = **48** _(Brøk av mengde)_ — feilsvar: 6, 432, 54, 42  
   Forklaring: 54 : 9 = 6, og 6 · 8 = 48  
   Hint: Del 54 i 9 like deler, ta 8 av dem  
   _fakta-id: fracof:8/9_
2. **4/7 av 14** = **8** _(Brøk av mengde)_ — feilsvar: 2, 6, 56, 10  
   Forklaring: 14 : 7 = 2, og 2 · 4 = 8  
   Hint: Del 14 i 7 like deler, ta 4 av dem  
   _fakta-id: fracof:4/7_
3. **3/7 av 14** = **6** _(Brøk av mengde)_ — feilsvar: 2, 8, 42, 4  
   Forklaring: 14 : 7 = 2, og 2 · 3 = 6  
   Hint: Del 14 i 7 like deler, ta 3 av dem  
   _fakta-id: fracof:3/7_
4. **4/7 av 35** = **20** _(Brøk av mengde)_ — feilsvar: 5, 15, 140, 25  
   Forklaring: 35 : 7 = 5, og 5 · 4 = 20  
   Hint: Del 35 i 7 like deler, ta 4 av dem  
   _fakta-id: fracof:4/7_
5. **8/9 av 9** = **8** _(Brøk av mengde)_ — feilsvar: 1, 72, 9, 7  
   Forklaring: 9 : 9 = 1, og 1 · 8 = 8  
   Hint: Del 9 i 9 like deler, ta 8 av dem  
   _fakta-id: fracof:8/9_
6. **2/4 av 12** = **6** _(Brøk av mengde)_ — feilsvar: 3, 24, 9  
   Forklaring: 12 : 4 = 3, og 3 · 2 = 6  
   Hint: Del 12 i 4 like deler, ta 2 av dem  
   _fakta-id: fracof:2/4_
7. **6/8 av 48** = **36** _(Brøk av mengde)_ — feilsvar: 6, 12, 288, 42  
   Forklaring: 48 : 8 = 6, og 6 · 6 = 36  
   Hint: Del 48 i 8 like deler, ta 6 av dem  
   _fakta-id: fracof:6/8_
8. **6/8 av 24** = **18** _(Brøk av mengde)_ — feilsvar: 3, 6, 144, 21  
   Forklaring: 24 : 8 = 3, og 3 · 6 = 18  
   Hint: Del 24 i 8 like deler, ta 6 av dem  
   _fakta-id: fracof:6/8_
9. **4/6 av 36** = **24** _(Brøk av mengde)_ — feilsvar: 6, 12, 144, 30  
   Forklaring: 36 : 6 = 6, og 6 · 4 = 24  
   Hint: Del 36 i 6 like deler, ta 4 av dem  
   _fakta-id: fracof:4/6_
10. **2/5 av 15** = **6** _(Brøk av mengde)_ — feilsvar: 3, 9, 30  
   Forklaring: 15 : 5 = 3, og 3 · 2 = 6  
   Hint: Del 15 i 5 like deler, ta 2 av dem  
   _fakta-id: fracof:2/5_

## 🎲 Blandet: brøk (blandestasjon)

Blander: Like store brøker, Størst brøk?, Pluss og minus: ulik nevner, Brøk av mengde

88 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **8/9 − 1/3** = **5/9** — feilsvar: 5/12, 6/9, 4/9, 5/10  
   Forklaring: Felles nevner er 9: 8/9 − 3/9 = 5/9  
   Hint: Utvid brøkene så nevnerne blir like (9). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:sub:3_
2. **8/10 av 20** = **16** _(Brøk av mengde)_ — feilsvar: 2, 4, 160, 18  
   Forklaring: 20 : 10 = 2, og 2 · 8 = 16  
   Hint: Del 20 i 10 like deler, ta 8 av dem  
   _fakta-id: fracof:8/10_
3. **1/6 av 6** = **1** _(Brøk av mengde)_ — feilsvar: 36, 5, 2, 6  
   Forklaring: 6 : 6 = 1  
   Hint: Del 6 i 6 like deler  
   _fakta-id: fracof:1/6_
4. **1/2 av 12** = **6** _(Brøk av mengde)_ — feilsvar: 24, 7, 2, 5  
   Forklaring: 12 : 2 = 6  
   Hint: Del 12 i 2 like deler  
   _fakta-id: fracof:1/2_
5. **3/10 av 20** = **6** _(Brøk av mengde)_ — feilsvar: 2, 14, 60, 8  
   Forklaring: 20 : 10 = 2, og 2 · 3 = 6  
   Hint: Del 20 i 10 like deler, ta 3 av dem  
   _fakta-id: fracof:3/10_
6. **2/3 = 4/?** = **6** _(Utvid brøken)_ — feilsvar: 5, 7, 4  
   Forklaring: Gang teller og nevner med 2: 2/3 = 4/6  
   Hint: Gang både øverst og nederst med 2  
   _fakta-id: fraceq:2/3:both_
7. **1/9 = ?/36** = **4** _(Utvid brøken)_ — feilsvar: 28, 5, 3, 36  
   Forklaring: Gang teller og nevner med 4: 1/9 = 4/36  
   Hint: Gang både øverst og nederst med 4  
   _fakta-id: fraceq:1/9:both_
8. **3/7 av 21** = **9** _(Brøk av mengde)_ — feilsvar: 3, 12, 63, 6  
   Forklaring: 21 : 7 = 3, og 3 · 3 = 9  
   Hint: Del 21 i 7 like deler, ta 3 av dem  
   _fakta-id: fracof:3/7_
9. **2/7 av 7** = **2** _(Brøk av mengde)_ — feilsvar: 1, 5, 14, 3  
   Forklaring: 7 : 7 = 1, og 1 · 2 = 2  
   Hint: Del 7 i 7 like deler, ta 2 av dem  
   _fakta-id: fracof:2/7_
10. **2/9 = ?/27** = **6** _(Utvid brøken)_ — feilsvar: 20, 7, 5, 27  
   Forklaring: Gang teller og nevner med 3: 2/9 = 6/27  
   Hint: Gang både øverst og nederst med 3  
   _fakta-id: fraceq:2/9:both_

## 🥧 Blandede tall

Kompetansemål: 2. Brøk: like store brøker, sammenligne, pluss og minus med ulik nevner, brøk av mengde, blandede tall

Generator: `{"type":"fracmixed"}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **18/4** = **4** _(Hvor mange hele er det i brøken?)_ — feilsvar: 2, 5, 3, 14  
   Forklaring: 18 : 4 = 4 (rest 2), så det er 4 hele og 2/4 til  
   Hint: Hvor mange ganger går 4 opp i 18?  
   _fakta-id: fracmix:whole:s_
2. **1 og 8/9 = ?/9** = **17** _(Hva er telleren?)_ — feilsvar: 9, 8, 26, 16  
   Forklaring: 1 hele = 9/9, og 9 + 8 = 17. Altså 17/9  
   Hint: Hvor mange 9-deler er 1 hele? Legg til 8 til  
   _fakta-id: fracmix:impr:l_
3. **4 og 1/9 = ?/9** = **37** _(Hva er telleren?)_ — feilsvar: 5, 4, 1, 36  
   Forklaring: 4 hele = 36/9, og 36 + 1 = 37. Altså 37/9  
   Hint: Hvor mange 9-deler er 4 hele? Legg til 1 til  
   _fakta-id: fracmix:impr:l_
4. **19/4 = 4 og ?/4** = **3** _(Hva mangler?)_ — feilsvar: 1, 4, 2, 15  
   Forklaring: 19 − 16 = 3, så 19/4 = 4 og 3/4  
   Hint: 4 hele er 16/4. Hvor mange deler er til overs?  
   _fakta-id: fracmix:rest:s_
5. **25/8** = **3** _(Hvor mange hele er det i brøken?)_ — feilsvar: 1, 4, 2, 8  
   Forklaring: 25 : 8 = 3 (rest 1), så det er 3 hele og 1/8 til  
   Hint: Hvor mange ganger går 8 opp i 25?  
   _fakta-id: fracmix:whole:l_
6. **23/4** = **5** _(Hvor mange hele er det i brøken?)_ — feilsvar: 3, 6, 4, 19  
   Forklaring: 23 : 4 = 5 (rest 3), så det er 5 hele og 3/4 til  
   Hint: Hvor mange ganger går 4 opp i 23?  
   _fakta-id: fracmix:whole:s_
7. **29/8** = **3** _(Hvor mange hele er det i brøken?)_ — feilsvar: 5, 4, 2, 8  
   Forklaring: 29 : 8 = 3 (rest 5), så det er 3 hele og 5/8 til  
   Hint: Hvor mange ganger går 8 opp i 29?  
   _fakta-id: fracmix:whole:l_
8. **9/4** = **2** _(Hvor mange hele er det i brøken?)_ — feilsvar: 1, 3, 4, 5  
   Forklaring: 9 : 4 = 2 (rest 1), så det er 2 hele og 1/4 til  
   Hint: Hvor mange ganger går 4 opp i 9?  
   _fakta-id: fracmix:whole:s_
9. **4/3 = 1 og ?/3** = **1** _(Hva mangler?)_ — feilsvar: 2  
   Forklaring: 4 − 3 = 1, så 4/3 = 1 og 1/3  
   Hint: 1 hele er 3/3. Hvor mange deler er til overs?  
   _fakta-id: fracmix:rest:s_
10. **23/9 = 2 og ?/9** = **5** _(Hva mangler?)_ — feilsvar: 4, 2, 6, 14  
   Forklaring: 23 − 18 = 5, så 23/9 = 2 og 5/9  
   Hint: 2 hele er 18/9. Hvor mange deler er til overs?  
   _fakta-id: fracmix:rest:l_

# Grein: 🌡️ Negative tall

## 🥶 Størst eller minst?

Kompetansemål: 3. Negative tall på tallinja og regning med dem

Generator: `{"type":"compare","kind":"neg"}`

4 fakta. Stasjonens oppgavetekst: «Sett inn <, > eller =»

1. **−1 ? 9** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: −1 < 9  
   Hint: Tenk på tallinja: tall lenger til venstre er mindre  
   _fakta-id: cmp:neg:negpos_
2. **0 ? 9** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 0 < 9  
   Hint: Tenk på tallinja: tall lenger til venstre er mindre  
   _fakta-id: cmp:neg:zero_
3. **2 ? 0** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 2 > 0  
   Hint: Tenk på tallinja: tall lenger til venstre er mindre  
   _fakta-id: cmp:neg:zero_
4. **5 ? 0** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 5 > 0  
   Hint: Tenk på tallinja: tall lenger til venstre er mindre  
   _fakta-id: cmp:neg:zero_
5. **−2 ? −5** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: −2 > −5  
   Hint: Tenk på tallinja: tall lenger til venstre er mindre  
   _fakta-id: cmp:neg:negneg_
6. **−8 ? 7** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: −8 < 7  
   Hint: Tenk på tallinja: tall lenger til venstre er mindre  
   _fakta-id: cmp:neg:negpos_
7. **3 ? −9** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 3 > −9  
   Hint: Tenk på tallinja: tall lenger til venstre er mindre  
   _fakta-id: cmp:neg:negpos_
8. **−14 ? −5** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: −14 < −5  
   Hint: Tenk på tallinja: tall lenger til venstre er mindre  
   _fakta-id: cmp:neg:len_
9. **−8 ? −10** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: −8 > −10  
   Hint: Tenk på tallinja: tall lenger til venstre er mindre  
   _fakta-id: cmp:neg:len_
10. **8 ? −4** = **>** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 8 > −4  
   Hint: Tenk på tallinja: tall lenger til venstre er mindre  
   _fakta-id: cmp:neg:negpos_

## 🌡️ Tallinja og temperatur

Kompetansemål: 3. Negative tall på tallinja og regning med dem

Generator: `{"type":"neg","modes":["temp","step","pm","np2"]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **−3 °C og 7 grader kaldere** = **−10** _(Hvor mange grader er det nå?)_ — feilsvar: 4, 10, −9, −11  
   Forklaring: −3 − 7 = −10  
   Hint: Kaldere: gå til venstre på tallinja  
   _fakta-id: neg:temp_
2. **11 °C og 3 grader varmere** = **14** _(Hvor mange grader er det nå?)_ — feilsvar: 8, −14, 15, 13  
   Forklaring: 11 + 3 = 14  
   Hint: Varmere: gå til høyre på tallinja  
   _fakta-id: neg:temp_
3. **2 − 12** = **−10** — feilsvar: 10, 14, −14, −9  
   Forklaring: 2 − 12 = −10: du går 12 til venstre fra 2  
   Hint: Gå til venstre på tallinja – forbi 0  
   _fakta-id: neg:pm_
4. **−2 + 1** = **−1** — feilsvar: 1, 3, −3, 0  
   Forklaring: −2 + 1 = −1: du går 1 til høyre fra −2  
   Hint: Gå til høyre på tallinja – du er fortsatt under 0  
   _fakta-id: neg:np2_
5. **1 mer enn −4** = **−3** _(Finn tallet)_ — feilsvar: −5, 3, −2  
   Forklaring: −4 + 1 = −3  
   Hint: Tegn tallinja og hopp  
   _fakta-id: neg:step_
6. **6 mer enn −11** = **−5** _(Finn tallet)_ — feilsvar: −17, 5, −4  
   Forklaring: −11 + 6 = −5  
   Hint: Tegn tallinja og hopp  
   _fakta-id: neg:step_
7. **5 mindre enn −2** = **−7** _(Finn tallet)_ — feilsvar: 3, 7, −6  
   Forklaring: −2 − 5 = −7  
   Hint: Tegn tallinja og hopp  
   _fakta-id: neg:step_
8. **−13 + 1** = **−12** — feilsvar: 12, 14, −14, −11  
   Forklaring: −13 + 1 = −12: du går 1 til høyre fra −13  
   Hint: Gå til høyre på tallinja – du er fortsatt under 0  
   _fakta-id: neg:np2_
9. **7 mer enn −11** = **−4** _(Finn tallet)_ — feilsvar: −18, 4, −3  
   Forklaring: −11 + 7 = −4  
   Hint: Tegn tallinja og hopp  
   _fakta-id: neg:step_
10. **1 mer enn −4** = **−3** _(Finn tallet)_ — feilsvar: −5, 3, −2  
   Forklaring: −4 + 1 = −3  
   Hint: Tegn tallinja og hopp  
   _fakta-id: neg:step_

## ❄️ Regn med negative tall

Kompetansemål: 3. Negative tall på tallinja og regning med dem

Generator: `{"type":"neg","modes":["np","nm","np2","pm"]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **−10 + 4** = **−6** — feilsvar: 6, 14, −14, −5  
   Forklaring: −10 + 4 = −6: du går 4 til høyre fra −10  
   Hint: Gå til høyre på tallinja – du er fortsatt under 0  
   _fakta-id: neg:np2_
2. **9 − 14** = **−5** — feilsvar: 5, 23, −23, −4  
   Forklaring: 9 − 14 = −5: du går 14 til venstre fra 9  
   Hint: Gå til venstre på tallinja – forbi 0  
   _fakta-id: neg:pm_
3. **−1 − 8** = **−9** — feilsvar: 9, 7, −7, −8  
   Forklaring: −1 − 8 = −9: du går 8 til venstre fra −1  
   Hint: Gå til venstre på tallinja  
   _fakta-id: neg:nm_
4. **8 − 10** = **−2** — feilsvar: 2, 18, −18, −1  
   Forklaring: 8 − 10 = −2: du går 10 til venstre fra 8  
   Hint: Gå til venstre på tallinja – forbi 0  
   _fakta-id: neg:pm_
5. **−10 + 8** = **−2** — feilsvar: 2, 18, −18, −1  
   Forklaring: −10 + 8 = −2: du går 8 til høyre fra −10  
   Hint: Gå til høyre på tallinja – du er fortsatt under 0  
   _fakta-id: neg:np2_
6. **3 − 7** = **−4** — feilsvar: 4, 10, −10, −3  
   Forklaring: 3 − 7 = −4: du går 7 til venstre fra 3  
   Hint: Gå til venstre på tallinja – forbi 0  
   _fakta-id: neg:pm_
7. **−12 + 8** = **−4** — feilsvar: 4, 20, −20, −3  
   Forklaring: −12 + 8 = −4: du går 8 til høyre fra −12  
   Hint: Gå til høyre på tallinja – du er fortsatt under 0  
   _fakta-id: neg:np2_
8. **5 − 10** = **−5** — feilsvar: 5, 15, −15, −4  
   Forklaring: 5 − 10 = −5: du går 10 til venstre fra 5  
   Hint: Gå til venstre på tallinja – forbi 0  
   _fakta-id: neg:pm_
9. **−6 − 9** = **−15** — feilsvar: 15, 3, −3, −14  
   Forklaring: −6 − 9 = −15: du går 9 til venstre fra −6  
   Hint: Gå til venstre på tallinja  
   _fakta-id: neg:nm_
10. **3 − 11** = **−8** — feilsvar: 8, 14, −14, −7  
   Forklaring: 3 − 11 = −8: du går 11 til venstre fra 3  
   Hint: Gå til venstre på tallinja – forbi 0  
   _fakta-id: neg:pm_

# Grein: ✖️ Gange og dele

## 🧮 To sifre · to sifre

Kompetansemål: 4. Gange og dele med store tall og overslag

Generator: `{"type":"mulbig","a":[11,99],"b":[11,99],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **37 · 11** = **407** — feilsvar: 0, 74, 417, 397  
   Forklaring: 37 · 11 = 407 (37 · 10 = 370, 37 · 1 = 37, til sammen 407)  
   Hint: Del opp: 37 · 10 og 37 · 1  
   _fakta-id: mulbig:11-99x11-99:no:11-54_
2. **66 · 11** = **726** — feilsvar: 0, 132, 736, 716  
   Forklaring: 66 · 11 = 726 (66 · 10 = 660, 66 · 1 = 66, til sammen 726)  
   Hint: Del opp: 66 · 10 og 66 · 1  
   _fakta-id: mulbig:11-99x11-99:no:55-99_
3. **59 · 11** = **649** — feilsvar: 0, 118, 659, 639  
   Forklaring: 59 · 11 = 649 (59 · 10 = 590, 59 · 1 = 59, til sammen 649)  
   Hint: Del opp: 59 · 10 og 59 · 1  
   _fakta-id: mulbig:11-99x11-99:no:55-99_
4. **95 · 23** = **2185** — feilsvar: 0, 322, 2195, 2175  
   Forklaring: 95 · 23 = 2185 (23 · 90 = 2070, 23 · 5 = 115, til sammen 2185)  
   Hint: Del opp: 23 · 90 og 23 · 5  
   _fakta-id: mulbig:11-99x11-99:yes:11-54_
5. **18 · 11** = **198** — feilsvar: 0, 36, 208, 188  
   Forklaring: 18 · 11 = 198 (18 · 10 = 180, 18 · 1 = 18, til sammen 198)  
   Hint: Del opp: 18 · 10 og 18 · 1  
   _fakta-id: mulbig:11-99x11-99:no:11-54_
6. **98 · 11** = **1078** — feilsvar: 0, 196, 1088, 1068  
   Forklaring: 98 · 11 = 1078 (98 · 10 = 980, 98 · 1 = 98, til sammen 1078)  
   Hint: Del opp: 98 · 10 og 98 · 1  
   _fakta-id: mulbig:11-99x11-99:no:55-99_
7. **95 · 67** = **6365** — feilsvar: 0, 1235, 6375, 6355  
   Forklaring: 95 · 67 = 6365 (95 · 60 = 5700, 95 · 7 = 665, til sammen 6365)  
   Hint: Del opp: 95 · 60 og 95 · 7  
   _fakta-id: mulbig:11-99x11-99:yes:55-99_
8. **38 · 29** = **1102** — feilsvar: 0, 319, 1112, 1092  
   Forklaring: 38 · 29 = 1102 (29 · 30 = 870, 29 · 8 = 232, til sammen 1102)  
   Hint: Del opp: 29 · 30 og 29 · 8  
   _fakta-id: mulbig:11-99x11-99:yes:11-54_
9. **28 · 12** = **336** — feilsvar: 0, 84, 346, 326  
   Forklaring: 28 · 12 = 336 (28 · 10 = 280, 28 · 2 = 56, til sammen 336)  
   Hint: Del opp: 28 · 10 og 28 · 2  
   _fakta-id: mulbig:11-99x11-99:yes:11-54_
10. **89 · 86** = **7654** — feilsvar: 0, 1246, 7664, 7644  
   Forklaring: 89 · 86 = 7654 (89 · 80 = 7120, 89 · 6 = 534, til sammen 7654)  
   Hint: Del opp: 89 · 80 og 89 · 6  
   _fakta-id: mulbig:11-99x11-99:yes:55-99_

## 🏂 Tre sifre · ett siffer

Kompetansemål: 4. Gange og dele med store tall og overslag

Generator: `{"type":"mulbig","a":[101,999],"b":[2,9],"bands":3}`

5 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **778 · 4** = **3112** — feilsvar: 882, 88, 3122, 3102  
   Forklaring: 778 · 4 = 3112 (700 · 4 = 2800, 70 · 4 = 280, 8 · 4 = 32, til sammen 3112)  
   Hint: Del opp 778: 700 + 70 + 8  
   _fakta-id: mulbig:101-999x2-9:yes:700-999_
2. **245 · 2** = **490** — feilsvar: 480, 22, 500, 590  
   Forklaring: 245 · 2 = 490 (200 · 2 = 400, 40 · 2 = 80, 5 · 2 = 10, til sammen 490)  
   Hint: Del opp 245: 200 + 40 + 5  
   _fakta-id: mulbig:101-999x2-9:yes:101-399_
3. **838 · 2** = **1676** — feilsvar: 666, 38, 1686, 1666  
   Forklaring: 838 · 2 = 1676 (800 · 2 = 1600, 30 · 2 = 60, 8 · 2 = 16, til sammen 1676)  
   Hint: Del opp 838: 800 + 30 + 8  
   _fakta-id: mulbig:101-999x2-9:yes:700-999_
4. **124 · 2** = **248** — feilsvar: 14, 258, 238, 348  
   Forklaring: 124 · 2 = 248 (100 · 2 = 200, 20 · 2 = 40, 4 · 2 = 8, til sammen 248)  
   Hint: Del opp 124: 100 + 20 + 4  
   _fakta-id: mulbig:101-999x2-9:no:101-399_
5. **127 · 8** = **1016** — feilsvar: 866, 80, 1026, 1006  
   Forklaring: 127 · 8 = 1016 (100 · 8 = 800, 20 · 8 = 160, 7 · 8 = 56, til sammen 1016)  
   Hint: Del opp 127: 100 + 20 + 7  
   _fakta-id: mulbig:101-999x2-9:yes:101-399_
6. **858 · 8** = **6864** — feilsvar: 404, 168, 6874, 6854  
   Forklaring: 858 · 8 = 6864 (800 · 8 = 6400, 50 · 8 = 400, 8 · 8 = 64, til sammen 6864)  
   Hint: Del opp 858: 800 + 50 + 8  
   _fakta-id: mulbig:101-999x2-9:yes:700-999_
7. **177 · 4** = **708** — feilsvar: 488, 60, 718, 698  
   Forklaring: 177 · 4 = 708 (100 · 4 = 400, 70 · 4 = 280, 7 · 4 = 28, til sammen 708)  
   Hint: Del opp 177: 100 + 70 + 7  
   _fakta-id: mulbig:101-999x2-9:yes:101-399_
8. **333 · 2** = **666** — feilsvar: 18, 676, 656, 766  
   Forklaring: 333 · 2 = 666 (300 · 2 = 600, 30 · 2 = 60, 3 · 2 = 6, til sammen 666)  
   Hint: Del opp 333: 300 + 30 + 3  
   _fakta-id: mulbig:101-999x2-9:no:101-399_
9. **444 · 2** = **888** — feilsvar: 24, 898, 878, 988  
   Forklaring: 444 · 2 = 888 (400 · 2 = 800, 40 · 2 = 80, 4 · 2 = 8, til sammen 888)  
   Hint: Del opp 444: 400 + 40 + 4  
   _fakta-id: mulbig:101-999x2-9:no:400-699_
10. **112 · 4** = **448** — feilsvar: 16, 458, 438, 548  
   Forklaring: 112 · 4 = 448 (100 · 4 = 400, 10 · 4 = 40, 2 · 4 = 8, til sammen 448)  
   Hint: Del opp 112: 100 + 10 + 2  
   _fakta-id: mulbig:101-999x2-9:no:101-399_

## 🪓 Dele store tall

Kompetansemål: 4. Gange og dele med store tall og overslag

Generator: `{"type":"divbig","divisor":[2,9],"quotient":[101,500],"bands":2}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **360 : 3** = **120** — feilsvar: 121, 119, 130, 110  
   Forklaring: 360 : 3 = 120 (300 : 3 = 100, 60 : 3 = 20)  
   Hint: Del opp: 300 + 60 : 3  
   _fakta-id: divbig:23456789:101-500:easy:101-300_
2. **1316 : 7** = **188** — feilsvar: 189, 187, 198, 178  
   Forklaring: 1316 : 7 = 188 (700 : 7 = 100, 560 : 7 = 80, 56 : 7 = 8)  
   Hint: Del opp: 700 + 560 + 56 : 7  
   _fakta-id: divbig:23456789:101-500:carry:101-300_
3. **1865 : 5** = **373** — feilsvar: 374, 372, 383, 363  
   Forklaring: 1865 : 5 = 373 (1500 : 5 = 300, 350 : 5 = 70, 15 : 5 = 3)  
   Hint: Del opp: 1500 + 350 + 15 : 5  
   _fakta-id: divbig:23456789:101-500:carry:301-500_
4. **993 : 3** = **331** — feilsvar: 332, 330, 341, 321  
   Forklaring: 993 : 3 = 331 (900 : 3 = 300, 90 : 3 = 30, 3 : 3 = 1)  
   Hint: Del opp: 900 + 90 + 3 : 3  
   _fakta-id: divbig:23456789:101-500:easy:301-500_
5. **622 : 2** = **311** — feilsvar: 312, 310, 321, 301  
   Forklaring: 622 : 2 = 311 (600 : 2 = 300, 20 : 2 = 10, 2 : 2 = 1)  
   Hint: Del opp: 600 + 20 + 2 : 2  
   _fakta-id: divbig:23456789:101-500:easy:301-500_
6. **1900 : 4** = **475** — feilsvar: 476, 474, 485, 465  
   Forklaring: 1900 : 4 = 475 (1600 : 4 = 400, 280 : 4 = 70, 20 : 4 = 5)  
   Hint: Del opp: 1600 + 280 + 20 : 4  
   _fakta-id: divbig:23456789:101-500:carry:301-500_
7. **684 : 2** = **342** — feilsvar: 343, 341, 352, 332  
   Forklaring: 684 : 2 = 342 (600 : 2 = 300, 80 : 2 = 40, 4 : 2 = 2)  
   Hint: Del opp: 600 + 80 + 4 : 2  
   _fakta-id: divbig:23456789:101-500:easy:301-500_
8. **396 : 3** = **132** — feilsvar: 133, 131, 142, 122  
   Forklaring: 396 : 3 = 132 (300 : 3 = 100, 90 : 3 = 30, 6 : 3 = 2)  
   Hint: Del opp: 300 + 90 + 6 : 3  
   _fakta-id: divbig:23456789:101-500:easy:101-300_
9. **408 : 4** = **102** — feilsvar: 103, 101, 112, 92  
   Forklaring: 408 : 4 = 102 (400 : 4 = 100, 8 : 4 = 2)  
   Hint: Del opp: 400 + 8 : 4  
   _fakta-id: divbig:23456789:101-500:easy:101-300_
10. **969 : 3** = **323** — feilsvar: 324, 322, 333, 313  
   Forklaring: 969 : 3 = 323 (900 : 3 = 300, 60 : 3 = 20, 9 : 3 = 3)  
   Hint: Del opp: 900 + 60 + 9 : 3  
   _fakta-id: divbig:23456789:101-500:easy:301-500_

## 🔭 Overslag

Kompetansemål: 4. Gange og dele med store tall og overslag

Generator: `{"type":"estimate","kinds":["add3","sub3","mul21","mul22"]}`

4 fakta. Stasjonens oppgavetekst: «Hvilket overslag passer best?»

1. **731 − 558 ≈ ?** = **100** _(Hvilket overslag passer best?)_ — valg: 100 300 400 1000  
   Forklaring: 731 ≈ 700 og 558 ≈ 600, så 700 − 600 = 100  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_
2. **443 − 159 ≈ ?** = **200** _(Hvilket overslag passer best?)_ — valg: 20 200 400 2000  
   Forklaring: 443 ≈ 400 og 159 ≈ 200, så 400 − 200 = 200  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_
3. **97 · 7 ≈ ?** = **700** _(Hvilket overslag passer best?)_ — valg: 400 500 700 1000  
   Forklaring: 97 ≈ 100, så 100 · 7 = 700  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:mul21_
4. **296 − 182 ≈ ?** = **100** _(Hvilket overslag passer best?)_ — valg: 100 200 300 600  
   Forklaring: 296 ≈ 300 og 182 ≈ 200, så 300 − 200 = 100  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_
5. **41 · 3 ≈ ?** = **120** _(Hvilket overslag passer best?)_ — valg: 12 120 240 320  
   Forklaring: 41 ≈ 40, så 40 · 3 = 120  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:mul21_
6. **854 − 174 ≈ ?** = **700** _(Hvilket overslag passer best?)_ — valg: 200 400 700 900  
   Forklaring: 854 ≈ 900 og 174 ≈ 200, så 900 − 200 = 700  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_
7. **825 + 760 ≈ ?** = **1600** _(Hvilket overslag passer best?)_ — valg: 160 1600 3600 6600  
   Forklaring: 825 ≈ 800 og 760 ≈ 800, så 800 + 800 = 1600  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:add3_
8. **941 − 719 ≈ ?** = **200** _(Hvilket overslag passer best?)_ — valg: 20 200 400 500  
   Forklaring: 941 ≈ 900 og 719 ≈ 700, så 900 − 700 = 200  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_
9. **34 · 6 ≈ ?** = **180** _(Hvilket overslag passer best?)_ — valg: 18 180 380 1800  
   Forklaring: 34 ≈ 30, så 30 · 6 = 180  
   Hint: Rund av tallene til nærmeste tier først  
   _fakta-id: est:mul21_
10. **874 − 540 ≈ ?** = **400** _(Hvilket overslag passer best?)_ — valg: 200 400 800 900  
   Forklaring: 874 ≈ 900 og 540 ≈ 500, så 900 − 500 = 400  
   Hint: Rund av tallene til nærmeste hundre først  
   _fakta-id: est:sub3_

# Grein: 📖 Regning og tekst

## 🔢 Regnerekkefølge

Kompetansemål: 5. Regnerekkefølge, likninger, prosent og tekstoppgaver

Generator: `{"type":"order","kinds":["paren","paren2","ltr","twomul","parendiv"],"sizes":["s","m"]}`

10 fakta. Stasjonens oppgavetekst: «Regn ut (husk regnerekkefølgen)»

1. **35 − 2 + 8** = **41** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 25, 42, 40  
   Forklaring: Fra venstre mot høyre: 35 − 2 = 33, så 33 + 8 = 41  
   Hint: Pluss og minus regnes fra venstre mot høyre  
   _fakta-id: order:ltr:m_
2. **3 · (9 + 4)** = **39** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 31, 40, 38  
   Forklaring: Parentes først: 9 + 4 = 13, så 13 · 3 = 39  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:paren:s_
3. **(8 + 4) : 4** = **3** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 9, 4, 2  
   Forklaring: Parentes først: 8 + 4 = 12, så 12 : 4 = 3  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:parendiv:s_
4. **2 · (30 − 5)** = **50** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 55, 51, 49  
   Forklaring: Parentes først: 30 − 5 = 25, så 2 · 25 = 50  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:paren2:m_
5. **(12 + 6) : 2** = **9** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 15, 10, 8  
   Forklaring: Parentes først: 12 + 6 = 18, så 18 : 2 = 9  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:parendiv:m_
6. **11 − 2 + 4** = **13** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 5, 14, 12  
   Forklaring: Fra venstre mot høyre: 11 − 2 = 9, så 9 + 4 = 13  
   Hint: Pluss og minus regnes fra venstre mot høyre  
   _fakta-id: order:ltr:s_
7. **14 − 3 + 8** = **19** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 3, 20, 18  
   Forklaring: Fra venstre mot høyre: 14 − 3 = 11, så 11 + 8 = 19  
   Hint: Pluss og minus regnes fra venstre mot høyre  
   _fakta-id: order:ltr:m_
8. **38 − 5 + 9** = **42** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 24, 43, 41  
   Forklaring: Fra venstre mot høyre: 38 − 5 = 33, så 33 + 9 = 42  
   Hint: Pluss og minus regnes fra venstre mot høyre  
   _fakta-id: order:ltr:m_
9. **(8 + 4) : 2** = **6** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 10, 7, 5  
   Forklaring: Parentes først: 8 + 4 = 12, så 12 : 2 = 6  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:parendiv:s_
10. **3 · 3 + 9 · 3** = **36** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 54, 90, 37, 35  
   Forklaring: Gange først: 3 · 3 = 9 og 9 · 3 = 27, så 36  
   Hint: Gange før pluss  
   _fakta-id: order:twomul:m_

## 🔍 Finn x

Kompetansemål: 5. Regnerekkefølge, likninger, prosent og tekstoppgaver

Generator: `{"type":"eq","forms":["xplus","xminus","minusx","timesx","xdiv","divx"],"max":100}`

12 fakta. Stasjonens oppgavetekst: «Finn x»

1. **9 · x = 27** = **3** _(Finn x)_ — feilsvar: 18, 36, 4, 2  
   Forklaring: x = 27 : 9 = 3  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:timesx:s_
2. **36 : x = 6** = **6** _(Finn x)_ — feilsvar: 216, 30, 7  
   Forklaring: x = 36 : 6 = 6  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:divx:l_
3. **x − 29 = 34** = **63** _(Finn x)_ — feilsvar: 5, 64, 62, 73  
   Forklaring: x = 34 + 29 = 63  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xminus:l_
4. **14 − x = 12** = **2** _(Finn x)_ — feilsvar: 26, 10, 3  
   Forklaring: x = 14 − 12 = 2  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:minusx:s_
5. **x · 6 = 48** = **8** _(Finn x)_ — feilsvar: 42, 54, 9, 7  
   Forklaring: x = 48 : 6 = 8  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:timesx:s_
6. **7 + x = 18** = **11** _(Finn x)_ — feilsvar: 25, 19, 12  
   Forklaring: x = 18 − 7 = 11  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:s_
7. **35 + x = 45** = **10** _(Finn x)_ — feilsvar: 80, 46, 11  
   Forklaring: x = 45 − 35 = 10  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:l_
8. **15 − x = 7** = **8** _(Finn x)_ — feilsvar: 22, 9  
   Forklaring: x = 15 − 7 = 8  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:minusx:s_
9. **x + 2 = 9** = **7** _(Finn x)_ — feilsvar: 11, 10, 8  
   Forklaring: x = 9 − 2 = 7  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xplus:s_
10. **x : 8 = 8** = **64** _(Finn x)_ — feilsvar: 1, 72, 16, 56  
   Forklaring: x = 8 · 8 = 64  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:xdiv:s_

## 💯 Prosent

Kompetansemål: 5. Regnerekkefølge, likninger, prosent og tekstoppgaver

Generator: `{"type":"percent","modes":["of100","frac","dec","of"],"of":[50,25,10]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **29 av 100 = ? %** = **29** _(Hvor mange prosent?)_ — feilsvar: 71, 2, 39, 129  
   Forklaring: Prosent betyr "av 100": 29 av 100 er 29 %  
   Hint: 1 % er 1 av 100  
   _fakta-id: pct:of100_
2. **50 % av 4** = **2** _(Prosent av tall)_ — feilsvar: 50, 4, 12, 1  
   Forklaring: 50 % er halvparten: 4 : 2 = 2  
   Hint: 50 % er halvparten  
   _fakta-id: pct:of:10_
3. **71 av 100 = ? %** = **71** _(Hvor mange prosent?)_ — feilsvar: 29, 7, 81, 171  
   Forklaring: Prosent betyr "av 100": 71 av 100 er 71 %  
   Hint: 1 % er 1 av 100  
   _fakta-id: pct:of100_
4. **25 % av 28** = **7** _(Prosent av tall)_ — feilsvar: 25, 21, 14, 17  
   Forklaring: 25 % er en fjerdedel: 28 : 4 = 7  
   Hint: 25 % er en fjerdedel  
   _fakta-id: pct:of:50_
5. **2 av 100 = ? %** = **2** _(Hvor mange prosent?)_ — feilsvar: 98, 0, 12, 102  
   Forklaring: Prosent betyr "av 100": 2 av 100 er 2 %  
   Hint: 1 % er 1 av 100  
   _fakta-id: pct:of100_
6. **15 av 100 = ? %** = **15** _(Hvor mange prosent?)_ — feilsvar: 85, 1, 25, 115  
   Forklaring: Prosent betyr "av 100": 15 av 100 er 15 %  
   Hint: 1 % er 1 av 100  
   _fakta-id: pct:of100_
7. **10 % av 140** = **14** _(Prosent av tall)_ — feilsvar: 10, 126, 28, 24  
   Forklaring: 10 % er en tidel: 140 : 10 = 14  
   Hint: 10 % er en tidel  
   _fakta-id: pct:of:10_
8. **10 % av 500** = **50** _(Prosent av tall)_ — feilsvar: 10, 450, 100, 60  
   Forklaring: 10 % er en tidel: 500 : 10 = 50  
   Hint: 10 % er en tidel  
   _fakta-id: pct:of:25_
9. **1/20 = ? %** = **5** _(Skriv som prosent)_ — feilsvar: 10, 20, 95, 15  
   Forklaring: 1/20 = 5/100 = 5 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pct:frac_
10. **50 % av 32** = **16** _(Prosent av tall)_ — feilsvar: 50, 32, 26, 8  
   Forklaring: 50 % er halvparten: 32 : 2 = 16  
   Hint: 50 % er halvparten  
   _fakta-id: pct:of:25_

## 🎯 Prosent av tall

Kompetansemål: 5. Regnerekkefølge, likninger, prosent og tekstoppgaver

Generator: `{"type":"percent","modes":["of"],"of":[10,20,25,50,75]}`

5 fakta. Stasjonens oppgavetekst: «Prosent av tall»

1. **25 % av 48** = **12** _(Prosent av tall)_ — feilsvar: 25, 36, 24, 22  
   Forklaring: 25 % er en fjerdedel: 48 : 4 = 12  
   Hint: 25 % er en fjerdedel  
   _fakta-id: pct:of:50_
2. **50 % av 40** = **20** _(Prosent av tall)_ — feilsvar: 50, 4, 40, 30  
   Forklaring: 50 % er halvparten: 40 : 2 = 20  
   Hint: 50 % er halvparten  
   _fakta-id: pct:of:50_
3. **10 % av 350** = **35** _(Prosent av tall)_ — feilsvar: 10, 315, 70, 45  
   Forklaring: 10 % er en tidel: 350 : 10 = 35  
   Hint: 10 % er en tidel  
   _fakta-id: pct:of:75_
4. **25 % av 20** = **5** _(Prosent av tall)_ — feilsvar: 25, 15, 2, 10  
   Forklaring: 25 % er en fjerdedel: 20 : 4 = 5  
   Hint: 25 % er en fjerdedel  
   _fakta-id: pct:of:50_
5. **10 % av 80** = **8** _(Prosent av tall)_ — feilsvar: 10, 72, 16, 18  
   Forklaring: 10 % er en tidel: 80 : 10 = 8  
   Hint: 10 % er en tidel  
   _fakta-id: pct:of:75_
6. **10 % av 200** = **20** _(Prosent av tall)_ — feilsvar: 10, 180, 40, 30  
   Forklaring: 10 % er en tidel: 200 : 10 = 20  
   Hint: 10 % er en tidel  
   _fakta-id: pct:of:20_
7. **10 % av 100** = **10** _(Prosent av tall)_ — feilsvar: 90, 20, 5  
   Forklaring: 10 % er en tidel: 100 : 10 = 10  
   Hint: 10 % er en tidel  
   _fakta-id: pct:of:10_
8. **50 % av 4** = **2** _(Prosent av tall)_ — feilsvar: 50, 4, 12, 1  
   Forklaring: 50 % er halvparten: 4 : 2 = 2  
   Hint: 50 % er halvparten  
   _fakta-id: pct:of:50_
9. **25 % av 4** = **1** _(Prosent av tall)_ — feilsvar: 25, 3, 2, 11  
   Forklaring: 25 % er en fjerdedel: 4 : 4 = 1  
   Hint: 25 % er en fjerdedel  
   _fakta-id: pct:of:75_
10. **50 % av 12** = **6** _(Prosent av tall)_ — feilsvar: 50, 12, 16, 3  
   Forklaring: 50 % er halvparten: 12 : 2 = 6  
   Hint: 50 % er halvparten  
   _fakta-id: pct:of:10_

## 📖 Tekstoppgaver

Kompetansemål: 5. Regnerekkefølge, likninger, prosent og tekstoppgaver

Generator: `{"type":"story","ops":["change","times","decadd","decmul","pctof","fracleft"],"sizes":["m"]}`

6 fakta. Stasjonens oppgavetekst: «Les og regn ut»

1. **Nora har 7 bøker. Sara har dobbelt så mange. Hvor mange har Sara?** = **14** _(Les og regn ut)_ — feilsvar: 9, 21, 7, 24  
   Forklaring: 2 · 7 = 14  
   Hint: dobbelt så mange betyr 2 ganger  
   _fakta-id: story:times:m_
2. **Boka koster 65 kr. Nora betaler med 100 kr. Hvor mye får hun tilbake?** = **35** _(Les og regn ut)_ — feilsvar: 165, 45, 25, 65  
   Forklaring: 100 − 65 = 35 kr  
   Hint: Hvor mye er det igjen av pengene?  
   _fakta-id: story:change:m_
3. **Jonas har 64 kr. Han bruker 1/2 på is og 1/4 på bøker. Hvor mye har han igjen?** = **16** _(Les og regn ut)_ — feilsvar: 32, 26, 6  
   Forklaring: 64 : 2 = 32 og 64 : 4 = 16. 64 − 32 − 16 = 16 kr  
   Hint: Finn hvor mye hver del er, og trekk begge fra  
   _fakta-id: story:fracleft:m_
4. **Et bånd er 3,5 m. Maja trenger 7 slike bånd. Hvor mange meter er det?** = **24,5** _(Les og regn ut)_ — feilsvar: 2,45, 245, 25,5, 23,5  
   Forklaring: 3,5 · 7 = 24,5 m  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: story:decmul:m_
5. **I en pose er det 40 bøker. 75 % av dem er røde. Hvor mange er røde?** = **30** _(Les og regn ut)_ — feilsvar: 75, 10, 60, 40  
   Forklaring: 75 % av 40 = 30  
   Hint: Finn 10 % først  
   _fakta-id: story:pctof:m_
6. **Bladet koster 103 kr. Jonas betaler med 200 kr. Hvor mye får han tilbake?** = **97** _(Les og regn ut)_ — feilsvar: 303, 107, 87, 103  
   Forklaring: 200 − 103 = 97 kr  
   Hint: Hvor mye er det igjen av pengene?  
   _fakta-id: story:change:m_
7. **Theo har 16 klosser. Jonas har fire ganger så mange. Hvor mange har Jonas?** = **64** _(Les og regn ut)_ — feilsvar: 20, 80, 48, 74  
   Forklaring: 4 · 16 = 64  
   Hint: fire ganger så mange betyr 4 ganger  
   _fakta-id: story:times:m_
8. **I en pose er det 85 steiner. 20 % av dem er røde. Hvor mange er røde?** = **17** _(Les og regn ut)_ — feilsvar: 20, 68, 34, 27  
   Forklaring: 20 % av 85 = 17  
   Hint: Finn 10 % først  
   _fakta-id: story:pctof:m_
9. **I en pose er det 80 klosser. 20 % av dem er røde. Hvor mange er røde?** = **16** _(Les og regn ut)_ — feilsvar: 20, 64, 32, 26  
   Forklaring: 20 % av 80 = 16  
   Hint: Finn 10 % først  
   _fakta-id: story:pctof:m_
10. **Brusen koster 78 kr. Lars betaler med 200 kr. Hvor mye får han tilbake?** = **122** _(Les og regn ut)_ — feilsvar: 278, 132, 112, 78  
   Forklaring: 200 − 78 = 122 kr  
   Hint: Hvor mye er det igjen av pengene?  
   _fakta-id: story:change:m_

## 🐻‍❄️ Isbjørnen (portvokter: blander alt)

195 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2/6 ? 4/6** = **<** _(Hvilket tegn passer?)_ — valg: < > =  
   Forklaring: 2/6 < 4/6  
   Hint: Like store deler – flest deler er størst  
   _fakta-id: cmp:frac:samden_
2. **0,1 mer enn 8,9** = **9** _(Hvilket tall er det?)_ — feilsvar: 8,8, 10, 9,9, 0,9  
   Forklaring: 8,9 + 0,1 = 9  
   Hint: Hopp 0,1 oppover på tallinja  
   _fakta-id: decline:jump:t:up_
3. **11,86 + 3,52** = **15,38** — feilsvar: 1,538, 15,48, 15,28, 153,8  
   Forklaring: 11,86 + 3,52 = 15,38  
   Hint: Sett kommaene under hverandre – tideler under tideler  
   _fakta-id: decadd:2dp:yes_
4. **5/8 = ?/16** = **10** _(Utvid brøken)_ — feilsvar: 13, 11, 9, 16  
   Forklaring: Gang teller og nevner med 2: 5/8 = 10/16  
   Hint: Gang både øverst og nederst med 2  
   _fakta-id: fraceq:5/8:both_
5. **7 mer enn −2** = **5** _(Finn tallet)_ — feilsvar: −9, −5, 6  
   Forklaring: −2 + 7 = 5  
   Hint: Tegn tallinja og hopp  
   _fakta-id: neg:step_
6. **3/6 av 12** = **6** _(Brøk av mengde)_ — feilsvar: 2, 36, 8, 4  
   Forklaring: 12 : 6 = 2, og 2 · 3 = 6  
   Hint: Del 12 i 6 like deler, ta 3 av dem  
   _fakta-id: fracof:3/6_
7. **11 · 3 + 5 · 4** = **53** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 152, 253, 54, 52  
   Forklaring: Gange først: 11 · 3 = 33 og 5 · 4 = 20, så 53  
   Hint: Gange før pluss  
   _fakta-id: order:twomul:s_
8. **1/2 = 3/?** = **6** _(Utvid brøken)_ — feilsvar: 4, 7, 5, 3  
   Forklaring: Gang teller og nevner med 3: 1/2 = 3/6  
   Hint: Gang både øverst og nederst med 3  
   _fakta-id: fraceq:1/2:both_
9. **3/5 av 10** = **6** _(Brøk av mengde)_ — feilsvar: 2, 4, 30, 8  
   Forklaring: 10 : 5 = 2, og 2 · 3 = 6  
   Hint: Del 10 i 5 like deler, ta 3 av dem  
   _fakta-id: fracof:3/5_
10. **I en pose er det 180 klosser. 10 % av dem er røde. Hvor mange er røde?** = **18** _(Les og regn ut)_ — feilsvar: 10, 162, 36, 28  
   Forklaring: 10 % av 180 = 18  
   Hint: 10 % er en tidel  
   _fakta-id: story:pctof:m_

