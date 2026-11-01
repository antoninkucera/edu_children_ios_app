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
- **5th Grade (~11 years old - Adélka):**
  - Homeland Studies / Geography & History (vlastivěda)
  - Natural Sciences (přírodověda)
  - Mathematics (matematika)
  - Czech Language (český jazyk)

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
