# Stikkprøver: Romriket (matte-7, 7. trinn)

Generert automatisk med `node tools/stikkprover.mjs`. Kjør på nytt for nye tilfeldige oppgaver.

Mål for dette trinnet:
1. Brøk: forkorte, pluss og minus med ulik nevner, gange med hele tall og brøk, blandede tall
2. Sammenheng mellom brøk, desimaltall og prosent; prosent av tall og prosentdel
3. Gange og dele med desimaltall
4. Negative tall: pluss, minus, gange og dele
5. Regnerekkefølge med parenteser, likninger med to steg, hoderegning og avrunding
6. Tekstoppgaver med flere steg, prosent, forhold og målestokk

# Grein: 🧩 Brøk

## ✂️ Forkort brøker

Kompetansemål: 1. Brøk: forkorte, pluss og minus med ulik nevner, gange med hele tall og brøk, blandede tall

Generator: `{"type":"fracsimp"}`

6 fakta. Stasjonens oppgavetekst: «Forkort»

1. **24/40** = **3/5** _(Forkort så mye du kan)_ — feilsvar: 4/5, 3/6, 2/5  
   Forklaring: Del teller og nevner med 8: 24/40 = 3/5  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k8_
2. **3/6** = **1/2** _(Forkort så mye du kan)_ — feilsvar: 1/3  
   Forklaring: Del teller og nevner med 3: 3/6 = 1/2  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k3_
3. **16/40** = **2/5** _(Forkort så mye du kan)_ — feilsvar: 3/5, 2/6  
   Forklaring: Del teller og nevner med 8: 16/40 = 2/5  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k8_
4. **4/14** = **2/7** _(Forkort så mye du kan)_ — feilsvar: 3/7, 2/8, 5/7  
   Forklaring: Del teller og nevner med 2: 4/14 = 2/7  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k2_
5. **24/54** = **4/9** _(Forkort så mye du kan)_ — feilsvar: 5/9, 4/10  
   Forklaring: Del teller og nevner med 6: 24/54 = 4/9  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k6_
6. **42/54** = **7/9** _(Forkort så mye du kan)_ — feilsvar: 8/9, 7/10, 2/9  
   Forklaring: Del teller og nevner med 6: 42/54 = 7/9  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k6_
7. **16/20** = **4/5** _(Forkort så mye du kan)_ — feilsvar: 4/6, 1/5  
   Forklaring: Del teller og nevner med 4: 16/20 = 4/5  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k4_
8. **2/10** = **1/5** _(Forkort så mye du kan)_ — feilsvar: 2/5, 1/6, 4/5  
   Forklaring: Del teller og nevner med 2: 2/10 = 1/5  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k2_
9. **4/8** = **1/2** _(Forkort så mye du kan)_ — feilsvar: 1/3  
   Forklaring: Del teller og nevner med 4: 4/8 = 1/2  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k4_
10. **24/32** = **3/4** _(Forkort så mye du kan)_ — feilsvar: 3/5, 1/4  
   Forklaring: Del teller og nevner med 8: 24/32 = 3/4  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k8_

## 🪐 Ulik nevner

Kompetansemål: 1. Brøk: forkorte, pluss og minus med ulik nevner, gange med hele tall og brøk, blandede tall

Generator: `{"type":"fracadd2","kinds":["mult","lcm"],"ops":["add","sub"]}`

16 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **1/3 + 2/9** = **5/9** — feilsvar: 5/12, 3/12, 6/9, 4/9  
   Forklaring: Felles nevner er 9: 3/9 + 2/9 = 5/9  
   Hint: Utvid brøkene så nevnerne blir like (9). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:add:3_
2. **4/5 − 3/4** = **1/20** — feilsvar: 1/9, 2/20, 1/21  
   Forklaring: Felles nevner er 20: 16/20 − 15/20 = 1/20  
   Hint: Utvid brøkene så nevnerne blir like (20). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:sub:4_
3. **3/4 + 1/6** = **11/12** — feilsvar: 4/10, 10/12, 11/13  
   Forklaring: Felles nevner er 12: 9/12 + 2/12 = 11/12  
   Hint: Utvid brøkene så nevnerne blir like (12). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:add:4_
4. **2/7 − 1/4** = **1/28** — feilsvar: 1/11, 1/3, 2/28, 1/29  
   Forklaring: Felles nevner er 28: 8/28 − 7/28 = 1/28  
   Hint: Utvid brøkene så nevnerne blir like (28). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:sub:4_
5. **1/9 + 1/5** = **14/45** — feilsvar: 2/14, 15/45, 13/45, 14/46  
   Forklaring: Felles nevner er 45: 5/45 + 9/45 = 14/45  
   Hint: Utvid brøkene så nevnerne blir like (45). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:add:5_
6. **1/9 + 2/3** = **7/9** — feilsvar: 7/12, 3/12, 8/9, 6/9  
   Forklaring: Felles nevner er 9: 1/9 + 6/9 = 7/9  
   Hint: Utvid brøkene så nevnerne blir like (9). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:add:3_
7. **7/8 − 1/2** = **3/8** — feilsvar: 3/10, 4/8, 2/8, 3/9  
   Forklaring: Felles nevner er 8: 7/8 − 4/8 = 3/8  
   Hint: Utvid brøkene så nevnerne blir like (8). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:sub:2_
8. **3/5 + 1/7** = **26/35** — feilsvar: 4/12, 27/35, 25/35, 26/36  
   Forklaring: Felles nevner er 35: 21/35 + 5/35 = 26/35  
   Hint: Utvid brøkene så nevnerne blir like (35). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:add:5_
9. **2/3 + 1/7** = **17/21** — feilsvar: 3/10, 18/21, 16/21, 17/22  
   Forklaring: Felles nevner er 21: 14/21 + 3/21 = 17/21  
   Hint: Utvid brøkene så nevnerne blir like (21). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:add:3_
10. **2/3 − 1/2** = **1/6** — feilsvar: 1/5, 2/6, 1/7  
   Forklaring: Felles nevner er 6: 4/6 − 3/6 = 1/6  
   Hint: Utvid brøkene så nevnerne blir like (6). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:sub:2_

## ✖️ Hel · brøk

Kompetansemål: 1. Brøk: forkorte, pluss og minus med ulik nevner, gange med hele tall og brøk, blandede tall

Generator: `{"type":"fracmul","modes":["whole"]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **3 · 7/9** = **7/3** _(Regn ut (forkort hvis du kan))_ — feilsvar: 7/27, 21/27  
   Forklaring: 3 · 7/9 = 21/9 = 7/3  
   Hint: Gang telleren: 3 · 7 = 21. Nevneren blir den samme  
   _fakta-id: fracmul:whole:la_
2. **2 · 5/7** = **10/7** _(Regn ut (forkort hvis du kan))_ — feilsvar: 5/14, 10/14  
   Forklaring: 2 · 5/7 = 10/7  
   Hint: Gang telleren: 2 · 5 = 10. Nevneren blir den samme  
   _fakta-id: fracmul:whole:la_
3. **6 · 1/4** = **3/2** _(Regn ut (forkort hvis du kan))_ — feilsvar: 1/24, 6/24  
   Forklaring: 6 · 1/4 = 6/4 = 3/2  
   Hint: Gang telleren: 6 · 1 = 6. Nevneren blir den samme  
   _fakta-id: fracmul:whole:sb_
4. **2 · 3/4** = **3/2** _(Regn ut (forkort hvis du kan))_ — feilsvar: 3/8, 6/8  
   Forklaring: 2 · 3/4 = 6/4 = 3/2  
   Hint: Gang telleren: 2 · 3 = 6. Nevneren blir den samme  
   _fakta-id: fracmul:whole:sa_
5. **6 · 3/5** = **18/5** _(Regn ut (forkort hvis du kan))_ — feilsvar: 3/30, 18/30  
   Forklaring: 6 · 3/5 = 18/5  
   Hint: Gang telleren: 6 · 3 = 18. Nevneren blir den samme  
   _fakta-id: fracmul:whole:sb_
6. **2 · 2/3** = **4/3** _(Regn ut (forkort hvis du kan))_ — feilsvar: 2/6, 4/6  
   Forklaring: 2 · 2/3 = 4/3  
   Hint: Gang telleren: 2 · 2 = 4. Nevneren blir den samme  
   _fakta-id: fracmul:whole:sa_
7. **3 · 3/5** = **9/5** _(Regn ut (forkort hvis du kan))_ — feilsvar: 3/15, 9/15  
   Forklaring: 3 · 3/5 = 9/5  
   Hint: Gang telleren: 3 · 3 = 9. Nevneren blir den samme  
   _fakta-id: fracmul:whole:sa_
8. **5 · 2/3** = **10/3** _(Regn ut (forkort hvis du kan))_ — feilsvar: 2/15, 10/15  
   Forklaring: 5 · 2/3 = 10/3  
   Hint: Gang telleren: 5 · 2 = 10. Nevneren blir den samme  
   _fakta-id: fracmul:whole:sb_
9. **2 · 2/3** = **4/3** _(Regn ut (forkort hvis du kan))_ — feilsvar: 2/6, 4/6  
   Forklaring: 2 · 2/3 = 4/3  
   Hint: Gang telleren: 2 · 2 = 4. Nevneren blir den samme  
   _fakta-id: fracmul:whole:sa_
10. **2 · 2/3** = **4/3** _(Regn ut (forkort hvis du kan))_ — feilsvar: 2/6, 4/6  
   Forklaring: 2 · 2/3 = 4/3  
   Hint: Gang telleren: 2 · 2 = 4. Nevneren blir den samme  
   _fakta-id: fracmul:whole:sa_

## 🌗 Brøk · brøk

Kompetansemål: 1. Brøk: forkorte, pluss og minus med ulik nevner, gange med hele tall og brøk, blandede tall

Generator: `{"type":"fracmul","modes":["frac"]}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2/4 · 1/2** = **1/4** _(Regn ut (forkort hvis du kan))_ — feilsvar: 3/6, 2/6, 3/8, 2/9  
   Forklaring: Teller · teller: 2 · 1 = 2. Nevner · nevner: 4 · 2 = 8. 2/8 = 1/4  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:s_
