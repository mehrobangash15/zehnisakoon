# Backend, admin and professional services: design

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
