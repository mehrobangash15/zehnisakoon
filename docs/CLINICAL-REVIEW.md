# Clinical review checklist

ZehniSakoon must not be promoted for public mental-health use until a qualified
clinician (psychiatrist or clinical psychologist) has signed off on the items
below. Record the reviewer's name, qualification and date next to each item.

## 1. Wellbeing check (`src/app/screening/page.tsx`)

The check is **not** a validated instrument. It is a plain-language list of 9
questions plus a separate safety question. Nothing is saved.

| # | Question (English) | Scoring |
|---|---|---|
| 1 | In the last two weeks, do you feel very sad or down? | 0–3 |
| 2 | Things that used to make you happy — do they still make you happy? | **reverse** 3–0 |
| 3 | Trouble with sleep? Too much or none at all? | 0–3 |
| 4 | Very tired, even when you have done nothing? | 0–3 |
| 5 | Unhappy with yourself? Feel useless? | 0–3 |
| 6 | Hard to focus on things? | 0–3 |
| 7 | A lot of fear or worry, for no reason? | 0–3 |
| 8 | Heart beats fast, hard to breathe, or body shakes? | 0–3 |
| 9 | Something bad that keeps coming back in your mind? | 0–3 |
| S | Thoughts of being better off dead or of hurting yourself (last 2 weeks)? | Yes → urgent help screen with 1122 |

Bands (share of max score 27): ≤20% "doing well", ≤40% "some things seem hard",
≤65% "talking to someone could help", above that, or safety = Yes → urgent.

Decisions needed from the reviewer:
- [ ] Keep this custom check, or replace it with validated tools (for example
      PHQ-9 and GAD-7, which have Urdu translations; a Pashto version would need
      validation). Licensing and translation validity must be confirmed.
- [ ] Cut-offs and the wording of each result.
- [ ] Wording of the safety question and of the urgent-help screen.
- [ ] Whether under-18s should see a different version.

## 2. Content
- [ ] 42 articles in `src/data/articles/` (each has `clinicallyReviewed: false`;
      set to `true` only after review).
- [ ] The six older library topics in `src/app/library/page.tsx`.
- [ ] Grief modules (`src/data/grief.ts`), daily activities (`src/data/daily.ts`),
      guided relaxation scripts (`src/data/guided.ts`).
- [ ] Crisis page guides (`src/app/crisis/page.tsx`).

## 3. Language
- [ ] Native Pashto speaker review of all Pashto text.
- [ ] Native Urdu speaker review of all Urdu text.

## 4. Services
- [ ] Phone each helpline in `src/data/helplines.ts` and record real hours.
- [ ] Confirm each hospital in `src/data/directory.ts`.