2. **3/4 · 4/5** = **3/5** _(Regn ut (forkort hvis du kan))_ — feilsvar: 7/9, 13/20, 12/21, 3/6  
   Forklaring: Teller · teller: 3 · 4 = 12. Nevner · nevner: 4 · 5 = 20. 12/20 = 3/5  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:m_
3. **5/7 · 2/5** = **2/7** _(Regn ut (forkort hvis du kan))_ — feilsvar: 7/12, 10/12, 11/35, 10/36  
   Forklaring: Teller · teller: 5 · 2 = 10. Nevner · nevner: 7 · 5 = 35. 10/35 = 2/7  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:l_
4. **1/5 · 3/4** = **3/20** _(Regn ut (forkort hvis du kan))_ — feilsvar: 4/9, 3/9, 4/20, 3/21  
   Forklaring: Teller · teller: 1 · 3 = 3. Nevner · nevner: 5 · 4 = 20  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:m_
5. **5/10 · 2/6** = **1/6** _(Regn ut (forkort hvis du kan))_ — feilsvar: 7/16, 10/16, 11/60, 10/61  
   Forklaring: Teller · teller: 5 · 2 = 10. Nevner · nevner: 10 · 6 = 60. 10/60 = 1/6  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:l_
6. **1/4 · 1/3** = **1/12** _(Regn ut (forkort hvis du kan))_ — feilsvar: 2/7, 1/7, 2/12, 1/13  
   Forklaring: Teller · teller: 1 · 1 = 1. Nevner · nevner: 4 · 3 = 12  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:unit_
7. **2/3 · 3/5** = **2/5** _(Regn ut (forkort hvis du kan))_ — feilsvar: 5/8, 6/8, 7/15, 6/16  
   Forklaring: Teller · teller: 2 · 3 = 6. Nevner · nevner: 3 · 5 = 15. 6/15 = 2/5  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:m_
8. **1/5 · 1/5** = **1/25** _(Regn ut (forkort hvis du kan))_ — feilsvar: 2/10, 1/10, 2/25, 1/26  
   Forklaring: Teller · teller: 1 · 1 = 1. Nevner · nevner: 5 · 5 = 25  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:unit_
9. **5/7 · 7/9** = **5/9** _(Regn ut (forkort hvis du kan))_ — feilsvar: 12/16, 36/63, 35/64, 5/10  
   Forklaring: Teller · teller: 5 · 7 = 35. Nevner · nevner: 7 · 9 = 63. 35/63 = 5/9  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:l_
10. **1/7 · 2/4** = **1/14** _(Regn ut (forkort hvis du kan))_ — feilsvar: 3/11, 2/11, 3/28, 2/29  
   Forklaring: Teller · teller: 1 · 2 = 2. Nevner · nevner: 7 · 4 = 28. 2/28 = 1/14  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:m_

## 🎲 Blandet: brøk (blandestasjon)

Blander: Forkort brøker, Ulik nevner, Hel · brøk, Brøk · brøk

30 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **2/4 + 3/8** = **7/8** — feilsvar: 7/12, 5/12, 6/8, 7/9  
   Forklaring: Felles nevner er 8: 4/8 + 3/8 = 7/8  
   Hint: Utvid brøkene så nevnerne blir like (8). Regn så bare med tellerne  
   _fakta-id: fracadd2:mult:add:4_
2. **2 · 1/9** = **2/9** _(Regn ut (forkort hvis du kan))_ — feilsvar: 1/18, 2/18, 3/9, 2/10  
   Forklaring: 2 · 1/9 = 2/9  
   Hint: Gang telleren: 2 · 1 = 2. Nevneren blir den samme  
   _fakta-id: fracmul:whole:la_
3. **10/12** = **5/6** _(Forkort så mye du kan)_ — feilsvar: 5/7, 1/6  
   Forklaring: Del teller og nevner med 2: 10/12 = 5/6  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k2_
4. **3/12** = **1/4** _(Forkort så mye du kan)_ — feilsvar: 2/4, 1/5, 3/4  
   Forklaring: Del teller og nevner med 3: 3/12 = 1/4  
   Hint: Finn et tall som går opp i både telleren og nevneren  
   _fakta-id: fracsimp:k3_
5. **4/5 − 5/7** = **3/35** — feilsvar: 3/12, 1/2, 4/35, 2/35  
   Forklaring: Felles nevner er 35: 28/35 − 25/35 = 3/35  
   Hint: Utvid brøkene så nevnerne blir like (35). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:sub:5_
6. **5/7 · 3/6** = **5/14** _(Regn ut (forkort hvis du kan))_ — feilsvar: 8/13, 16/42, 15/43, 5/15  
   Forklaring: Teller · teller: 5 · 3 = 15. Nevner · nevner: 7 · 6 = 42. 15/42 = 5/14  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:m_
7. **1/4 − 2/9** = **1/36** — feilsvar: 1/13, 1/5, 2/36, 1/37  
   Forklaring: Felles nevner er 36: 9/36 − 8/36 = 1/36  
   Hint: Utvid brøkene så nevnerne blir like (36). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:sub:4_
8. **7/9 − 1/4** = **19/36** — feilsvar: 20/36, 18/36, 19/37  
   Forklaring: Felles nevner er 36: 28/36 − 9/36 = 19/36  
   Hint: Utvid brøkene så nevnerne blir like (36). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:sub:4_
9. **4/6 · 3/6** = **1/3** _(Regn ut (forkort hvis du kan))_ — feilsvar: 7/12, 13/36, 12/37, 1/4  
   Forklaring: Teller · teller: 4 · 3 = 12. Nevner · nevner: 6 · 6 = 36. 12/36 = 1/3  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:m_
10. **1/6 · 1/3** = **1/18** _(Regn ut (forkort hvis du kan))_ — feilsvar: 2/9, 1/9, 1/19  
   Forklaring: Teller · teller: 1 · 1 = 1. Nevner · nevner: 6 · 3 = 18  
   Hint: Gang teller med teller og nevner med nevner  
   _fakta-id: fracmul:frac:unit_

## 🥧 Blandede tall

Kompetansemål: 1. Brøk: forkorte, pluss og minus med ulik nevner, gange med hele tall og brøk, blandede tall

