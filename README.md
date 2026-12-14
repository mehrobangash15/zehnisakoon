# ZehniSakoon (ذہنی سکون)

**Your Peace Matters. You Are Not Alone.**

A free, trilingual (Pashto, Urdu, English) mental-wellbeing web app (PWA) for the people of Khyber Pakhtunkhwa. Live at https://zehnisakoon.vercel.app/

> ZehniSakoon is not yet ready for public mental-health use. Before launch it still needs clinical review of the screening and content, re-verification of crisis numbers, a security review, and native-speaker review of the Pashto and Urdu text.

## Stack

- Next.js 16 static export (`output: 'export'`), React 19, Tailwind CSS 4
- No backend yet. Everything personal (moods, journal, letters, progress) stays in the browser's `localStorage`, under keys starting with `zs-`
- A hand-written service worker (`public/sw.js`) makes the app work offline. `scripts/gen-precache.mjs` runs after `next build` and lists every page and asset to cache

## Run

```bash
npm ci
npm run dev      # development
npm run build    # production build into out/ (also writes out/precache.json)
npx eslint src   # lint
```

Deploy: Vercel picks up `out/` from the static export automatically.

## Where things live

| What | File |
|---|---|
| Helpline numbers (with source and date checked) | `src/data/helplines.ts` |
| Research summaries (with links) | `src/data/research.ts` |
| The home sections and what is inside each | `src/data/sections.ts` |
| Short UI translations | `src/lib/translations.ts` |
| Inline trilingual text | `tr({ ps, ur, en })` from `useLanguage()` |
| Local storage helpers and "delete all data" | `src/lib/storage.ts` |

### Updating a helpline

Only add or change a number after confirming it with the organisation itself or a trusted directory. Update `source` and `lastChecked`. If opening hours are not published, keep the "Hours not published" text: never assume 24/7.

## Safety rules for contributors

- No fake statistics, professionals, testimonials, fees or helpline numbers.
- Games and exercises are never offered as the answer to a crisis.
- Screening results are never presented as a diagnosis.
- Private writing is never sent to a server or to an AI service.

## Tests

```bash
npm ci
npx playwright install chromium   # once (or set PW_CHROME_PATH to an installed Chrome)
npm run build
npm test                           # every page and feature in Urdu, Pashto and English
```

The suite (in `tests/e2e/`) runs against the static build with the same
security headers Vercel sends. Projects: Urdu, Pashto and English on a 360px
phone, plus Urdu and English on desktop. See `docs/V2-REPORT.md` for results.
