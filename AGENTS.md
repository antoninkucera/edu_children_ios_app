# Project Guidelines & Decisions

## Overview
Educational mobile application ("home Duolingo") for children to practice school subjects on their iPhones.

## Target Audience & Subjects
- **2nd Grade (~8 years old):**
  - Mathematics (matematika)
  - English (angličtina)
  - Poetry / Memorization (básničky)
  - General Studies / Science & Society (prvouka)
- **5th Grade (~11 years old):**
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