Generator: `{"type":"fracmixed"}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **19/8** = **2** _(Hvor mange hele er det i brøken?)_ — feilsvar: 3, 1, 8, 11  
   Forklaring: 19 : 8 = 2 (rest 3), så det er 2 hele og 3/8 til  
   Hint: Hvor mange ganger går 8 opp i 19?  
   _fakta-id: fracmix:whole:l_
2. **7/5 = 1 og ?/5** = **2** _(Hva mangler?)_ — feilsvar: 3, 1  
   Forklaring: 7 − 5 = 2, så 7/5 = 1 og 2/5  
   Hint: 1 hele er 5/5. Hvor mange deler er til overs?  
   _fakta-id: fracmix:rest:l_
3. **13/4** = **3** _(Hvor mange hele er det i brøken?)_ — feilsvar: 1, 4, 2, 9  
   Forklaring: 13 : 4 = 3 (rest 1), så det er 3 hele og 1/4 til  
   Hint: Hvor mange ganger går 4 opp i 13?  
   _fakta-id: fracmix:whole:s_
4. **54/10** = **5** _(Hvor mange hele er det i brøken?)_ — feilsvar: 4, 6, 10, 44  
   Forklaring: 54 : 10 = 5 (rest 4), så det er 5 hele og 4/10 til  
   Hint: Hvor mange ganger går 10 opp i 54?  
   _fakta-id: fracmix:whole:l_
5. **11/2** = **5** _(Hvor mange hele er det i brøken?)_ — feilsvar: 1, 6, 4, 2  
   Forklaring: 11 : 2 = 5 (rest 1), så det er 5 hele og 1/2 til  
   Hint: Hvor mange ganger går 2 opp i 11?  
   _fakta-id: fracmix:whole:s_
6. **9/7** = **1** _(Hvor mange hele er det i brøken?)_ — feilsvar: 2, 7  
   Forklaring: 9 : 7 = 1 (rest 2), så det er 1 hele og 2/7 til  
   Hint: Hvor mange ganger går 7 opp i 9?  
   _fakta-id: fracmix:whole:l_
7. **10/9 = 1 og ?/9** = **1** _(Hva mangler?)_ — feilsvar: 8, 2  
   Forklaring: 10 − 9 = 1, så 10/9 = 1 og 1/9  
   Hint: 1 hele er 9/9. Hvor mange deler er til overs?  
   _fakta-id: fracmix:rest:l_
8. **8/3 = 2 og ?/3** = **2** _(Hva mangler?)_ — feilsvar: 1, 3, 5  
   Forklaring: 8 − 6 = 2, så 8/3 = 2 og 2/3  
   Hint: 2 hele er 6/3. Hvor mange deler er til overs?  
   _fakta-id: fracmix:rest:s_
9. **19/7** = **2** _(Hvor mange hele er det i brøken?)_ — feilsvar: 5, 3, 1, 7  
   Forklaring: 19 : 7 = 2 (rest 5), så det er 2 hele og 5/7 til  
   Hint: Hvor mange ganger går 7 opp i 19?  
   _fakta-id: fracmix:whole:l_
10. **1 og 2/3 = ?/3** = **5** _(Hva er telleren?)_ — feilsvar: 3, 2, 8, 4  
   Forklaring: 1 hele = 3/3, og 3 + 2 = 5. Altså 5/3  
   Hint: Hvor mange 3-deler er 1 hele? Legg til 2 til  
   _fakta-id: fracmix:impr:s_

# Grein: 📊 Prosent og desimaltall

## 🛰️ Prosent til desimaltall og brøk

Kompetansemål: 2. Sammenheng mellom brøk, desimaltall og prosent; prosent av tall og prosentdel

Generator: `{"type":"pctconv","modes":["pc2dec","pc2frac"]}`

5 fakta. Stasjonens oppgavetekst: «Skriv om»

1. **70 % = ?** = **0,7** _(Skriv som desimaltall)_ — feilsvar: 7, 0,07, 70  
   Forklaring: 70 % = 70/100 = 0,7  
   Hint: Prosent er hundredeler: del på 100 (flytt kommaet to plasser til venstre)  
   _fakta-id: pctconv:pc2dec:hi_
2. **75 % = ?/4** = **3** _(Skriv som brøk)_ — feilsvar: 4, 2, 75, 1  
   Forklaring: 75 % = 75/100 = 3/4  
   Hint: Skriv som hundredeler, og forkort  
   _fakta-id: pctconv:pc2frac:s_
3. **1 % = ?** = **0,01** _(Skriv som desimaltall)_ — feilsvar: 0,1, 0,001, 1  
   Forklaring: 1 % = 1/100 = 0,01  
   Hint: Prosent er hundredeler: del på 100 (flytt kommaet to plasser til venstre)  
   _fakta-id: pctconv:pc2dec:small_
4. **6 % = ?** = **0,06** _(Skriv som desimaltall)_ — feilsvar: 0,6, 0,006, 6  
   Forklaring: 6 % = 6/100 = 0,06  
   Hint: Prosent er hundredeler: del på 100 (flytt kommaet to plasser til venstre)  
   _fakta-id: pctconv:pc2dec:small_
5. **6 % = ?** = **0,06** _(Skriv som desimaltall)_ — feilsvar: 0,6, 0,006, 6  
   Forklaring: 6 % = 6/100 = 0,06  
   Hint: Prosent er hundredeler: del på 100 (flytt kommaet to plasser til venstre)  
   _fakta-id: pctconv:pc2dec:small_
6. **45 % = ?** = **0,45** _(Skriv som desimaltall)_ — feilsvar: 4,5, 0,045, 45  
   Forklaring: 45 % = 45/100 = 0,45  
   Hint: Prosent er hundredeler: del på 100 (flytt kommaet to plasser til venstre)  
   _fakta-id: pctconv:pc2dec:lo_
7. **2 % = ?** = **0,02** _(Skriv som desimaltall)_ — feilsvar: 0,2, 0,002, 2  
   Forklaring: 2 % = 2/100 = 0,02  
   Hint: Prosent er hundredeler: del på 100 (flytt kommaet to plasser til venstre)  
   _fakta-id: pctconv:pc2dec:small_
8. **70 % = ?/10** = **7** _(Skriv som brøk)_ — feilsvar: 10, 8, 6, 70  
   Forklaring: 70 % = 70/100 = 7/10  
   Hint: Skriv som hundredeler, og forkort  
   _fakta-id: pctconv:pc2frac:t_
9. **40 % = ?/5** = **2** _(Skriv som brøk)_ — feilsvar: 5, 3, 1, 40  
   Forklaring: 40 % = 40/100 = 2/5  
   Hint: Skriv som hundredeler, og forkort  
   _fakta-id: pctconv:pc2frac:s_
10. **20 % = ?** = **0,2** _(Skriv som desimaltall)_ — feilsvar: 2, 0,02, 20  
   Forklaring: 20 % = 20/100 = 0,2  
   Hint: Prosent er hundredeler: del på 100 (flytt kommaet to plasser til venstre)  
   _fakta-id: pctconv:pc2dec:lo_

## 🌠 Brøk og desimaltall til prosent

Kompetansemål: 2. Sammenheng mellom brøk, desimaltall og prosent; prosent av tall og prosentdel

Generator: `{"type":"pctconv","modes":["frac2pc","dec2pc"]}`

4 fakta. Stasjonens oppgavetekst: «Skriv som prosent»

1. **0,95 = ? %** = **95** _(Skriv som prosent)_ — feilsvar: 9, 950, 5, 105  
   Forklaring: 0,95 = 95/100 = 95 %  
   Hint: Flytt kommaet to plasser til høyre  
   _fakta-id: pctconv:dec2pc:hi_
2. **7/10 = ? %** = **70** _(Skriv som prosent)_ — feilsvar: 10, 30, 80, 60  
   Forklaring: 7/10 = 70/100 = 70 %  
   Hint: Gjør nevneren til 100: 10 · 10 = 100  
   _fakta-id: pctconv:frac2pc:s_
3. **9/10 = ? %** = **90** _(Skriv som prosent)_ — feilsvar: 10, 100, 80  
   Forklaring: 9/10 = 90/100 = 90 %  
   Hint: Gjør nevneren til 100: 10 · 10 = 100  
   _fakta-id: pctconv:frac2pc:s_
4. **1/5 = ? %** = **20** _(Skriv som prosent)_ — feilsvar: 10, 5, 80, 30  
   Forklaring: 1/5 = 20/100 = 20 %  
   Hint: Gjør nevneren til 100: 5 · 20 = 100  
   _fakta-id: pctconv:frac2pc:s_
5. **0,12 = ? %** = **12** _(Skriv som prosent)_ — feilsvar: 1, 120, 88, 22  
   Forklaring: 0,12 = 12/100 = 12 %  
   Hint: Flytt kommaet to plasser til høyre  
   _fakta-id: pctconv:dec2pc:lo_
6. **0,15 = ? %** = **15** _(Skriv som prosent)_ — feilsvar: 1, 150, 85, 25  
   Forklaring: 0,15 = 15/100 = 15 %  
   Hint: Flytt kommaet to plasser til høyre  
   _fakta-id: pctconv:dec2pc:lo_
7. **4/5 = ? %** = **80** _(Skriv som prosent)_ — feilsvar: 40, 5, 20, 90  
   Forklaring: 4/5 = 80/100 = 80 %  
   Hint: Gjør nevneren til 100: 5 · 20 = 100  
   _fakta-id: pctconv:frac2pc:s_
8. **1/2 = ? %** = **50** _(Skriv som prosent)_ — feilsvar: 10, 2, 60, 40  
   Forklaring: 1/2 = 50/100 = 50 %  
   Hint: Gjør nevneren til 100: 2 · 50 = 100  
   _fakta-id: pctconv:frac2pc:s_
9. **13/20 = ? %** = **65** _(Skriv som prosent)_ — feilsvar: 130, 20, 35, 75  
   Forklaring: 13/20 = 65/100 = 65 %  
   Hint: Gjør nevneren til 100: 20 · 5 = 100  
   _fakta-id: pctconv:frac2pc:l_
10. **0,45 = ? %** = **45** _(Skriv som prosent)_ — feilsvar: 4, 450, 55, 40  
   Forklaring: 0,45 = 45/100 = 45 %  
   Hint: Flytt kommaet to plasser til høyre  
   _fakta-id: pctconv:dec2pc:lo_

## 🎯 Prosent av tall

Kompetansemål: 2. Sammenheng mellom brøk, desimaltall og prosent; prosent av tall og prosentdel

Generator: `{"type":"percent","modes":["of"],"of":[10,20,25,50,75,5,1]}`

7 fakta. Stasjonens oppgavetekst: «Prosent av tall»

1. **10 % av 140** = **14** _(Prosent av tall)_ — feilsvar: 10, 126, 28, 24  
   Forklaring: 10 % er en tidel: 140 : 10 = 14  
   Hint: 10 % er en tidel  
   _fakta-id: pct:of:75_
2. **5 % av 140** = **7** _(Prosent av tall)_ — feilsvar: 5, 133, 14, 17  
   Forklaring: 5 % av 140 = 7  
   Hint: Finn 10 % først  
   _fakta-id: pct:of:5_
3. **50 % av 8** = **4** _(Prosent av tall)_ — feilsvar: 50, 8, 14, 2  
   Forklaring: 50 % er halvparten: 8 : 2 = 4  
   Hint: 50 % er halvparten  
   _fakta-id: pct:of:10_
4. **75 % av 28** = **21** _(Prosent av tall)_ — feilsvar: 75, 7, 42, 31  
   Forklaring: 75 % av 28 = 21  
   Hint: 75 % er tre fjerdedeler  
   _fakta-id: pct:of:20_
5. **10 % av 90** = **9** _(Prosent av tall)_ — feilsvar: 10, 81, 18, 19  
   Forklaring: 10 % er en tidel: 90 : 10 = 9  
   Hint: 10 % er en tidel  
   _fakta-id: pct:of:75_
6. **50 % av 48** = **24** _(Prosent av tall)_ — feilsvar: 50, 48, 34, 12  
   Forklaring: 50 % er halvparten: 48 : 2 = 24  
   Hint: 50 % er halvparten  
   _fakta-id: pct:of:5_
7. **50 % av 36** = **18** _(Prosent av tall)_ — feilsvar: 50, 36, 28, 9  
   Forklaring: 50 % er halvparten: 36 : 2 = 18  
   Hint: 50 % er halvparten  
   _fakta-id: pct:of:50_
8. **75 % av 20** = **15** _(Prosent av tall)_ — feilsvar: 75, 5, 2, 30  
   Forklaring: 75 % av 20 = 15  
   Hint: 75 % er tre fjerdedeler  
   _fakta-id: pct:of:20_
9. **25 % av 8** = **2** _(Prosent av tall)_ — feilsvar: 25, 6, 4, 12  
   Forklaring: 25 % er en fjerdedel: 8 : 4 = 2  
   Hint: 25 % er en fjerdedel  
   _fakta-id: pct:of:25_
10. **25 % av 4** = **1** _(Prosent av tall)_ — feilsvar: 25, 3, 2, 11  
   Forklaring: 25 % er en fjerdedel: 4 : 4 = 1  
   Hint: 25 % er en fjerdedel  
   _fakta-id: pct:of:5_

## 🔭 Hvor mange prosent?

Kompetansemål: 2. Sammenheng mellom brøk, desimaltall og prosent; prosent av tall og prosentdel

Generator: `{"type":"pctpart"}`

4 fakta. Stasjonens oppgavetekst: «Hvor mange prosent?»

1. **17 av 50 = ? %** = **34** _(Hvor mange prosent?)_ — feilsvar: 66, 17, 44, 24  
   Forklaring: 17/50 = 34/100 = 34 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w50_
2. **4 av 20 = ? %** = **20** _(Hvor mange prosent?)_ — feilsvar: 80, 4, 30, 10  
   Forklaring: 4/20 = 20/100 = 20 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w20_
3. **190 av 200 = ? %** = **95** _(Hvor mange prosent?)_ — feilsvar: 5, 190, 105, 85  
   Forklaring: 190/200 = 95/100 = 95 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w200_
4. **30 av 40 = ? %** = **75** _(Hvor mange prosent?)_ — feilsvar: 25, 30, 85, 65  
   Forklaring: 30/40 = 75/100 = 75 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w200_
5. **21 av 25 = ? %** = **84** _(Hvor mange prosent?)_ — feilsvar: 16, 21, 94, 74  
   Forklaring: 21/25 = 84/100 = 84 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w25_
6. **16 av 25 = ? %** = **64** _(Hvor mange prosent?)_ — feilsvar: 36, 16, 74, 54  
   Forklaring: 16/25 = 64/100 = 64 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w25_
7. **8 av 25 = ? %** = **32** _(Hvor mange prosent?)_ — feilsvar: 68, 8, 42, 22  
   Forklaring: 8/25 = 32/100 = 32 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w25_
8. **94 av 200 = ? %** = **47** _(Hvor mange prosent?)_ — feilsvar: 53, 94, 57, 37  
   Forklaring: 94/200 = 47/100 = 47 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w200_
9. **20 av 40 = ? %** = **50** _(Hvor mange prosent?)_ — feilsvar: 20, 60, 40  
   Forklaring: 20/40 = 50/100 = 50 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w200_
10. **162 av 200 = ? %** = **81** _(Hvor mange prosent?)_ — feilsvar: 19, 162, 91, 71  
   Forklaring: 162/200 = 81/100 = 81 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w200_

## 🎲 Blandet: prosent (blandestasjon)

Blander: Prosent til desimaltall og brøk, Brøk og desimaltall til prosent, Prosent av tall, Hvor mange prosent?

20 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **10 % = ?/10** = **1** _(Skriv som brøk)_ — feilsvar: 10, 2, 9  
   Forklaring: 10 % = 10/100 = 1/10  
   Hint: Skriv som hundredeler, og forkort  
   _fakta-id: pctconv:pc2frac:t_
2. **17 av 25 = ? %** = **68** _(Hvor mange prosent?)_ — feilsvar: 32, 17, 78, 58  
   Forklaring: 17/25 = 68/100 = 68 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w25_
3. **50 % = ?/2** = **1** _(Skriv som brøk)_ — feilsvar: 2, 50  
   Forklaring: 50 % = 50/100 = 1/2  
   Hint: Skriv som hundredeler, og forkort  
   _fakta-id: pctconv:pc2frac:s_
4. **5 % av 220** = **11** _(Prosent av tall)_ — feilsvar: 5, 209, 22, 21  
   Forklaring: 5 % av 220 = 11  
   Hint: Finn 10 % først  
   _fakta-id: pct:of:1_
5. **80 % = ?** = **0,8** _(Skriv som desimaltall)_ — feilsvar: 8, 0,08, 80  
   Forklaring: 80 % = 80/100 = 0,8  
   Hint: Prosent er hundredeler: del på 100 (flytt kommaet to plasser til venstre)  
   _fakta-id: pctconv:pc2dec:hi_
6. **9/10 = ? %** = **90** _(Skriv som prosent)_ — feilsvar: 10, 100, 80  
   Forklaring: 9/10 = 90/100 = 90 %  
   Hint: Gjør nevneren til 100: 10 · 10 = 100  
   _fakta-id: pctconv:frac2pc:s_
7. **95 % = ?** = **0,95** _(Skriv som desimaltall)_ — feilsvar: 9,5, 0,095, 95  
   Forklaring: 95 % = 95/100 = 0,95  
   Hint: Prosent er hundredeler: del på 100 (flytt kommaet to plasser til venstre)  
   _fakta-id: pctconv:pc2dec:hi_
8. **9 av 10 = ? %** = **90** _(Hvor mange prosent?)_ — feilsvar: 10, 9, 100, 80  
   Forklaring: 9/10 = 90/100 = 90 %  
   Hint: Gjør nevneren til 100  
   _fakta-id: pctpart:w20_
9. **0,50 = ? %** = **50** _(Skriv som prosent)_ — feilsvar: 5, 500, 60, 45  
   Forklaring: 0,50 = 50/100 = 50 %  
   Hint: Flytt kommaet to plasser til høyre  
   _fakta-id: pctconv:dec2pc:hi_
10. **1/4 = ? %** = **25** _(Skriv som prosent)_ — feilsvar: 10, 4, 75, 35  
   Forklaring: 1/4 = 25/100 = 25 %  
   Hint: Gjør nevneren til 100: 4 · 25 = 100  
   _fakta-id: pctconv:frac2pc:s_

## 🚀 Gange med desimaltall

Kompetansemål: 3. Gange og dele med desimaltall

Generator: `{"type":"decmul2"}`

4 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **5,8 · 0,5** = **2,9** — feilsvar: 29, 0,29, 2,91, 2,89  
   Forklaring: 5,8 · 0,5 = 2,9 (58 · 5 = 290, og 1 + 1 = 2 desimaler)  
   Hint: Gang som hele tall. Sett så like mange desimaler som det er til sammen i tallene  
   _fakta-id: decmul2:dd:l_
2. **1,5 · 4** = **6** — feilsvar: 0,6, 60, 6,1, 5,9  
   Forklaring: 4 · 1,5 = 6 (4 · 15 = 60, og 1 desimal)  
   Hint: Gang som hele tall. Sett kommaet tilbake  
   _fakta-id: decmul2:wd:s_
3. **0,5 · 0,6** = **0,3** — feilsvar: 3, 0,03, 0,31, 0,29  
   Forklaring: 0,5 · 0,6 = 0,3 (5 · 6 = 30, og 1 + 1 = 2 desimaler)  
   Hint: Gang som hele tall. Sett så like mange desimaler som det er til sammen i tallene  
   _fakta-id: decmul2:dd:s_
4. **5,4 · 0,8** = **4,32** — feilsvar: 43,2, 0,432, 4,33, 4,31  
   Forklaring: 5,4 · 0,8 = 4,32 (54 · 8 = 432, og 1 + 1 = 2 desimaler)  
   Hint: Gang som hele tall. Sett så like mange desimaler som det er til sammen i tallene  
   _fakta-id: decmul2:dd:l_
5. **0,9 · 0,3** = **0,27** — feilsvar: 2,7, 0,027, 0,28, 0,26  
   Forklaring: 0,3 · 0,9 = 0,27 (3 · 9 = 27, og 1 + 1 = 2 desimaler)  
   Hint: Gang som hele tall. Sett så like mange desimaler som det er til sammen i tallene  
   _fakta-id: decmul2:dd:s_
6. **11 · 0,4** = **4,4** — feilsvar: 0,44, 44, 4,5, 4,3  
   Forklaring: 11 · 0,4 = 4,4 (11 · 4 = 44, og 1 desimal)  
   Hint: Gang som hele tall. Sett kommaet tilbake  
   _fakta-id: decmul2:wd:l_
7. **0,6 · 0,2** = **0,12** — feilsvar: 1,2, 0,012, 0,13, 0,11  
   Forklaring: 0,2 · 0,6 = 0,12 (2 · 6 = 12, og 1 + 1 = 2 desimaler)  
   Hint: Gang som hele tall. Sett så like mange desimaler som det er til sammen i tallene  
   _fakta-id: decmul2:dd:s_
8. **0,7 · 0,2** = **0,14** — feilsvar: 1,4, 0,014, 0,15, 0,13  
   Forklaring: 0,7 · 0,2 = 0,14 (7 · 2 = 14, og 1 + 1 = 2 desimaler)  
   Hint: Gang som hele tall. Sett så like mange desimaler som det er til sammen i tallene  
   _fakta-id: decmul2:dd:s_
9. **26 · 1,5** = **39** — feilsvar: 3,9, 390, 39,1, 38,9  
   Forklaring: 26 · 1,5 = 39 (26 · 15 = 390, og 1 desimal)  
   Hint: Gang som hele tall. Sett kommaet tilbake  
   _fakta-id: decmul2:wd:s_
10. **0,9 · 3,4** = **3,06** — feilsvar: 30,6, 0,306, 3,07, 3,05  
   Forklaring: 3,4 · 0,9 = 3,06 (34 · 9 = 306, og 1 + 1 = 2 desimaler)  
   Hint: Gang som hele tall. Sett så like mange desimaler som det er til sammen i tallene  
   _fakta-id: decmul2:dd:l_

## 🛸 Dele desimaltall

Kompetansemål: 3. Gange og dele med desimaltall

Generator: `{"type":"decdiv2"}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **10,5 : 5** = **2,1** — feilsvar: 0,21, 21, 2,2, 2  
   Forklaring: 10,5 : 5 = 2,1, fordi 5 · 2,1 = 10,5  
   Hint: Del som om det ikke var komma: 105 : 5. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:1:s_
