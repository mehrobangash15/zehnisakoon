# ZehniSakoon v2: status report (14 December 2026)

## Completed and tested
**Phase 1: Foundation.** Fixed wrong and unverifiable crisis numbers (1166 was
mislabelled; Rozan's old number was outdated). Removed made-up statistics,
fictional stories and invented fees. Fixed screening scoring and added a
safety question. Added real offline support, a new home page with 6 sections,
a leaf-free logo, privacy, terms and about pages, and "delete all my data".

**Phase 2: Core wellbeing.** Daily 5-minute activity; five calm games
(Breathing Bubbles, Focus Challenge, Peaceful Puzzle, Memory Match with no
timer, Grow Your Garden); mood dashboard with sleep, stress and energy;
private journal with optional PIN encryption; Grief & Healing and "Letters I
Never Sent"; Peaceful Moments with nature sounds and guided relaxation.

**Phase 3: Community.** Women's Wellbeing with a quick-exit button; Youth
Wellbeing with "What Can I Control Today?"; Support for KP; 42 articles with
listen-aloud; services by district (5 verified hospitals).

**Phases 4–5: Infrastructure, switched off honestly.** Professional directory
(renders only verified entries; currently empty), "Prepare for a doctor's
visit" (works now: private notes + printable summary), AI assistant
disclosure page (assistant off), partnerships page (no partners invented),
backend/admin design with database schema and privacy rules.

All personal data stays on the phone. All pages work in Pashto, Urdu and
English, on mobile, and offline after the first visit.

## Needs people or accounts (cannot be done in code)
| Item | Who / what |
|---|---|
| Clinical review of the check, articles and guides | A psychiatrist or clinical psychologist (see `CLINICAL-REVIEW.md`) |
| Native-speaker review of Pashto and Urdu | Native speakers |
| Confirm helpline hours by phone | Team member |
| Recorded Pashto audio | Voice recording, then add file paths to articles |
| Verified professionals | Professionals' consent + registration checks |
| Trained listeners | Training, a named clinical supervisor, escalation route |
| Backend, admin dashboard, appointment requests | A Supabase project + data protection plan (see `ADMIN.md`) |
| AI assistant | Server endpoint, consent screen, clinical review |
| Public contact address | Set `CONTACT_EMAIL` in `src/lib/site-config.ts` |
| Security testing | Before any data is stored on a server |

Until clinical review, helpline verification, security testing and
safeguarding checks are complete, the app should be presented as a prototype,
not as ready for public mental-health use.
