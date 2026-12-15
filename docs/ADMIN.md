# Backend, admin and professional services: design

## Content maintenance today (v3.1)

There is no web admin panel yet, on purpose: an admin page without a real
login server would be fake security. Today, content is maintained through
the GitHub repository, which already gives **authentication** (GitHub
login, 2FA recommended) and **role-based access** (repository roles:
only collaborators with *Write* can propose changes; turn on branch
protection so `main` needs a pull request and one approving review).
Vercel deploys `main` automatically.

| What | Where (one place each) | Notes |
|---|---|---|
| Helplines | `src/data/helplines.ts` | org, coverage, hours, contact, source, status, lastChecked |
| District services | `src/data/directory.ts` | tags drive the filters; never guess fields |
| Professional listings | `src/data/professionals.ts` | empty until real, verified people agree |
| Articles | `src/data/articles/*.ts` | `updated`, `clinicallyReviewed` |
| Library topics | `src/app/library/page.tsx` | |
| Review status / dates | `src/data/review-status.ts` | drives the "review pending" notices |
| Translations (UI) | `src/lib/translations.ts` + inline `{ ps, ur, en }` | |
| App version | `package.json` → shown everywhere via `src/lib/app-config.ts` | |

`tests/e2e/content.spec.ts` checks these files on every test run (all three
languages present, https sources, valid dates, known districts, verification
status set, no duplicate ids), so a broken edit fails before it ships.

Journals, letters and mood records are never on any server, so no admin can
see them in any version of this design.

Today ZehniSakoon is a static app. Everything personal stays in the browser
(localStorage keys starting `zs-`). The features below need a backend and real,
verified people. They are designed here so they can be built safely later.

## What is needed before building
1. **A Supabase project** (free tier is enough to start) owned by the team.
2. **A data protection plan**: who is responsible, how long data is kept,
   how people delete their data.
3. **Verified people**: professionals (registration checked), trained
   listeners with a named clinical supervisor, and admins.
4. **Security testing** before any personal data is stored on a server.

## Principles
- Private writing (journal, letters) and mood history **never** leave the
  device. They are not in the schema.
- Admins cannot read anyone's messages or wellbeing data by default.
- Every admin action is written to an audit log.
- Analytics are aggregate and anonymous only (counts per day/district), with
  small numbers (<10) suppressed.

## Roles
| Role | Can do |
|---|---|
| `public` | Read published directory, articles, helplines. Send an appointment request. |
| `professional` | Edit own profile (goes back to review), see and answer requests addressed to them. |
| `listener` | Only after training + supervision exist. See assigned conversations. |
| `supervisor` | Review listener escalations. |
| `content_reviewer` | Mark articles as clinically reviewed. |
| `admin` | Verify professionals, update helplines and directory. Cannot read requests' free text. |

## Tables (see `supabase/schema.sql`)
`profiles` (role), `professionals`, `services` (directory), `helplines`,
`appointment_requests`, `audit_log`, `daily_counts` (anonymous analytics).
Row Level Security is on for every table.

## Appointment requests (infrastructure only)
1. Person picks a verified professional and writes only a first name or
   nickname, a contact method and preferred times. No diagnosis or history.
2. The professional sees it and replies outside the app (phone/WhatsApp).
3. Requests are deleted automatically after 30 days.
No fees, availability or professionals are shown until they are real.

## Trained listeners (not active)
Do not switch on until: trained listeners exist, a clinical supervisor is
named, an escalation route to 1122 / hospital exists, and adult-to-minor
messaging is blocked. The app page `/talk/listener` explains this honestly.

## Referral
Today: `/prepare` lets a person write notes for a doctor and print them, and
`/directory` lists verified hospitals. Later: professionals can refer to
hospital psychiatry departments listed in `services`.

## AI assistant (off)
`src/lib/ai-config.ts` has `enabled: false`. Before turning it on: a
server-side endpoint (no API keys in the app), a consent screen, a crisis
filter that does not rely on the model, clinical review of prompts, an age
gate, and no journal/mood data in requests. `/assistant` explains this.

## Admin dashboard
Build only after the above. First screens: verify professional, edit
directory entry, edit helpline (with source + date required), view audit
log, view anonymous daily counts.