2. **8,4 : 3** = **2,8** — feilsvar: 0,28, 28, 2,9, 2,7  
   Forklaring: 8,4 : 3 = 2,8, fordi 3 · 2,8 = 8,4  
   Hint: Del som om det ikke var komma: 84 : 3. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:1:s_
3. **19 : 0,5** = **38** — feilsvar: 380, 57, 9, 39  
   Forklaring: Hvor mange 0,5 går det i 19? 19 : 0,5 = 38  
   Hint: Gang begge tallene med 10 (eller 100) så du slipper komma  
   _fakta-id: decdiv2:bydec:w_
4. **2 : 0,1** = **20** — feilsvar: 200, 2, 22, 1  
   Forklaring: Hvor mange 0,1 går det i 2? 2 : 0,1 = 20  
   Hint: Gang begge tallene med 10 (eller 100) så du slipper komma  
   _fakta-id: decdiv2:bydec:w_
5. **3 : 0,5** = **6** — feilsvar: 60, 9, 1, 7  
   Forklaring: Hvor mange 0,5 går det i 3? 3 : 0,5 = 6  
   Hint: Gang begge tallene med 10 (eller 100) så du slipper komma  
   _fakta-id: decdiv2:bydec:w_
6. **2,64 : 8** = **0,33** — feilsvar: 0,033, 3,3, 0,34, 0,32  
   Forklaring: 2,64 : 8 = 0,33, fordi 8 · 0,33 = 2,64  
   Hint: Del som om det ikke var komma: 264 : 8. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:2:l_
