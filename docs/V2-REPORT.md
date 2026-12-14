# ZehniSakoon v2.0: redesign, testing and readiness report (14 December 2026)

This report covers the v2.0 pull request. It builds on PRs 1 to 5 (helpline
corrections, offline support, games, journal, articles, directory), which were
audited, kept and extended rather than redone.

## 1. What was wrong before this work
- Some text stayed in English in Urdu and Pashto: the footer line, the skip
  link, "Checked" dates on helplines and the directory, "Last updated" on
  privacy/terms, several screen-reader labels, the WhatsApp button and the 404 page.
- A page opened in English or Pashto first appeared in Urdu, then switched (a "flash").
- **Puzzle bug:** in Urdu and Pashto the puzzle grid ran right-to-left, so a
  "solved" puzzle showed a mirrored picture.
- Focus games: a quick double tap could count a round twice; "odd colour out" gave no feedback for a wrong tap.
- The garden gave every new user a free water drop (progress not earned) and had no reset.
- Breathing: sound could not be turned on or off during a session.
- Journal: no "lock now", no way to change the PIN, and no explanation of what the PIN does and does not protect.
- Letters were not encrypted, and the page did not say so.
- The self-check used invented score bands without saying so.
- No security headers were configured on Vercel.
- Leaf emoji remained in three places (memory game, focus game, wind sound).
- Visual design was clean but plain; no navigation beyond the home page.

## 2. Major fixes
All items above are fixed. See the commit list in the pull request.

## 3. What was tested (actual results)
Automated with Playwright against the production build, with Vercel's headers:

| Area | Projects | Result |
|---|---|---|
| All 79 pages open, heading visible, correct lang/dir, no sideways scroll, no English in Urdu/Pashto, every control has a name, no console errors | Urdu phone, Pashto phone, English phone, Urdu desktop, English desktop | 405 / 405 passed |
| Back, refresh, 404 page | all 5 | passed |
| Every internal link resolves; every `tel:` link is in the verified list | English phone | passed |
| Language persists across links, refresh, new tab; applied before first paint; full-page switch; Urdu/Pashto fonts; RTL arrows | all 5 | passed |
| Mood: select, change before/after saving, history, delete, honest error if storage is blocked | all 5 | passed |
| Self-check: labelled experimental, scoring incl. reversed question, back keeps answer, restart, safety "yes" shows 1122 first, nothing saved | all 5 | passed |
| Breathing: start, pause, resume, stop, finish, single timer, mute | all 5 | passed |
| Memory: mismatch flips back, cards lock during flip, same card twice, completion | all 5 | passed |
| Puzzle: swap, not mirrored in RTL, completion, reshuffle | all 5 | passed |
| Focus: all three modes, wrong-tap feedback, completion | all 5 | passed |
| Garden: starts empty, grows only from a real activity, persists, reset needs confirmation | all 5 | passed |
| Daily activity: complete, stays done after refresh | all 5 | passed |
| Journal: write, edit, search, PIN encrypts (no plain text left in storage), wrong PIN, unlock, lock now, delete | all 5 | passed |
| Letters: autosave, persist, delete with confirmation | all 5 | passed |
| Women: quick-exit button, Escape ×3, button not hidden by phone navigation | all 5 | passed |
| Crisis: call, SMS, WhatsApp, copy | all 5 | passed |
| Directory: listing, empty state, remembered district | all 5 | passed |
| Nature sounds: no autoplay, start/stop/switch | all 5 | passed |
| Delete all my data | all 5 | passed |
| Reduced motion turns animation off | all 5 | passed |
| Offline after first visit: 8 pages, mood, journal, memory game; data still there after reconnecting | 3 phone projects | passed |
| Accessibility (axe, WCAG 2.2 AA; serious/critical) on 17 key pages, keyboard skip link and focus | all 5 | passed |
| Security headers, no secrets in shipped files, no requests to other servers, nothing private in URLs, typed HTML is not executed | as listed | passed |
| Screen widths 320, 360, 375, 390, 412, 768, 1024, 1440 on 14 key pages | 3 phone projects | passed |

**Total: 640 passed, 0 failed, 25 skipped** (skips are checks deliberately run once, or phone-only / desktop-only).

Not covered by automation: Pashto on desktop (Pashto runs on phone size), real
Android devices, screen readers (TalkBack), real phone calls, Lighthouse scores.

## 4. Still unavailable (clearly labelled in the app)
Professional booking, trained listeners, AI assistant, admin dashboard, server
backup. They need real verified people, a backend and a safety review.

## 5. Language
Every visible string, label and screen-reader name is now translated. The saved
language is applied before the page is shown. Source titles of research papers
stay in English (marked `lang="en"`), as they are the papers' real titles.
**Pashto and Urdu still need review by native speakers before launch.**

## 6–7. Design and animation
New header (desktop links, three-language switch), mobile bottom navigation,
an original animated valley illustration (mountains, river, clouds, sun; no
leaves, no religious symbols), feature cards with a colour per feature, mood
cards that respond to selection, a breathing preview, learning cards, privacy
and "free" sections, and a full footer. Motion uses only transform and opacity:
page fade-in, cards revealed on scroll, hover/tap feedback, pop-in success
ticks. Everything stops with the phone's "reduce motion" setting.

## 8. Security
Headers in `vercel.json`: Content-Security-Policy (no outside scripts, no
framing, no plug-ins), nosniff, no referrer, permissions off for camera,
microphone and location, HSTS. No backend exists, so there is no database,
login or API to attack. Remaining risk: the CSP has to allow inline scripts
because the static Next.js build uses them.

## 9. Offline
After the first visit, all pages, games, breathing, sounds, mood, journal and
letters work offline (tested). The service worker updates itself on each new build.

## 10. Performance
Home page JavaScript: about 223 KB gzipped (most of it is the React/Next.js
framework), CSS 11 KB, HTML 10 KB. No images to download: the illustration is
inline SVG and fonts are self-hosted. Lighthouse was not run in this session.

## 12. Clinical and content review still needed
- The self-check (questions, scoring bands, wording) by a psychiatrist or clinical psychologist.
- All 42 articles (all marked "not yet clinically reviewed").
- Helpline opening hours confirmed by phone.
- Native-speaker review of Pashto and Urdu.

## 13. Needs your approval
- Merging the pull request (this deploys to the live site via Vercel).
- A public contact email for the partnerships page.

## 14. Deploy to Vercel
1. Review the pull request and its Vercel preview link.
2. Merge it into `main`. Vercel builds and deploys automatically.
3. After deploy, open the site, check the language switch and `/crisis`.
4. To check headers: browser dev tools → Network → the page → Response headers.
