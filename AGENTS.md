# Project Guidelines & Decisions

## Overview
Educational mobile application ("home Duolingo") for children to practice school subjects on their iPhones.

## Target Audience & Subjects
- **2nd Grade (~8 years old - Matyáš):**
  - **Mathematics (matematika):** *Procvičujeme s Matýskem – Počítání do dvaceti s přechodem přes desítku* (Nová škola - NNS).
  - **General Studies (prvouka):** *Já a můj svět – Prvouka pro 2. ročník* (Učebnice a pracovní sešit, Nová škola - NNS). Topics: Škola a okolí, podzim v přírodě, rodina, bezpečnost a zdraví.
  - **English (angličtina):**
    - School: *Happy House 2 (3rd edition)* – Oxford University Press.
    - Private tutor Kate (*Kate English*): Custom lessons (Days of week, months, food, numbers, alphabet spelling, instructions) + Football English (FC Barcelona, Wolves, Lamine Yamal, Cristiano Ronaldo) + **Listening Comprehension (poslech)**.
  - **Poetry / Memorization (básničky):** Verse ordering, rhyme completion, memory training.
  - **AI & Logic (`ai-logika`):** Step-by-step algorithms, ordering tasks, basic IF-THEN conditions, what AI is and how to ask it clearly.
  - **Digital Compass & Life (`digitalni-kompas`):** Clickbait vs. reality, ads, online game safety, attention traps, growth mindset, real money in games.
- **5th Grade (~11 years old - Adélka):**
  - **Mathematics (matematika):** *Matýskova matematika pro 5. ročník, 1. díl* (Učebnice a pracovní sešit, Nová škola - NNS). Focus topics: Trojčlenka (přímá a nepřímá úměrnost řešená přes 1 celek/jednotku), zlomky, velká čísla (miliony), písemné násobení dvojciferným činitelem, písemné dělení dvojciferným dělitelem, závorky a priorita operací, převody jednotek délky/hmotnosti/času, slovní úlohy o pohybu (s = v × t), geometrie (čtverec, obdélník, trojúhelník, nerovnost), úvod do desetinných čísel.
  - **Czech Language (český jazyk):** *Český jazyk 5* (Učebnice a pracovní sešit 1. díl s Růžinkou a Oskarem, Nová škola - NNS). Focus topics: Shoda přísudku s podmětem (několikanásobný podmět, přednost mužského životného rodu, střední rod v mn. čísle -a), vyjmenovaná slova (chytáky a významové dvojice), slovní druhy a mluvnické kategorie, stavba slova (předpony s-/z-/vz-, zdvojené -nn-).
  - **Natural Sciences (přírodověda):** *Přírodověda 5 – Člověk a jeho svět* (7. aktualizované vydání, Nová škola - NNS). Focus topics: Vesmír a Sluneční soustava, Planeta Země (střídání dne a noci, roční období), Neživá příroda (nerosty a horniny), Lidské tělo (kostra, svaly, krevní oběh, dýchání, smysly).
  - **English (angličtina):** *Project Explore Starter* (Oxford University Press - Sarah Phillips, Paul Shipton, Student's Book & Workbook). Focus topics: School, hobbies, everyday routines, food, listening comprehension.
  - **Homeland Studies (vlastivěda):** Významné události českých dějin (od Marie Terezie, národního obrození, vzniku ČSR 1918 po současnost) a zeměpis ČR (kraje, pohoří, řeky).
  - **AI & Logic (`ai-logika`):** How LLMs work, AI hallucinations & fact-checking, prompting (Role + Task + Context + Format), AI as a study tutor, problem decomposition & loops.
  - **Digital Compass & Life (`digitalni-kompas`):** Fake news & AI deepfakes, fact vs. opinion, phishing & digital footprint, dopamine/attention hygiene, exam stress breathing, budgeting & financial literacy.

## Gamification & Motivation
- **Core Loop & XP:** XP points for completed lessons, accuracy bonuses, streak counters (denní řada), and levels/badges.
- **Sibling Friendly Competition:** Weekly activity leaderboard between siblings to motivate daily consistency.
- **Rewards System:** Earned coins/stars redeemable for custom real-world rewards (configured by parents in the admin section).

## Technical Architecture
- **Platform:** Progressive Web App (PWA) optimized for iOS Safari ("Add to Home Screen", standalone display mode).
- **Data & Sync:** Local-first (runs offline using LocalStorage/IndexedDB) with background synchronization to a cloud store (e.g., Supabase or lightweight backend on Vercel) so parents can view usage statistics and progress remotely.
- **Content Creation:**
  - AI generation from photos (textbook/notebook photo upload via camera + LLM parsing into interactive exercises).
  - Manual creation / custom question editor in the parent section.
  - Review & approval workflow before publishing exercises to the child's profile.
- **External Storage & Materials (Google Drive):**
  - Shared Folder: [Google Drive - Kate English](https://drive.google.com/drive/folders/1kKLMiGMi6W3ZShp2fPPOnhgka1vKnUiW)
  - Subfolders: `Maty` (2nd grade) and `Adelka` (5th grade).
  - Used for storing lesson summaries (.docx/PDF) from private tutor Kate and ingesting them into the app.