7. **2,4 : 2** = **1,2** — feilsvar: 0,12, 12, 1,3, 1,1  
   Forklaring: 2,4 : 2 = 1,2, fordi 2 · 1,2 = 2,4  
   Hint: Del som om det ikke var komma: 24 : 2. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:1:s_
8. **28,8 : 6** = **4,8** — feilsvar: 0,48, 48, 4,9, 4,7  
   Forklaring: 28,8 : 6 = 4,8, fordi 6 · 4,8 = 28,8  
   Hint: Del som om det ikke var komma: 288 : 6. Sett kommaet tilbake  
   _fakta-id: decdiv2:whole:1:l_
9. **2,4 : 0,4** = **6** — feilsvar: 60, 7, 5, 24  
   Forklaring: Gang begge med 10: 24 : 4 = 6  
   Hint: Gang begge tallene med 10: 2,4 : 0,4 = 24 : 4  
   _fakta-id: decdiv2:bydec:t_
10. **1,2 : 0,2** = **6** — feilsvar: 60, 7, 5, 12  
   Forklaring: Gang begge med 10: 12 : 2 = 6  
   Hint: Gang begge tallene med 10: 1,2 : 0,2 = 12 : 2  
   _fakta-id: decdiv2:bydec:t_

# Grein: 🌡️ Negative tall

## ➕ Pluss og minus

Kompetansemål: 4. Negative tall: pluss, minus, gange og dele

