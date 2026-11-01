# Domácí Škola – Duolingo pro děti

Vzdělávací webová aplikace (PWA) optimalizovaná pro chytré telefony (iOS Safari), navržená pro domácí procvičování školního učiva zábavnou formou ve stylu Duolingo.

## Hlavní funkce

### 1. Dvě věkové kategorie a jejich předměty
- **2. třída (~8 let):**
  - **Matematika:** Sčítání a odčítání do 20 s přechodem přes 10, malá násobilka.
  - **Angličtina:** Barvy, zvířata, základní slovní zásoba.
  - **Básničky:** Paměťový trenažér – interaktivní řazení slok a doplňování rýmů.
  - **Prvouka:** Roční období, měsíce, živá a neživá příroda.
- **5. třída (~11 let):**
  - **Vlastivěda:** Karel IV., Lucemburkové, významné památky a historie ČR.
  - **Přírodověda:** Ekosystém lesa, fotosyntéza, lesní patra.
  - **Matematika:** Zlomky, porovnávání, slovní úlohy.
  - **Český jazyk:** Shoda přísudku s podmětem (-i, -y, -a), vyjmenovaná slova.

### 2. Typy interaktivních úloh
- **Výběr z možností (Multiple choice)** s okamžitým barevným vyhodnocením a vysvětlením.
- **Párování dvojic (Matching pairs)** s vizuálním spojením kartiček.
- **Doplňovačka (Fill in the blanks)** pro koncovky i/y a rýmy.
- **Řazení veršů (Poem order)** pro nácvik básniček do školy.
- **Číselný vstup (Math input)** s velkou klávesnicí pro dotykové telefony.
- **Spaced repetition (Opakování chyb):** Chybně zodpovězená otázka se automaticky zařadí na konec lekce.

### 3. Gamifikace a sourozenecká motivace
- **XP body a denní řada (Streak 🔥):** Motivace k pravidelnosti každý den.
- **Sourozenecký žebříček:** Týdenní porovnání XP a aktivity s možností poslat sourozenci povzbuzení.
- **Katalog odměn:** Děti mohou nasbírané XP vyměnit za reálné domácí odměny (30 min her na konzoli, výběr víkendového filmu, zmrzlina).

### 4. Rodičovská zóna (Zabezpečeno PINem)
- **Výchozí PIN:** `1234`
- **Přehled:** Statistiky obou dětí (XP, streak, počet dokončených cvičení, datum poslední aktivity).
- **AI generátor z fotky/tématu:** Možnost vyfotit mobilem stránku sešitu nebo zadat téma a vygenerovat sadu úloh ke schválení.
- **Tvorba vlastních otázek:** Rychlý formulář pro přidání konkrétní otázky před testem.

---

## Technická architektura

- **Frontend:** Next.js 15 (React 19, TypeScript, Tailwind CSS, Lucide Icons, Canvas Confetti).
- **Zvukové efekty:** Vestavěný syntezátor přes Web Audio API (nevyžaduje stahování externích MP3 souborů a funguje 100% offline).
- **Offline / Local-First:** Ukládání stavu do `localStorage` pro okamžitou odezvu bez nutnosti internetového připojení.
- **PWA instalace na iPhone:** Plná podpora pro `Add to Home Screen` v iOS Safari bez adresního řádku.

---

## Spuštění projektu

### Lokální vývoj
```bash
npm install
npm run dev
```
Aplikace běží na `http://localhost:3000`.

### Produkční sestavení
```bash
npm run build
npm start
```

### Nasazení na Vercel
Projekt je připraven pro okamžité nasazení na [Vercel](https://vercel.com):
1. Propojte GitHub repozitář s projektem na Vercelu.
2. Vercel automaticky detekuje Next.js a nasadí aplikaci na produkční HTTPS doménu.

---

## Přidání na plochu iPhonu (PWA)
1. Otevřete aplikaci v prohlížeči **Safari** na iPhonu.
2. Klepněte na tlačítko **Sdílet** (čtverec se šipkou nahoru).
3. Vyberte možnost **Přidat na plochu** (*Add to Home Screen*).
4. Aplikace se zobrazí jako běžná ikona mezi ostatními aplikacemi a po otevření běží na celé obrazovce.
