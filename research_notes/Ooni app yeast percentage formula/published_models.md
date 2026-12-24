# Published models: proofing time and temperature to yeast percentage

Retrieved 2026-12-24. pizzamaking.com returns HTTP 403 to automated fetches, so no forum thread was opened. Forum statements below come from search-engine summaries and are marked [snippet]. Craig's chart was read from a copy of the chart images in a third-party repository.

## 1. TXCraig1 model: values, formula, yeast types, stage combination

### Takeaway
The model is a chart of fermentation hours by temperature and yeast %, not a published closed formula. Room and cold stages combine by adding the fraction of each stage used (hours / chart hours) until the sum is 1.

### Cited Findings
- Chart images (repo licence MIT for its code; the chart itself is Craig's): [base chart](https://raw.githubusercontent.com/mariodiodoardo/Pizzametric/HEAD/research/fermentation/txcraig_full/Yeast-Chart.png), [extended chart](https://raw.githubusercontent.com/mariodiodoardo/Pizzametric/HEAD/research/fermentation/txcraig_full/Fermentation-Table---Extended.jpg). Temperatures 1.7-35 C (extended 1.7-26.7 C), whole hours, header columns in ADY, IDY, CY.
- Header columns: base IDY 0.003-0.320% (extended to 0.960%); CY 0.010-1.000% (to 3.000%); ADY 0.004-0.420% (to 1.260%). So CY : ADY : IDY = 1 : 0.42 : 0.32, i.e. fresh = 3.125 x IDY, ADY = 1.3125 x IDY — [base chart](https://raw.githubusercontent.com/mariodiodoardo/Pizzametric/HEAD/research/fermentation/txcraig_full/Yeast-Chart.png)
- [snippet] TXCraig1: "By weight, IDY = CY * 0.313, ADY = CY * 0.417" — [forum search result](https://www.pizzamaking.com/forum/index.php?topic=57983.0) (exact thread of the quote not verified)
- Rows used for the calculations, as hours, listed from the first filled IDY column onward (IDY columns: .003 .006 .010 .016 .024 .032 .040 .048 .056 .064 .096 .128 .160 .192 .224 .256 .320 .384 .448 .512 .576 .640 .704 .768 .832 .896 .960) — [extended chart](https://raw.githubusercontent.com/mariodiodoardo/Pizzametric/HEAD/research/fermentation/txcraig_full/Fermentation-Table---Extended.jpg):
  - 3.9 C (39 F), from .056: 159 145 108 87 74 65 58 53 45 39 35 32 29 27 25 24 22 21 20
  - 4.4 C (40 F), from .048: 161 144 130 97 79 67 59 52 48 40 35 32 29 26 24 23 21 20 19 18
  - 20.0 C, from .003: 120 73 54 37 28 22 19 17 15 14 10 8 7 6 5 5 4 4 3 3 3 3 2 2 2 2 2
  - 25.0 C, from .003: 56 34 25 17 13 10 9 8 7 6 5 4 3 3 3 2 2 2 2 2 1 1 1 1 1 1 1
- Craig describes the chart as a starting point; every time/temperature cell in one column should give a ready dough [snippet] — [thread 26831](https://www.pizzamaking.com/forum/index.php?topic=26831.0)
- A calculator author reports that in 2014 Craig noted the chart seems light at fridge temperatures — [dough-calculator.com](https://dough-calculator.com/)
- Multi-stage: each stage takes hours / (chart hours at that temperature); solve yeast so shares sum to 1 — [dough-calculator.com](https://dough-calculator.com/). BeanAnimal states it follows the multi-stage logic of Craig's thread; its fitted equations are private — [BeanAnimal](https://beananimal.com/tools/dough-fermentation-calculator/)
- Temperature curve used with Craig's chart: rate(T) = 0.02645608 * x^2.037020784 * exp(-0.198964236 * x), x = 45 - T (C); peak about 34.8 C. It originates from Gaenzle et al. 1998 (a sourdough yeast study) with values fitted by Craig, per the implementer — [Loosemond](https://github.com/Loosemond/pizza-yeast-calculator) (no licence)
- Sourdough: separate thread "Sourdough starter quantity predictive model", based on Gaenzle data; [snippet] regression at 75 F: hours = -5.368 * ln(starter%) - 0.6014 — [thread 22649](https://www.pizzamaking.com/forum/index.php?topic=22649.0). The sign/units of this regression were not verified against the thread.
- A closed-form sourdough fit exists in zaCalc (MIT): starter% = 89.4 / 2^(sum t_i / tau(T_i)); tau(F) = -ln2 * P(F) hours; P(F) = -0.0000336713 F^4 + 0.0105207916 F^3 - 1.2495985607 F^2 + 67.0024722564 F - 1374.6540546564. An optional user correction factor multiplies the result — [CalculatorData.swift](https://raw.githubusercontent.com/stevehollx/zaCalc/main/CalculatorData.swift). tau = 79.1 h at 4 C, 7.54 h at 18.3 C, 5.89 h at 20 C, 3.39 h at 25 C.

### Check of the project's "Calculating Dough Proofing Times.md"
- "Base 2 h, 1% IDY, 22 C" is presented as TXCraig1. The cited page credits Tamas Lorincz, never mentions TXCraig1, and publishes no factors — [fermentation-calculator.com](https://www.fermentation-calculator.com/how-it-works). Attribution is unsupported; the chart gives 3 h at 22.2 C for 0.96% IDY.
- "8 h at 19 C = 0.16% IDY" does not match the chart: at 18.9 C, 0.16% IDY is 7 h; 8 h is near 0.128% — [extended chart](https://raw.githubusercontent.com/mariodiodoardo/Pizzametric/HEAD/research/fermentation/txcraig_full/Fermentation-Table---Extended.jpg). Its citation is a Reddit post.
- "2.0% IDY rises in 1-2 h at 80 F under the algorithm": the chart stops at 0.96% IDY, so this is not a chart value (same source).
- The percentage-of-completion method for stages is consistent with the implementations above.

### Inferences
- The chart's sourdough and baker's yeast uses of the same Gaenzle-type curve explain why the project's calculator-drojdie.html carries the same three constants.

### Gaps
- Craig's original posts, assumptions (salt, hydration) and any later revisions were not read directly (403).
- Craig's sourdough chart values were not obtained.

## 2. Other calculators: formulas, constants, salt / hydration / oil, conversions

### Takeaway
Stadler's formula can be read from its public script; PizzApp publishes none. Among the models inspected only Loosemond adjusts for salt, and none adjusts yeast for hydration or oil.

### Cited Findings
**Stadler Made (MakerClub), proprietary** — [calculator script](https://www.makerclub.com/wp-content/themes/stadler/assets/script/pizza-calculator/build/assets/index-11f1ff0a.js)
- Internal room hours R = user room hours + 2.75. Temperatures are integer lookup keys (cold table 4-13 C).
- Room factor A = F(T_room) * R^-1.45. F by C: 14:.33 15:.3 16:.245 17:.205 18:.17 19:.14 20:.113 21:.1 22:.08 23:.0683 24:.0538 25:.0472 26:.0389 27:.0309 28:.0264 29:.0218 30:.019 31:.0147 32:.012 33:.0098 34:.008 35:.007 36:.0061 37:.005 38:.004 39:.00315 40:.00265
- No cold stage: fresh fraction = A * 1.26.
- Cold + room: fresh fraction = A * G(cold hours, cold C) * k. G is a lookup for hours 1-100 (G at 4 C: 24 h .1351055308; 48 h .06268896631; 72 h .03782954863). k by cold hours: 1-4: 1.2; 5-12: 1.3; 13-19: 1.5; 20-34: 1.48; 35-49: 1.51; 50-59: 1.49; 60-79: 1.467; 80-100: 1.457.
- Fresh % = fraction * 100; IDY % = fresh % / 2.5. Sourdough returns a fixed 20. Salt, hydration, oil do not enter.
- A cold-only branch exists (resultFactor * t^f / (9.8233^f + t^f), e.g. 4 C: resultFactor .044, f -1.19), but the +2.75 h makes room time never zero in this call path.

**Loosemond pizza-yeast-calculator, no licence** — [repo](https://github.com/Loosemond/pizza-yeast-calculator)
- IDY % = 0.048 * (E/12)^-1.6 * base * salt * (1 + user adjustment). E = equivalent hours at 21.1 C, integrated per minute with rate(T)/rate(21.1) from section 1 (T clamped to -2..34.8).
- Dough temperature approaches room/fridge with time constant 1.25 h.
- base: 1.0 = "Craig's chart"; 1.5 = "typical recipes" (middle of published recipes, per the author).
- Salt factor = CO2(2.8% salt)/CO2(s), log-interpolated in (salt%, CO2): (0,2241) (0.43,2108) (1.72,1581) (2.87,982) (4.36,573) (5.8,313), from Belz et al. 2017, Foods 6:66. Gives x0.72 at 2%, x1.08 at 3%, x1.29 at 3.5%.
- ADY = 1.2 x IDY; fresh = 3 x IDY.

**Pancake's Pizza Calculator, GPL-3.0** — [yeast.json](https://raw.githubusercontent.com/dave-frazzetto/pancakes-pizza-calculator/HEAD/data/yeast.json), [calc.js](https://raw.githubusercontent.com/dave-frazzetto/pancakes-pizza-calculator/HEAD/js/calc.js)
- IDY grid by temperature and time (mostly from a Weekend Bakery table), log(yeast)-log(time) interpolation, linear in temperature on log(yeast); outside grid: time^-1.4, halving every 3.3 C; cap 2% IDY.
- Times 4 6 8 12 18 24 36 48 72 h. 4 C: 7.88 4.47 2.99 1.69 .96 .64 .384 .256 .145. 20 C: .32 .192 .128 .08 .048 .032 .016 .012 .0068. 25 C: .128 .064 .048 .024 .016 .01 .006 .00356 .00202.
- One bulk temperature per calculation (no room+cold combination). Fresh 3x, ADY 1.3x. User "strength" 0.3-1.5.

**dough-calculator.com** — [page](https://dough-calculator.com/)
- Uses a transcription of Craig's chart attributed to zaCalc (MIT); log-scale interpolation; stage shares sum to 1. IDY : ADY : fresh = 1 : 1.31 : 3.1.

**zaCalc, MIT** — [repo](https://github.com/stevehollx/zaCalc): baker's yeast from a lookup table in ADY with IDY = 0.762 x ADY, cake = 2.381 x ADY; sourdough polynomial in section 1.

**PizzApp / PizzApp+** — closed source. Inputs include temperature, hydration, salt and total time [snippet] — [guide](https://www.outdoorpizzachef.com/how-to-use-pizzapp-best-dough-calculator/). No formula found. [snippet] Some users think it under-doses with cold fermentation — [thread 85986](https://www.pizzamaking.com/forum/index.php/topic,85986.0.html)

### Inferences
- zaCalc's polynomial is a sourdough starter model, not a commercial yeast one (its outputs are 0.5-34% of flour).
- Stadler's room law R^-1.45 is close in steepness to Loosemond's E^-1.6 and Pancake's extrapolation t^-1.4.

### Gaps
- PizzApp's constants and conversion ratios: none published that I found.
- Stadler's numbers are computed from the script; they were not compared with the live UI, and whether the UI's room hours include the final rise is unverified. No ADY option was found in its yeast function.

## 3. Refrigerator time versus room time

### Takeaway
Craig's chart and its ports treat a fridge hour as a slower hour on the same curve, added as a fraction. Stadler instead multiplies a room factor by a cold-table factor.

### Cited Findings
- Relative to 21.1 C, one hour at 4 C counts 0.10 h, 6 C 0.13 h, 18 C 0.69 h, 24 C 1.37 h, 30 C 2.3 h (Craig curve) — [Loosemond](https://github.com/Loosemond/pizza-yeast-calculator)
- Loosemond adds cooling lag (tau 1.25 h); it cites 1.5-3.5 h to cool dough balls — same source.
- Stage-fraction addition with instant temperature change — [dough-calculator.com](https://dough-calculator.com/)
- Stadler: product of room and cold factors plus step multiplier k — [script](https://www.makerclub.com/wp-content/themes/stadler/assets/script/pizza-calculator/build/assets/index-11f1ff0a.js)

### Inferences
- Stadler gives far less yeast than Craig on cold schedules (about 3-5 times less) but more on pure room schedules (about 1.4-1.9 times more), with the +2.75 h offset.

### Gaps
- No controlled experimental validation of any of these fridge treatments was found.

## 4. IDY % of flour at the comparison points

### Takeaway
On room-only points Craig's chart, the Pancake grid and Loosemond x1.0 are within a factor of about 1.7; on cold schedules Stadler diverges strongly.

### Cited Findings
Computed by the script below from the sources in sections 1-2. "a+b" = a hours at 4 C then b hours at 20 C. Sources per row: [Craig chart](https://raw.githubusercontent.com/mariodiodoardo/Pizzametric/HEAD/research/fermentation/txcraig_full/Fermentation-Table---Extended.jpg), [Loosemond](https://github.com/Loosemond/pizza-yeast-calculator), [Pancake](https://raw.githubusercontent.com/dave-frazzetto/pancakes-pizza-calculator/HEAD/data/yeast.json), [Stadler](https://www.makerclub.com/wp-content/themes/stadler/assets/script/pizza-calculator/build/assets/index-11f1ff0a.js).

| Model (IDY %) | 8h 20C | 24h 20C | 8h 25C | 24h 25C | 24+4 | 48+4 | 72+4 |
|---|---|---|---|---|---|---|---|
| Craig chart | 0.128 | 0.029 | 0.048 | 0.011 | 0.182 | 0.118 | 0.087 |
| Loosemond x1.0 (2.8% salt) | 0.113 | 0.019 | 0.047 | 0.0082 | 0.187 | 0.101 | 0.065 |
| Loosemond default x1.5 | 0.169 | 0.029 | 0.071 | 0.012 | 0.281 | 0.152 | 0.098 |
| Pancake grid, strength 1 | 0.128 | 0.032 | 0.048 | 0.010 | n/a | n/a | n/a |
| Stadler (room + 2.75 h) | 0.182 | 0.049 | 0.076 | 0.020 | 0.057 | 0.027 | 0.016 |
| Stadler if offset removed (not the app) | 0.279 | 0.057 | 0.117 | 0.024 | 0.121 | 0.057 | 0.034 |

| zaCalc sourdough (starter %, not IDY) | 26.6 | 4.0 | 13.3 | 0.51 | 34.5 | 27.9 | 22.6 |

PizzApp: no formula, not computed. For ADY / fresh multiply IDY by the ratio of the model (section 2).

Inputs: Craig: log-log interpolation in (yeast, hours); 4 C is the geometric interpolation between the 3.9 and 4.4 C rows; bisection on sum of stage fractions = 1; chart hours are whole numbers, so expect several percent error. Loosemond: dough starts at 20 C (or the room temperature), no room stage before the fridge. Stadler: cold 4 C, final 4 h entered as room time.

### Inferences
- A match test against Ooni should use cold schedules, where the models separate most.

### Gaps
- Salt differs by model (chart assumption unverified; Loosemond assumes 2.8%).

## 5. Evidence about the Ooni app's model

### Takeaway
There is anecdotal forum evidence that Ooni matches Craig's chart, and no Ooni statement. Treat it as a hypothesis to test.

### Cited Findings
- [snippet] 2023 Dough Clinic thread: one member says the Ooni app "matches the yeast prediction chart exactly"; another found the numbers identical "but to only 1 decimal place"; PizzApp's did not match (44 h cold at 37 F + 1 h at 72 F: Ooni 3.7 g, PizzApp 3.84 g; flour weight not given) — [thread 79284](https://www.pizzamaking.com/forum/index.php/topic,79284.0.html)
- [snippet] Another user: 0.21 g from a Craig-based calculator, 0.3 g from Ooni, 0.25 g from PizzApp — [search hit, thread 70059](https://www.pizzamaking.com/forum/index.php?topic=70059.0) (thread attribution of this quote not verified)
- [snippet] One user found Ooni a little high on yeast most of the time; users report app limits of about 3 days and 41 F (5 C) — [thread 65276](https://www.pizzamaking.com/forum/index.php?topic=65276.0)
- [snippet] Ooni describes its calculator as considering temperature, hydration, dough ball size, yeast type and proofing time; no model is named — [Google Play](https://play.google.com/store/apps/details?id=com.ooni.app&hl=en_AU&gl=US), [Ooni help centre](https://eu.ooni.com/pages/help-center?g=Cooking)

### Inferences
- If the app's minimum fridge temperature is 5 C, the 4 C points cannot be entered in it; compare at 5 C.
- The app may have changed since 2023.

### Gaps
- No primary Ooni documentation of the formula. Reddit was not accessible. Direct test of app outputs against the table above is the way to settle it.

### Script (compare.py)
Needs p_yeast.json (Pancake yeast.json) and roomFermentationFactors.json, coldFermentationFactors.json, roomAndCold.json (the three objects from the Stadler script, saved as JSON).

```python
# compare.py - usage: python3 -I compare.py <data_dir>  (dir with yeast/Stadler JSON); prints IDY % of flour per model
import json,math,sys,os
os.chdir(sys.argv[1])
L=math.log
CASES={"8h20":[(8,20)],"24h20":[(24,20)],"8h25":[(8,25)],"24h25":[(24,25)],
 "24h4+4h20":[(24,4),(4,20)],"48h4+4h20":[(48,4),(4,20)],"72h4+4h20":[(72,4),(4,20)]}
IDY=[.003,.006,.010,.016,.024,.032,.040,.048,.056,.064,.096,.128,.160,.192,.224,.256,.320,.384,.448,.512,.576,.640,.704,.768,.832,.896,.960]
def row(first,hours): return list(zip(IDY[first:],map(int,hours.split())))
CRAIG={3.9:row(7,"166"),4.4:[]}
CRAIG={
 3.9:row(8,"159 145 108 87 74 65 58 53 45 39 35 32 29 27 25 24 22 21 20"),
 4.4:row(7,"161 144 130 97 79 67 59 52 48 40 35 32 29 26 24 23 21 20 19 18"),
 20.0:row(0,"120 73 54 37 28 22 19 17 15 14 10 8 7 6 5 5 4 4 3 3 3 3 2 2 2 2 2"),
 25.0:row(0,"56 34 25 17 13 10 9 8 7 6 5 4 3 3 3 2 2 2 2 2 1 1 1 1 1 1 1")}
def hours_on_row(r,y):
    for (a,ha),(b,hb) in zip(r,r[1:]):
        if y<=b: break
    return math.exp(L(ha)+(L(y)-L(a))*(L(hb)-L(ha))/(L(b)-L(a)))
def craig_hours(T,y):
    if T!=4: return hours_on_row(CRAIG[T],y)
    w=(4-3.9)/0.5
    return hours_on_row(CRAIG[3.9],y)**(1-w)*hours_on_row(CRAIG[4.4],y)**w
def craig(seg):
    lo,hi=.004,2.0
    for _ in range(60):
        m=math.sqrt(lo*hi)
        if sum(h/craig_hours(T,m) for h,T in seg)<1: lo=m
        else: hi=m
    return lo
def rate(T):
    t=min(max(T,-2),45+2.037020784/-0.198964236); x=45-t
    return 0.02645608*x**2.037020784*math.exp(-0.198964236*x)
def loosemond(seg,base):
    room=seg[-1][1]; T=room; E=0; dt=1/60
    for h,target in seg:
        for _ in range(round(h*60)):
            T+=(target-T)*(1-math.exp(-dt/1.25)); E+=rate(T)/rate(21.1)*dt
    return 0.048*(E/12)**-1.6*base
def zacalc(seg):
    def halving(c):
        F=c*9/5+32
        p=-0.0000336713*F**4+0.0105207916*F**3-1.2495985607*F**2+67.0024722564*F-1374.6540546564
        return -math.log(2)*p
    return 89.4/2**sum(h/halving(T) for h,T in seg)*0.096/0.126
Y=json.load(open("p_yeast.json"))
def pancakes(seg):
    if len(seg)>1: return None
    h,T=seg[0]; r={g["tempC"]:g["idy"] for g in Y["grid"]}[T]; t=Y["times"]
    for i in range(len(t)-1):
        if h<=t[i+1]: return math.exp(L(r[i])+(L(h)-L(t[i]))/(L(t[i+1])-L(t[i]))*(L(r[i+1])-L(r[i])))
room=json.load(open("roomFermentationFactors.json")); cold=json.load(open("coldFermentationFactors.json")); both=json.load(open("roomAndCold.json"))
def stadler(seg,prep=2.75):
    if len(seg)==1:
        h,T=seg[0]; f=room[str(T)]*(h+prep)**-1.45*1.26
    else:
        (c,Tc),(r,Tr)=seg; k=1.2 if c<5 else 1.3 if c<13 else 1.5 if c<20 else 1.48 if c<35 else 1.51 if c<50 else 1.49 if c<60 else 1.467 if c<80 else 1.457
        f=room[str(Tr)]*(r+prep)**-1.45*both[str(c)][str(Tc)]*k
    return f/2.5*100
MODELS={"Craig chart":craig,"Loosemond (chart x1.0)":lambda s:loosemond(s,1),"Loosemond (default x1.5)":lambda s:loosemond(s,1.5),
 "zaCalc polynomial":zacalc,"Pancake grid":pancakes,"Stadler (hours+2.75)":stadler,"Stadler (no offset)":lambda s:stadler(s,0)}
assert abs(craig([(8,20)])-.128)<1e-3 and abs(craig([(17,25)])-.016)<1e-4
print("model|"+"|".join(CASES))
for n,m in MODELS.items():
    print(n+"|"+"|".join("n/a" if (v:=m(s)) is None else f"{v:.3f}" if v>=.01 else f"{v:.4f}" for s in CASES.values()))
```