Generator: `{"type":"negops","modes":["add","sub"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **6 − (−11)** = **17** — feilsvar: −17, 5, −5, 18  
   Forklaring: Å trekke fra −11 er det samme som å legge til 11: 6 + 11 = 17  
   Hint: Å trekke fra et negativt tall er det samme som å legge til  
   _fakta-id: negops:sub:pn_
2. **−3 + (−11)** = **−14** — feilsvar: 14, 8, −8, −13  
   Forklaring: Begge er negative: 3 + 11 = 14, så svaret er −14  
   Hint: Tegn tallinja. Pluss: gå til høyre. Minus: gå til venstre  
   _fakta-id: negops:add:nn_
3. **−9 − (−3)** = **−6** — feilsvar: 12, −12, 6, −5  
   Forklaring: Å trekke fra −3 er å legge til 3: −9 + 3 = −6  
   Hint: Å trekke fra et negativt tall er det samme som å legge til  
   _fakta-id: negops:sub:nn_
4. **12 + (−8)** = **4** — feilsvar: 20, −20, −4, 5  
   Forklaring: Å legge til −8 er det samme som å trekke fra 8: 12 − 8 = 4  
   Hint: Tegn tallinja. Pluss: gå til høyre. Minus: gå til venstre  
   _fakta-id: negops:add:pn_
5. **10 + (−9)** = **1** — feilsvar: 19, −19, −1, 2  
   Forklaring: Å legge til −9 er det samme som å trekke fra 9: 10 − 9 = 1  
   Hint: Tegn tallinja. Pluss: gå til høyre. Minus: gå til venstre  
   _fakta-id: negops:add:pn_
6. **−1 − 6** = **−7** — feilsvar: 7, 5, −5, −6  
   Forklaring: Fra −1 går du 6 til venstre: −7  
   Hint: Minus: gå til venstre på tallinja  
   _fakta-id: negops:sub:np_
7. **−10 − (−9)** = **−1** — feilsvar: 19, −19, 1, 0  
   Forklaring: Å trekke fra −9 er å legge til 9: −10 + 9 = −1  
   Hint: Å trekke fra et negativt tall er det samme som å legge til  
   _fakta-id: negops:sub:nn_
8. **−1 − 6** = **−7** — feilsvar: 7, 5, −5, −6  
   Forklaring: Fra −1 går du 6 til venstre: −7  
   Hint: Minus: gå til venstre på tallinja  
   _fakta-id: negops:sub:np_
9. **−12 − 6** = **−18** — feilsvar: 18, 6, −6, −17  
   Forklaring: Fra −12 går du 6 til venstre: −18  
   Hint: Minus: gå til venstre på tallinja  
   _fakta-id: negops:sub:np_
10. **−10 + 7** = **−3** — feilsvar: 17, −17, 3, −2  
   Forklaring: Fra −10 går du 7 til høyre: −3  
   Hint: Tegn tallinja. Pluss: gå til høyre. Minus: gå til venstre  
   _fakta-id: negops:add:np_

## ✖️ Gange og dele

Kompetansemål: 4. Negative tall: pluss, minus, gange og dele

Generator: `{"type":"negops","modes":["mul","div"]}`

6 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **−54 : 6** = **−9** — feilsvar: 9, 54, 15, −8  
   Forklaring: 54 : 6 = 9. Ulike fortegn gir minus, så svaret er −9  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:div:np_
2. **−5 · 8** = **−40** — feilsvar: 40, 13, −13, −35  
   Forklaring: 5 · 8 = 40. Ulike fortegn gir minus, så svaret er −40  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:mul:np_
3. **−4 · (−9)** = **36** — feilsvar: −36, 13, −13, 40  
   Forklaring: 4 · 9 = 36. Like fortegn gir pluss, så svaret er 36  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:mul:nn_
4. **−2 · (−8)** = **16** — feilsvar: −16, 10, −10, 18  
   Forklaring: 2 · 8 = 16. Like fortegn gir pluss, så svaret er 16  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:mul:nn_
5. **−40 : (−8)** = **5** — feilsvar: −5, 40, 13, 6  
   Forklaring: 40 : 8 = 5. Like fortegn gir pluss, så svaret er 5  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:div:nn_
6. **−12 : 2** = **−6** — feilsvar: 6, 12, 8, −5  
   Forklaring: 12 : 2 = 6. Ulike fortegn gir minus, så svaret er −6  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:div:np_
7. **−5 · (−3)** = **15** — feilsvar: −15, 8, −8, 20  
   Forklaring: 5 · 3 = 15. Like fortegn gir pluss, så svaret er 15  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:mul:nn_
8. **−30 : (−6)** = **5** — feilsvar: −5, 30, 11, 6  
   Forklaring: 30 : 6 = 5. Like fortegn gir pluss, så svaret er 5  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:div:nn_
9. **−36 : (−6)** = **6** — feilsvar: −6, 36, 12, 7  
   Forklaring: 36 : 6 = 6. Like fortegn gir pluss, så svaret er 6  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:div:nn_
10. **−72 : 9** = **−8** — feilsvar: 8, 72, 17, −7  
   Forklaring: 72 : 9 = 8. Ulike fortegn gir minus, så svaret er −8  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:div:np_

## 🎲 Blandet: negative tall (blandestasjon)

Blander: Pluss og minus, Gange og dele

12 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **−49 : (−7)** = **7** — feilsvar: −7, 49, 14, 8  
   Forklaring: 49 : 7 = 7. Like fortegn gir pluss, så svaret er 7  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:div:nn_
2. **11 + (−5)** = **6** — feilsvar: 16, −16, −6, 7  
   Forklaring: Å legge til −5 er det samme som å trekke fra 5: 11 − 5 = 6  
   Hint: Tegn tallinja. Pluss: gå til høyre. Minus: gå til venstre  
   _fakta-id: negops:add:pn_
3. **−14 : (−2)** = **7** — feilsvar: −7, 14, 9, 8  
   Forklaring: 14 : 2 = 7. Like fortegn gir pluss, så svaret er 7  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:div:nn_
4. **−9 · 2** = **−18** — feilsvar: 18, 11, −11, −9  
   Forklaring: 9 · 2 = 18. Ulike fortegn gir minus, så svaret er −18  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:mul:np_
5. **12 − (−9)** = **21** — feilsvar: −21, 3, −3, 22  
   Forklaring: Å trekke fra −9 er det samme som å legge til 9: 12 + 9 = 21  
   Hint: Å trekke fra et negativt tall er det samme som å legge til  
   _fakta-id: negops:sub:pn_
6. **−42 : (−6)** = **7** — feilsvar: −7, 42, 13, 8  
   Forklaring: 42 : 6 = 7. Like fortegn gir pluss, så svaret er 7  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:div:nn_
7. **−3 + (−12)** = **−15** — feilsvar: 15, 9, −9, −14  
   Forklaring: Begge er negative: 3 + 12 = 15, så svaret er −15  
   Hint: Tegn tallinja. Pluss: gå til høyre. Minus: gå til venstre  
   _fakta-id: negops:add:nn_
8. **−7 · 2** = **−14** — feilsvar: 14, 9, −9, −7  
   Forklaring: 7 · 2 = 14. Ulike fortegn gir minus, så svaret er −14  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:mul:np_
9. **2 − (−9)** = **11** — feilsvar: −11, 7, −7, 12  
   Forklaring: Å trekke fra −9 er det samme som å legge til 9: 2 + 9 = 11  
   Hint: Å trekke fra et negativt tall er det samme som å legge til  
   _fakta-id: negops:sub:pn_
10. **4 − (−1)** = **5** — feilsvar: −5, 3, −3, 6  
   Forklaring: Å trekke fra −1 er det samme som å legge til 1: 4 + 1 = 5  
   Hint: Å trekke fra et negativt tall er det samme som å legge til  
   _fakta-id: negops:sub:pn_

# Grein: 🧮 Regning og likninger

## 🔢 Parenteser og regnerekkefølge

Kompetansemål: 5. Regnerekkefølge med parenteser, likninger med to steg, hoderegning og avrunding

Generator: `{"type":"order","kinds":["paren","paren2","parendiv","paren3","twoparen"],"sizes":["m"]}`

5 fakta. Stasjonens oppgavetekst: «Regn ut (husk regnerekkefølgen)»

1. **(37 + 7) : 4** = **11** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 12, 10  
   Forklaring: Parentes først: 37 + 7 = 44, så 44 : 4 = 11  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:parendiv:m_
2. **(10 + 3) · 5 − 2** = **63** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 19, 23, 64, 62  
   Forklaring: Parentes først: 10 + 3 = 13. Så gange: 13 · 5 = 65. Til slutt minus: 65 − 2 = 63  
   Hint: Parentes først, så gange, så minus  
   _fakta-id: order:paren3:m_
3. **3 · (34 − 8)** = **78** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 94, 79, 77  
   Forklaring: Parentes først: 34 − 8 = 26, så 3 · 26 = 78  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:paren2:m_
4. **(4 + 2) : 2** = **3** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 5, 4, 2  
   Forklaring: Parentes først: 4 + 2 = 6, så 6 : 2 = 3  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:parendiv:m_
5. **(15 + 5) : 5** = **4** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 16, 5, 3  
   Forklaring: Parentes først: 15 + 5 = 20, så 20 : 5 = 4  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:parendiv:m_
6. **(32 − 5) · (8 + 7)** = **405** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 406, 404  
   Forklaring: Parentesene først: 32 − 5 = 27 og 8 + 7 = 15. Så 27 · 15 = 405  
   Hint: Regn ut begge parentesene først  
   _fakta-id: order:twoparen:m_
7. **9 · (2 + 9)** = **99** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 27, 100, 98  
   Forklaring: Parentes først: 2 + 9 = 11, så 11 · 9 = 99  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:paren:m_
8. **(22 + 9) · 3** = **93** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 49, 94, 92  
   Forklaring: Parentes først: 22 + 9 = 31, så 31 · 3 = 93  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:paren:m_
9. **2 · (22 − 2)** = **40** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 42, 41, 39  
   Forklaring: Parentes først: 22 − 2 = 20, så 2 · 20 = 40  
   Hint: Regn det som står i parentes først  
   _fakta-id: order:paren2:m_
10. **(21 + 9) · 6 − 7** = **173** _(Regn ut (husk regnerekkefølgen))_ — feilsvar: 12, 68, 174, 172  
   Forklaring: Parentes først: 21 + 9 = 30. Så gange: 30 · 6 = 180. Til slutt minus: 180 − 7 = 173  
   Hint: Parentes først, så gange, så minus  
   _fakta-id: order:paren3:m_

## 🔍 Likninger med to steg

Kompetansemål: 5. Regnerekkefølge med parenteser, likninger med to steg, hoderegning og avrunding

Generator: `{"type":"eq","forms":["two1","two2"]}`

4 fakta. Stasjonens oppgavetekst: «Finn x»

1. **7 · x − 23 = 26** = **7** _(Finn x)_ — feilsvar: 49, 8, 6  
   Forklaring: 7 · x = 26 + 23 = 49, så x = 7  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:two2:s_
2. **5 · x − 38 = 7** = **9** _(Finn x)_ — feilsvar: 45, 10, 8  
   Forklaring: 5 · x = 7 + 38 = 45, så x = 9  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:two2:s_
3. **5 · x − 4 = 26** = **6** _(Finn x)_ — feilsvar: 30, 7, 5  
   Forklaring: 5 · x = 26 + 4 = 30, så x = 6  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:two2:l_
4. **5 · x + 1 = 21** = **4** _(Finn x)_ — feilsvar: 16, 20, 5, 3  
   Forklaring: 5 · x = 21 − 1 = 20, så x = 4  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:two1:s_
5. **8 · x − 10 = 38** = **6** _(Finn x)_ — feilsvar: 48, 7, 5  
   Forklaring: 8 · x = 38 + 10 = 48, så x = 6  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:two2:s_
6. **9 · x − 35 = 1** = **4** _(Finn x)_ — feilsvar: 36, 5, 3  
   Forklaring: 9 · x = 1 + 35 = 36, så x = 4  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:two2:s_
7. **7 · x + 6 = 55** = **7** _(Finn x)_ — feilsvar: 48, 49, 8, 6  
   Forklaring: 7 · x = 55 − 6 = 49, så x = 7  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:two1:l_
8. **7 · x + 4 = 67** = **9** _(Finn x)_ — feilsvar: 60, 63, 10, 8  
   Forklaring: 7 · x = 67 − 4 = 63, så x = 9  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:two1:s_
9. **5 · x − 12 = 8** = **4** _(Finn x)_ — feilsvar: 20, 5, 3  
   Forklaring: 5 · x = 8 + 12 = 20, så x = 4  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:two2:s_
10. **3 · x − 13 = 5** = **6** _(Finn x)_ — feilsvar: 18, 7, 5  
   Forklaring: 3 · x = 5 + 13 = 18, så x = 6  
   Hint: Gjør det omvendte: pluss ↔ minus, gange ↔ dele  
   _fakta-id: eq:two2:s_

## 🧠 Hoderegning: store tall

Kompetansemål: 5. Regnerekkefølge med parenteser, likninger med to steg, hoderegning og avrunding

Generator: `{"type":"multens","a":[2,9],"t":[2,9],"kinds":["both"]}`

64 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **80 · 20** = **1600** — feilsvar: 16, 16 000, 160, 82  
   Forklaring: 2 · 8 = 16, og med 2 nuller bak blir det 1600  
   Hint: Regn 2 · 8 først, og legg til nullene etterpå  
   _fakta-id: mult:20x80_
2. **50 · 20** = **1000** — feilsvar: 10, 10 000, 100, 25  
   Forklaring: 5 · 2 = 10, og med 2 nuller bak blir det 1000  
   Hint: Regn 5 · 2 først, og legg til nullene etterpå  
   _fakta-id: mult:50x20_
3. **80 · 20** = **1600** — feilsvar: 16, 16 000, 160, 28  
   Forklaring: 8 · 2 = 16, og med 2 nuller bak blir det 1600  
   Hint: Regn 8 · 2 først, og legg til nullene etterpå  
   _fakta-id: mult:80x20_
4. **80 · 40** = **3200** — feilsvar: 32, 32 000, 320, 84  
   Forklaring: 4 · 8 = 32, og med 2 nuller bak blir det 3200  
   Hint: Regn 4 · 8 først, og legg til nullene etterpå  
   _fakta-id: mult:40x80_
5. **30 · 40** = **1200** — feilsvar: 12, 12 000, 120, 34  
   Forklaring: 4 · 3 = 12, og med 2 nuller bak blir det 1200  
   Hint: Regn 4 · 3 først, og legg til nullene etterpå  
   _fakta-id: mult:40x30_
6. **70 · 60** = **4200** — feilsvar: 42, 42 000, 420, 76  
   Forklaring: 6 · 7 = 42, og med 2 nuller bak blir det 4200  
   Hint: Regn 6 · 7 først, og legg til nullene etterpå  
   _fakta-id: mult:60x70_
7. **60 · 30** = **1800** — feilsvar: 18, 18 000, 180, 36  
   Forklaring: 6 · 3 = 18, og med 2 nuller bak blir det 1800  
   Hint: Regn 6 · 3 først, og legg til nullene etterpå  
   _fakta-id: mult:60x30_
8. **40 · 60** = **2400** — feilsvar: 24, 24 000, 240, 64  
   Forklaring: 4 · 6 = 24, og med 2 nuller bak blir det 2400  
   Hint: Regn 4 · 6 først, og legg til nullene etterpå  
   _fakta-id: mult:40x60_
9. **40 · 60** = **2400** — feilsvar: 24, 24 000, 240, 64  
   Forklaring: 4 · 6 = 24, og med 2 nuller bak blir det 2400  
   Hint: Regn 4 · 6 først, og legg til nullene etterpå  
   _fakta-id: mult:40x60_
10. **70 · 40** = **2800** — feilsvar: 28, 28 000, 280, 74  
   Forklaring: 4 · 7 = 28, og med 2 nuller bak blir det 2800  
   Hint: Regn 4 · 7 først, og legg til nullene etterpå  
   _fakta-id: mult:40x70_

## 🎯 Rund av desimaltall

Kompetansemål: 5. Regnerekkefølge med parenteser, likninger med to steg, hoderegning og avrunding

Generator: `{"type":"round","to":[1,0.1]}`

8 fakta. Stasjonens oppgavetekst: «Avrunding»

1. **Rund av 4,98 til nærmeste tidel** = **5** _(Avrunding)_ — feilsvar: 4,9, 4  
   Forklaring: 4,98 ligger nærmest 5  
   Hint: Se på sifferet til høyre for tidelplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:0.1:carry_
2. **Rund av 65,6 til nærmeste hele tall** = **66** _(Avrunding)_ — feilsvar: 65, 656, 67  
   Forklaring: 65,6 ligger nærmest 66  
   Hint: Se på sifferet til høyre for kommaet: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1:up_
3. **Rund av 0,35 til nærmeste tidel** = **0,4** _(Avrunding)_ — feilsvar: 0,3, 0  
   Forklaring: 0,35 ligger midt mellom 0,3 og 0,4. 5 eller mer runder opp, til 0,4  
   Hint: Se på sifferet til høyre for tidelplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:0.1:half_
4. **Rund av 86,4 til nærmeste hele tall** = **86** _(Avrunding)_ — feilsvar: 87, 864, 88  
   Forklaring: 86,4 ligger nærmest 86  
   Hint: Se på sifferet til høyre for kommaet: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1:down_
5. **Rund av 9,66 til nærmeste tidel** = **9,7** _(Avrunding)_ — feilsvar: 9,6, 9  
   Forklaring: 9,66 ligger nærmest 9,7  
   Hint: Se på sifferet til høyre for tidelplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:0.1:up_
6. **Rund av 7,55 til nærmeste tidel** = **7,6** _(Avrunding)_ — feilsvar: 7,5, 7  
   Forklaring: 7,55 ligger midt mellom 7,5 og 7,6. 5 eller mer runder opp, til 7,6  
   Hint: Se på sifferet til høyre for tidelplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:0.1:half_
7. **Rund av 49,6 til nærmeste hele tall** = **50** _(Avrunding)_ — feilsvar: 49, 496, 51  
   Forklaring: 49,6 ligger nærmest 50  
   Hint: Se på sifferet til høyre for kommaet: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1:carry_
8. **Rund av 52,2 til nærmeste hele tall** = **52** _(Avrunding)_ — feilsvar: 53, 522, 54  
   Forklaring: 52,2 ligger nærmest 52  
   Hint: Se på sifferet til høyre for kommaet: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1:down_
9. **Rund av 67,2 til nærmeste hele tall** = **67** _(Avrunding)_ — feilsvar: 68, 672, 69  
   Forklaring: 67,2 ligger nærmest 67  
   Hint: Se på sifferet til høyre for kommaet: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:1:down_
10. **Rund av 3,05 til nærmeste tidel** = **3,1** _(Avrunding)_ — feilsvar: 3  
   Forklaring: 3,05 ligger midt mellom 3 og 3,1. 5 eller mer runder opp, til 3,1  
   Hint: Se på sifferet til høyre for tidelplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:0.1:half_

# Grein: 📖 Tekst, forhold og målestokk

## 🏷️ Prosent og brøk i tekst

Kompetansemål: 6. Tekstoppgaver med flere steg, prosent, forhold og målestokk

Generator: `{"type":"story","ops":["discount","pctof","fracleft","fracof"],"sizes":["m"]}`

4 fakta. Stasjonens oppgavetekst: «Les og regn ut»

1. **Jonas har 108 kr. Han bruker 1/2 på is og 1/3 på bøker. Hvor mye har han igjen?** = **18** _(Les og regn ut)_ — feilsvar: 54, 36, 28, 8  
   Forklaring: 108 : 2 = 54 og 108 : 3 = 36. 108 − 54 − 36 = 18 kr  
   Hint: Finn hvor mye hver del er, og trekk begge fra  
   _fakta-id: story:fracleft:m_
2. **Jonas har 45 klistremerker. Han gir bort 2/5 av dem. Hvor mange gir han bort?** = **18** _(Les og regn ut)_ — feilsvar: 9, 27, 90, 19  
   Forklaring: 45 : 5 = 9, og 9 · 2 = 18  
   Hint: Del i 5 like deler  
   _fakta-id: story:fracof:m_
3. **En sekk koster 240 kr. Nå er det 20 % avslag. Hva koster den nå?** = **192** _(Les og regn ut)_ — feilsvar: 48, 288, 220, 202  
   Forklaring: 20 % av 240 = 48, og 240 − 48 = 192 kr  
   Hint: Finn avslaget først, og trekk det fra prisen  
   _fakta-id: story:discount:m_
4. **En jakke koster 240 kr. Nå er det 50 % avslag. Hva koster den nå?** = **120** _(Les og regn ut)_ — feilsvar: 360, 190, 130, 110  
   Forklaring: 50 % av 240 = 120, og 240 − 120 = 120 kr  
   Hint: Finn avslaget først, og trekk det fra prisen  
   _fakta-id: story:discount:m_
5. **Selma har 10 perler. Hun gir bort 1/5 av dem. Hvor mange gir hun bort?** = **2** _(Les og regn ut)_ — feilsvar: 8, 10, 4, 3  
   Forklaring: 10 : 5 = 2  
   Hint: Del i 5 like deler  
   _fakta-id: story:fracof:m_
6. **Emil har 4 kr. Han bruker 1/2 på is og 1/4 på bøker. Hvor mye har han igjen?** = **1** _(Les og regn ut)_ — feilsvar: 2, 11  
   Forklaring: 4 : 2 = 2 og 4 : 4 = 1. 4 − 2 − 1 = 1 kr  
   Hint: Finn hvor mye hver del er, og trekk begge fra  
   _fakta-id: story:fracleft:m_
7. **Sara har 96 kr. Hun bruker 1/2 på is og 1/3 på bøker. Hvor mye har hun igjen?** = **16** _(Les og regn ut)_ — feilsvar: 48, 32, 26, 6  
   Forklaring: 96 : 2 = 48 og 96 : 3 = 32. 96 − 48 − 32 = 16 kr  
   Hint: Finn hvor mye hver del er, og trekk begge fra  
   _fakta-id: story:fracleft:m_
8. **Lars har 27 kuler. Han gir bort 2/3 av dem. Hvor mange gir han bort?** = **18** _(Les og regn ut)_ — feilsvar: 9, 54, 27, 19  
   Forklaring: 27 : 3 = 9, og 9 · 2 = 18  
   Hint: Del i 3 like deler  
   _fakta-id: story:fracof:m_
9. **Oliver har 10 steiner. Han gir bort 1/2 av dem. Hvor mange gir han bort?** = **5** _(Les og regn ut)_ — feilsvar: 10, 6  
   Forklaring: 10 : 2 = 5  
   Hint: Del i 2 like deler  
   _fakta-id: story:fracof:m_
10. **Emil har 18 kr. Han bruker 1/2 på is og 1/3 på bøker. Hvor mye har han igjen?** = **3** _(Les og regn ut)_ — feilsvar: 9, 6, 13  
   Forklaring: 18 : 2 = 9 og 18 : 3 = 6. 18 − 9 − 6 = 3 kr  
   Hint: Finn hvor mye hver del er, og trekk begge fra  
   _fakta-id: story:fracleft:m_

## 🗺️ Forhold og målestokk

Kompetansemål: 6. Tekstoppgaver med flere steg, prosent, forhold og målestokk

Generator: `{"type":"story","ops":["ratio","scale"],"sizes":["m","l"]}`

4 fakta. Stasjonens oppgavetekst: «Les og regn ut»

1. **Forholdet mellom røde kuler og blå kuler er 2 : 3. Det er 10 røde kuler. Hvor mange blå kuler er det?** = **15** _(Les og regn ut)_ — feilsvar: 25, 16, 14, 11  
   Forklaring: 10 : 2 = 5, og 5 · 3 = 15  
   Hint: Hvor mange ganger går 2 opp i 10?  
   _fakta-id: story:ratio:m_
2. **Målestokken på et kart er 1 : 1000. En vei er 44 cm på kartet. Hvor mange meter er den i virkeligheten?** = **440** _(Les og regn ut)_ — feilsvar: 44 000, 4400, 44, 484  
   Forklaring: 1 cm på kartet er 1000 cm i virkeligheten. 44 · 1000 = 44000 cm = 440 m  
   Hint: 1 : 1000 betyr at 1 cm på kartet er 1000 cm i virkeligheten. 100 cm er 1 m  
   _fakta-id: story:scale:l_
3. **Målestokken på et kart er 1 : 500. En vei er 25 cm på kartet. Hvor mange meter er den i virkeligheten?** = **125** _(Les og regn ut)_ — feilsvar: 12 500, 1250, 25, 150  
   Forklaring: 1 cm på kartet er 500 cm i virkeligheten. 25 · 500 = 12500 cm = 125 m  
   Hint: 1 : 1000 betyr at 1 cm på kartet er 1000 cm i virkeligheten. 100 cm er 1 m  
   _fakta-id: story:scale:l_
4. **Målestokken på et kart er 1 : 1000. En vei er 5 cm på kartet. Hvor mange meter er den i virkeligheten?** = **50** _(Les og regn ut)_ — feilsvar: 5000, 500, 5, 55  
   Forklaring: 1 cm på kartet er 1000 cm i virkeligheten. 5 · 1000 = 5000 cm = 50 m  
   Hint: 1 : 1000 betyr at 1 cm på kartet er 1000 cm i virkeligheten. 100 cm er 1 m  
   _fakta-id: story:scale:m_
5. **Målestokken på et kart er 1 : 1000. En vei er 2 cm på kartet. Hvor mange meter er den i virkeligheten?** = **20** _(Les og regn ut)_ — feilsvar: 2000, 200, 2, 22  
   Forklaring: 1 cm på kartet er 1000 cm i virkeligheten. 2 · 1000 = 2000 cm = 20 m  
   Hint: 1 : 1000 betyr at 1 cm på kartet er 1000 cm i virkeligheten. 100 cm er 1 m  
   _fakta-id: story:scale:m_
6. **Forholdet mellom epler og pærer er 2 : 3. Det er 28 epler. Hvor mange pærer er det?** = **42** _(Les og regn ut)_ — feilsvar: 70, 43, 41, 29  
   Forklaring: 28 : 2 = 14, og 14 · 3 = 42  
   Hint: Hvor mange ganger går 2 opp i 28?  
   _fakta-id: story:ratio:l_
7. **Målestokken på et kart er 1 : 100. En vei er 16 cm på kartet. Hvor mange meter er den i virkeligheten?** = **16** _(Les og regn ut)_ — feilsvar: 1600, 160, 32  
   Forklaring: 1 cm på kartet er 100 cm i virkeligheten. 16 · 100 = 1600 cm = 16 m  
   Hint: 1 : 1000 betyr at 1 cm på kartet er 1000 cm i virkeligheten. 100 cm er 1 m  
   _fakta-id: story:scale:l_
8. **Målestokken på et kart er 1 : 100. En vei er 8 cm på kartet. Hvor mange meter er den i virkeligheten?** = **8** _(Les og regn ut)_ — feilsvar: 800, 80, 16  
   Forklaring: 1 cm på kartet er 100 cm i virkeligheten. 8 · 100 = 800 cm = 8 m  
   Hint: 1 : 1000 betyr at 1 cm på kartet er 1000 cm i virkeligheten. 100 cm er 1 m  
   _fakta-id: story:scale:m_
9. **Målestokken på et kart er 1 : 500. En vei er 15 cm på kartet. Hvor mange meter er den i virkeligheten?** = **75** _(Les og regn ut)_ — feilsvar: 7500, 750, 15, 90  
   Forklaring: 1 cm på kartet er 500 cm i virkeligheten. 15 · 500 = 7500 cm = 75 m  
   Hint: 1 : 1000 betyr at 1 cm på kartet er 1000 cm i virkeligheten. 100 cm er 1 m  
   _fakta-id: story:scale:l_
10. **Målestokken på et kart er 1 : 1000. En vei er 37 cm på kartet. Hvor mange meter er den i virkeligheten?** = **370** _(Les og regn ut)_ — feilsvar: 37 000, 3700, 37, 407  
   Forklaring: 1 cm på kartet er 1000 cm i virkeligheten. 37 · 1000 = 37000 cm = 370 m  
   Hint: 1 : 1000 betyr at 1 cm på kartet er 1000 cm i virkeligheten. 100 cm er 1 m  
   _fakta-id: story:scale:l_

## 🪜 Flere steg

Kompetansemål: 6. Tekstoppgaver med flere steg, prosent, forhold og målestokk

Generator: `{"type":"story","ops":["multi","group2","buy2","decmul","decadd"],"sizes":["m"]}`

5 fakta. Stasjonens oppgavetekst: «Les og regn ut»

1. **Jonas løper 2,8 km mandag og 5,6 km tirsdag. Hvor langt løper han til sammen?** = **8,4** _(Les og regn ut)_ — feilsvar: 2,8, 9,4, 7,4, 84  
   Forklaring: 2,8 + 5,6 = 8,4 km  
   Hint: Sett kommaene under hverandre  
   _fakta-id: story:decadd:m_
2. **Oliver kjøper 2 bøker à 86 kr og 4 blyanter à 15 kr. Hvor mye betaler han?** = **232** _(Les og regn ut)_ — feilsvar: 172, 60, 606, 242  
   Forklaring: 2 · 86 = 172 og 4 · 15 = 60. Til sammen 232 kr  
   Hint: Regn ut hver slags for seg, og legg sammen  
   _fakta-id: story:multi:m_
3. **Emil har 90 kr. Han kjøper en caps til 14 kr og en bamse til 15 kr. Hvor mye har han igjen?** = **61** _(Les og regn ut)_ — feilsvar: 76, 75, 119, 29  
   Forklaring: 14 + 15 = 29, og 90 − 29 = 61 kr  
   Hint: Legg sammen det hun betaler, og trekk fra  
   _fakta-id: story:buy2:m_
4. **Lars løper 3,4 km mandag og 1,8 km tirsdag. Hvor langt løper han til sammen?** = **5,2** _(Les og regn ut)_ — feilsvar: 1,6, 6,2, 4,2, 52  
   Forklaring: 3,4 + 1,8 = 5,2 km  
   Hint: Sett kommaene under hverandre  
   _fakta-id: story:decadd:m_
5. **Jonas kjøper 3 bøker à 86 kr og 4 blyanter à 10 kr. Hvor mye betaler han?** = **298** _(Les og regn ut)_ — feilsvar: 258, 40, 672, 308  
   Forklaring: 3 · 86 = 258 og 4 · 10 = 40. Til sammen 298 kr  
   Hint: Regn ut hver slags for seg, og legg sammen  
   _fakta-id: story:multi:m_
6. **6 venner kjøper hver en pizza til 89 kr og en brus til 30 kr. Hva koster alt?** = **714** _(Les og regn ut)_ — feilsvar: 119, 564, 534, 720  
   Forklaring: 89 + 30 = 119 kr for hver, og 6 · 119 = 714 kr  
   Hint: Hva koster det for én? Gang så med antall venner  
   _fakta-id: story:group2:m_
7. **3 venner kjøper hver en pizza til 129 kr og en brus til 30 kr. Hva koster alt?** = **477** _(Les og regn ut)_ — feilsvar: 159, 417, 387, 480  
   Forklaring: 129 + 30 = 159 kr for hver, og 3 · 159 = 477 kr  
   Hint: Hva koster det for én? Gang så med antall venner  
   _fakta-id: story:group2:m_
8. **Oliver kjøper 3 T-skjorter à 74 kr og 2 capser à 10 kr. Hvor mye betaler han?** = **242** _(Les og regn ut)_ — feilsvar: 222, 20, 420, 252  
   Forklaring: 3 · 74 = 222 og 2 · 10 = 20. Til sammen 242 kr  
   Hint: Regn ut hver slags for seg, og legg sammen  
   _fakta-id: story:multi:m_
9. **Et bånd er 2,5 m. Nora trenger 8 slike bånd. Hvor mange meter er det?** = **20** _(Les og regn ut)_ — feilsvar: 2, 200, 21, 19  
   Forklaring: 2,5 · 8 = 20 m  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: story:decmul:m_
10. **Et bånd er 3,1 m. Sara trenger 7 slike bånd. Hvor mange meter er det?** = **21,7** _(Les og regn ut)_ — feilsvar: 2,17, 217, 22,7, 20,7  
   Forklaring: 3,1 · 7 = 21,7 m  
   Hint: Gang som om det ikke var komma, og sett kommaet tilbake  
   _fakta-id: story:decmul:m_

## 🤖 Romroboten (portvokter: blander alt)

172 fakta. Stasjonens oppgavetekst: «Regn ut»

1. **−3 · (−3)** = **9** — feilsvar: −9, 6, −6, 12  
   Forklaring: 3 · 3 = 9. Like fortegn gir pluss, så svaret er 9  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:mul:nn_
2. **30 % = ?/10** = **3** _(Skriv som brøk)_ — feilsvar: 10, 4, 2, 30  
   Forklaring: 30 % = 30/100 = 3/10  
   Hint: Skriv som hundredeler, og forkort  
   _fakta-id: pctconv:pc2frac:t_
3. **75 % = ?** = **0,75** _(Skriv som desimaltall)_ — feilsvar: 7,5, 0,075, 75  
   Forklaring: 75 % = 75/100 = 0,75  
   Hint: Prosent er hundredeler: del på 100 (flytt kommaet to plasser til venstre)  
   _fakta-id: pctconv:pc2dec:hi_
4. **8 · (−5)** = **−40** — feilsvar: 40, 13, −13, −32  
   Forklaring: 8 · 5 = 40. Ulike fortegn gir minus, så svaret er −40  
   Hint: Like fortegn gir pluss. Ulike fortegn gir minus  
   _fakta-id: negops:mul:pn_
5. **2/5 + 1/2** = **9/10** — feilsvar: 3/7, 8/10, 9/11  
   Forklaring: Felles nevner er 10: 4/10 + 5/10 = 9/10  
   Hint: Utvid brøkene så nevnerne blir like (10). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:add:2_
6. **50 · 40** = **2000** — feilsvar: 20, 20 000, 200, 54  
   Forklaring: 4 · 5 = 20, og med 2 nuller bak blir det 2000  
   Hint: Regn 4 · 5 først, og legg til nullene etterpå  
   _fakta-id: mult:40x50_
7. **Rund av 4,45 til nærmeste tidel** = **4,5** _(Avrunding)_ — feilsvar: 4,4, 4  
   Forklaring: 4,45 ligger midt mellom 4,4 og 4,5. 5 eller mer runder opp, til 4,5  
   Hint: Se på sifferet til høyre for tidelplassen: 5 eller mer runder opp, under 5 runder ned  
   _fakta-id: round:0.1:half_
8. **40 · 90** = **3600** — feilsvar: 36, 36 000, 360, 49  
   Forklaring: 9 · 4 = 36, og med 2 nuller bak blir det 3600  
   Hint: Regn 9 · 4 først, og legg til nullene etterpå  
   _fakta-id: mult:90x40_
9. **14/9 = 1 og ?/9** = **5** _(Hva mangler?)_ — feilsvar: 4, 1, 6  
   Forklaring: 14 − 9 = 5, så 14/9 = 1 og 5/9  
   Hint: 1 hele er 9/9. Hvor mange deler er til overs?  
   _fakta-id: fracmix:rest:l_
10. **1/2 − 1/5** = **3/10** — feilsvar: 3/7, 1/3, 4/10, 2/10  
   Forklaring: Felles nevner er 10: 5/10 − 2/10 = 3/10  
   Hint: Utvid brøkene så nevnerne blir like (10). Regn så bare med tellerne  
   _fakta-id: fracadd2:lcm:sub:2_

