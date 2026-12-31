# Decision log

Every owner decision across the Lantern Learn repos, numbered `D<n>`. How
decisions are asked and recorded: see `CLAUDE.md`. Newest last.

## Entry format

Every entry has these fields:

- **Question**: what was being decided.
- **Options**: the choices offered. "Not recorded" means the decision predates
  this log and the rejected options were not written down at the time.
- **Choice**: what was chosen.
- **Date**.
- **Decided by**: `owner`, or `Claude (default)`. A default is a reasonable
  choice Claude made without asking; the owner may revisit it.
- **Status**: one of **Open** (waiting on the owner), **Decided** (chosen, work
  not finished), or **Done** (chosen and fully implemented).
- **Progress**: optional, a short note on implementation state.
- **Links**: PRs and files.

## Open

| ID | Question | Options | Notes |
| --- | --- | --- | --- |
| D474 | Open the $15 printable pack store | A chosen 2026-12-31 | Pack files uploaded 2026-12-31. Waits on Chris: create the $15 Stripe price (STRIPE_PRICE_COURSE_PACK) and the store webhook for /api/store/webhook, then one test buy and refund. |
| D475 | File ESA wave 1 vendor applications | A chosen 2026-12-31 | Waits on Chris: file Alabama (ClassWallet) and send the AZ, WY and NH emails from the drafts (https://claude.ai/artifact/E2JTfojPTw4KMyrgZ5mCxS). |
| D476 | Deploy lanternlearn.com so the Jan 14 and Jan 28 parent posts go live | A (rec.) deploy now / B deploy Jan 13 / C don't publish | Card in thread "Review Lantern Learn roadmap and plan". Posts merged in lanternlearn-site #100 (date-gated). |
| D477 | Email 20 wave 1 microschools about the free courses | A (rec.) send after Chris reviews / B Chris sends / C wait for store / D don't send | Needs the Chris Brock LLC postal address and an opt-out line (CAN-SPAM). List: /mnt/project-files/growth/microschool-contacts-wave1.csv. |
| D478 | Schedule a social post for each parent post (Jan 14, Jan 28) on all channels | A (rec.) all channels / B Facebook only / C none | Copy in /mnt/project-files/growth/2027-01-growth-push.md section 6. |
| D483 | Deploy the February 23 robot sensing release | Card in thread "Build February 23 robot sensing figures" | Press #183 merged (260f01da); site #101 merged (a88e44ba). Neither is deployed. Both deploys are date-gated. |

D19 to D24 were answered by Claude defaults on 2026-12-24 under D445 (see D447
to D452). Standing rules distilled from this log: `docs/PRODUCT.md`,
`docs/DESIGN.md`, `docs/SECURITY.md`.

## Log

### D1: Crew Recruit reward
- **Question:** The Crew Recruit "sticker pack" reward implied mailing physical items, but no mailing addresses are collected. What should the reward be?
- **Options:** Not recorded.
- **Choice:** Drop the mailed sticker pack; use the existing digital diploma.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Done.
- **Links:** rocket-and-raven-press.

### D2: GA4 analytics
- **Question:** Keep Google Analytics 4 on the sites, and how the privacy policy describes it.
- **Options:** Not recorded.
- **Choice:** Keep GA4 as is; keep the corrected privacy-policy text.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.

### D3: Bundles with fewer courses than advertised
- **Question:** The 5-pack and subscription bundles include fewer live courses than advertised. Discount them?
- **Options:** Not recorded.
- **Choice:** No discount; add an "unlocks as it ships" note.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.

### D4: CI not running on PRs
- **Question:** GitHub Actions CI had not run on any recent PR. What to do?
- **Options:** Not recorded.
- **Choice:** Investigate.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Done.
- **Progress:** Root cause: the workflow had been disabled manually; the owner re-enabled it.

### D5: Pricing for Rocket & Raven courses
- **Question:** How should the Rocket & Raven courses be priced?
- **Options:** Keep paid / Free permanently / Free for now.
- **Choice:** Free for now (`FREE_ACCESS_MODE`), to mature the courses on real feedback; Stripe wiring kept dormant.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Done.
- **Links:** rocket-and-raven-press #39, rocketandraven-site #8, #9.

### D6: Standardize the four sites
- **Question:** How to make the four sites cohesive and manage them centrally.
- **Options:** Chosen: a real shared component package now; blogs with structure only tonight; all four site groups. Other options not recorded.
- **Choice:** A shared component package (`@lanternlearn/ui`, this repo) for all four site groups; blogs get structure only, no articles yet.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Done.
- **Links:** lantern-ui #1, lanternlearn-site #3, foxandfernbooks-site #3, hollyandhare-site #3, #4, rocketandraven-site #10.

### D7: Where parent feedback goes
- **Question:** Where should parent course feedback be stored and read?
- **Options:** Admin page in the app / email to the owner / an existing tool.
- **Choice:** Stored per parent, emailed to `SUPPORT_EMAIL`, listed at `/admin/feedback`. The form appears on parent-facing pages only, never on kids' workbook pages.
- **Date:** 2026-09-23. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #40.

### D8: ElevenLabs narration
- **Question:** Ship the unmerged ElevenLabs narration work, and for which content?
- **Options:** Not recorded as a multiple-choice question. The owner confirmed the `ELEVENLABS_API_KEY` secret exists.
- **Choice:** Port `feat/lesson-narration` to current main and use the existing secret. Scope, chosen by Claude as a default: every story day of every live course, generated one week per run.
- **Date:** 2026-09-23. **Decided by:** owner (port), Claude (default) (scope). **Status:** Done.
- **Links:** rocket-and-raven-press #40.

### D9: Rocket & Raven canon
- **Question:** Are Rocket and Raven kid characters or mascots (a rocket ship and a raven bird)?
- **Options:** Kids (inventor and explorer) / mascots.
- **Choice:** Character Bible v1.0: Rocket (boy inventor), Raven (Black girl explorer), Nova (AI drone-bird). This replaces the old "rocket-ship mascot / raven bird" description.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Done.
- **Links:** `bibles/rocket-and-raven.md`, rocket-and-raven-press #40.

### D10: Format for the other imprints
- **Question:** What should Fox & Fern and Holly & Hare publish?
- **Options:** Not recorded (stated by the owner).
- **Choice:** Free online workbooks on the same engine as the Rocket & Raven courses, an optional free PDF for printing, and short stories readable on a tablet.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.

### D11: Standards and bibles
- **Question:** Draft the content standards and skeleton bibles now, or wait for the owner's character descriptions?
- **Options:** Draft now with gaps marked / wait for the owner's input.
- **Choice:** Draft a Lantern Learn content-standards document and skeleton bibles for Fox & Fern and Holly & Hare.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.
- **Progress:** Drafts in `standards/` and `bibles/`; creative sections await the owner.

### D12: Home for the log, standards and bibles
- **Question:** Where should the decision log, content standards and imprint bibles live?
- **Options:** lantern-ui repo / lanternlearn-site repo / each imprint's own repo.
- **Choice:** lantern-ui repo, with a pointer in every other repo's `CLAUDE.md`.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.
- **Links:** lantern-ui #3 and the pointer PRs in D25.

### D13: Address of the shared learning platform
- **Question:** Where should the shared learning platform (workbooks, stories, narration for all imprints) live?
- **Options:** learn.lanternlearn.com / stay at courses.rocketandraven.com / one subdomain per imprint.
- **Choice:** learn.lanternlearn.com, with redirects from courses.rocketandraven.com.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.
- **Progress:** Not started.

### D14: Holly & Hare characters
- **Question:** Should Holly & Hare get a character cast?
- **Options:** Stay mascot-free / small understated cast / decide later.
- **Choice:** Stay mascot-free; its bible is a voice, design and puzzle-writing guide.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Done.
- **Links:** `bibles/holly-and-hare.md`.

### D15: Fox & Fern blog post style
- **Question:** Keep the shared article style on Fox & Fern blog posts?
- **Options:** Keep the shared style / restore the old look.
- **Choice:** Keep the shared style (white header, green bullets).
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Done.

### D16: Merge rocket-and-raven-press PR #40
- **Question:** Merge PR #40 (feedback, narration, Character Bible, dashboard fix)?
- **Options:** Merge now / review first / split into separate PRs.
- **Choice:** Merge now.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Done.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/40.

### D17: Privacy policy wording for parent feedback
- **Question:** Who writes the privacy-policy wording for parent feedback?
- **Options:** Claude drafts for review / owner writes it.
- **Choice:** Claude drafts a short factual paragraph (what is collected, why, how long, how to delete) in a PR for the owner to approve.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.
- **Progress:** In progress.

### D18: Nike swoosh on the character art
- **Question:** The character art shows a Nike swoosh on both kids' sneakers, which the bible forbids. How should it be fixed?
- **Options:** Owner re-exports / Claude tries an AI edit for approval / leave for now.
- **Choice:** Claude tries an AI edit that removes the swoosh from the character PNGs and sends them for approval before replacing anything.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.
- **Progress:** Edits made and sent to the owner for approval; nothing replaced yet.

### D19: Tag lantern-ui `v0.1.0`
- **Question:** Tag lantern-ui `v0.1.0` so the sites point at a named release?
- **Options:** Owner creates the tag / leave sites pinned to commit `7add6fe`.
- **Choice:** Leave the sites pinned to commit `7add6fe`.
- **Date:** 2026-09-24. **Decided by:** owner. **Status:** Done.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D20: Reading level per grade band
- **Question:** How is reading level set and checked per grade band?
- **Options:** Sentence-length caps / grade vocabulary lists / a formal readability score.
- **Choice:** Sentence-length caps per grade band, enforced by an automated test.
- **Date:** 2026-09-24. **Decided by:** owner. **Status:** Decided.
- **Progress:** Caps set with D23 (6 words for Pre-K up to 22 for Grade 6+). Test for day stories in rocket-and-raven-press #54. Exercise lines are deferred (D41).
- **Links:** `standards/content-standards.md` section 2.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D21: Narration voice per imprint
- **Question:** Which story narration voice does each imprint use?
- **Options:** "Sparkles for Kids" everywhere / one voice per imprint.
- **Choice:** "Sparkles for Kids" for story narration in every imprint. Exercise lines stay on Workers AI (D33).
- **Date:** 2026-09-24. **Decided by:** owner. **Status:** Decided.
- **Links:** `standards/content-standards.md` section 6.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D22: Paper size for printable PDFs
- **Question:** Which paper sizes do the printable PDFs support?
- **Options:** US Letter only / US Letter and A4.
- **Choice:** US Letter only.
- **Date:** 2026-09-24. **Decided by:** owner. **Status:** Decided.
- **Links:** `standards/content-standards.md` section 8.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D23: Short-story length and structure per grade band
- **Question:** How long should stories be, and how are they built, in each grade band?
- **Options:** Claude proposes a table / owner sets targets.
- **Choice:** The owner asked Claude to propose. The table in content standards section 2 sets, per band, a sentence cap (D20), a length for the short story that opens each lesson day, a length for standalone short stories and a structure; a second table sets words per screen, screens per story and illustrations. It is based on the live Code Crew stories: every K, G1 and G2 day story already fits; one Code Crew G3 sentence (16 words) was over the Grade 3 cap of 15.
- **Date:** 2026-09-26. **Decided by:** owner (approved the table Claude proposed on 2026-09-25 at the owner's request). **Status:** Decided.
- **Progress:** Table written. The D20 test for day stories and the G3 fix: rocket-and-raven-press #54. Exercise lines are not checked yet.
- **Links:** `standards/content-standards.md` section 2.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D24: Fox & Fern character cast
- **Note (2026-09-29):** names in this entry predate D77, which renamed the bear Bennie and the bobcat Bruce.
- **Question:** Does Fox & Fern have a character cast, and who is in it?
- **Options:** Owner describes the cast / Claude proposes options / no cast.
- **Choice:** The owner's cast: the twelve Tomorrow Trail characters led by Ferris the Fox (Hazel, Rosie, Lizzy, Bruce, Oliver, Donnie, Riley, Samantha, Benny, Chris the Coyote as narrator, Freddy).
- **Date:** 2026-09-25. **Decided by:** owner. **Status:** Done.
- **Links:** `bibles/fox-and-fern.md`; source `KDP/01 - Fox & Fern/Tomorrow Trail/02-CHARACTER-BIBLE.md` in the owner's OneDrive.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D25: Merge the rules PRs
- **Question:** Merge lantern-ui #3 and the `CLAUDE.md` pointer PRs?
- **Options:** Merge all now / lantern-ui #3 only / review first.
- **Choice:** Merge all now.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.
- **Links:** lantern-ui #3, lanternlearn-site #4, foxandfernbooks-site #4, hollyandhare-site #5, rocketandraven-site #11.

### D26: Privacy wording for parent feedback
- **Question:** Merge the drafted "Course feedback" privacy-policy section (D17)?
- **Options:** Merge as written / change wording first.
- **Choice:** Merge as written.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Done.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/41.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D27: Code Crew G2 direction
- **Question:** Build Code Crew G2 weeks 2 to 12 in the direction of the week-1 sample?
- **Options:** Build weeks 2 to 12 / revise week 1 first / pause G2.
- **Choice:** Build weeks 2 to 12 on the G1 generator, opened as an unpublished PR for review.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.
- **Progress:** All 12 weeks built; publishing decided in D29.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/44.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D28: Code Crew G2 page design
- **Question:** Light pages with big type (as G1) or a dark page design for G2?
- **Options:** Light, big type / dark page.
- **Choice:** Light, big type, matching G1.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D29: Code Crew G2 release
- **Question:** Code Crew G2 (all 12 weeks) is green. What next?
- **Options:** Merge and keep unpublished, then preview / review in the PR first / merge and publish now.
- **Choice:** Merge and publish now.
- **Date:** 2026-09-24. **Decided by:** owner. **Status:** Done.
- **Progress:** Live on courses.rocketandraven.com; the marketing page was corrected in rocketandraven-site #12.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/44.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D30: CCSS SL.2.1 on Code Crew G2
- **Question:** Weeks 9 to 12 cited CCSS SL.2.1 for the Saturday talk with a grown-up, a loose match. Keep it?
- **Options:** Drop it / keep it.
- **Choice:** Drop it; cite only standards that clearly match the activity.
- **Date:** 2026-09-24. **Decided by:** owner. **Status:** Done.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/44.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D31: No text mode in Code Crew G2
- **Question:** The old G2 description promised an optional text mode. Build one?
- **Options:** Tap-only, as G1 / add a typed text mode.
- **Choice:** Tap-only; kids never type. The course description was corrected.
- **Date:** 2026-09-23. **Decided by:** Claude (default). **Status:** Done.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/44.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D32: The Code Crew G2 auto-pilot bug
- **Question:** What exactly is the bug the G2 mystery builds toward?
- **Options:** Not recorded as a multiple-choice question.
- **Choice:** Inside the job `check height`, the line `if steps over 4` reads the wrong box; the fix is `if height over 4`. Clues: Week 4 (the drop comes when `steps` reaches 5) and Week 8 (the drop is inside `check height`).
- **Date:** 2026-09-23. **Decided by:** Claude (default). **Status:** Done.
- **Links:** `scripts/code-crew-g2-gen/PLAN.md` in rocket-and-raven-press.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D33: Voice service for exercise audio
- **Question:** Which text-to-speech service records the exercise lines (instructions, questions, feedback) for Code Crew K, G1 and G2, about 5,800 lines and 690,000 characters?
- **Options:** ElevenLabs, same voice as the stories / Google Chirp 3 HD / OpenAI gpt-4o-mini-tts / Cloudflare Workers AI.
- **Choice:** Cloudflare Workers AI, Deepgram Aura-2 (about $0.03 per 1,000 characters, roughly $21 for the three courses). The story narration stays on ElevenLabs. Default speaker `luna` (Claude default); the owner can audition and change the speaker in the admin area.
- **Date:** 2026-09-24. **Decided by:** owner. **Status:** Decided.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/45.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D34: Auto-record lesson audio on publish
- **Question:** When new or changed lessons go live, what records automatically?
- **Options:** Exercise lines only / exercise lines and stories.
- **Choice:** Exercise lines (Workers AI) and story narration (ElevenLabs). Only missing lines and changed story text are recorded.
- **Date:** 2026-09-24. **Decided by:** owner. **Status:** Done.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D35: Auto-play on lesson pages
- **Question:** How should auto-play work on the lesson pages?
- **Options:** Auto-play on with a switch to turn it off / auto-play off with a switch to turn it on / no auto-play.
- **Choice:** On by default. After the kid's first tap, an activity's question plays when it scrolls into view and each new round's question when it comes up. An "Auto-play" switch turns it off; the device remembers it. "Hear again" became a Play/Pause button.
- **Date:** 2026-09-24. **Decided by:** owner. **Status:** Decided.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/51.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D36: Answer feedback while a question is being read
- **Question:** Clips now always finish. When the kid answers while a question is still being read, what happens?
- **Options:** Feedback waits / feedback cuts in.
- **Choice:** Feedback waits for the question to finish; only the latest waiting line plays.
- **Date:** 2026-09-24. **Decided by:** owner. **Status:** Decided.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/51.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D37: Home of the Tomorrow Trail companion pages
- **Question:** Where do the companion pages behind each trail stop's QR code live?
- **Options:** learn.lanternlearn.com / a separate trailtotomorrow.com site.
- **Choice:** learn.lanternlearn.com, on the shared platform (D13).
- **Date:** 2026-09-25. **Decided by:** owner. **Status:** Decided.
- **Progress:** The platform is live at learn.lanternlearn.com (D13). The Tomorrow Trail pages are not built yet.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D38: Reach of the Tomorrow Trail cast
- **Question:** Does the Tomorrow Trail cast cover every Fox & Fern line or only Tomorrow Trail?
- **Options:** All Fox & Fern / Tomorrow Trail only.
- **Choice:** All Fox & Fern, the new short stories included.
- **Date:** 2026-09-25. **Decided by:** owner. **Status:** Done.
- **Links:** `bibles/fox-and-fern.md`.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D39: Tomorrow Trail daily time, answer keys and page count
- **Question:** The site copy and the owner's series documents disagree (15 to 20 or 10 to 15 minutes a day; answer keys in the back or online; 158 pages). Which is right?
- **Options:** The documents / the site. The owner asked Claude to weigh both and pick the more accurate, educational and realistic, and dropped page-count targets for the digital-first version.
- **Choice:** Grade-banded time (10 to 15 minutes for Pre-K→K and K→1, 15 to 20 for 1→2 to 4→5); answers checked as the child works, with the full key in the parent area and the optional PDF; no page-count target. The site keeps describing the printed books until the digital version launches.
- **Date:** 2026-09-25. **Decided by:** Claude (default, at the owner's request). **Status:** Decided.
- **Links:** `bibles/fox-and-fern.md`.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D40: Move the sites' lantern-ui pin
- **Question:** Move the four sites' lantern-ui pin from `7add6fe` to current main, so the shared footer's "Online courses" link shows learn.lanternlearn.com?
- **Options:** Move the pin in all four sites / leave pinned (D19).
- **Choice:** Move the pin. Supersedes D19's pin for these sites.
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...57iR76CV, last seen 2026-10-05.

### D41: Reading level of exercise lines
- **Question:** Exercise lines (instructions, questions, feedback) are often over the D23 sentence caps (about 450 lines in K, 1,360 in G1, 800 in G2, 12 in G3), and some are grown-up text. What happens to them?
- **Options:** Sort kid-facing from grown-up lines, then rewrite the kid-facing ones / report only / leave for now.
- **Choice:** Leave for now. Only day stories are checked (rocket-and-raven-press #54).
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Done.
- **Recovered from:** session transcript ...57iR76CV, last seen 2026-10-05.

### D42: Next build
- **Question:** What to build next?
- **Options:** Tomorrow Trail on the platform / Holly & Hare workbooks / Code Crew G3 polish.
- **Choice:** Tomorrow Trail on the platform (D37, D38).
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Decided.
- **Progress:** K→1 Stop 1 is live, unlisted for the owner's review, at https://learn.lanternlearn.com/courses/tomorrow-trail-k1 with every line recorded. Stops 2 to 12 are next.
- **Links:** rocket-and-raven-press #55.

=== D50
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D43: First Tomorrow Trail grade band online
- **Question:** Which grade band goes online first?
- **Options:** K→1 (the only band with a curriculum map and page outline) / Pre-K→K.
- **Choice:** K→1, built from the owner's `grades/k-1/CURRICULUM-MAP.md` and `PAGE-BY-PAGE-OUTLINE.md`.
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...57iR76CV, last seen 2026-10-05.

### D44: Size of the first Tomorrow Trail slice
- **Question:** How big is the first slice?
- **Options:** Stop 1 end to end / all 12 stops at once / companion pages only.
- **Choice:** Stop 1 end to end: its week of online activities and its companion page (read-aloud story, answer key in the parent area, coloring page, badge), published unlisted for the owner's review. The other 11 stops follow.
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Done.
- **Progress:** Stop 1 live and unlisted; answer key at /account/answers/tomorrow-trail-k1/01; QR link /trail/k1/stop-1. Two simplifications from the outline: the Friday maze became a listen-and-find game, and name tracing became writing on a drawing pad (the engine has no tracing activity yet).
- **Links:** rocket-and-raven-press #55.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D45: Trail stop pages across online days
- **Question:** How do a trail stop's 11 pages split across online days?
- **Options:** 5 days / 4 days / every page its own day.
- **Choice:** 5 days. Mon: Chris's introduction, reading and phonics. Tue: reading activity, writing. Wed: two math pages. Thu: critical thinking, comprehension story. Fri: discovery, weekly review, Freddy's fun page and the stop badge.
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D46: Tomorrow Trail addresses
- **Question:** Where do the Tomorrow Trail pages live on learn.lanternlearn.com?
- **Options:** `/courses/tomorrow-trail-k1` on the course engine / its own `/tomorrow-trail/k1/stop-1` section.
- **Choice:** `/courses/tomorrow-trail-k1`, the same engine and URLs as Code Crew. QR codes use a short `/trail/k1/stop-1` that redirects to the stop.
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D47: Outer look of learn.lanternlearn.com
- **Question:** The platform still wears Rocket & Raven's header and footer everywhere, so a Fox & Fern course page looks like a Rocket & Raven page. What should its outer look be?
- **Options:** Lantern Learn header and footer, with each course page in its imprint's look / imprint look per course only, keeping the Rocket & Raven shell as the default / leave as is for now.
- **Choice:** A neutral Lantern Learn header and footer for the platform, which hosts every imprint (D13). Each course page takes its imprint's logo and colours (Fox & Fern orange and green, Rocket & Raven dark).
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Done.
- **Progress:** Live. The home page's copy still describes Rocket & Raven; rewriting it for Lantern Learn is content work not yet done.
- **Links:** rocket-and-raven-press #56.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D48: Next piece of work after Stop 1
- **Question:** With Stop 1 live and its audio fixed (rocket-and-raven-press #57), what comes next?
- **Options:** Tomorrow Trail Stop 2 / Lantern Learn home page copy / small fixes (tag contrast, failing login-email test) / all three.
- **Choice:** Tomorrow Trail Stop 2, built end to end like Stop 1 and unlisted for the owner's review.
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Done. Stop 2 shipped after the owner's art review, and Stops 3 to 12 followed; all 12 stops are live.
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D49: Art for Tomorrow Trail Stop 2
- **Question:** Stop 2 needs art the owner's image folder does not have: the stop scene, the Pinecone Pathfinder badge, a Rosie coloring page, rhyme pictures, community helpers and their tools, and a car for "which one doesn't belong". How is it sourced?
- **Options:** simple flat drawings made by Claude, replaced later by the owner's art / AI-generated art, reviewed by the owner before Stop 2 goes live / hold publishing until the owner adds Stop 2 art.
- **Choice:** AI-generated art, matched to the character reference art, with no text, letters or logos (content standards section 7). The owner reviews it before Stop 2 goes live.
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Done. The owner approved the art on 2026-09-27 (see D50).
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D50: Art and new characters for Tomorrow Trail Stops 3 to 12
- **Note (2026-09-29):** names in this entry predate D77, which renamed the bear Bennie and the bobcat Bruce.
- **Question:** Stops 6 to 9 are hosted by Donnie the Deer, Riley the Raccoon, Samantha the Squirrel and Benny the Bobcat, who are in the character bible (D24) but have no art. How are they, and the other new art for Stops 3 to 12, handled?
- **Options:** generate them, owner reviews / use characters that already have art until the owner supplies it / hold Stops 6 to 9 for the owner's art.
- **Choice:** Same as D49 for every remaining stop. The four characters are generated from their bible descriptions in the existing cast's style, then used as references for their stops. Nothing goes live until the owner has reviewed it.
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Done.
- **Progress:** The owner then pointed to Canva, which already holds all twelve characters (color, line and pencil), all twelve badges, 41 icons and group scenes. That art replaces generated art wherever it exists, including the four characters and Stop 2's badge, helpers and tools. The rest (ten stop scenes, 38 icons, two coloring pages, a certificate border) is generated and awaits the owner's review. Stops 2 to 12 are written.
- **Review:** On 2026-09-27 the owner approved all 52 generated pictures (11 stop scenes, 38 activity pictures, 3 printables) with no redos, and Stops 2 to 12 went live.
- **Links:** rocket-and-raven-press #58.

=== D67
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D51: How the character intro videos are made
- **Question:** How should the 30 to 45 second intro videos of each Tomorrow Trail character be made?
- **Options:** hybrid (HyperFrames motion graphics from the owner's art, plus two or three short AI-animated shots per character) / full AI video of each character talking / HyperFrames only.
- **Choice:** Hybrid. HyperFrames builds each video from the owner's Canva art (camera moves, name card, word-by-word captions, end card); Higgsfield animates a few short shots per character.
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Done. All 13 intros (the twelve characters plus Lucy, D54) are made and play on the Tomorrow Trail course page.
- **Recovered from:** session transcript ...xiPnsPDv, last seen 2026-10-21.

### D52: Who speaks in the character intros
- **Note (2026-09-29):** names in this entry predate D77, which renamed the bear Bennie and the bobcat Bruce.
- **Question:** Who speaks in each intro?
- **Options:** each character introduces themself in their own ElevenLabs voice / Chris the Coyote narrates every intro.
- **Choice:** Each character introduces themself, in twelve distinct ElevenLabs voices matched to the bible's voice notes. The owner approves short auditions before the videos are made.
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Done. All 13 intros use the owner's picks (Lucy speaks as Luna, D54).
- **Progress:** The owner picked from three auditions per character (2026-09-27): Ferris Benji, Hazel Daisy, Rosie Zoe, Lizzy Evie, Bruce Bram, Oliver Alistair, Donnie Alden, Riley Quinn, Samantha Gracie, Benny Landon, Chris Gideon, Freddy Evan. Voice ids are in rocket-and-raven-press `video/character-intros/scripts.json`.
- **Recovered from:** session transcript ...xiPnsPDv, last seen 2026-10-21.

### D53: Shapes of the character intro videos
- **Question:** Which shapes should the videos be?
- **Options:** both 16:9 and 9:16 / 16:9 only / 9:16 only.
- **Choice:** Both: 16:9 for course pages and the website, 9:16 for Reels, Shorts and TikTok, rendered from one HyperFrames composition.
- **Date:** 2026-09-26. **Decided by:** owner. **Status:** Done.
- **Progress:** All 26 videos (13 characters, each in 16:9 and 9:16) are in R2 (D56).
- **Recovered from:** session transcript ...xiPnsPDv, last seen 2026-10-21.

### D54: Lucy the Ladybug joins the cast
- **Question:** The owner asked for a new character, a ladybug named Lucy. What is her role, and which art and voice does she use?
- **Options:** art: holding a daisy / waving from a big daisy / heart spot and leaf scarf. Voice: Annie / Luna / Isla.
- **Choice:** Lucy is the kindness and feelings friend (naming feelings, calm-down breathing, sharing, taking turns); her seven spots double as a counting helper. Art: waving from a big daisy (generated in the cast's style). Voice: Luna (ElevenLabs). She gets an intro video like the other twelve.
- **Date:** 2026-09-27. **Decided by:** owner (role proposed by Claude, open to change). **Status:** Decided.
- **Progress:** Lucy's color and line art are saved in the owner's Canva design "Fox & Fern Books - Animal Characters - Solo" (pages 13 and 26), and her intro video is made.
- **Recovered from:** session transcript ...xiPnsPDv, last seen 2026-10-21.

### D55: How many animated shots per character intro
- **Question:** A 5-second Higgsfield shot costs 35 credits at 720p. After the Ferris pilot (two shots), how many shots do the other twelve intros get?
- **Options:** one shot each, about 420 credits / two shots each, about 840 credits.
- **Choice:** One shot each, to use fewer credits. The rest of each video is the owner's still art with slow camera moves. Ferris keeps his two pilot shots.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. The twelve other intros have one animated shot each; Ferris has two.
- **Recovered from:** session transcript ...xiPnsPDv, last seen 2026-10-21.

### D56: Where the character intro videos are hosted
- **Question:** Where should the 26 intro videos (about 500 MB, too large for git) live so the site can show them?
- **Options:** Cloudflare R2 / Cloudflare Stream / YouTube (unlisted) / files only for now.
- **Recovered from:** session transcript ...xiPnsPDv, last seen 2026-10-21.

### D57: Brand model across Lantern Learn, the imprints and the series
- **Question:** The sites and the learning platform mix Rocket & Raven, Lantern Learn, Fox & Fern and Tomorrow Trail looks. Should each imprint have its own branding, or should there be one universal look?
- **Options:** one Lantern Learn design system with a small fixed brand skin per imprint / one universal Lantern Learn look / fully separate imprint brands.
- **Choice:** One Lantern Learn design system with imprint skins. Lantern Learn owns structure: navigation, type scale, spacing, components, account, checkout and dashboard. Each imprint supplies a fixed, small skin: logo, display font, two or three colors, illustration style and corner shape, applied on its marketing site and its course pages. Series (Tomorrow Trail, Code Crew) inherit their imprint's skin and add only a series logo and hero art. Children's activity pages get a play layer (large targets, one readable font per age band) themed by the imprint. Extends D6 and D47.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...fooBwE1a, last seen 2026-10-10.

### D58: Base look of the Lantern Learn system
- **Question:** What should the shared base (header, account, checkout, dashboard) look like?
- **Options:** warm light, from lanternlearn.com / neutral white / dark, as the learning platform is now.
- **Choice:** Warm light, from lanternlearn.com: cream background, deep navy text, lantern-amber accent. The learning platform's dark Rocket & Raven base is retired as the default; Rocket & Raven keeps its dark look inside its own brand areas.
- **Recovered from:** session transcript ...fooBwE1a, last seen 2026-10-10.

### D59: Navigation across the sites
- **Question:** How should navigation work across lanternlearn.com, learn.lanternlearn.com and the imprint sites?
- **Options:** a shared family bar plus each site's short menu / shared menus only, no bar / one identical menu everywhere.
- **Choice:** A thin Lantern Learn family bar on every property (Lantern Learn, the three imprints, Courses, Sign in), then each site's short menu. lanternlearn.com: Imprints, Courses, For parents, About (Blog added by D62). learn.lanternlearn.com: Courses (filtered by imprint and grade), Help, and when signed in Dashboard, Reports, Account. Imprint sites: Books, Courses (the catalog filtered to that imprint), series pages, Blog, About.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. The family bar and short menus are live on all five properties, with Blog in every imprint menu (D62).
- **Links:** rocket-and-raven-press #61, lanternlearn-site #7, rocketandraven-site #15, foxandfernbooks-site #7, hollyandhare-site #8.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D60: Order of the design system build
- **Question:** Where should the design system build start?
- **Options:** the learning platform first / the marketing sites first / everything in one pass.
- **Choice:** Everything in one pass: lantern-ui, learn.lanternlearn.com and the four marketing sites together.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. All six repos merged and live on 2026-09-27.
- **Progress:** lantern-ui v0.2.0 adds the base, the imprint skins and the family bar. The learning platform and the four marketing sites use it in rocket-and-raven-press #61, lanternlearn-site #7, rocketandraven-site #15, foxandfernbooks-site #7 and hollyandhare-site #8.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D61: List Tomorrow Trail in the catalog
- **Question:** Tomorrow Trail is unlisted (D44), so the new Fox & Fern "Courses" links open an empty catalog. List it now?
- **Options:** list it now / keep it unlisted until all 12 stops are reviewed / list it on the Fox & Fern site only.
- **Choice:** List it now: tomorrow-trail-k1 appears in the platform catalog, the sitemap and the public catalog feed, and the course page is indexable. Supersedes the "unlisted" part of D44.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. Tomorrow Trail is in the live catalog, sitemap and feed (16 courses).
- **Links:** rocket-and-raven-press #61.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D62: Where the Blog link goes
- **Question:** lanternlearn.com, rocketandraven.com and hollyandhare.com have blogs but no Blog link in the menu or footer. Where should Blog go?
- **Options:** menu / footer only / both.
- **Choice:** In each site's short menu, as on Fox & Fern. For rocketandraven.com and hollyandhare.com this carries out D59; for lanternlearn.com it supersedes D59's menu (Imprints, Courses, For parents, About), which becomes Imprints, Courses, For parents, Blog, About.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. Blog is in the menus of lanternlearn.com, rocketandraven.com and hollyandhare.com (live 2026-09-27; empty blogs shipped per D69).
- **Links:** lanternlearn-site #8, rocketandraven-site #16, hollyandhare-site #9.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D63: Phone menu
- **Question:** On phones the site menus wrap onto two or three lines. How should the phone menu work?
- **Options:** a menu button / one sideways-scrolling row / leave as is.
- **Choice:** A tap-to-open menu button under 768px, built once in lantern-ui and used by the four sites and the learning platform.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. The four sites (lantern-ui 0.2.1, #33) and learn.lanternlearn.com (rocket-and-raven-press #62) have the phone menu, live 2026-09-27.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D64: Holly & Hare's Courses link
- **Question:** Holly & Hare has no courses on the platform yet, so its Courses link opens an empty list. What should the link do?
- **Options:** the full catalog for now / hide Courses / keep the empty list with a "coming soon" state.
- **Choice:** Link to the full catalog until a Holly & Hare course exists, then switch to the filtered list automatically.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. /courses?imprint=holly-and-hare shows the full catalog with an "on the way" note until a Holly & Hare course is listed (rocket-and-raven-press #62).
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D65: learn.lanternlearn.com home page hero
- **Question:** The learning platform's home page hero still speaks as Rocket & Raven. Rewrite it?
- **Options:** Lantern Learn voice / keep Rocket & Raven / make it a slim sign-in and catalog page.
- **Choice:** Rewrite it in the Lantern Learn voice, introducing all imprints, with the skinned imprint cards below.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. The learn.lanternlearn.com hero now reads "Playful online courses for curious kids." and introduces the three imprints, each in its own skin (rocket-and-raven-press #62). The copy can be changed at /admin/home.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D66: Imprint logos
- **Question:** Rocket & Raven has no image logo, and the Fox & Fern logo sits on a white box. How should the logos be fixed?
- **Options:** Claude prepares, the owner approves / the owner supplies files / styled text wordmarks.
- **Choice:** Claude cuts the Fox & Fern logo to a transparent background and drafts two or three Rocket & Raven logo options; the owner picks before anything ships.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. rocketandraven.com shows the option B badge beside its wordmark (rocketandraven-site #16); foxandfernbooks.com shows the transparent logo (foxandfernbooks-site #8).
- **Progress:** The owner picked option B for Rocket & Raven (the two kid characters in a starry navy badge, with an Orbitron "ROCKET & RAVEN" wordmark) over A (a rocket and a raven bird) and C (a flat rocket-raven mark), and approved the transparent Fox & Fern logo (2026-09-27).
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D67: Family bar on kids' play pages
- **Question:** Workbook and lesson pages (the play layer) have no family bar. Should they?
- **Options:** no bar, one small exit link / the full family bar / leave as is.
- **Choice:** No family bar on kids' pages; add one small "Back to course" link for grown-ups.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. Workbook pages have a small "Back to course" link and no family bar (rocket-and-raven-press #62).

=== D72
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D68: Close finished decisions
- **Question:** D48, D51, D52 and D55 were still In progress although the work had shipped. Mark them Done?
- **Options:** mark Done after checking what is live / leave them.
- **Choice:** Mark Done. Checked on 2026-09-27: all 12 Tomorrow Trail stops and all 13 intro videos are live on learn.lanternlearn.com.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D69: Blog link on sites with no posts yet
- **Question:** Correction to D62: the blogs on lanternlearn.com, rocketandraven.com and hollyandhare.com have no posts yet (only Fox & Fern has posts), so a Blog link opens an empty page. What now?
- **Options:** show the link only once a site has a post / ship the link now / drop D62.
- **Choice:** Ship the link now on all three sites, empty pages included.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. Shipped with D62.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D70: How completion certificates are branded
- **Question:** Every completion certificate says "a Rocket & Raven course", including Tomorrow Trail (a Fox & Fern course). How should certificates be branded?
- **Options:** name the course's imprint with Lantern Learn as issuer / "a Lantern Learn course" for all / keep Rocket & Raven.
- **Choice:** Name the course's imprint ("a Fox & Fern Books course", "a Rocket & Raven course"), with Lantern Learn as the issuer. Existing verify links keep working.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. Certificates, the verify page and share images name the course's imprint with Lantern Learn as issuer (rocket-and-raven-press #63, live 2026-09-27).
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D71: Email sender name
- **Question:** Emails go out with the sender in the RESEND_FROM setting, currently a Rocket & Raven sender. What sender name should parents see?
- **Options:** "Lantern Learn" with the current address / keep Rocket & Raven.
- **Choice:** Display name "Lantern Learn", keeping the current sending address so deliverability is unaffected. Email body copy uses Lantern Learn too.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. Every email is sent as "Lantern Learn" from the configured address, and RESEND_FROM in wrangler.toml carries the same name (rocket-and-raven-press #63).
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D72: Operator line in Terms and Privacy
- **Question:** Terms and Privacy say the platform is "operated by Chris Brock LLC dba Rocket & Raven, an imprint of Lantern Learn". What should they say?
- **Options:** keep the operator line and only retitle the pages / "Chris Brock LLC dba Lantern Learn".
- **Choice:** "Chris Brock LLC dba Lantern Learn". Claude flagged that a dba is a legal registration; the owner chose this option.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. Terms, Privacy and Cookies read "operated by Chris Brock LLC dba Lantern Learn" (rocket-and-raven-press #63, live 2026-09-27).

=== D145
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D73: Support address on the learning platform
- **Question:** The platform tells parents to email hello@rocketandraven.com for support, refunds and data requests. Which address should it show?
- **Options:** keep hello@rocketandraven.com for now / switch to hello@lanternlearn.com.
- **Choice:** hello@lanternlearn.com. lanternlearn.com has mail (MX to Microsoft 365, checked 2026-09-27).
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. The platform shows hello@lanternlearn.com, and SUPPORT_EMAIL in wrangler.toml is set to it (rocket-and-raven-press #63, live 2026-09-27).
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D74: Social media plan
- **Question:** Only Pinterest exists for Lantern Learn (1 follower, no pins, connected in Metricool). What should the social plan be?
- **Options:** Pinterest now, others later / Pinterest plus the owner creates Instagram, Facebook and TikTok now / hold social.
- **Choice:** Pinterest now, and the owner creates Instagram, Facebook and TikTok accounts now from Claude's sign-up steps and profile copy; once they are connected in Metricool, Claude schedules there too.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Decided.
- **Progress:** Board creation through Make is blocked: both Make Pinterest connections for Lantern Learn (the standard and the full-scope one) return 401 and need re-authorizing by the owner.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D75: Pinterest boards
- **Question:** How should the Pinterest boards be organized?
- **Options:** by what parents look for / one board per imprint.
- **Choice:** By what parents look for: Free Printables and Coloring Pages for Kids; Kindergarten Summer Practice; Coding for Kids (K to Grade 3); Parent Guides: Learning at Home. Pins link to the matching course or post.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Decided.
- **Progress:** Superseded by D317 (2026-10-15); these boards were never created.
- **Recovered from:** session transcript ...w2HPKxQz, last seen 2026-10-15.

### D76: Next build on the websites and courses
- **Question:** What should the next build be?
- **Options:** fill the empty blogs / Code Crew Grade 4 / Tomorrow Trail's next grade / the first Holly & Hare course.
- **Choice:** Fill the empty blogs: three sourced parent guides each on lanternlearn.com, rocketandraven.com and hollyandhare.com.
- **Date:** 2026-09-27. **Decided by:** owner. **Status:** Done. Nine sourced parent guides are live (2026-09-28): three each on lanternlearn.com (lanternlearn-site #9), rocketandraven.com (rocketandraven-site #17) and hollyandhare.com (hollyandhare-site #10). The Holly & Hare posts are written for grades 3 to 5, per its bible.
- **Recovered from:** session transcript ...57iR76CV, last seen 2026-10-05.

### D77: Swapping the bear's and bobcat's names on Tomorrow Trail
- **Question:** The owner asked to swap two characters' names: Bruce the Bear becomes Bennie the Bear, and Benny the Bobcat becomes Bruce the Bobcat. The bobcat's name was spelled "Benny"; the owner wrote "Bennie". How is the bear's new name spelled?
- **Options:** Bennie / Benny.
- **Choice:** Bennie. The bear is now Bennie the Bear and the bobcat is Bruce the Bobcat. The animals keep their art, roles and traits; only the names swap. Every line, caption, name card and the Fox & Fern bible change.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Progress:** Being applied to the Tomorrow Trail exercises, audio and intro videos.
- **Recovered from:** session transcript ...57iR76CV, last seen 2026-10-05.

### D78: Voices after the name swap
- **Question:** When the names swap, do the voices follow the animal or the name? The bear speaks as Bram and the bobcat as Landon.
- **Options:** voices stay with the animal / voices follow the name.
- **Choice:** Voices stay with the animal: Bennie the Bear keeps Bram, Bruce the Bobcat keeps Landon. Lines that say either name are re-recorded, and both intro videos get new narration and name cards.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Progress:** Both intro narrations re-recorded with the same voices; exercise lines being re-recorded.

6:## Entry format
17:- **Status**: one of **Open** (waiting on the owner), **Decided** (chosen, work
22:## Open
27:## Log
213:- **Options:** ElevenLabs, same voice as the stories / Google Chirp 3 HD / OpenAI gpt-4o-mini-tts / Cloudflare Workers AI.
691:### D100: Character art in Grades 1 and 2
697:### D101: The Kindergarten "Rocket" cards
- **Recovered from:** session transcript ...57iR76CV, last seen 2026-10-05.

### D79: Letter-sound wording in Tomorrow Trail exercises
- **Question:** The exercise voice reads spelled-out sounds literally ("B says buh", "Buh, buh, book"). How should letter-sound exercises be worded?
- **Options:** whole words only / keep the sounds but force pronunciation with tags.
- **Choice:** Whole words only ("B is for book. Which one starts with B?"). No spelled-out sounds or stuttered word beginnings anywhere; real words and rhyme sounds such as "hoot, hoot" stay. Every affected line is re-recorded.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Progress:** Exercise lines being rewritten and re-recorded.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D80: Rocket & Raven exercise art
- **Question:** The Code Crew exercise graphics do not match the Rocket & Raven bible, and some characters are built from shapes. How should the new art be made?
- **Options:** bible art plus new poses generated from it, owner approves / only the four existing images / the owner supplies art.
- **Choice:** The bible's reference images (Rocket, Raven, Nova, the crew) plus any new poses generated from them as references; the owner approves an art sheet before anything ships. Shape-built characters are removed everywhere, including the K diploma. Standing rule, now in the content standards section 7: never build characters from primitive shapes.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Progress:** Art sheets approved (D97); integrated in rocket-and-raven-press #67.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D81: Animals in the Code Crew exercise cards
- **Question:** Some Code Crew cards draw animals that are not in the cast (dog, duck, beetle, chick, fish, small bird) from primitive shapes. Does D80's rule cover them?
- **Options:** yes, replace them with generated art in the bible's style / no, keep the shape icons for non-cast animals.
- **Choice:** Yes. Six animal images are generated in the Rocket & Raven style and go on the same art sheet for owner approval.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Progress:** Approved; integrated in rocket-and-raven-press #67.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D82: The Kindergarten "robot"
- **Question:** Code Crew K weeks 3, 4 and 10 use a generic box robot as the program runner, plus a robot dance. What should it be?
- **Options:** Nova / a generic robot redrawn as raster art.
- **Choice:** Nova, matching Grade 1. The Grade 1 week 12 "grumpy robot" card becomes an object card, because the bible says Nova is always friendly.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D83: "Raven teaches a baby crow"
- **Question:** Code Crew K week 1 day 4 says "Raven teaches a baby crow", which reads as if Raven is a bird. Change it?
- **Options:** rewrite it / keep it.
- **Choice:** Rewrite it (for example "Raven helps a baby bird learn order") and re-record the line.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D84: Code Crew covers and heroes
- **Question:** The K, G1, G2 and G3 covers and hero images are off-model: orange vests, jeans instead of cargo pants, Raven's headband tied as a bow, no tablet or wrist computer, and in G3 Nova is a literal crow. Fix them?
- **Options:** regenerate them from the canonical references / leave them.
- **Choice:** Regenerate all eight from the bible's reference images; they go on the same art sheet for owner approval.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D85: Who speaks in lessons
- **Question:** One narrator voice reads every lesson line, including characters speaking in the first person (about 120 "I'm Rocket" lines in Code Crew, 6 Tomorrow Trail Monday introductions such as "I am Bennie the Bear"), so a character sounds different in lessons and in its intro video.
- **Options:** third-person narrator everywhere / per-character voices.
- **Choice:** Per-character voices. Lesson lines get an optional speaker; a character's lines are recorded in that character's voice (Tomorrow Trail: the D52/D78 intro voices; Rocket, Raven and Nova get their own voices), and the narrator reads everything else. About 300 lines are re-recorded.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D86: Nova's pronoun and presence in every grade
- **Question:** The Rocket & Raven bible gave Nova no pronoun (G1 and G2 use "she"), and Code Crew G3 never mentions Nova although the bible puts her in every lesson.
- **Options:** she/her and add Nova to G3 / she/her only / "it" and add Nova to G3.
- **Choice:** She/her, now in the bible, and G3 gets "Nova's hint" callouts plus a meet-the-crew line in week 1.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D87: Code Crew K diploma signatures
- **Question:** The K diploma signs as "Captain Rocket / Mission Commander" and "Co-Captain Raven / Navigator", ranking Raven below Rocket.
- **Options:** equals / keep the ranks.
- **Choice:** Equals: "Rocket / Inventor" and "Raven / Explorer".
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D88: More art brought on-model
- **Question:** The continuity audit found more off-model art: Tomorrow Trail's 12 character images lack the bible's props and all wear a backpack the bible gives only to Ferris and Lucy; 20 more covers and heroes; the Tomorrow Trail catalog cover; the Nova hint icon; pixel-robot share images.
- **Options:** fix the art with owner approval / change the bible to match the art / only live courses now.
- **Choice:** Fix the art: the Tomorrow Trail characters are edited from the owner's Canva originals to add the bible's props and drop extra backpacks; the covers, the catalog cover, the hint icon and the share images are regenerated. Everything goes on the owner's approval sheet first (D80).
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D89: Old and off-brand Canva designs
- **Question:** Canva holds 14 Rocket & Raven designs from before the current cast, about 12 Holly & Hare designs with a cartoon hare, a Lantern Learn brand draft with mascot icons, and a second Ferris style.
- **Options:** archive and rebuild / leave Canva as is.
- **Choice:** Move them to an "Archive (off-model)" folder; nothing is deleted. The Solo pages are the canonical Fox & Fern art. The Science Launch covers are rebuilt from the crew art before KDP. Live Holly & Hare designs get Grades 3 to 5, the test-publisher disclaimer, and no template leftovers.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D90: Imprint data in internal tools
- **Question:** The ops API and KDP dashboard carry imprint colors and badges that differ from the bibles.
- **Options:** copy the bibles / keep separate print palettes.
- **Choice:** Copy the bibles: Rocket & Raven leads with orange and cyan accents; Holly & Hare uses its bible palette, the domain hollyandhare.com and an "H&H" badge in navy on cream.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D91: Fox & Fern grade range
- **Question:** The bible said Pre-K to Grade 5 and six books; the sites sell a seventh (5th to 6th grade).
- **Options:** update the bible / drop the seventh book.
- **Choice:** Update the bible: Pre-K through Grade 6, ages 4 to 11, seven books.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Done.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-04.

### D92: Tomorrow Trail cast use
- **Question:** Lucy the Ladybug (D54) never appears in the course, and the bible's Chris and Bruce roles did not match the course.
- **Options:** add Lucy and bring the bible to the course / add Lucy and change the course / Lucy from the next grade.
- **Choice:** Lucy takes the existing feelings and kindness items, with her art, re-recorded. The bible now says each stop's host opens its Monday, Chris opens the trail and tells the Thursday stories, and Bruce hosts challenge stops and stretch items.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-05.

### D93: One imprint's words on another's pages
- **Question:** Emails sent as Lantern Learn use Code Crew wording ("get your crew started", "This week in your crew").
- **Options:** imprint-neutral / "crew" everywhere.
- **Choice:** Imprint-neutral emails; "Crew" only on Code Crew pages.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-05.

### D94: Fox & Fern favicon
- **Question:** foxandfernbooks.com's favicon is a fox face built from shapes.
- **Options:** a crop of the logo fox / keep it.
- **Choice:** A crop of the approved logo fox.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-05.

### D95: Fox & Fern blog images
- **Question:** The five foxandfernbooks.com posts use old "Summer Bridge" covers hosted on catbox.moe, with a realistic fox unlike Ferris.
- **Options:** Tomorrow Trail art hosted in the repo / keep them.
- **Choice:** Current Tomorrow Trail art, hosted in the site repo.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-05.

### D96: Jacket patches on the kids
- **Question:** The canonical reference art has small "R" and rocket patches on Rocket's and Raven's jackets and sleeves, and generated art copies them, while the art prompts ban logos on clothing.
- **Options:** allowed as a character detail / remove them everywhere.
- **Choice:** Allowed: they are part of the canonical outfit, not a brand logo. Noted in the art prompts.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Done.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-05.

### D97: Editing the owner's Tomorrow Trail art with Higgsfield
- **Question:** Adding the bible's props to the 12 Tomorrow Trail characters (D88) means sending the owner's own Canva art to Higgsfield for editing.
- **Options:** use Higgsfield / the owner edits in Canva.
- **Choice:** Use Higgsfield. The owner approves the result sheet before anything ships. The Rocket & Raven art sheets (cutouts, 9 poses, 6 animals, hint icon, share image, 30 covers and heroes) were approved the same day.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-05.

### D98: Tomorrow Trail story scenes match the cast
- **Question:** After the character cards gained their bible props (D88), the Stop 1 to 12 story scenes and the course hero still showed the old look, and Lucy, Freddy, Lizzy, Samantha and Bruce appeared in few or no scenes.
- **Options:** update all scenes / only the hero and Stop 1 / leave them.
- **Choice:** Update all scenes: every friend shows their bible props (only Ferris and Lucy keep a backpack), no baked text, and all 13 friends appear at least twice across Stops 1 to 11 plus all together at Stop 12, with Lucy in the group scenes, the group coloring page, the cover, the course banner and the Fox & Fern blog banner. The owner then asked for the Stop 1 to 11 casts to be randomized (three friends each, every friend at least twice; Lucy at Stops 5 and 10), and the course banner to be a wide version of the cover.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided. Approved art is in rocket-and-raven-press #66 and foxandfernbooks-site #9.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-05.

### D99: Which Kindergarten robots become Nova
- **Question:** D82 named weeks 3, 4 and 10, but the same generic robot also runs programs in week 5 (reads a traffic light), week 7 (press start) and week 12 (a garden robot planting seeds).
- **Options:** Nova everywhere / Nova except the week 12 garden robot / only weeks 3, 4 and 10.
- **Choice:** Nova everywhere, weeks 3, 4, 5, 7, 10 and 12, with she/her pronouns (D86); the week 12 garden robot becomes Nova planting seeds. Changed lines are re-recorded.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided. In rocket-and-raven-press #67.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-05.

### D100: Character art in Grades 1 and 2
- **Question:** G1 and G2 already show the bible art of Rocket, Raven and Nova as waist-up crops on white. The approved sheet also has full-body transparent cutouts.
- **Options:** keep the crops / use the cutouts (taller headers on every page).
- **Choice:** Keep the crops.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-05.

### D101: The Kindergarten "Rocket" cards
- **Question:** Two K cards (the Day 5 sky show and the Day 46 path goal) used a red rocket-ship icon labelled "Rocket", the same name as the boy.
- **Options:** show Rocket the boy / keep a rocket ship.
- **Choice:** Rocket the boy: flying on his rocket pack in the sky show, standing at the path goal.
- **Date:** 2026-09-29. **Decided by:** owner. **Status:** Decided. In rocket-and-raven-press #67.
- **Recovered from:** session transcript ...jFJ5Pqxe, last seen 2026-10-05.

### D102: Which initiatives continue
- **Question:** Revenue that can be verified is $0 for every brand. The KDP account was terminated on 2026-05-21 and no new account is allowed. Every course is free (D5), and the audience is near zero. Which initiatives continue?
- **Options:** Code Crew only / courses only (Code Crew paid, Tomorrow Trail as a free funnel) / sunset everything / keep everything.
- **Choice:** Courses only.
  - **Continue:** Code Crew on learn.lanternlearn.com, aiming at paid access; Tomorrow Trail as a free funnel.
  - **Sunset:** the KDP tooling (kdp-admin-dashboard, lanternlearn-ops-api, the Worker `kdp-admin`, the Make KDP scenarios), the Science Launch print covers, and Holly & Hare.
  - **Not decided yet:** whether the Science Launch courses continue or end.
  - **Supersedes:** D89's "rebuild the Science Launch covers before KDP", because there is no KDP path.
- **Date:** 2026-10-05. **Decided by:** owner. **Status:** Decided.
- **Progress:** The sunset steps are listed in `/mnt/project-files/context/sunset-plan.md`. Each irreversible step (deleting the Worker, archiving repos, taking down a site) waits for the owner's OK.
- **Recovered from:** session transcript ...qCR6SraD, last seen 2026-10-07.

### D103: hollyandhare.com
- **Question:** D102 sunsets Holly & Hare. What happens to its site and domain?
- **Options:** redirect to lanternlearn.com / freeze the site as is / let the domain lapse.
- **Choice:** Redirect. hollyandhare.com sends every path to lanternlearn.com with a 301. Holly & Hare is removed from the family bar, the site list and the platform catalog filters. The domain stays registered.
- **Date:** 2026-10-05. **Decided by:** owner. **Status:** Done.
- **Progress:** Merged 2026-10-05: hollyandhare-site #11 (redirect), lantern-ui #43 (v0.3.0 family without H&H), rocket-and-raven-press #68 (platform), lanternlearn-site #10, rocketandraven-site #20 and foxandfernbooks-site #11 (copy and the 0.3.0 pin).
- **Recovered from:** session transcript ...qCR6SraD, last seen 2026-10-07.

### D104: KDP tooling teardown
- **Question:** Delete the KDP admin Worker, and archive the two retired KDP repos?
- **Options:** yes, all (Worker, both repos, the Make KDP scenarios) / Worker only / not yet.
- **Choice:** Yes, all.
- **Date:** 2026-10-05. **Decided by:** owner. **Status:** Decided.
- **Progress:** The 4 Make KDP scenarios (4679077, 4679093, 4679263, 4679268) were deleted on 2026-10-05. The owner deleted the Worker `kdp-admin` (admin.lanternlearn.com) on 2026-10-05 and revoked its Anthropic API key. Still for the owner, later:
  - archive `kdp-admin-dashboard` and `lanternlearn-ops-api`.

  Claude's tools cannot delete Workers or archive repos.
- **Recovered from:** session transcript ...qCR6SraD, last seen 2026-10-07.

### D105: Science Launch courses
- **Question:** After D102, keep the 6 Science Launch course scaffolds (K-G5) on the platform?
- **Options:** hide them and discard the cover drafts / keep them as planned and keep the covers as course art.
- **Choice:** Keep them as planned. The G2-G4 Canva covers (DAHH4VqffAQ, DAHH4ffWm18, DAHH4cX5jLY) are now course art and have moved from "Archive (off-model)" to Rocket & Raven / Sample Covers. They are no longer KDP covers.
- **Date:** 2026-10-05. **Decided by:** owner. **Status:** Done.
- **Recovered from:** session transcript ...qCR6SraD, last seen 2026-10-07.

### D106: Code Crew price at launch
- **Question:** D102 aimed Code Crew at paid access. Does Code Crew launch paid or free?
- **Options:** free, like every other course / keep Code Crew paid.
- **Choice:** Free. Every course launches free, Code Crew included. Overrides D102's "aiming at paid access". A free parent account is still needed to save progress; no card is asked for.
- **Date:** 2026-10-05. **Decided by:** owner. **Status:** Decided.
- **Progress:** Paywall and pricing copy removed or switched on `FREE_ACCESS_MODE` in the open PRs below; done when they merge.
- **Links:** rocket-and-raven-press #69, rocketandraven-site #19, lanternlearn-site #11, foxandfernbooks-site #10.
- **Recovered from:** session transcript ...qCR6SraD, last seen 2026-10-07.

### D107: Contact address on rocketandraven.com
- **Question:** rocketandraven.com listed hello@, wholesale@ and press@rocketandraven.com. Which address should it show?
- **Options:** hello@lanternlearn.com everywhere / keep the rocketandraven.com addresses.
- **Choice:** hello@lanternlearn.com, the address the course platform already uses. Wholesale and press addresses are dropped because print is sunset (D102).
- **Date:** 2026-10-05. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** rocketandraven-site #19.
- **Recovered from:** session transcript ...uDDaGL19, last seen 2026-10-07.

### D108: Filling out Code Crew Grade 3
- **Question:** The Grade 3 workbook had lessons merged into long days and few graded checks. How to fill it?
- **Options:** re-split days at their headings and add a short story and Quick Check per day / leave the structure and only add checks.
- **Choice:** Re-split at the day headings (6 days a week, 72 days), add a short story to every day, add 40 Quick Checks and make 24 table rows gradable. NOVA is described as an "AI companion drone".
- **Date:** 2026-10-05. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** After merge, the owner regenerates "Lesson audio" and "Read to me" narration for code-crew-g3 in the admin. 2026-10-07: 33 of the Quick Checks (15 short answers, 18 fill-in rows) had no block-level `gradable` flag, so the server never marked them; fixed in the D110 PR.
- **Links:** rocket-and-raven-press #69.
- **Recovered from:** session transcript ...uDDaGL19, last seen 2026-10-07.

### D109: Teachers Pay Teachers listing
- **Question:** How should Lantern Learn appear on Teachers Pay Teachers?
- **Options:** a free, self-contained printable with no outbound link (recommended) / skip TPT for now / a link-only course listing.
- **Choice:** Free, self-contained printables with no outbound link, listed as free sample packs: Code Crew Kindergarten Week 1 Coding Puzzles (8 pages), Builder's Lab Week 1 Cup Tower Challenge (17 pages) and Science Launch Kindergarten Week 1 (13 pages), each with an answer key.
- **Date:** 2026-10-05; widened to three sample packs 2026-10-07 (owner approved the final launch posts). **Decided by:** owner. **Status:** Decided.
- **Progress:** TPT help center: "Don't link to stores outside of TPT" (article 360044219551); for Basic Sellers "the product should not be composed of content that is available for free or a lower price somewhere else" (article 360042199032).
- **Links:** `/mnt/project-files/launch/tpt.md` (listing text), PDFs in `/mnt/project-files/launch/tpt/`. The owner uploads them to TPT; Done once listed.
- **Recovered from:** session transcript ...yFEdhAcF, last seen 2026-10-10.

### D110: Building the remaining catalog courses
- **Question:** The owner asked to build out and publish every remaining catalog course overnight. 11 of 16 catalog courses were empty scaffolds (Code Crew G4, G5, G6+; Science Launch K to G5; Builder's Lab; Astronomy Year). How are they built?
- **Options:** text workbooks on the existing workbook engine (as Code Crew G3), generated from source files with automated checks, all published on merge / publish only the Code Crew grades / build drafts and publish nothing.
- **Recovered from:** session transcript ...yFEdhAcF, last seen 2026-10-10.

### D111: Code Crew G4 to G6+ language
- **Question:** Which language do Code Crew Grades 4, 5 and 6+ teach, and where do kids write code?
- **Options:** real Python 3, read and traced on the page in G4 and G5, typed in IDLE on a computer in G6+ / keep G3's pseudocode through G5.
- **Choice:** Real Python 3. G4 and G5 kids read, trace and complete Python on the page; every program and expected answer was run with python3. G6+ uses IDLE, which comes with Python from python.org (a grown-up installs it once), standard library only. Third-party packages and git are left out of G6+; saving numbered snapshot copies replaces git. The G6+ and G5 learning goals were updated to match.
- **Recovered from:** session transcript ...57iR76CV, last seen 2026-10-07.

### D112: Science Launch format
- **Question:** What does a Science Launch week contain, now that print is sunset (D102) and there is no video?
- **Options:** one question a week with daily lessons, one hands-on investigation with household materials, and a Saturday family Launch Lab with a grown-up debrief note / lessons only, no hands-on work.
- **Choice:** The first. K to Grade 2 answer by tapping only. Each week lists its NGSS performance expectations. Every fact a lesson states is checked against an authoritative source and listed in the course's `SOURCES.md`. A grown-up handles anything hot, sharp or electrical; nothing is tasted.
- **Date:** 2026-10-07. **Decided by:** Claude (default). **Status:** Done.
- **Recovered from:** session transcript ...BHiuS3ZJ, last seen 2026-10-07.

### D113: Astronomy Year sky and pacing
- **Question:** Which sky does Astronomy Year teach, and is it weekly or monthly?
- **Options:** Northern Hemisphere, 12 missions done weekly or monthly / ask each family for their latitude.
- **Choice:** Northern Hemisphere (the US and Canada), 12 missions that work one a week or one a month. No location is asked for. Every Sky Night has a cloudy-night backup. Never look at the Sun.
- **Date:** 2026-10-07. **Decided by:** Claude (default). **Status:** Done.
- **Recovered from:** session transcript ...BHiuS3ZJ, last seen 2026-10-07.

### D114: Reading level of the all-ages courses
- **Question:** Builder's Lab and Astronomy Year are for K to 5 with a grown-up. Which reading-level cap applies?
- **Options:** the Grade 2 cap (12-word sentences, 30 to 60 word day stories) / the Grade 3 cap.
- **Choice:** Grade 2, so the youngest can follow with a grown-up reading along.
- **Date:** 2026-10-07. **Decided by:** Claude (default). **Status:** Done.
- **Recovered from:** session transcript ...KBXchfLm, last seen 2026-10-08.

### D115: Loose standards tags on the new courses
- **Question:** A few weeks of the new courses were only a loose match for the standard they list: Astronomy Year weeks 5, 10 and 11 (NGSS 5-ESS1-1), Science Launch K week 12 (K-ESS3-1) and Code Crew G4 (CSTA 1B-DA-06, 1B-AP-16). Rewrite the lessons to fit the standards, or change the tags?
- **Options:** remap (keep lessons as published; change each tag to a better-fitting real standard or drop it) / rewrite the lessons to fit the listed standards / leave as is.
- **Choice:** Remap (owner). Applied per week (Claude default on each call):
  - Astronomy Year week 11 (Dark Skies): 5-ESS1-1 replaced by K-ESS3-3, since its lessons are ways to cut light pollution and help animals.
  - Astronomy Year week 10 (Shooting Stars): keeps 5-ESS1-1 for its Thursday lesson on near meteors and faraway stars, and adds CCSS.MATH.CONTENT.2.NBT.A.2 (skip-count by 5s) for the tally-mark counting. No K to 5 NGSS standard covers meteors.
  - Astronomy Year week 5 (Planet or Star?): keeps 5-ESS1-1. Its Friday lesson teaches it directly (the Sun looks bigger and brighter because it is closer), and no K to 5 NGSS standard covers planets.
  - Science Launch K week 12 (Care for Earth): K-ESS3-1 dropped (no modeling activity); K-ESS3-3 stays.
  - Code Crew G4: 1B-DA-06 stays on week 8 (its Saturday has kids collect counts and present them as a bar chart to compare); 1B-AP-16 stays on week 12 (kids take and swap driver and navigator roles). Both have a real activity behind them.
- **Date:** 2026-10-07. **Decided by:** owner (remap); Claude (default) for the per-week picks. **Status:** Decided.
- **Progress:** lessons unchanged; tags, course plans, SOURCES notes and rocketandraven.com's Science Launch K standards line updated.
- **Links:** cbrock84/rocket-and-raven-press and cbrock84/rocketandraven-site, branch `claude/remap-standards-rg2h8l`.
EOF
tail -3 decisions.md
- **Recovered from:** session transcript ...BHiuS3ZJ, last seen 2026-10-07.

> **Number conflict:** another thread also drafted D115 (last seen 2026-10-07). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D115: "Books" on rocketandraven.com
> - **Question:** rocketandraven.com's menus and URLs still said Books (/books/) and "Open Workbook", but everything it lists is an online course. Rename them?
> - **Options:** rename to Courses, with redirects from the old URLs / leave as is.
> - **Choice:** Rename. Menu and footer say "Courses" (/courses/); the footer's "Open Workbook" becomes "Sign in". /books, /books/ and /books/* 301 to the matching /courses URL (`public/_redirects`). The menu's second "Courses" item, which went straight to learn.lanternlearn.com, is dropped as a duplicate (Claude default); "Start learning" still goes there.
> - **Date:** 2026-10-07. **Decided by:** owner. **Status:** Decided.
> - **Progress:** Done when the PR merges and deploys.
> - **Links:** cbrock84/rocketandraven-site#22.

### D116: Builder's Lab and Astronomy Year on rocketandraven.com
- **Question:** Builder's Lab and Astronomy Year are live and free on learn.lanternlearn.com (D110) but not listed on rocketandraven.com. List them?
- **Options:** add both / add neither.
- **Choice:** Add both: a course page and a series page each, on /courses and on the home page. Copy and week lists come from the platform course data (rocket-and-raven-press#70). No pricing copy beyond "Free" (D106).
- **Date:** 2026-10-07. **Decided by:** owner. **Status:** Decided.
- **Progress:** Done when the PR merges and deploys.
- **Links:** cbrock84/rocketandraven-site#22.
EOF
git add decisions.md && git commit -qm "Log D115 (Books renamed to Courses) and D116 (list Builder's Lab and Astronomy Year)

Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01FWGJNK5xqybxDwuDDaGL19" && git push -u origin claude/rr-courses-rename-h5tlh2 2>&1 | tail -1
- **Recovered from:** session transcript ...uDDaGL19, last seen 2026-10-07.

### D117: Loose standards tags on the new courses
- **Question:** A few weeks of the new courses were only a loose match for the standard they list: Astronomy Year weeks 5, 10 and 11 (NGSS 5-ESS1-1), Science Launch K week 12 (K-ESS3-1) and Code Crew G4 (CSTA 1B-DA-06, 1B-AP-16). Rewrite the lessons to fit the standards, or change the tags?
- **Options:** remap (keep lessons as published; change each tag to a better-fitting real standard or drop it) / rewrite the lessons to fit the listed standards / leave as is.
- **Choice:** Remap (owner). Applied per week (Claude default on each call):
  - Astronomy Year week 11 (Dark Skies): 5-ESS1-1 replaced by K-ESS3-3, since its lessons are ways to cut light pollution and help animals.
  - Astronomy Year week 10 (Shooting Stars): keeps 5-ESS1-1 for its Thursday lesson on near meteors and faraway stars, and adds CCSS.MATH.CONTENT.2.NBT.A.2 (skip-count by 5s) for the tally-mark counting. No K to 5 NGSS standard covers meteors.
  - Astronomy Year week 5 (Planet or Star?): keeps 5-ESS1-1. Its Friday lesson teaches it directly (the Sun looks bigger and brighter because it is closer), and no K to 5 NGSS standard covers planets.
  - Science Launch K week 12 (Care for Earth): K-ESS3-1 dropped (no modeling activity); K-ESS3-3 stays.
  - Code Crew G4: 1B-DA-06 stays on week 8 (its Saturday has kids collect counts and present them as a bar chart to compare); 1B-AP-16 stays on week 12 (kids take and swap driver and navigator roles). Both have a real activity behind them.
- **Date:** 2026-10-07. **Decided by:** owner (remap); Claude (default) for the per-week picks. **Status:** Decided.
- **Progress:** lessons unchanged; tags, course plans, SOURCES notes and rocketandraven.com's Science Launch K standards line updated.
- **Links:** cbrock84/rocket-and-raven-press and cbrock84/rocketandraven-site, branch `claude/remap-standards-rg2h8l`.

760:### D109: Teachers Pay Teachers listing
  origin/claude/project-thread-fvczkb
  origin/main
- **Recovered from:** session transcript ...yFEdhAcF, last seen 2026-10-10.

### D118: lanternlearn.com copy after the courses-only pivot
- **Question:** lanternlearn.com's hero ("Educational books that meet kids where they are"), mission ("Books that respect the reader") and "Get release alerts... when a new title ships" still describe books, though the focus is courses only (D102) and every course is free (D106). Rewrite the copy for courses?
- **Options:** Rewrite the umbrella copy for free courses (recommended); keep the current copy.
- **Choice:** Rewrite the umbrella copy for free courses.
- **Date:** 2026-10-08. **Decided by:** owner. **Status:** Done.
- **Progress:** Hero, mission, imprint cards, methodology teaser, signup ("Get new-course alerts"), footer, about, imprints, contact, methodology and privacy pages rewritten. Merged 2026-10-09.
- **Links:** lanternlearn-site PR #13 (merged); QA report /mnt/project-files/qa/2026-10-08-e2e-report.md.
- **Recovered from:** session transcript ...fbfptQuE, last seen 2026-10-09.

### D119: How lanternlearn.com course-alert signups work
- **Question:** The lanternlearn.com alert form posted addresses to a Resend list (`/api/notify`), falling back to a pre-filled email, and the privacy policy named Resend. Keep the Resend list, or make signups a plain email to hello@?
- **Options:** Email link (the form opens a pre-filled email to hello@lanternlearn.com; the privacy policy drops Resend) / keep the Resend list.
- **Choice:** Email link.
- **Date:** 2026-10-09. **Decided by:** owner. **Status:** Decided.
- **Progress:** Form and privacy policy changed in lanternlearn-site #13. Done once it merges. The other sites' forms are unchanged.
- **Links:** lanternlearn-site PR #13.
768:### D110: Building the remaining catalog courses
776:### D111: Code Crew G4 to G6+ language
782:### D112: Science Launch format
788:### D113: Astronomy Year sky and pacing
794:### D114: Reading level of the all-ages courses
800:### D115: "Books" on rocketandraven.com
808:### D116: Builder's Lab and Astronomy Year on rocketandraven.com
816:### D117: Loose standards tags on the new courses
829:### D118: lanternlearn.com copy after the courses-only pivot
837:### D119: How lanternlearn.com course-alert signups work
# cancelled 0
# skipped 0
# todo 0
# duration_ms 198.398152
# tests 10
# suites 0
# pass 10
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 87.508591
- **Recovered from:** session transcript ...fbfptQuE, last seen 2026-10-09.

### D120: Favicons and BIMI logos for the brand domains
- **Question:** What art to use for the favicon sets and the BIMI email logos on lanternlearn.com, rocketandraven.com and foxandfernbooks.com, and where to host the logos.
- **Options:** Trace each site's existing badge art into an SVG Tiny PS file / draw new simplified vector marks.
- **Choice:** Trace the existing badge art (Lantern Learn lantern badge, Rocket & Raven crew badge, Fox & Fern fox face) into square SVG Tiny PS logos of 32 KB or less, hosted at `/bimi/logo.svg` on each site. Each site also gets `favicon.ico` (16/32/48), `icon-192.png`, `icon-512.png` and `site.webmanifest`, from the same art. Rocket & Raven's `.ico` uses its existing rocket tab icon (`favicon.svg`), which stays the main tab icon, because the crew badge does not read at 16 px. `@lanternlearn/ui` gains optional `icons` and `manifest` site settings. hollyandhare.com is skipped (redirects, D103).
- **Date:** 2026-10-09. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Build scripts in /mnt/project-files/brand-icons/. Done once the four PRs merge and the BIMI DNS records (D121) are in.
- **Links:** lantern-ui, lanternlearn-site, rocketandraven-site, foxandfernbooks-site, branch `claude/project-thread-ezv1sl`.
- **Recovered from:** session transcript ...fbfptQuE, last seen 2026-10-09.

### D121: DMARC policy for BIMI
- **Question:** BIMI logos only show when DMARC is enforced (p=quarantine or p=reject, pct=100). All three domains are at p=none today. Which policy?
- **Options:** quarantine (recommended: failing mail goes to spam, not dropped) / reject / leave at none and skip BIMI.
- **Choice:** quarantine (`p=quarantine; pct=100`) on all three domains.
- **Date:** 2026-10-09. **Decided by:** owner. **Status:** Done.
- **Progress:** `_dmarc` records set to `p=quarantine; pct=100` on all three domains via the Cloudflare API 2026-10-09 (rua unchanged). Microsoft 365 DKIM is still off on all three (owner step in security.microsoft.com; see /mnt/project-files/brand-icons/README.md).
- **Recovered from:** session transcript ...2vuwzjiT, last seen 2026-10-10.

### D122: Launch-page polish on learn.lanternlearn.com
- **Question:** Before the public launch, the course app's home page featured the first six live courses alphabetically (Astronomy Year first) and both the home page and the empty catalog filter promised "new courses ship monthly", which nothing backs. Change them?
- **Options:** lead the featured row with the flagships and drop the promise (recommended) / leave as is.
- **Choice:** Featured row leads with Code Crew K, Tomorrow Trail, Science Launch K, Builder's Lab, Code Crew G1, Astronomy Year. "New courses ship monthly" is replaced by "every course free" on the home page and dropped from the empty catalog filter.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** shipped in cbrock84/rocket-and-raven-press #73 (merged 2026-10-10).
- **Links:** cbrock84/rocket-and-raven-press, branch `claude/project-thread-fvczkb`.
1714:- **Choice:** Say "free" and "kindergarten through high school" in every home page title, description and hero; use the round "60+ courses" (D147); describe Fox & Fern as free phonics, reading, math and life-skills courses for pre-K to Grade 5; say every week is open from day one (D139); add a "Find your kid's grade" chip row (K, 1 to 5, 6-8, 9-12, Adults) under the learn home hero linking to the catalog's grade filter. The D122 featured row is unchanged.
1717:- **Links:** rocket-and-raven-press, lanternlearn-site, foxandfernbooks-site (rocket-and-raven-press #119, lanternlearn-site #59, foxandfernbooks-site #21, lantern-ui #112, all merged). Related: D122, D139, D147, D202.
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D123: How long a lesson day is, and how it is checked
- **Question:** The owner wants every course day to take 10 to 15 minutes (2026-10-10). What is the target, and how is it checked?
- **Options:** Floor of 10 minutes for every day, target 10 to 15 for K to G2 and 15 to 20 for G3+ (keeps the grade-banded time chosen earlier), checked by an estimator / one flat 10 to 15 for all / no automated check.
- **Choice:** Floor of 10 minutes for every day (weekdays and the weekend day); target 10 to 15 for K to G2, 15 to 20 for G3+. `scripts/course-audit/minutes.mjs` in rocket-and-raven-press estimates minutes from the built workbook (narration or reading time plus a fixed time per checked item and open task); `test/unit/lesson-length.test.mjs` holds each expanded course to the floor in CI.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Audit: 887 of 972 weekday lessons were under 10 minutes. Tomorrow Trail done (every day 11 to 25 minutes). Other courses in progress.
- **Links:** rocket-and-raven-press #74; /mnt/project-files/lessons/2026-10-10-lesson-length-audit.md.
- **Recovered from:** session transcript ...2vuwzjiT, last seen 2026-10-10.

> **Number conflict:** another thread also drafted D123 (last seen 2026-10-10). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D123: Redesign direction for the sites
> - **Question:** The owner finds the site design, UI/UX and branding dated and asked for motion-rich redesign options built from the vibld.com templates, in the style of chrisbrockllc.com and chrisbrock.io. Which direction should lanternlearn.com, rocketandraven.com, foxandfernbooks.com and learn.lanternlearn.com move to?
> - **Options:** A Lantern Glow: vibld Luminous template + Warm paper preset; light paper, cursor-reactive lantern glow, one dark band; keeps D58 (recommended) / B Night Launch: vibld Cinematic + Aurora; dark night sky of rising paper lanterns, glass pill nav; reverses D58 / C Playground: vibld Vibrant blocks + Claymorphism + Bento; bold colour blocks, bouncy clay tiles; most kid-facing.
> - **Choice:** Pending.
> - **Date:** 2026-10-10. **Decided by:** owner. **Status:** Open.
> - **Progress:** Three previewable mockups published. Nothing shipped; production work starts after the pick.
> - **Links:** [A](https://claude.ai/artifact/3EdbQLyLb3P44vzCUnUsaJ), [B](https://claude.ai/artifact/5DRzCAyXnDdNjNzN5xNZFJ), [C](https://claude.ai/artifact/X3sYbRYpQVJtuXhH8DJYFE); vibld/vibld `templates/luminous`, `packages/ai/src/style-presets.ts`. Related: D57, D58.
> """
> open(p,'w').write(s)
> EOF
> git add decisions.md && git commit -qm "Log D123 (open): site redesign direction, three vibld-based mockups
> 
> Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
> Claude-Session: https://claude.ai/code/session_01S2fidGtxAsNm5zfooBwE1a" && git push -q -u origin claude/project-thread-bwq92e 2>&1 | tail -2

### D124: Sight-word list
- **Question:** Which sight-word list should the K to G2 courses teach?
- **Options:** Dolch by grade (recommended: Pre-primer and Primer for K, Grade 1, Grade 2) / Fry first 300 / both merged.
- **Choice:** Both, merged. Dolch by grade, plus the Fry first 300 words Dolch lacks: Fry First 100 into K (17 words), Second 100 into G1 (55), Third 100 into G2 (78), added after each week's Dolch words. Left out: "buy" (money-word rule), "American" and "Indians" (proper nouns), and the Dolch noun list. The Fry source printing lists 96 words in its third 100. Words are taught look, say, spell, find, then read in a sentence.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Progress:** Plans in `scripts/sight-words/` (K 109 words, G1 96, G2 124). Live in Tomorrow Trail and Science Launch K to G2; Code Crew K to G2 in progress.
- **Links:** rocket-and-raven-press #74 (`scripts/sight-words/`).
- **Recovered from:** session transcript ...2vuwzjiT, last seen 2026-10-10.

### D125: Where sight words are taught
- **Question:** Tomorrow Trail carries the full K list. Should Code Crew and Science Launch K to G2 also review sight words daily?
- **Options:** All K to 2 courses (recommended: a short daily Word Spot) / Tomorrow Trail only.
- **Choice:** All K to 2 courses: Tomorrow Trail teaches the K list in full; Code Crew and Science Launch K, G1 and G2 add a daily Word Spot.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Links:** rocket-and-raven-press #74.
- **Recovered from:** session transcript ...2vuwzjiT, last seen 2026-10-10.

### D126: Rollout of the longer lessons
- **Question:** In what order are the 16 courses expanded, and how are they shipped?
- **Options:** Not recorded.
- **Choice:** Tomorrow Trail first, then every other course in parallel, all on one rocket-and-raven-press PR (#74) with a commit per course group. New blocks are added before each day's closing block or with their own ids, so saved answers keep their block ids.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** All 16 courses merged into #74; waiting on the owner to merge.
- **Links:** rocket-and-raven-press #74.
47ddbfa Log D127 and open D128
- **Recovered from:** session transcript ...2vuwzjiT, last seen 2026-10-10.

### D127: How the extra practice is stored and checked
- **Question:** Where does the added content live, and what gets fixed along the way?
- **Options:** Not recorded.
- **Choice:** Code Crew K's daily practice is generated into separate files (`src/data/code-crew-k-lessons/practice/`) so the hand-written weeks 1 and 2 stay as approved and the free-preview bundle stays small. Weekend days in Code Crew K get an offline Word Hunt with a grown-up. Code Crew G3 now has a reproducible build (`npm run gen:code-crew-g3`, checked for drift in CI); its existing text had milk, butter and peanut butter swapped for water and banana, "money" swapped for "plates", a dash removed, and the Code.org and ScratchJr pointer replaced with "pick a kids' coding app with a grown-up".
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** rocket-and-raven-press #74.
- **Recovered from:** session transcript ...2vuwzjiT, last seen 2026-10-10.

> **Number conflict:** another thread also drafted D127 (last seen 2026-10-10). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D127: Redesign direction for the sites
> - **Question:** The owner finds the site design, UI/UX and branding dated and asked for motion-rich redesign options built from the vibld.com templates, in the style of chrisbrockllc.com and chrisbrock.io. Which direction should lanternlearn.com, rocketandraven.com, foxandfernbooks.com and learn.lanternlearn.com move to?
> - **Options:** A Lantern Glow: vibld Luminous template + Warm paper preset; light paper, cursor-reactive lantern glow, one dark band; keeps D58 (recommended) / B Night Launch: vibld Cinematic + Aurora; dark night sky of rising paper lanterns, glass pill nav; reverses D58 / C Playground: vibld Vibrant blocks + Claymorphism + Bento; bold colour blocks, bouncy clay tiles; most kid-facing.
> - **Choice:** C Playground: bold flat colour blocks, clay-style tiles, bouncy display type (Bricolage Grotesque, Nunito), course marquee and bento catalog. Each imprint keeps its own two or three colours inside the same clay system (D57 still holds). Marketing sites stay light, so D58's light base holds; its cream/navy/amber palette is replaced by the Playground palette.
> - **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
> - **Progress:** Merged and live 2026-10-10 at the owner's request (lantern-ui #57, lanternlearn-site #15, rocketandraven-site #27, foxandfernbooks-site #15, rocket-and-raven-press #75; sites pinned to kit commit b615775). Kit v0.4.0 built in this repo (PR #57: Playground palette, clay kit, motion, header/footer/family bar). Draft PRs open for every surface, each pinned to this branch so #57 merges first: lanternlearn-site #15, rocketandraven-site #27 (dark navy block, orange and cyan clay), foxandfernbooks-site #15 (warm fox block, leafy clay), rocket-and-raven-press #75 (app frame, skins, emails, certificate images). Social kit (avatars, Facebook covers, banners, Pinterest pins) in the shared project folder. New logos: D128.
> - **Links:** [A](https://claude.ai/artifact/3EdbQLyLb3P44vzCUnUsaJ), [B](https://claude.ai/artifact/5DRzCAyXnDdNjNzN5xNZFJ), [C](https://claude.ai/artifact/X3sYbRYpQVJtuXhH8DJYFE); vibld/vibld `templates/luminous`, `packages/ai/src/style-presets.ts`. Related: D57, D58.

### D128: Order of multiple-choice answers
- **Question:** In most courses built by the course generator, the right answer is listed first (for example 272 of 272 in Code Crew G3, 251 of 258 in Science Launch G4). How should this be fixed?
- **Options:** Shuffle the display order in the app, fixed per question, so saved answers keep working (recommended) / reorder the choices in the course files / leave as is.
- **Choice:** Waiting on the owner.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Open.
- **Links:** rocket-and-raven-press #74 (found during the expansion).
"""
open(p,'w').write(s)
E
tail -22 decisions.md | head -8; git commit -qam "Log D127 and open D128

Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01MDpqYnrtV7HaW92vuwzjiT" && git push -q -u origin claude/project-thread-n53yfw 2>&1|tail -1; git log --oneline -1
- **Recovered from:** session transcript ...2vuwzjiT, last seen 2026-10-10.

> **Number conflict:** another thread also drafted D128 (last seen 2026-10-10). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D128: New logos for Lantern Learn and both imprints
> - **Question:** The owner allowed new logos for Lantern Learn, Rocket & Raven and Fox & Fern so they match the Playground direction (D127). What should they look like?
> - **Options:** Claude-designed clay marks with a Bricolage Grotesque wordmark for all three (recommended) / keep the existing logos (D66, D94) and only restyle the sites.
> - **Choice:** Clay marks on each brand's color with a Bricolage Grotesque ExtraBold wordmark: a glowing lantern on grape for Lantern Learn ("Learn" in grape), an orange rocket on navy with a cyan window for Rocket & Raven (orange ampersand), a fox face with a fern frond on fox orange for Fox & Fern (fern-green ampersand). Each ships as SVG, PNG sizes, favicon, app icons, OG image and BIMI SVG Tiny PS. Old file names are overwritten in place so existing links pick up the new art. Replaces the D66 badge and the D94 fox crop.
> - **Date:** 2026-10-10. **Decided by:** owner (allowed the change), Claude (default design). **Status:** Decided.
> - **Progress:** Merged and live 2026-10-10. The vector fox and rocket marks were then replaced by the illustrated character roundels (D129); the Lantern Learn lantern mark stays. Generator and exporters in the shared project folder (brand-icons/playground). Canva brand kits and social profile images still need uploading by the owner.
> - **Links:** lanternlearn-site #15, rocketandraven-site #27, foxandfernbooks-site #15, rocket-and-raven-press #75. Related: D66, D90, D94, D120, D127.

### D129: Imprint marks use the illustrated characters, not shape-built ones
- **Question:** The owner rejected rigid shape-built characters ("ugly and bland") and wants the existing cast (the Rocket & Raven crew and Raven, Nova, the Tomorrow Trail characters, the fox) kept for animated learning-adventure shorts. What replaces the D128 vector fox and rocket marks?
- **Options:** The pre-D128 illustrated roundels (the Rocket & Raven crew badge, the Fox & Fern fox portrait) as each imprint's mark, with the Bricolage wordmark kept and the crew art on share images (recommended) / return to the full pre-D128 logos (D66 badge, D94 banner).
- **Choice:** Illustrated roundels as the Rocket & Raven and Fox & Fern marks inside the Playground wordmark lockups; favicons, app icons and BIMI restored to the pre-D128 illustrated versions; the crew art (crew-v1) on the Lantern Learn, Rocket & Raven and learn app share images and the fox portrait on the Fox & Fern share image. No character is ever drawn from primitive shapes. All character art stays in rocket-and-raven-press `public/assets/brand/characters`, `public/assets/courses/tomorrow-trail-k1/characters` and `public/assets/courses/code-crew/art`; nothing was deleted.
- **Date:** 2026-10-10. **Decided by:** owner (rejected shape characters, keep the cast), Claude (default: roundels in the new lockups). **Status:** Decided.
- **Progress:** Draft PRs on branch claude/project-thread-bwq92e in lanternlearn-site, rocketandraven-site, foxandfernbooks-site and rocket-and-raven-press. Social kit regenerated in brand-icons/playground/social. Animated shorts are a separate piece of work.
- **Links:** Related: D66, D94, D127, D128.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-10.

### D130

- **Status**: reconstructed (see notes)
- **Source**: memory `longer-lessons-d123`, memory `site-redesign-d127`
- **Notes**:
  - Code Crew K daily practice lives in `src/data/code-crew-k-lessons/practice/` (D130).
  - Build (2026-10-10): kit v0.4.0 on lantern-ui branch claude/project-thread-bwq92e (PR #57, merge first; sites pin f6bbe2b, bump to main after merge). Draft PRs: lanternlearn-site #15, rocketandraven-site #27, foxandfernbooks-site #15, rocket-and-raven-press #75 (app, emails via src/lib/emailBrand.ts, cert images). D128 = new logos. Generator/exporters/social_kit.cjs in /mnt/project-files/brand-i...

### D131

- **Status**: reconstructed (see notes)
- **Source**: memory `longer-lessons-d123`, memory `number-trail-math-d247`, memory `project-history-notes`
- **Notes**:
  - D131 decided (owner): multiple-choice choices display in a stable shuffled order via `src/lib/choiceOrder.ts` (generated content lists the right answer first; answers are saved by choice id).
  - Rendering:** choices are shuffled when the page renders (D131), so near() putting the answer in the middle is fine.
  - 2026-10-10: every course day takes 10+ min with sight words (live; press #74, lantern-ui #58, D131 shuffle).

### D132: Packaging for the iOS, Android and Amazon apps
- **Question:** When the catalog is built out, the owner wants free apps with no ads and no tracking on the App Store, Google Play and the Amazon Appstore. How should the learn app (learn.lanternlearn.com, rocket-and-raven-press) be packaged?
- **Options:** Capacitor hybrid: native shell with offline packs, native audio and a parental gate, loading the Astro app in app mode (recommended) / thin Capacitor or TWA wrapper of the website (likely rejected by Apple 4.2) / native rewrite in Expo or React Native.
- **Choice:** Capacitor hybrid: native shell (Capacitor 8) with offline course packs, native narration audio, a native kid picker and parental gate, loading the Astro app in app mode (D137).
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Progress:** Plan only; the build starts when the catalog is built out.
- **Links:** /mnt/project-files/apps/app-store-plan.md.
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D133: Store developer accounts: organization or personal
- **Question:** Enroll the Apple, Google and Amazon developer accounts as Chris Brock LLC or as Chris personally?
- **Options:** Organization (Chris Brock LLC) with a free D-U-N-S number; seller shows as the LLC; skips Google's 12-tester, 14-day closed test (recommended) / personal; faster to start, seller shows Chris's own name, Google requires the closed test.
- **Choice:** Pending.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Open.
- **Links:** {plan} section 5.
- **Recovered from:** session transcript ...PdXESAMu, last seen 2026-10-10.

### D134: Amazon Appstore
- **Question:** Amazon's new Alexa Tablets (announced 2026-10-08) run Google Play; the Amazon Appstore still serves existing Fire tablets. Ship to the Amazon Appstore too?
- **Options:** Yes, same Android build as a signed APK; $0 account (recommended) / Google Play only.
- **Choice:** Pending.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Open.
- **Links:** {plan} section 5.3.
- **Recovered from:** session transcript ...PdXESAMu, last seen 2026-10-10.

### D135: Apple Kids Category and age band
- **Question:** List the iOS app in Apple's Kids Category, and for which age band? Kids Category rules stick to later updates even if deselected (guideline 1.3), and only Kids apps may say "for kids" in metadata (2.3.8).
- **Options:** Kids Category, ages 6-8, matching the K-G3 bulk of the catalog (recommended) / Kids Category, ages 9-11 / Education only, not Kids.
- **Choice:** Pending.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Open.
- **Links:** {plan} section 4.1.
- **Recovered from:** session transcript ...PdXESAMu, last seen 2026-10-10.

### D136: Sign-in inside the apps
- **Question:** Sign-in is an email magic link, which opens in the phone's browser and can't be used by App Review. How do people sign in inside the apps?
- **Options:** Add a 6-digit code to the existing sign-in email, typed into the app, plus a documented review account (recommended) / universal links and App Links / passwords.
- **Choice:** 6-digit email code plus a review account; universal links later.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Not started; part of the app build.
- **Links:** {plan} section 3.4.
- **Recovered from:** session transcript ...PdXESAMu, last seen 2026-10-10.

### D137: App mode on learn.lanternlearn.com
- **Question:** What changes when the learn app runs inside the store apps?
- **Options:** Not recorded beyond the choice.
- **Choice:** The shell tags its user agent `LanternLearnApp/<version>`. In app mode: no GA4, Meta Pixel or consent banner; no store, checkout, pricing or marketing links; every link out, mailto, legal page and settings screen sits behind a native parental gate; start at /dashboard. The websites keep GA4 as decided in D2.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Not started; part of the app build.
- **Links:** {plan} sections 3.2, 3.3. Related: D2, D106.
'''
open(p,'w').write(s+'\n')
EOF
git add decisions.md; git commit -qm "Log D132-D137: store apps plan (packaging, accounts, Amazon, Kids Category, app sign-in, app mode)

Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01T7JDTRqqL1gCeyPdXESAMu"; git push -q -u origin claude/project-thread-sng1ab 2>&1 | tail -2
- **Recovered from:** session transcript ...PdXESAMu, last seen 2026-10-10.

### D138: Bundle id for the Lantern Learn apps
- **Question:** Which bundle id / package name do the iOS, Android and Amazon apps use? It is permanent once submitted and never shown to users.
- **Options:** `io.chrisbrock.lanternlearn`, following the `io.chrisbrock.<title>` convention every Chris Brock LLC app already uses (recommended) / `com.lanternlearn.app`.
- **Choice:** `io.chrisbrock.lanternlearn`, with `.dev` and `.staging` suffixes for test builds; same id on all three stores.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** /mnt/project-files/apps/app-store-plan.md section 3.5; games-v1 `docs/store-accounts.md` (bundle identifiers).
'''
open(p,'w').write(s)
EOF
grep -n "D133" -A6 decisions.md | grep -n "Status\|Progress" ; git commit -qam "D133 done (accounts already exist), D138 bundle id default

Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01T7JDTRqqL1gCeyPdXESAMu"; git push -q origin claude/project-thread-sng1ab; git log --oneline -1
- **Recovered from:** session transcript ...PdXESAMu, last seen 2026-10-10.

> **Number conflict:** another thread also drafted D138 (last seen 2026-10-10). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D138: Market every course as 100% free, never a preview
> - **Question:** Some copy still sold the courses as a free preview, free weeks or samples, with pricing in the nav, even though every course is free in full (D106). How should the sites, app, emails, launch drafts and social kit describe the price?
> - **Options:** Say "100% free, start to finish" everywhere, drop preview, sample and pricing wording, and keep the `/pricing/` URL with a "100% free" label (recommended) / keep the "Pricing" label and only fix the preview lines.
> - **Choice:** Every surface says the full course is free: every week, every lesson, no preview, no card. The Rocket & Raven nav and footer say "100% free" (the URL stays `/pricing/`). Paid code paths stay dormant behind `FREE_ACCESS_MODE`.
> - **Date:** 2026-10-10. **Decided by:** owner ("market everything as 100% free, not just previews"), Claude (default: wording and the nav label). **Status:** Decided.
> - **Progress:** Draft PRs: rocketandraven-site #29, lanternlearn-site #17, foxandfernbooks-site #17, rocket-and-raven-press #77. Launch drafts (`/mnt/project-files/launch`) and the social kit (`brand-icons/playground/social`) were updated in place. TPT listings are unchanged because TPT rules bar store links.
> - **Links:** Related: D106, D109.
> EOF
> git add -A && git commit -qm "Log D138: market every course as 100% free
> 
> Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
> Claude-Session: https://claude.ai/code/session_01NJcDJauqBtVfiVBeGdVitD" && git push -q -u origin claude/project-thread-hhq0yc 2>&1 | tail -1

### D139: Free sign-in after week 4
- **Question:** Signed-out visitors can open weeks 1 to 4. From week 5 the app asks for a free parent account (no card). Should every week open with no account?
- **Options:** Keep the free sign-in after week 4: it saves progress and builds the parent list (recommended) / open every week to anyone, with progress saved only after signing in.
- **Choice:** Open all weeks. While `FREE_ACCESS_MODE` is on, every week of every course opens for anyone, signed in or not. A free parent account only saves progress.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Progress:** rocket-and-raven-press PR (checkWeekAccess opens every week in free mode; tests updated).
- **Links:** Related: D106, D138.
- **Recovered from:** session transcript ...BeGdVitD, last seen 2026-10-10.

### D140: Bundle id for the Lantern Learn apps
- **Question:** Which bundle id / package name do the iOS, Android and Amazon apps use? It is permanent once submitted and never shown to users. On 2026-10-10 the owner said everything published uses chrisbrockllc.com, not chrisbrock.io.
- **Options:** `com.chrisbrockllc.lanternlearn`, matching the chrisbrockllc.com rule (recommended) / `io.chrisbrock.lanternlearn`, matching the games-v1 titles' `io.chrisbrock.<title>` convention.
- **Choice:** `com.chrisbrockllc.lanternlearn`. `.dev` and `.staging` suffixes for test builds; same id on all three stores.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Links:** /mnt/project-files/apps/app-store-plan.md section 3.5; games-v1 `docs/store-accounts.md` (bundle identifiers).
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-10.

### D141: Which expansion course to build first
- **Question:** The expansion course study (2026-10-10) ranked eight ideas: Body Lab (human body), Inside the Machine (computer parts and troubleshooting), Home Helpers (life skills), Backyard Explorer (plants and animals by US region), Everyday Machines, Bike Shop, Grow It, and vehicle repair (deferred). Which is built first?
- **Options:** Body Lab (recommended) / Inside the Machine / Home Helpers / Backyard Explorer.
- **Choice:** Inside the Machine: computer parts, how hardware and software work together, and troubleshooting, under Code Crew (Rocket & Raven), as a G1-G2 tap-only course and a G3-G5 course. CSTA 1A-CS-02, 1A-CS-03, 1B-CS-02, 1B-CS-03. "Repair" stays at restart, check the cable, check the charge, swap the mouse; nothing with a case open or a power supply.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Progress:** Both courses built and illustrated (D155); live once rocket-and-raven-press #81 merges. Report: https://claude.ai/artifact/7fUtRuv2AZZq8cCWyTJbaj
- **Links:** rocket-and-raven-press #81. Related: D102, D106, D110, D155.

=== D56
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D142: "blood" allowed in a Body Lab course
- **Question:** The course generator's violence check bans the word "blood" in every course, which blocks teaching circulation in a human body course. How should Body Lab handle it?
- **Options:** Per-course exception for Body Lab, global ban kept elsewhere (recommended) / keep the ban and write around it / skip circulation.
- **Choice:** Per-course exception. Body Lab may use "blood" and heart words; the global rule stays for every other course.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Done.
- **Progress:** `WORD_EXCEPTIONS` in rocket-and-raven-press scripts/course-gen/rules.mjs allows "blood" for body-lab-k2 and body-lab-g3-5 only, with a unit test; the rest of the violence list still applies to them.
- **Links:** rocket-and-raven-press #80. Related: D141, D154.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-10.

### D143: Real cooking gets its own Kitchen course
- **Question:** Four generator rules collide with cooking (a grown-up does anything hot or sharp, nothing is tasted, the allergen list removes dairy, nuts, soy and sesame, shopping words are banned). Does Lantern Learn teach real cooking?
- **Options:** No heat, no knives: Kitchen Helper weeks inside Home Helpers (recommended) / separate G3+ Kitchen course with its own food rules / no cooking content.
- **Choice:** A separate Kitchen course for G3 and up under Fox & Fern, with its own food rule set: a grown-up handles heat and knives, tasting is allowed, every recipe carries an allergy-swap note. Needs a liability review before it ships. Home Helpers keeps the no-heat Kitchen Helper weeks for younger children.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Progress:** Not started. The generator needs a per-course food rule set (scripts/course-gen rules.mjs, code-crew-lib rules.mjs) before this course can build.
- **Links:** Related: D141.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-10.

### D144: Backyard Explorer picks a region from the kid profile
- **Question:** How does a regional plants-and-animals course know the family's region, and which imprint owns it?
- **Options:** Parent-chosen coarse region on the kid profile, the generator builds one variant per region, Rocket & Raven (recommended) / same under Fox & Fern with the Tomorrow Trail animals as guides / one national course where families look up local species.
- **Choice:** Parent-chosen region on the kid profile (optional, default Whole United States, never zip or city), eight regions grouped from EPA Level III ecoregions, one generated workbook variant per region, Rocket & Raven. Data from public-domain or CC0/CC-BY sources only (USDA PLANTS, GBIF filtered by license, EPA, USFWS, NPS); iNaturalist and eBird excluded by their terms.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Progress:** Built under D178 with one refinement: one workbook per course and a render-time field guide instead of a variant per region.
- **Links:** Related: D141, D178.
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D145: Roadmap: K-12 through adult, steered by web signals
- **Question:** The owner's long-term objective is to expand through high school and into adult training (coding and more), with young children as the early focus. A web scan on 2026-10-10 found the signals to steer by. How are they cemented into the plan?
- **Options:** Write `roadmap.md` in this repo with staged scope (K-5 now, grades 6-8 next, high school electives later, adult applied AI) and the signals behind each stage, re-scanned quarterly (recommended) / keep the signals only in the study artifact.
- **Choice:** `roadmap.md` added. Stages: K-5 breadth plus a new AI Explorers course; grades 6-8 bridge; high school CS and AI electives; adult applied AI in the same daily format, not a bootcamp. Reach: ESA vendor registration (D146) and microschool outreach. Fox & Fern leans phonics and decodable text.
- **Date:** 2026-10-10. **Decided by:** owner ("Let's cement these into our plans"). **Status:** Decided.
- **Progress:** roadmap.md written. AI Explorers is queued after D141.
- **Links:** roadmap.md; https://claude.ai/artifact/7fUtRuv2AZZq8cCWyTJbaj. Related: D106, D138, D141.

=== D141
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D146: ESA vendor registration: research and plan
- **Question:** Register as an education savings account (ESA) vendor in two or three states for paid add-ons (printed packs, live help, a family pass) while every course stays free?
- **Options:** Yes, Arizona (ClassWallet) and Texas (Odyssey) first (recommended) / yes, later / no.
- **Choice:** Yes, researching. The owner first parked it ("not now"), then reversed the same day and asked for a thread to research and plan taking Lantern Learn to the ESA states. Which states come first is part of that plan.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Progress:** Plan delivered 2026-10-10 (ESA plan artifact): lead with per-student printable course packs; wave 1 Wyoming, Alabama, Arizona, New Hampshire; Texas in wave 2; tutoring and family passes out. Open follow-ups D148-D151, defaults D152. Nothing filed. Added to roadmap.md.
- **Links:** roadmap.md; plan: https://claude.ai/artifact/GrTF4QcoTv4YsHoX7yCeny. Related: D106, D138, D145, D148-D152.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-10.

### D147: Round the numbers in marketing copy
- **Question:** Should public copy give exact catalog counts (for example "16 courses")?
- **Options:** None offered. The owner set this as a standing rule on 2026-10-10: round, for example "15+ courses" or "nearly 20 courses", so material doesn't need updating as the catalog grows.
- **Choice:** Round any count that grows with the catalog: courses, series, lessons across the catalog. Use "15+" or "nearly 20", never the exact number. Claude (default): a fixed fact about one course stays exact, because rounding it would mislead. That covers things like "12 weeks" per course, "60 days" on the Code Crew K diploma, and Builder's Lab's 12 challenges. Counts the code computes from data (for example "{n} weeks") also stay exact. Internal docs, such as the launch README inventory, keep exact counts.
- **Date:** 2026-10-10. **Decided by:** owner (rule); Claude (default) for the scope. **Status:** Done.
- **Progress:** "16 courses" changed to "15+ courses" on the lanternlearn.com hero badge, in the social kit images, and in the Reddit, Facebook and directory launch drafts. On rocketandraven.com, "Four series" and the stale "Two series so far" are now worded without a count. Rule added to standards/content-standards.md section 8 and to the launch README.
- **Links:** Related: D138.
2026-10-10 17:55:52 +0000 Merge remote-tracking branch 'origin/main' into claude/project-thread-hhq0yc
origin/main
- **Recovered from:** session transcript ...93Y3dzVM, last seen 2026-10-10.

### D148

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `direction-signals-2026-10`, memory `esa-plan-d146`
- **Notes**:
  - 2026-10-10: Chris said "cement these into our plans". Done as lantern-ui roadmap.md plus D145 (decided) and D146 decided: ESA vendor registration approved for research (Chris reversed "not now"; plan in the "ESA states expansion plan" thread) in lantern-ui (PR #62 merged 2026-10-10, main now has roadmap.md and D141-D146). Next decision number: D154 (D148-D153 are the ESA plan, see [[esa-plan-d1...
  - Chris reversed "not now" on ESAs (2026-10-10). Plan artifact: https://claude.ai/artifact/GrTF4QcoTv4YsHoX7yCeny. Logged in lantern-ui #65 (merged): D146 progress, roadmap.md "Reach and revenue", D148-D152.
  - Owner answered 2026-10-10 (all recommended): D148 PDF packs, D149 wave 1 WY/AL/AZ/NH, D150 Texas in wave 2, D151 reopen store, packs only (lantern-ui #66). D152 = Claude defaults. D153 $15 per pack per student (lantern-ui #67 merged). Store built in press #79: 16 pack products, store hidden until STRIPE_PRICE_COURSE_PACK is a real price_ ID (isStoreOpen), admin 'Grant a printable pack' form on ...
  - [esa-plan-d146](esa-plan-d146.md): ESA states plan, D148-D152, wave 1 WY/AL/AZ/NH

### D149

- **Status**: reconstructed (see notes)
- **Source**: memory `esa-plan-d146`
- **Notes**:
  - Owner answered 2026-10-10 (all recommended): D148 PDF packs, D149 wave 1 WY/AL/AZ/NH, D150 Texas in wave 2, D151 reopen store, packs only (lantern-ui #66). D152 = Claude defaults. D153 $15 per pack per student (lantern-ui #67 merged). Store built in press #79: 16 pack products, store hidden until STRIPE_PRICE_COURSE_PACK is a real price_ ID (isStoreOpen), admin 'Grant a printable pack' form on ...

### D150

- **Status**: reconstructed (see notes)
- **Source**: memory `esa-plan-d146`
- **Notes**:
  - Owner answered 2026-10-10 (all recommended): D148 PDF packs, D149 wave 1 WY/AL/AZ/NH, D150 Texas in wave 2, D151 reopen store, packs only (lantern-ui #66). D152 = Claude defaults. D153 $15 per pack per student (lantern-ui #67 merged). Store built in press #79: 16 pack products, store hidden until STRIPE_PRICE_COURSE_PACK is a real price_ ID (isStoreOpen), admin 'Grant a printable pack' form on ...

### D151: Reopen the printable store with public prices
- **Question:** ESA programs pay only a vendor's normal public price. Reopen the hidden printable store (rocket-and-raven-press /store) with public prices for course packs?
- **Options:** Yes, packs only (recommended): course pages stay free with no price / marketplaces only: no public price, so listings may fail price review.
- **Choice:** Yes, packs only. Course pages stay free with no price on them.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Progress:** Pack prices are the next owner question; the store stays hidden until they are set.
- **Links:** https://claude.ai/artifact/GrTF4QcoTv4YsHoX7yCeny. Related: D106, D138, D146.
- **Recovered from:** session transcript ...WHXWPack, last seen 2026-10-10.

### D152: ESA pricing and vendor defaults
- **Question:** Defaults for any ESA listing.
- **Options:** None offered (Claude default).
- **Choice:** Price per student per course, never per family (Missouri and Utah reject family and lifetime plans). Same price inside and outside ESAs (Texas SB 2 §29.365, West Virginia). No rebates or refunds to families; refunds go back to the account. Apply as Chris Brock LLC until the DBA is filed. Checkout and email go to parents only. Tutoring stays out until there is staff.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** https://claude.ai/artifact/GrTF4QcoTv4YsHoX7yCeny. Related: D106, D138, D146.
- **Recovered from:** session transcript ...WHXWPack, last seen 2026-10-10.

### D153: Course PDF pack price
- **Question:** What public price per student should each course PDF pack have? ESAs pay only this price (D152).
- **Options:** $15 per pack (recommended): under the dormant $19 single-course price, fits a $2,000 homeschool ESA across several courses / $9: impulse price, less per ESA order / $25: more per sale, may draw Odyssey price review. No competitor prices were checked.
- **Choice:** $15 per pack, per student. Same price everywhere (D152).
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Progress:** Pack products, store gate and admin pack grant built in rocket-and-raven-press; the store opens once the owner creates the $15 Stripe price. 16 full-course PDFs built (scripts/print-packs) and uploaded to R2. Parked 2026-10-10 by the owner (prioritize expansion and course content): press #79 stays unmerged and the store stays hidden; no Stripe price yet.
- **Links:** https://claude.ai/artifact/GrTF4QcoTv4YsHoX7yCeny. rocket-and-raven-press #79. Related: D148, D151, D152.
- **Recovered from:** session transcript ...WHXWPack, last seen 2026-10-10.

### D154: Body Lab course shape
- **Question:** How Body Lab is built: course split, reading level, sight words and catalog grade.
- **Options:** None offered (Claude default).
- **Choice:** Two Rocket & Raven courses in a new Body Lab series: Body Lab K to 2 (`body-lab-k2`, Grade 1 reading level, tap-only, daily Word Spot on the Grade 1 Dolch + Fry list) and Body Lab Grades 3 to 5 (`body-lab-g3-5`, Grade 3 reading level, typed answers allowed). 12 weeks each, 15-minute days (10+ minutes enforced), Saturday "Body Lab Day". Course meta gains an optional `grades` list so the catalog grade filter finds each course under every grade it covers and the card shows "Grades K to 2". Covers and heroes made in Higgsfield from the existing Rocket, Raven and Nova art. No injuries, illness, private anatomy, dairy foods or questions about a child's own body.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live (all PRs below merged 2026-10-10). Built when the owner asked on 2026-10-10 to prioritize expansion content and to keep building. It does not change D141: Inside the Machine is still the owner's pick and is tracked there.
- **Links:** rocket-and-raven-press #80, rocketandraven-site #31, lanternlearn-site #19, lantern-ui #69. Related: D141, D142.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

> **Number conflict:** another thread also drafted D154 (last seen 2026-10-10). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D154: Where new site content lives
> - **Question:** Chris asked for course pages, a parent how-it-works/FAQ page and evergreen guide posts across the sites. Where does each piece go?
> - **Options:** None offered (Claude default).
> - **Choice:** lanternlearn.com gets `/courses` plus one page per course (generated from the platform by `scripts/sync-courses.py`, so copy never drifts) and `/how-it-works` (parent guide and FAQ); its nav "Courses" now opens `/courses` instead of the course app. rocketandraven.com already had pages for every Rocket & Raven course, so it is unchanged. Each guide post lives on one site only (no duplicates): sight words on foxandfernbooks.com, free homeschool STEM on lanternlearn.com. Every post cites its sources.
> - **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
> - **Links:** lanternlearn-site #21, foxandfernbooks-site #18, rocket-and-raven-press #83 (parent help said "first weeks free to try"; now "every course is free", per D138).
> EOF
> git add decisions.md; git commit -qm "Log D154: where new site content lives
> 
> Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
> Claude-Session: https://claude.ai/code/session_01Nn8Xsn7Dxas6EMWHXWPack" && git push -q -u origin claude/project-thread-z9jqop 2>&1|tail -1

### D155: Inside the Machine course shape and art
- **Question:** How Inside the Machine (D141) is built: course split, reading level, sight words, catalog grades and artwork.
- **Options:** None offered (Claude default).
- **Choice:** Two Code Crew courses: Inside the Machine: Grades 1 to 2 (`inside-the-machine-g1-g2`, Grade 1 reading cap, tap-only, daily Word Spot on the Grade 1 list, Crew Pilot rank) and Inside the Machine: Grades 3 to 5 (`inside-the-machine-g3-g5`, Grade 3 reading cap, typed answers allowed, Crew Engineer rank). 12 weeks each, 15-minute days (10+ minutes enforced), Saturday "Crew Quest". Catalog uses the shared `grades` list (D154) so each course shows under every grade it covers. Setting: the Fix-It Bay at Beacon Station; Rocket brings the problem, Raven asks "What do you notice?", Nova hints. Safety line: grown-ups do plugs, chargers, batteries and cases; kids may tell a grown-up, check a cable, wait, restart with a grown-up, swap a mouse, change volume, or wipe with a dry cloth. No brand names, prices or personal information. Art: covers, heroes and one lesson illustration per week (24) generated in Higgsfield from the approved Rocket, Raven and Nova art; characters stay illustrated, never shape-built. Animation not used: the lesson engine shows still images only.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Built; live once rocket-and-raven-press #81 merges.
- **Links:** rocket-and-raven-press #81. Related: D141, D154.
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D156: AI Explorers course shape
- **Question:** How AI Explorers (K-5 AI literacy, roadmap stage Now) is built: course split, imprint, series, reading level, standards and art.
- **Options:** None offered (Claude default).
- **Choice:** Two Rocket & Raven courses in a new AI Explorers series, kept off the Code Crew rank ladder: AI Explorers K-2 (`ai-explorers-k2`, K reading level, tap-only, daily Word Spot on the K Dolch + Fry list) and AI Explorers Grades 3-5 (`ai-explorers-g3-5`, Grade 3 reading level, typed answers allowed, running thread: the crew trains and tests a paper sorting model for mission photos). 12 weeks each, 15-minute days (every day 11+ minutes by the audit), Saturday "Explorer Quest". Nova guides. Each week maps to a CSTA 2017 code, and the arc follows the AI4K12 Five Big Ideas. Covers and heroes were made in Higgsfield from the existing crew art. Marketing copy says 100% free.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Built; live once the PRs below merge. After Body Lab (D154) lands, adopt its optional `grades` field so the catalog grade filter lists each course under every grade it covers.
- **Links:** rocket-and-raven-press #82, rocketandraven-site #33, lanternlearn-site (home tile). Research: https://claude.ai/artifact/7fUtRuv2AZZq8cCWyTJbaj. Related: D145, D138, D147.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D157: AI Explorers safety and fact rules
- **Question:** Do children use a real AI tool in AI Explorers, and how are AI facts checked?
- **Options:** None offered (Claude default).
- **Choice:** Fully unplugged. No lesson connects a child to a chatbot, image generator or any live AI. Nova is a story character, and the lessons say AI is a tool people build that can be wrong. Each course's `SOURCES.md` holds a fact bank (AI4K12, NIST AI 100-1 and 600-1, SUNY Geneseo, Gordon College, CSTA). A claim about AI that is not in the fact bank stays out of the lessons. A privacy fact that rested on the FTC COPPA page was dropped because that page could not be fetched.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** rocket-and-raven-press #82 (`scripts/course-gen/courses/ai-explorers-*/SOURCES.md`). Related: D156.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D158: Where new site content lives
- **Question:** Chris asked for course pages, a parent how-it-works/FAQ page and evergreen guide posts across the sites. Where does each piece go?
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D159: Home Helpers course shape and art
- **Question:** How Home Helpers (life skills, roadmap stage Now) is built: course split, imprint, reading level, sight words, safety rules, standards and artwork.
- **Options:** None offered (Claude default).
- **Choice:** Two Fox & Fern courses in a new Home Helpers series: Home Helpers: Kindergarten to Grade 2 (`home-helpers-k2`, Grade 1 reading cap, tap-only, daily Word Spot on the Grade 1 list) and Home Helpers: Grades 3 to 5 (`home-helpers-g3-5`, Grade 3 reading cap, typed answers allowed). 12 weeks each, 15-minute days (10+ minutes enforced), Saturday "Family Helper Day". Catalog uses the shared `grades` list (D154). Setting: Fern Hollow, with Ferris, Hazel, Bennie, Lucy, Lizzy and Oliver hosting weeks and Chris the Coyote, Rosie and Freddy in their usual roles. Weeks: making the bed, socks and towels, setting the table, kitchen helper (no heat, no knives, no tasting, per D143), plants and pets, clock time, packing a bag, the ten-minute tidy, kind words, ready and safe, and a helper celebration; the older course adds laundry start to finish, mending, lists and errands. Safety line: nothing hot, sharp or electrical; a grown-up runs every machine and handles sprays, needles and scissors; no allergen words, money words or personal information typed on screen; scrapes are "stop, wash, cover, tell". Standards: CCSS only (speaking and listening, informational reading, writing, measurement and data). Art: covers, heroes and one lesson illustration per week (24) generated in Higgsfield from the Fox & Fern character references; renders with stray words were redone so no image carries text.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Built; live once rocket-and-raven-press #81 merges (it carries Inside the Machine and Home Helpers together).
- **Links:** rocket-and-raven-press #81, lanternlearn-site #20 (home tile). Related: D141, D143, D154, D155.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-10.

### D160: Grow It course shape
roadmap.md:14:| Now | K-5 | Finish breadth: Inside the Machine (D141, built: press #81), Body Lab (D142), Home Helpers (D159, built: press #81), Backyard Explorer (D144), Kitchen course (D143). **AI Explorers** (K-5 AI literacy, Nova as guide) built (D156, D157). | Free secular daily K-5 is an open lane. AI literacy supply lags demand: 34% of educators cite limited curriculum and only 8% say pre-K to grade 3 gets any (IBM and Morning Consult, 2026). |
roadmap.md:47:  AI Explorers joins it. Science Launch, Body Lab, Backyard Explorer and
decisions.md:1007:- **Question:** The expansion course study (2026-10-10) ranked eight ideas: Body Lab (human body), Inside the Machine (computer parts and troubleshooting), Home Helpers (life skills), Backyard Explorer (plants and animals by US region), Everyday Machines, Bike Shop, Grow It, and vehicle repair (deferred). Which is built first?
decisions.md:1008:- **Options:** Body Lab (recommended) / Inside the Machine / Home Helpers / Backyard Explorer.
decisions.md:1030:### D144: Backyard Explorer picks a region from the kid profile
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-10.

### D161: Bike Shop course shape
- **Question:** How Bike Shop (the G3+ reframe of the deferred vehicle-repair idea in the expansion study, D141) is built: grades, reading level, safety rules and standards.
- **Options:** None offered (Claude default).
- **Choice:** One Rocket & Raven course in a new Bike Shop series: Bike Shop Grades 3 to 5 (`bike-shop-g3-5`, Grade 3 reading level, typed answers allowed), 12 weeks, 15-minute days (10+ minutes enforced), Saturday "Bike Shop Day". Weeks: parts and jobs, forces, friction, tires and air, gears and chain, patterns of motion, brakes, fit and helmets, being seen, a flat tire, the pre-ride quick check, and a design capstone. NGSS 3-PS2-1, 3-PS2-2, 4-PS4-2 and 3-5-ETS1-1 to 3. Safety: bike work only with the bike standing still; a grown-up holds and turns the bike and handles every tool, pump gauge and chain oil; hands away from chain, gears and spokes when anything turns; helmet for every ride and riding only where a grown-up says; no traffic-rule teaching beyond sourced pages. Every activity has a no-bike path. Kids' own measurements go in ungraded blocks. Cover and hero made in Higgsfield from the existing Rocket, Raven and Nova art.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Being built (coordinator assignment after Grow It; owner asked to keep building expansion content).
- **Links:** Related: D141, D160.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

> **Number conflict:** another thread also drafted D161 (last seen 2026-10-11). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D161: Kitchen liability review
> - **Question:** Who does the Kitchen course liability review before it goes live?
> - **Options:** Chris reviews, with a parent safety notice and reviewer checklist (recommended) / an attorney reviews a packet first / keep it hidden until decided.
> - **Choice:** Not yet answered.
> - **Date:** 2026-10-10. **Decided by:** owner (pending). **Status:** Open.
> - **Progress:** Course is built but held (`draft: true`, `publish: false`): its workbook is not loaded, so no lesson is reachable until this is answered. Items for the review: oven 350 and 425 degrees F, bake and simmer times, the toothpick test, and every allergy swap; these are recipe instructions, not sourced facts.
> - **Links:** rocket-and-raven-press #86. Related: D143.

### D162: Naming allergens in the Kitchen allergy week
- **Question:** Can the Kitchen allergy week name peanuts and tree nuts (and the other major allergens)?
- **Options:** Name all nine, no recipe uses them (recommended) / grown-up note only / never name them.
- **Choice:** Pending; built on the recommended option. An `allergyLabels` marker lets a marked day name the nine allergens in lessons; they stay banned in recipe cards, method steps, vocab and titles.
- **Date:** 2026-10-10. **Decided by:** owner (pending). **Status:** Open.
- **Links:** rocket-and-raven-press #86. Related: D143.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-11.

### D163: Kitchen healthy-eating guide
- **Question:** Which healthy-eating guide does the Kitchen course teach?
- **Options:** Colorful produce only (recommended) / MyPlate (page could not be verified) / the 2025-2030 New Pyramid.
- **Choice:** Colorful produce only: the course teaches only "eat many colorful fruits and vegetables" and "water is a great drink".
- **Date:** 2026-10-11. **Decided by:** Chris, via project-chat decision card (relayed by coordinator). **Status:** Done.
- **Progress:** Built this way; live with Kitchen (press #106).
- **Links:** rocket-and-raven-press #86. Related: D143.
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D164: Kitchen course name
- **Question:** What should the Fox & Fern cooking course be called?
- **Options:** Fox & Fern Kitchen (recommended) / Kitchen Crew / Little Chefs Lab.
- **Choice:** Fox & Fern Kitchen. Built as "Fox & Fern Kitchen Grades 3 to 5" (`kitchen-g3-5`).
- **Date:** 2026-10-11. **Decided by:** Chris, via project-chat decision card (relayed by coordinator). **Status:** Done.
- **Progress:** Live with Kitchen (press #106).
- **Links:** rocket-and-raven-press #86. Related: D143.
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D165

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `backyard-explorer-d178`, memory `bike-shop-d165`, memory `body-lab-d154`, memory `kitchen-d166`
- **Notes**:
  - Decision numbers: D165 is Bike Shop (another thread), D173 AI Explorers 6-8; Backyard Explorer is D178.
  - 2026-10-10: Bike Shop (how a bicycle works and how to keep one safe, Rocket & Raven, new `bike-shop` series) was built in rocket-and-raven-press scripts/course-gen as one course, `bike-shop-g3-5` (G3 band, 12 weeks). It is the G3+ reframe of the deferred vehicle-repair idea from the expansion study (D141). The decision is D165 (Claude default), logged on lantern-ui main via #73 as D161, renumbe...
  - PRs: press #85, rocketandraven-site #36, lanternlearn-site #29, all merged; live 2026-10-10. D165 is marked Done in lantern-ui #74.
  - Next free decision number: check branches (D161-D164 Kitchen, D165 Bike Shop).
  - Bike Shop was renumbered to D165 (lantern-ui #74).
  - [grow-it-d160](grow-it-d160.md): Grow It live (D160); stringify build-only fix; Bike Shop is D165

### D166: Kitchen course shape
- **Question:** How the Fox & Fern Kitchen course (D143) is built.
- **Options:** None offered (Claude default).
- **Choice:** One Fox & Fern course, Grades 3 to 5 only (`kitchen-g3-5`, Grade 3 reading cap, typed answers), 12 weeks, 15-minute days (10+ enforced), Saturday "Family Cook Day". Generator `foodRules: 'kitchen'`: every recipe card has an "Allergy swap:" line, no recipe uses a major allergen, any stove, oven, knife or hot pan comes with a "grown-up handles" callout, tasting allowed. Facts only from CDC, FDA and NIST pages in SOURCES.md; CCSS math and reading codes checked on thecorestandards.org. Cast: Ferris, Bennie, Lizzy, Riley, Oliver, Hazel, Rosie, Freddy, Lucy. Cover and hero from the Ferris and Bennie art, with no milk or allergen foods shown.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Live 2026-10-11 (press #106, D161 Publish now).
- **Links:** rocket-and-raven-press #86. Related: D143.

=== D53
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D167: Course workbooks served as private static assets
- **Question:** The Pages Functions bundle hit the ~25 MiB limit (26.5 MB) with every workbook bundled into the Worker. How to fix it?
- **Options:** None offered (Claude default; coordinator assigned the fix).
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-11.

### D168: Applied AI course length
- **Question:** How long should the adult "Applied AI for parents, teachers and small business" course be?
- **Options:** 8 weeks, about 15 minutes a day, ending with a one-page AI plan (recommended) / 6 weeks / 12 weeks to match AI Explorers.
- **Choice:** Pending; building on 8 weeks.
- **Date:** 2026-10-10. **Decided by:** owner (pending). **Status:** Open.
- **Links:** plan and fact bank in progress (Applied AI thread). Related: D145, D156, D157.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D169: Applied AI track delivery
- **Question:** How are the parent, teacher and small-business tracks delivered?
- **Options:** One course with a track section each Thursday (recommended) / three separate courses / parent track first, as D145's roadmap said.
- **Choice:** Pending; building one course with track days.
- **Date:** 2026-10-10. **Decided by:** owner (pending). **Status:** Open.
- **Links:** plan and fact bank in progress (Applied AI thread). Related: D145, D156, D157.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D170: Learners' own AI tools in "Try it" tasks
- **Question:** Can adult learners use their own AI tool in the Saturday "Try it" tasks?
- **Options:** Optional, after the never-paste checklist, and every task also works on paper (recommended) / offline only.
- **Choice:** Pending. Either way the course itself never embeds or calls an AI service (D157 style).
- **Date:** 2026-10-10. **Decided by:** owner (pending). **Status:** Open.
- **Links:** plan and fact bank in progress (Applied AI thread). Related: D145, D156, D157.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D171: Applied AI brand
- **Question:** Which brand does the adult Applied AI course carry?
- **Options:** Lantern Learn with no kid cast (recommended) / Rocket & Raven with Nova.
- **Choice:** Pending; building as Lantern Learn.
- **Date:** 2026-10-10. **Decided by:** owner (pending). **Status:** Open.
- **Links:** plan and fact bank in progress (Applied AI thread). Related: D145, D156, D157.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D172: Applied AI certificate
- **Question:** Does the adult Applied AI course give a completion certificate?
- **Options:** None offered (Claude default).
- **Choice:** Yes, the platform's existing completion certificate, like the kids' courses.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D173: AI Explorers Grades 6 to 8 course shape
- **Question:** How the first course in the roadmap's grades 6-8 lane (D145) is built: AI Explorers for middle school.
- **Options:** None offered (Claude default).
- **Choice:** One Rocket & Raven course in the AI Explorers series: AI Explorers Grades 6 to 8 (`ai-explorers-g6-8`, G6+ reading level, 22-word sentences), 12 weeks, about 20-minute days (10+ enforced), Wednesday Explorer Lab and Saturday Explorer Quest like Grades 3-5. Same D157 rules: unplugged, no live AI tool, every fact about real AI from a fact bank in SOURCES.md (AI4K12, NIST AI 100-1, NIST AI 600-1, CSTA). Running thread: Sky Sorter, a paper classifier for telescope snapshots (encode, features, decision tree as flowchart and pseudocode, train/test/refine, bias), then generative AI as next-word prediction, confabulation, automation bias, synthetic media, privacy trade-offs and an AI review board using NIST's trustworthy-AI characteristics. CSTA 2-CS-02, 2-DA-07 to 09, 2-AP-10, 2-AP-15, 2-IC-20, 2-IC-21, 2-IC-23, 2-NI-05. Meta `grade_band` is `all-ages` with "Grades 6 to 8" in the title (like Code Crew G6+), since the grade filter stops at G5. Cover and hero from the existing cast in Higgsfield, at their canonical bible ages (about 10 to 12).
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-10 on learn.lanternlearn.com, rocketandraven.com/series/ai-explorers/ and lanternlearn.com.
- **Links:** rocket-and-raven-press #87, lanternlearn-site #30, rocketandraven-site #37. Related: D145, D156, D157.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D174: Cast ages in the high-school course
- **Question:** The bible fixes Rocket and Raven at about 10 to 12, but Intro to Computer Science Grades 9 to 10 is for ages 14 to 16. How should the cast appear?
- **Options:** Keep bible ages; the cast is the crew whose app the learner builds and reviews (recommended) / Age the cast up for grades 9 and up, with a bible amendment and new reference art / A new older cast for the h
- **Choice:** A new older cast for the high-school lane (owner chose "New characters" on the decision card, 2026-10-10). The new characters' names, looks and roles are D225.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Progress:** Bible section and reference art added; Intro to Computer Science and Data and Society are being recast.
- **Links:** rocket-and-raven-press #89. Related: D145, D175, D221, D225.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

> **Number conflict:** another thread also drafted D174 (last seen 2026-10-10). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D174: Backyard Explorer course shape, region field and field guide
> - **Question:** How Backyard Explorer (D144, roadmap stage Now) is built: course split, reading level, how the region reaches the lesson, where the species lists come from, standards and artwork.
> - **Options:** None offered (Claude default). One point refines D144: D144 planned one generated workbook variant per region; this builds one workbook per course with a `field_guide` block that fills in at render time from the resolved region, so the lessons stay identical everywhere and only the species table changes.
> - **Choice:** Two Rocket & Raven science courses in a new Backyard Explorer series: Backyard Explorer: Kindergarten to Grade 2 (`backyard-explorer-k2`, Grade 1 reading cap, tap-only, daily Word Spot on the Grade 1 list, Saturday "Explorer Day") and Backyard Explorer: Grades 3 to 5 (`backyard-explorer-g3-5`, Grade 3 reading cap, typed answers allowed). 12 weeks each, 15-minute days (10+ minutes enforced). Weeks: explorer eyes and the sit spot, birds, insects, plants, mammals, reptiles and amphibians, animal homes, weather, young and grown-up, seasons, counting and comparing, explorer badge (K-2); the field notebook, habitat maps, birds, insects and pollinators, plants, signs and safety, food webs, living in groups, life cycles, seasons and migration, when habitats change, citizen scientist (3-5). Region: an optional `region` field on the kid profile (nine coarse regions: Whole United States, Northeast and Great Lakes, Southeast, Great Plains and Texas, Mountain West, Desert Southwest, Pacific Coast, Alaska, Hawaii; default Whole United States; never a town or ZIP), set when a kid is created or from the kid page; a lesson page resolves `?region=` first, then the active kid's region, then Whole United States, and the field-guide block carries a region picker. Species lists: the top species per region and group (birds, mammals, insects, reptiles, amphibians, plants) by GBIF human-observation record counts in the region's states, carrying only names and the months with the most records; no habits, sizes or other facts. Lessons never grade a question on the list (regions differ), only open tasks use it. Safety block on every outdoor day: look, do not touch; a grown-up comes along; no eating anything found. Standards: NGSS K-LS1-1, K-ESS2-1, K-ESS3-1, K-ESS3-3, 1-LS1-1, 1-LS3-1, 1-ESS1-2, 2-LS4-1, 3-LS1-1, 3-LS2-1, 3-LS4-3, 3-LS4-4, 4-LS1-1, 4-LS1-2, 5-LS1-1, 5-LS2-1, 5-ESS3-1 (one CCSS code, 3.MD.B.3, on the graphing week). "Milk" is an allergen-rule word, so mammals "nurse" their young. Art: covers, heroes and one lesson illustration per week (24) generated in Higgsfield from the Rocket, Raven and Nova references; three renders (flat colour band, wrong outfits, quadcopter Nova) were redone.
> - **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
> - **Progress:** Built; live once rocket-and-raven-press #TBD merges.
> - **Links:** rocket-and-raven-press #TBD, lanternlearn-site and rocketandraven-site home tiles. Related: D141, D144, D154, D159.
> """
> s=s.rstrip('\n')+'\n'+entry
> s=s.replace("- **Progress:** Not started. Needs a `region` field on KidProfile (rocket-and-raven-press src/lib/kids.ts) and catalog logic to pick the variant.\n- **Links:** Related: D141.","- **Progress:** Built under D174 with one refinement: one workbook per course and a render-time field guide instead of a variant per region.\n- **Links:** Related: D141, D174.")
> open(p,'w').write(s)
> r=open('roadmap.md').read()
> r=r.replace("Backyard Explorer (D144)","Backyard Explorer (D144, D174, built)")
> open('roadmap.md','w').write(r)
> EOF
> git diff --stat

### D175: Intro to Computer Science Grades 9 to 10 course shape
- **Question:** How the first course in the roadmap's high-school lane (D145) is built.
- **Options:** None offered (Claude default).
- **Choice:** One Rocket & Raven course in the Code Crew series: Intro to Computer Science Grades 9 to 10 (`intro-cs-g9-10`, G6+ reading level, the top band), 1
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-10 on learn.lanternlearn.com/courses/intro-cs-g9-10, lanternlearn.com/courses/intro-cs-g9-10/ and the rocketandraven.com home page.
- **Links:** rocket-and-raven-press #89, lanternlearn-site #33, rocketandraven-site #38. Related: D145, D174, D176, D177.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D176: Which CSTA standards the high-school course uses
- **Question:** CSTA published new 2026 PK-12 standards with new codes. Which set does Intro to Computer Science map to?
- **Options:** None offered (Claude default). Alternatives: wait for and map to the 2026 standards; list both.
- **Choice:** The 2017 Level 3A codes, which the build, every other course and the AP crosswalks use, and which were verified against the source. The 2026 codes
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #89. Related: D175.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D177: How the high-school course describes its alignment
- **Question:** How course pages describe the link to CSTA and AP Computer Science Principles.
- **Options:** None offered (Claude default). Alternative: say "aligned to", which CSTA reserves for courses through its paid review (currently paused); only an audited school course may be labeled AP.
- **Choice:** "Covers the five big ideas of AP Computer Science Principles and practices CSTA Level 3A standards", plus "not an AP course and not affiliated with College Board". Never "aligned to" or "AP course".
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #89. Related: D175.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D178: Backyard Explorer course shape, region field and field guide
- **Question:** How Backyard Explorer (D144, roadmap stage Now) is built: course split, reading level, how the region reaches the lesson, where the species lists come from, standards and artwork.
- **Options:** None offered (Claude default). One point refines D144: D144 planned one generated workbook variant per region; this builds one workbook per course with a `field_guide` block that fills in at render time from the resolved region, so the lessons stay identical everywhere and only the species table changes.
- **Choice:** Two Rocket & Raven science courses in a new Backyard Explorer series: Backyard Explorer: Kindergarten to Grade 2 (`backyard-explorer-k2`, Grade 1 reading cap, tap-only, daily Word Spot on the Grade 1 list, Saturday "Explorer Day") and Backyard Explorer: Grades 3 to 5 (`backyard-explorer-g3-5`, Grade 3 reading cap, typed answers allowed). 12 weeks each, 15-minute days (10+ minutes enforced). Weeks: explorer eyes and the sit spot, birds, insects, plants, mammals, reptiles and amphibians, animal homes, weather, young and grown-up, seasons, counting and comparing, explorer badge (K-2); the field notebook, habitat maps, birds, insects and pollinators, plants, signs and safety, food webs, living in groups, life cycles, seasons and migration, when habitats change, citizen scientist (3-5). Region: an optional `region` field on the kid profile (nine coarse regions: Whole United States, Northeast and Great Lakes, Southeast, Great Plains and Texas, Mountain West, Desert Southwest, Pacific Coast, Alaska, Hawaii; default Whole United States; never a town or ZIP), set when a kid is created or from the kid page; a lesson page resolves `?region=` first, then the active kid's region, then Whole United States, and the field-guide block carries a region picker. Species lists: the top species per region and group (birds, mammals, insects, reptiles, amphibians, plants) by GBIF human-observation record counts in the region's states, carrying only names and the months with the most records; no habits, sizes or other facts. Lessons never grade a question on the list (regions differ), only open tasks use it. Safety block on every outdoor day: look, do not touch; a grown-up comes along; no eating anything found. Standards: NGSS K-LS1-1, K-ESS2-1, K-ESS3-1, K-ESS3-3, 1-LS1-1, 1-LS3-1, 1-ESS1-2, 2-LS4-1, 3-LS1-1, 3-LS2-1, 3-LS4-3, 3-LS4-4, 4-LS1-1, 4-LS1-2, 5-LS1-1, 5-LS2-1, 5-ESS3-1 (one CCSS code, 3.MD.B.3, on the graphing week). "Milk" is an allergen-rule word, so mammals "nurse" their young. Art: covers, heroes and one lesson illustration per week (24) generated in Higgsfield from the Rocket, Raven and Nova references; three renders (flat colour band, wrong outfits, quadcopter Nova) were redone.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live on the platform (rocket-and-raven-press #90 merged 2026-10-10). Site listings: lanternlearn-site #34, rocketandraven-site #39.
- **Links:** rocket-and-raven-press #90, lanternlearn-site #34, rocketandraven-site #39. Related: D141, D144, D154, D159.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D179 (Everyday Machines): Everyday Machines course shape
- **Note:** D179 was also used by the Intro to Computer Science thread; this entry is the Everyday Machines one.
- **Question:** The expansion study (D141) listed Everyday Machines (how a zipper, a lock, a faucet, a toilet, a light switch, a fridge, a thermostat, a car and an elevator work) as idea 5. What shape does it take, and how does it avoid overlapping Builder's Lab and Bike Shop?
- **Options:** One all-ages course (K to 5 with a grown-up, Grade 2 reading level, tap-only answers), the same shape as Builder's Lab, under Rocket & Raven, one home object a week, take-apart items limited to unplugged, battery-free, grown-up-approved objects such as an old click pen (recommended) / two courses, K to 2 and Grades 3 to 5 / fold the objects into Builder's Lab as extra weeks.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

> **Number conflict:** another thread also drafted D179 (last seen 2026-10-10). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D179: Name of the Fox & Fern phonics courses
> - **Question:** What the Fox & Fern phonics courses (Pre-K to K and Grade 1) are called.
> - **Options:** Sound Trail (recommended; matches Tomorrow Trail and the Sound Map Ferris carries) / Letter Trail / Fox & Fern Phonics.
> - **Choice:** Pending. Built as "Sound Trail: Pre-K to Kindergarten Phonics" and "Sound Trail: Grade 1 Phonics" until answered.
> - **Date:** 2026-10-10. **Decided by:** owner (pending). **Status:** Open.
> - **Links:** rocket-and-raven-press (Sound Trail PR). Related: D180, D181, D182.

### D180: How lesson audio names a sound
- **Question:** Lesson audio is an ElevenLabs text-to-speech voice (eleven_multilingual_v2), which cannot say an isolated phoneme on cue. How do phonics lessons name sounds?
- **Options:** None offered (Claude default). Alternative: record a person saying each phoneme (better, needs a human recording session).
- **Choice:** Name a sound by its key word ("the first sound in moon"; x is "the sound at the end of box"). Stretch only sounds you can hold (mmm, sss, fff, lll, nnn, vvv, zzz); never stretch a vowel or a stop. No slash notation (/m/) anywhere: the build rejects it. Blending shows spaced letters ("s a t") and asks which word they make.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press (Sound Trail PR), scripts/course-gen/phonics.mjs. Related: D34, D179.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

> **Number conflict:** another thread also drafted D180 (last seen 2026-10-10). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D180: A separate Code Crew Grades 6 to 8 coding course
> - **Question:** Should a new Code Crew Grades 6 to 8 coding course fill the middle-school coding lane?
> - **Options:** None offered (Claude default). Alternatives: build an unplugged CSTA Level 2 course alongside it.
> - **Choice:** No new course. Code Crew: Mission Commander (`code-crew-g6-plus`, Grade 6 and up, real Python in IDLE, 12 weeks) is live and already practices CSTA Level 2 AP and DA standards, so a second 6-8 coding course would duplicate it. AI Explorers Grades 6 to 8 covers the AI side of the lane.
> - **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
> - **Progress:** Nothing to build.
> - **Links:** Related: D145, D173.

### D181: Sound Trail scope and sequence, and the decodability check
- **Question:** In what order the phonics courses teach letters and patterns, and how the build keeps "Read it yourself" text decodable.
- **Options:** None offered (Claude default).
- **Choice:** Pre-K to K (12 weeks): m s a; t p; i n; c o d; g h; e r b; u l f; k j w; v x y z qu; ff ll ss zz; ck and plural s; review. Grade 1 (12 weeks): short vowel review; sh ch tch; th wh ng nk; initial blends; final blends; a_e i_e; o_e u_e e_e; ee ea ai ay; oa ow igh and y at the end; ar or er ir ur; -s -es -ed -ing; two-syllable words. Each week follows Hear it, See it, Blend it, Build it, Read it yourself (WWC foundational-skills practice guide, recommendations 2 to 4). CCSS RF.K.1 to RF.K.4 and RF.1.1 to RF.1.4. The build (phonics.mjs) checks every word in every "Read it yourself" block: it must use only graphemes taught by that week (with traps such as vowel pairs, r- and w-controlled vowels, silent e, soft c and g, and endings on a known base word rejected until taught) or be a Word Spot heart word taught by that week; at least three such blocks a week. Days are tap-only and 10+ minutes with Word Spot sight words (K list, then Grade 1 list).
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** rocket-and-raven-press (Sound Trail PR), scripts/course-gen/courses/phonics-prek-k/PLAN.md and SOURCES.md. Related: D123, D124, D125, D180.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

> **Number conflict:** another thread also drafted D181 (last seen 2026-10-10). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D181: Data and Society Grades 9 to 12 course shape
> - **Question:** How the second high-school course is built.
> - **Options:** None offered (Claude default).
> - **Choice:** One Rocket & Raven course in the Code Crew series (Mission Commander rank): Data and Society Grades 9 to 12 (`data-society-g9-12`, G6+ reading level), 12 weeks, about 20-minute days (10+ enforced), a Wednesday Count Lab, Impact Friday and a Saturday Mission Quest. It is unplugged, uses only small made-up data sets tallied and graphed by hand, and needs no accounts, apps, spreadsheets or AI tools. Running thread: Commons Count, the crew's survey of the members of Starling Commons, a made-up community maker hall, from question to consent, collection, storage, cleaning, graphs, typical values, a dice simulation, a bias audit and a data story. Members are known only by invented IDs. It practices 14 CSTA 2017 Level 3A and 3B Data & Analysis and Impacts of Computing standards and covers AP CSP Big Ideas 2 and 5, worded per D177. Every fact comes from the course's SOURCES.md (CSTA, AP CSP CED, NCES Kids' Zone, NIST/SEMATECH e-Handbook, Census Bureau pages).
> - **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
> - **Progress:** Building.
> - **Links:** rocket-and-raven-press (scripts/course-gen/courses/data-society-g9-12). Related: D145, D174, D175, D177, D182, D183, D184.

### D182: Sound Trail course split, series and catalog placement
- **Question:** How the phonics work is packaged and listed.
- **Options:** None offered (Claude default).
- **Choice:** Two Fox & Fern courses (`phonics-prek-k`, band K; `phonics-g1`, band G1) in a new `phonics` series, listed right after Tomorrow Trail on /courses as "Sound Trail: Phonics from Fox & Fern Books", with a new `reading` subject filter. Tomorrow Trail cast, Ferris hosts, Freddy runs Friday games, Saturday is a Sound Hunt at home. 100% free. 70+ new picture icons in the shared Tomorrow Trail icon set; covers and heroes generated in Higgsfield from the cast references.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** rocket-and-raven-press (Sound Trail PR). Related: D179, D181.
"""
open(p,'w').write(s)
EOF
git diff --stat
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

> **Number conflict:** another thread also drafted D182 (last seen 2026-10-10). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D182: Level 3B CSTA codes in the course build
> - **Question:** The course build only knew CSTA 2017 codes up to Level 3A. Add Level 3B?
> - **Options:** None offered (Claude default).
> - **Choice:** Add all 28 Level 3B codes (3B-CS-01 to 3B-IC-28), numbered as the 2017 standards print them, to the build's CSTA set.
> - **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
> - **Progress:** In the Data and Society press PR.
> - **Links:** Related: D176, D181.

### D183: Real data from families in Data and Society
- **Question:** Can the Saturday family quests collect real answers from family members?
- **Options:** Allow a fixed-choice opinion tally with a family member's yes, tally marks only, no names or details, kept at home (recommended) / made-up data only, with families tallying objects, never opinions.
- **Choice:** Allow the opinion tally on Saturdays only, on those terms. Everything about people on the other days uses the made-up Commons Count data.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Building.
- **Links:** Related: D181.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D184: Naming a law in Data and Society
- **Question:** Can the course name a privacy law?
- **Options:** Name only Title 13 (the Census Bureau's confidentiality law), worded as the Census Bureau states it, with a "not legal advice" line (recommended) / name no law.
- **Choice:** Week 12 may name Title 13 as the source words it. No other law is named, and consent is taught as an ethical habit, not a legal rule. Children's privacy law is left out because its source pages could not be opened to verify.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Building.
- **Links:** Related: D181.
EOF
sed -i 's/decisions.md D180\./decisions.md D181./' /home/user/rocket-and-raven-press/scripts/course-gen/courses/data-society-g9-12/course.mjs; grep D18 /home/user/rocket-and-raven-press/scripts/course-gen/courses/data-society-g9-12/course.mjs
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D200: First Grades 6 to 8 science course
- **Question:** The K to 5 expansion queue (Home Helpers, Backyard Explorer, Everyday Machines) is finished and the Grades 6 to 8 lane has only AI Explorers 6 to 8 and Intro to Computer Science. Which middle-school science course is built first?
- **Options:** Weather Lab, weather and climate with a home weather station and real NOAA and NASA data (recommended; richest free public data, no heat, chemicals or tools, covers the uncovered MS-ESS2 and MS-ESS3 standards) / Sports Physics, forces, motion and energy measured in a yard or park / Matter Lab, home chemistry with a grown-up at every heat step.
- **Choice:** Weather Lab Grades 6 to 8, `weather-lab-g6-8`, series `weather-lab`, Rocket & Raven, band G6+, 12 weeks, about 20 minutes a day, Saturday "Station Day". Weeks: weather or climate, the Sun heats the Earth unevenly, air pressure, wind, water in the air, clouds, precipitation, air masses and fronts, storms and safety, oceans and climate zones, the climate record, forecast and design. Climate is taught as NOAA and NASA state it, no politics; storm week is safety first. The build's NGSS allow-list gains the middle-school codes checked on nextgenscience.org (MS-PS1, MS-PS3, MS-PS4, MS-ESS2, MS-ESS3, MS-ETS1). Chris can switch the pick on the decision card in the thread.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-10: 12 weeks, 72 days at 14 to 21 minutes, every fact in SOURCES.md, cover, hero and 12 lesson illustrations. Course pages on lanternlearn.com and rocketandraven.com.
- **Links:** rocket-and-raven-press #96, lanternlearn-site #38, rocketandraven-site #42. Related: D145, D173, D179 (Everyday Machines).
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-10.

### D201: Second Grades 6 to 8 science course
- **Question:** With Weather Lab live (D200), which middle-school science course comes next?
- **Options:** Matter Lab, kitchen-bench chemistry covering MS-PS1 (recommended; the one NGSS middle-school strand with no course, kitchen materials only, builds on the Weather Lab format) / Sports Physics, forces, motion and energy measured outdoors / Cells and Systems, life science (MS-LS codes are not yet in the build's allow-list).
- **Choice:** Matter Lab Grades 6 to 8, `matter-lab-g6-8`, series `matter-lab`, Rocket & Raven, band G6+, 12 weeks, about 20 minutes a day, Saturday "Bench Day". Weeks: matter and atoms, states of matter, heat and changing state, density, mixtures and solutions, molecules, physical or chemical change, conservation of mass, acids and bases with a cabbage indicator, reactions that give or take energy, natural to synthetic materials, design project. Kitchen materials only, never cleaners; nothing tasted; a grown-up handles heat and cutting; safety glasses on fizzing weeks. Every fact from NIST, PubChem, USGS, NASA, EIA, FDA or a university page in SOURCES.md. Chris can switch the pick on the decision card in the thread.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** In progress 2026-10-10: plan, art and registration done, weeks being written.
- **Links:** Related: D145, D200.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D202

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `grade-bands-d202`, memory `python-g11-12`, memory `weather-lab-d200`
- **Notes**:
  - Chris chose "Add both bands" on 2026-10-10 (D202). The platform's grade model (press src/content/config.ts GRADE_BAND_VALUES, src/lib/brand.ts GRADE_ORDER, src/lib/kids.ts GRADE_BANDS) gains `G6-8` and `G9-12`. Weather Lab, AI Explorers 6-8 and Matter Lab move to G6-8; Intro to CS and Data and Society move to G9-12. Mission Commander (code-crew-g6-plus), Builder's Lab, Astronomy Year and Everyd...
  - 2026-10-11: Python Programming Grades 11 to 12 (`python-g11-12`) went live. It is a Code Crew course at the Mission Commander rank, band G9-12 (D202), reading level G6+, 12 weeks. PRs: press #103 (course) and #105 (band); lanternlearn-site #46; rocketandraven-site #46; lantern-ui #95 and #97 (D230-D235).
  - Gotcha:** a course branched before D202 copied `all-ages` from an older meta. Check grade_band against the G6-8 / G9-12 bands.
  - This thread's decision block is D200-D219 (D201 = Matter Lab 6-8, in progress; next free D202). Related: [[everyday-machines-d179]], [[ai-explorers-g6-8-d173]].
  - [grade-bands-d202](grade-bands-d202.md): D202 DONE 2026-10-11: G6-8 and G9-12 grade bands live (press #102, LL-site #44)

### D203: Third Grades 6 to 8 science course
- **Question:** With Weather Lab (earth science) and Matter Lab (chemistry) live, which middle-school science course comes next?
- **Options:** Sports Physics, forces, motion and energy measured with sports gear, MS-PS2 and MS-PS3 (recommended; completes the physical-science pair, codes verified on nextgenscience.org, same no-purchase format) / Cells and Systems, life science, MS-LS1 (needs the MS-LS codes added to the build's allow-list and more careful sourcing) / Earth and Space, MS-ESS1 and MS-ESS2, with night-sky observation / Pause the lane and take the next roadmap gap.
- **Choice:** Sports Physics Grades 6 to 8, `sports-physics-g6-8`, series `sports-physics`, Rocket & Raven, band G6+, grade band G6-8 (D202), 12 weeks, about 20 minutes a day, Saturday "Game Day". Weeks: measuring motion, balanced and unbalanced forces, mass and motion, gravity, friction and air, kinetic energy, potential energy, bounce and energy transfer, action and reaction, magnets and static (fields), throws and arcs, a landing-pad design project. Gear a family already has: a soft ball, a tape measure, a timer, masking tape, a cardboard ramp, a rubber band, a fridge magnet. Soft balls only, nothing thrown at a person, drops from standing height. Every fact from NASA, NIST or a university page in SOURCES.md. MS-PS2-1 to MS-PS2-5 added to the course-gen allow-list after checking the nextgenscience.org DCI page. Chris can switch the pick on the decision card in the thread.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** In progress 2026-10-11: plan, art and registration done, weeks being written.
- **Links:** Related: D145, D200, D201, D202.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D204: Fourth Grades 6 to 8 science course
- **Question:** With Weather Lab (earth science), Matter Lab (chemistry) and Sports Physics (physics) live, which middle-school course comes next?
- **Options:** Cells and Systems 6-8, life science, MS-LS1-1 to MS-LS1-8 (recommended; the last NGSS middle-school science domain missing, same windowsill-and-jars no-purchase format, codes verified on nextgenscience.org) / Earth and Space 6-8, MS-ESS1, with night-sky observation (codes already in the allow-list) / Ratios and Data 6-8, extending Number Trail into CCSS 6-8 math / Pause the Grades 6-8 lane and take the next roadmap gap.
- **Choice:** Cells and Systems Grades 6 to 8, `cells-systems-g6-8`, series `cells-systems`, Rocket & Raven, band G6+, grade band G6-8 (D202), 12 weeks, about 20 minutes a day, Saturday "Nature Day". Weeks: living or not, one cell or many (yeast and a balloon), inside a cell (a bag-of-water model), plant cells (celery in tinted water), cells to tissues to organs (pulse), systems working together (breaths after a run), senses and signals (ruler-drop reaction test), photosynthesis (a leaf in the dark), food becoming you (a paper-chain model), environment and inheritance (sprouts in light and dark), making more (flowers, seeds, nests and herds only, no anatomy), a growing-station design project. Gear a family already has: jars, paper towels, pantry beans or lentils, a hand lens, a ruler, a timer, a flashlight, foil, a celery stalk, a balloon, baking yeast. Nothing tasted; pulse and breath counts are science readings, never medical advice. Every fact from NIH (MedlinePlus, NCBI Bookshelf, genome.gov), OpenStax, NASA Climate Kids or USDA ARS in SOURCES.md. MS-LS1-1 to MS-LS1-8 added to the course-gen allow-list after checking the nextgenscience.org DCI page. The decision card is in the project chat; a different tap switches the course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** In progress 2026-10-11: plan, codes, art and registration done, weeks being written.
- **Links:** Related: D145, D200, D201, D202, D203.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D205: Fifth Grades 6 to 8 science course
- **Question:** With all four NGSS middle-school science domains live (Weather Lab, Matter Lab, Sports Physics, Cells and Systems), which Grades 6 to 8 course comes next?
- **Options:** Earth and Space 6-8, MS-ESS1-1 to MS-ESS1-4 plus MS-ESS2-1, with lamp-and-ball models, NASA data tables and the rock record (recommended; codes already allow-listed, same no-purchase format, fills the space-systems and deep-time gap Weather Lab left) / Ratios and Data 6-8, extending Number Trail into CCSS 6-8 math (opens a math lane; needs a new CCSS allow-list) / Reading and Writing 6-8, extending Story Trail into middle-school ELA (standards research first) / Pause Grades 6-8 and move to the high-school stage.
- **Choice:** Earth and Space Grades 6 to 8, `earth-space-g6-8`, series `earth-space`, Rocket & Raven, band G6+, grade band G6-8 (D202), 12 weeks, about 20 minutes a day, Saturday "Sky Night". Weeks: day and night, Moon phases, eclipses, seasons (tilt, never distance), gravity holding the solar system, the disk of dust and gas it formed from, planet distances walked to scale, planet sizes and properties from the NASA fact sheet, the rock cycle, reading rock layers (relative dating), a 4.6-billion-year timeline, and a solar-system model design project. Gear a family already has: a flashlight or lamp, two balls, paper, a tape measure, string, a plastic bottle with sand and soil, a toilet-paper roll, a few loose rocks. Safety: never look at the Sun, night observation only with a grown-up, rocks only from a path or own yard. Astronomy Year stays the observation course; this is the modeling and data course and does not repeat its sky missions. Every fact from NASA (science.nasa.gov, NSSDC fact sheets, Space Place), OpenStax Astronomy 2e, USGS publications, LibreTexts Physical Geology or the National Park Service in SOURCES.md. MS-ESS1-4 added to the course-gen allow-list after checking the nextgenscience.org DCI page. The decision card is in the project chat; a different tap switches the course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** In progress 2026-10-11: plan, codes, art and registration done, weeks being written.
- **Links:** Related: D145, D200, D201, D202, D203, D204.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D206

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `earth-space-d205`, memory `expressions-equations-d208`, memory `ratios-data-d206`
- **Notes**:
  - Expansion thread block is D200-D219; next free number is D208. All four NGSS MS science domains plus space are covered; Ratios and Data 6-8 followed as D206 (see [[ratios-data-d206]]).
  - Expressions and Equations Grades 6 to 8 (slug expressions-equations-g6-8, series expressions-equations, Rocket & Raven, CCSS 6.EE/7.EE/8.EE/8.F) went live 2026-10-11. D208 and D209 are Done in lantern-ui decisions.md. PRs: press #110, lanternlearn-site #50, rocketandraven-site #50, lantern-ui #103. Thread: the Puzzle Post garage workshop (coat-hanger balance, beans, envelopes, rule machine). Wi...
  - Ratios and Data Grades 6 to 8 (`ratios-data-g6-8`, series `ratios-data`, Rocket & Raven, CCSS 6.RP/6.NS/6.SP/7.RP/7.NS/7.SP/8.SP.A.1) went live 2026-10-11: press #109, lanternlearn-site #49, rocketandraven-site #49, lantern-ui #102. D206 and D207 are Done in decisions.md. Expansion thread's next free number is D208.
  - [ratios-data-d206](ratios-data-d206.md): Ratios and Data 6-8 LIVE 2026-10-11 (D206/D207 Done; press #109, LL #49, RR #49, lantern-ui #102); mathviz68 helpers

### D207: Ratios and Data method, scope and computed answers
- **Question:** How the first middle-school math course is built.
- **Options:** None offered (Claude default).
- **Choice:** Same method as Number Trail (D248, D249): systematic, concrete-then-picture-then-number, number lines, word problems, no timed drills; every answer computed by `scripts/course-gen/mathviz.mjs` and the new `scripts/course-gen/mathviz68.mjs` (ratio tables, tape diagrams, double number lines, hundred grids, signed number lines, four-quadrant planes, dot plots, histograms, box plots, scatter plots, proportional graphs, spinners; unit-rate, percent, statistics and probability questions). `calcQ` and the build's number-sentence check now read negative numbers. Scope: CCSS 6.RP, 6.NS, 6.SP, 7.RP, 7.NS, 7.SP and 8.SP.A.1 (parent codes only); 6.EE, 7.EE, 7.G, 8.EE, 8.F and 8.G are left for a later Expressions and Equations course. Quartiles are the medians of the lower and upper halves, the median left out when the count is odd.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Helpers built and tested 2026-10-11.
- **Links:** Related: D206, D248, D249.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D208: Second Grades 6 to 8 math course
- **Question:** With Ratios and Data 6-8 live, which Grades 6 to 8 course does the expansion thread build next?
- **Options:** Expressions and Equations 6-8, the second middle-school math course (CCSS 6.EE, 7.EE, 8.EE, 8.F: powers, variables, equivalent expressions, equations and inequalities, slope, linear functions, systems, scientific notation), reusing the mathviz68 helpers so it builds fastest (recommended; middle-school math is complete after it) / Reading and Writing 6-8, extending Story Trail into middle-school ELA (CCSS ELA research first, no computed-answer helpers) / Civics and Government 6-8 under Rocket & Raven (C3 Framework research first; the hardest to source) / Pause Grades 6-8 and build the next high-school course.
- **Choice:** Expressions and Equations Grades 6 to 8, `expressions-equations-g6-8`, series `expressions-equations`, subject math, Rocket & Raven, band G6+, grade band G6-8 (D202), 12 weeks, about 20 minutes a day, Saturday "Puzzle Day". Weeks: powers and the order of operations; letters stand for numbers; equivalent expressions; the balance (one-step equations); inequalities; two-step equations; two quantities that change together; slope; linear functions; solving linear equations; two equations at once; big numbers, small numbers and Puzzle Night. Running thread: the Puzzle Post, a garage-corner algebra workshop (a coat-hanger balance with paper cups, beans, envelopes that hide a number, index cards, a cardboard rule machine, graph paper), writing a weekly puzzle for the kids on the street. No money anywhere (MONEY_RE). The decision card is in the project chat; a different tap switches the course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-11: https://learn.lanternlearn.com/courses/expressions-equations-g6-8, https://lanternlearn.com/courses/expressions-equations-g6-8/, https://rocketandraven.com/series/expressions-equations/. Twelve weeks, 72 days, every day 18 to 21 minutes, workbook bundled. Middle-school math (Ratios and Data plus Expressions and Equations) is complete.
- **Links:** rocket-and-raven-press #110, lanternlearn-site #50, rocketandraven-site #50, lantern-ui #103. Related: D145, D202, D206, D207, D209, D248, D249.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D209: Expressions and Equations method, scope and computed answers
- **Question:** How the second middle-school math course is built.
- **Options:** None offered (Claude default).
- **Choice:** Same method as Number Trail and Ratios and Data (D248, D249, D207): concrete (beans, envelopes, a coat-hanger balance), then picture, then symbols; no timed drills; every answer computed by `scripts/course-gen/mathvizalg.mjs` (a one-letter linear-expression engine: evaluate, simplify, factor, solve equations and inequalities, solve two-by-two systems, slope and intercept, scientific notation, roots and exponent rules; pictures of the balance, inequality number lines, rule machines, line graphs and slope triangles) on top of mathviz.mjs and mathviz68.mjs. Scope: CCSS 6.EE, 7.EE, 8.EE and 8.F (parent codes only); 6.G, 7.G, 8.G and 8.NS are left for a later geometry course. The balance model: an equation is a level coat hanger, and solving means doing the same to both cups.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Done 2026-10-11 with D208. Writers added local wrappers in week files where a helper was missing (two-letter formulas, words-to-expression, function tables, system solution counts, negative exponents); hanger() caps at 12 beans a side and lineGraph at 20, so larger data are tables only.
- **Links:** rocket-and-raven-press #110. Related: D208, D207, D248, D249.

15:| Next | Grades 6-8 | A middle-school bridge, starting with Code Crew G7-G8 and an AI literacy course. AI Explorers 6-8 live (D173); Weather Lab 6-8 live (D200); Matter Lab 6-8 live (D201); Sports Physics 6-8 live (D203); Cells and Systems 6-8 live (D204); Earth and Space 6-8 live (D205); Ratios and Data 6-8 live (D206), the first middle-school math course. Expressions and Equations 6-8 live (D208), the second; middle-school math is complete. | The only free secular daily program at this level found is At Home Middle School. r/secularhomeschool's top ask is "secular and not expensive". |
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D210: Third Grades 6 to 8 math course
- **Question:** With Expressions and Equations 6-8 live, which Grades 6 to 8 course does the expansion thread build next?
- **Options:** Geometry and Measurement 6-8, the third middle-school math course (CCSS 6.G, 7.G, 8.G, 8.NS: area, nets and volume, scale drawings, triangles, circles, angles, transformations, the Pythagorean theorem, round solids, irrational numbers), reusing the mathviz68 helpers so it builds fastest and completes every CCSS 6-8 math domain (recommended) / Reading and Writing 6-8, extending Story Trail into middle-school ELA (CCSS ELA research first) / Civics and Government 6-8 under Rocket & Raven (C3 Framework research first) / Pause Grades 6-8 and build the next high-school course.
- **Choice:** Geometry and Measurement Grades 6 to 8, `geometry-measurement-g6-8`, series `geometry-measurement`, subject math, Rocket & Raven, band G6+, grade band G6-8 (D202), 12 weeks, about 20 minutes a day, Saturday "Build Day". Weeks: area by cutting and composing; polygons on the grid; nets and surface area; volume; scale drawings; triangles with rules, and slices; circles; angles; slides, flips and turns; dilations and similar figures; the Pythagorean theorem; round solids, irrational numbers and Build Day. Running thread: the Blueprint Table, a garage design studio where the crew designs, draws and builds a cardboard model clubhouse (cardboard, scissors, a ruler and tape measure, string, a protractor, graph paper, cubes, straws, an empty can, a flashlight), and every week's math makes one part of the build work. No money anywhere (MONEY_RE). The decision was sent to the project chat; a different tap switches the course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-11: https://learn.lanternlearn.com/courses/geometry-measurement-g6-8, https://lanternlearn.com/courses/geometry-measurement-g6-8/, https://rocketandraven.com/series/geometry-measurement/. Twelve weeks, 72 days, every day 17 to 21 minutes, workbook bundled. Every CCSS Grade 6 to 8 math domain now has a course.
- **Links:** rocket-and-raven-press #111, lanternlearn-site #51, rocketandraven-site #51, lantern-ui #104. Related: D145, D202, D206, D208, D209, D211, D248, D249.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D211: Geometry and Measurement method, scope and computed answers
- **Question:** How the third middle-school math course is built.
- **Options:** None offered (Claude default).
- **Choice:** Same method as Number Trail, Ratios and Data and Expressions and Equations (D248, D249, D207, D209): concrete (cut paper, string around a can, straws, cubes, a leaned ladder), then picture, then symbols; no timed drills; every answer computed by `scripts/course-gen/mathvizgeo.mjs` (exact areas, surface areas and volumes with pi as 3.14, coordinate moves and their rules, scale, triangle inequality, angle pairs, the Pythagorean theorem and distance, roots to one decimal place, repeating decimals as fractions; SVG figures, nets, grids, angle pairs, transversals, transformations, right triangles with squares on the sides, solids and root number lines) on top of mathviz.mjs and mathviz68.mjs. Scope: CCSS 6.G, 7.G, 8.G and 8.NS (parent codes only); with it every Grade 6 to 8 CCSS math domain has a course. Pi is 3.14 throughout and every circle question says so. Safety: scissors only, never a craft knife; empty smooth-rim cans; clay sliced with string; the ladder is leaned and measured, never climbed; the flashlight never shines in eyes.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Done 2026-10-11 with D210. Writers added local wrappers in week files where a helper was missing (composite solids, scale factor from two lengths, angle-angle similarity, box diagonals, sequences of moves, cone-fuls); polyGrid draws coordinates only up to 10, and transform() alt text needs shortening for figures with three or more points.
- **Links:** rocket-and-raven-press #111. Related: D210, D209, D207, D248, D249.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D212: Fourth Grades 6 to 8 course after the math domains
- **Question:** With Geometry and Measurement 6-8 live and every CCSS 6-8 math domain covered, which Grades 6 to 8 course does the expansion thread build next?
- **Options:** Reading and Writing 6-8 under Rocket & Raven, extending Story Trail into middle-school English language arts (CCSS RL, RI, W and L for Grades 6 to 8: evidence, theme, plot and character, word choice, point of view, informational texts, arguments, and narrative, explanatory and argument writing with revision), the one core subject the middle-school catalog still lacks (recommended) / Civics and Government 6-8 under Rocket & Raven (C3 Framework research first) / A second middle-school coding course (Code Crew 6-8, D220) / Pause Grades 6-8 and build the next high-school course.
- **Choice:** Reading and Writing Grades 6 to 8, `reading-writing-g6-8`, series `reading-writing`, subject reading, Rocket & Raven, band G6+, grade band G6-8 (D202), 12 weeks, about 20 minutes a day, Saturday "Press Day". Weeks: Evidence Hunters; Theme and Central Idea; Plot and Character; Word Choice and Tone; Structure and Point of View; Narrative Writing; Informational Texts; Explanatory Writing; Tracing Arguments; Argument Writing; Comparing Texts and Poems; Revise, Edit and Press Day. Running thread: The Signal, the crew's neighborhood paper, run from the Signal Desk on the porch; every week's reading teaches a skill the week's writing needs; the student keeps a Signal notebook. The decision was sent to the project chat; a different tap switches the course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-11: https://learn.lanternlearn.com/courses/reading-writing-g6-8, https://lanternlearn.com/courses/reading-writing-g6-8/, https://rocketandraven.com/series/reading-writing/. Twelve weeks, 72 days, every day 16 to 20 minutes, workbook bundled. The first middle-school English language arts course.
- **Links:** rocket-and-raven-press #112, lanternlearn-site #52, rocketandraven-site #52, lantern-ui #105. Related: D145, D202, D210, D213, D245, D246.
- **Recovered from:** session transcript ...6f4sz4Hv, last seen 2026-10-11.

### D213: Reading and Writing method, scope and fact policy
- **Question:** How the middle-school English language arts course is built.
- **Options:** None offered (Claude default).
- **Choice:** Reading days follow the WWC guide "Improving Adolescent Literacy" (explicit vocabulary, explicit comprehension strategy instruction, discussion of text meaning, engagement) and writing days follow the WWC guide "Teaching Secondary Students to Write Effectively" (Model, Practice, Reflect; writing tied to reading; a checklist for feedback). Every weekday: crew story, Learn it with a modeled example, a new 150 to 300 word passage in a Read it callout, 2 to 4 checked blocks whose retry lines point back at the text (choose, true/false, sequence, short typed answers the passage contains), a Signal notebook journal, Wednesday Writing Lab with a checklist, Friday review, Saturday Press Day with a family partner activity. Scope: parent codes only from CCSS RL, RI, W and L, Grades 6 to 8. Fact policy as Story Trail (D246): original crew fiction and made-up-world Signal nonfiction; the only outside texts are two public-domain poems (Frost, "The Road Not Taken", Gutenberg #29345; Dickinson, "'Hope' is the thing with feathers", Gutenberg #12242), quoted exactly. No money words, nothing eaten, no dashes used or taught anywhere.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Done 2026-10-11 with D212. Writers kept every passage original; the two poems are quoted line for line from the Gutenberg texts; one near-fact story line (cork and damp) was reworded to an observation about the crew's own board. Minutes land at 16.5 to 19.8 per day.
- **Links:** rocket-and-raven-press #112. Related: D212, D245, D246.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D214: First high-school math course
- **Question:** With Reading and Writing 6-8 live, which course does the expansion thread build next?
- **Options:** Algebra 1 Grades 9 to 12 under Rocket & Raven with the high-school crew, covering the Common Core high-school algebra, functions, number and statistics standards usually taught in Algebra 1, reusing and extending the computed-answer math helpers (recommended) / Civics and Government 6-8 under Rocket & Raven (C3 Framework and public-domain documents, a sourcing pass first) / Biology 9-12 under Rocket & Raven (NGSS HS-LS) / Pause and wait for direction.
- **Choice:** Algebra 1 Grades 9 to 12, `algebra-1-g9-12`, series `algebra-1`, subject math, Rocket & Raven, band G6+, grade band G9-12 (D202), 12 weeks, about 20 minutes a day, Saturday "Loft Day", cast Comet, Wren and Nova (D225). Weeks: Quantities and the Shape of an Expression; Equations and Inequalities in One Variable; Functions; Linear Graphs and Rates of Change; Linear Models and Sequences; Systems of Equations and Inequalities; Exponents and Exponential Change; Polynomials; Factoring; Quadratic Equations; Quadratic Functions and Their Graphs; Data from the Loft and Fair Day. Running thread: the Loft, the crew's garage-loft workshop, where they build a ramp course and a bottle-rocket launcher for a neighborhood Maker Fair; every week's math makes a build work; the student keeps a Loft Log. The decision was sent to the project chat; a different tap switches the course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Scaffold, helper module (mathvizquad.mjs), plan, sources and 14 crew images in rocket-and-raven-press #113; weeks being written.
- **Links:** rocket-and-raven-press #113. Related: D145, D202, D208, D215, D225.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D215: Algebra 1 method, scope and fact policy
- **Question:** How the first high-school math course is built.
- **Options:** None offered (Claude default).
- **Choice:** Method from the WWC guide "Teaching Strategies for Improving Algebra Knowledge in Middle and High School Students" (a solved problem to study on Mondays, the structure of expressions, comparing solution strategies on Tuesdays and for quadratics). Scope: parent codes only from CCSS N-Q, N-RN, A-SSE, A-APR, A-CED, A-REI, F-IF, F-BF, F-LE and S-ID; the course build's CCSS check now accepts high-school codes. Every number question and picture comes from the math helpers (mathviz, mathviz68, mathvizalg and the new mathvizquad: polynomial arithmetic, factoring, exact and decimal roots, vertex form, rational exponents, sequences, least-squares fits, parabola and exponential pictures, algebra tiles). Fact policy: no facts about the world, no physics constants (the rocket's height rule is the crew's model from their own stopwatch data), no money words, every data set the crew's own made-up Loft data. Rocket launches say a grown-up is present. No dashes.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Helper module tested (factoring, roots, vertex form, fits, pictures) before the scaffold commit.
- **Links:** rocket-and-raven-press #113. Related: D214, D209, D249.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D216: Second high-school math course
- **Question:** With Algebra 1 9-12 live, which course does the expansion thread build next?
- **Options:** Geometry Grades 9 to 12 under Rocket & Raven with the high-school crew, covering the Common Core high-school geometry standards and reusing the geometry and algebra helpers (recommended) / Biology 9-12 under Rocket & Raven (NGSS HS-LS, a fact-sourcing pass first) / Civics and Government 6-8 under Rocket & Raven (C3 Framework and public-domain documents, a sourcing pass first) / Pause and wait for direction.
- **Choice:** Geometry Grades 9 to 12, `geometry-g9-12`, series `geometry`, subject math, Rocket & Raven, band G6+, grade band G9-12 (D202), 12 weeks, about 20 minutes a day, Saturday "Shop Day", cast Comet, Wren and Nova (D225). Weeks: Points, Lines and the Chalk Grid; Rigid Motions and Symmetry; Congruence from Rigid Motions; Proofs about Lines, Angles, Triangles and Parallelograms; Dilations and Similarity; Similar Triangles and Proof; Right Triangles and Trigonometry; Circles; Coordinates: Lines, Segments and Figures; Equations of Circles and Parabolas; Volume: Where the Formulas Come From; Modeling the Set and Opening Night. Running thread: the Scene Shop behind the neighborhood theater, where the crew builds the set for the spring show; every week's geometry makes a piece of the set work; the student keeps a Shop Book. The decision was sent to the project chat; a different tap switches the course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-11. Twelve weeks, 72 days at 18 to 21 minutes, every number answer computed by the helpers, per-week sources merged into SOURCES.md. Course page https://lanternlearn.com/courses/geometry-g9-12, learner app https://learn.lanternlearn.com/courses/geometry-g9-12.
- **Links:** rocket-and-raven-press #114 (merged), lanternlearn-site #54, rocketandraven-site #54, lantern-ui #107. Related: D145, D202, D210, D214, D217, D225.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D217: Geometry method, scope and fact policy
- **Question:** How the second high-school math course is built.
- **Options:** None offered (Claude default).
- **Choice:** Method from the standards' own high-school Geometry introduction: congruence defined by rigid motions and similarity by rigid motions plus dilations, the triangle criteria established from rigid motions and then used in proofs, trigonometry built on similarity, coordinates connecting algebra and geometry; Monday worked examples and proofs read before they are completed (the WWC solved-problem practice). Scope: parent codes only from CCSS G-CO, G-SRT, G-C, G-GPE, G-GMD and G-MG, no (+) codes. Every number question and picture comes from the math helpers (mathviz, mathviz68, mathvizgeo, mathvizalg, mathvizquad and the new mathvizhsgeo: coordinate geometry, general reflections and rotations, dilations about a center, polygon angles, congruence criteria, right-triangle trigonometry, arcs, sectors, radians, circle and parabola equations, volumes, and labeled pictures including constructions). Proof questions are choose, order and one-word fill. Pi is 3.14; roots and trig values are decimals. Fact policy: no facts about the world, no named buildings or distances, no money words, every data set the crew's own made-up Scene Shop data. Ladders are held by a grown-up; cutting is scissors on cardboard. No dashes.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Applied in all twelve weeks; check-weeks reports 0 rule errors and 0 short days; build passed CI.
- **Links:** rocket-and-raven-press #114 (merged). Related: D216, D211, D215, D249.

----
16:| Later | High school | CS and AI electives aligned to state CS graduation requirements and AP CS Principles, with a certificate and a transcript line. Core credits only once accreditation is decided. Algebra 1 9-12 live (D214), the first high-school math course. Geometry 9-12 live (D216), the second. | Ten states require a CS credit (North Carolina and Louisiana from 2026-27). About 176,000 AP CSP exam takers in 2025. Secular high school programs found are all paid. |
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D218: Third high-school math course
- **Question:** With Geometry 9-12 live, which course does the expansion thread build next?
- **Options:** Algebra 2 Grades 9 to 12 under Rocket & Raven with the high-school crew, finishing the high-school algebra sequence and reusing the algebra, quadratic and geometry helpers (recommended) / Biology 9-12 under Rocket & Raven (NGSS HS-LS, a fact-sourcing pass first) / Civics and Government 6-8 under Rocket & Raven (C3 Framework and public-domain documents, a sourcing pass first) / Pause and wait for direction.
- **Choice:** Algebra 2 Grades 9 to 12, `algebra-2-g9-12`, series `algebra-2`, subject math, Rocket & Raven, band G6+, grade band G9-12 (D202), 12 weeks, about 20 minutes a day, Saturday "Garden Day", cast Comet, Wren and Nova (D225). Weeks: Complex Numbers and the Arc That Never Lands; Polynomial Functions; Dividing Polynomials; Rational Expressions and Equations; Radicals and Inverse Functions; Exponential Functions and Geometric Series; Logarithms; The Function Toolkit; Trigonometry on the Unit Circle; Periodic Models; Probability in the Seed Trays; Seedling Heights and the Open House. Running thread: the Glass House, the empty greenhouse behind the community center that the crew restores for a spring Open House; every week's algebra makes a piece of the greenhouse work; the student keeps a Glass House Log. The decision was sent to the project chat; a different tap switches the course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-11. Twelve weeks, 72 days at 18 to 22 minutes, every number answer computed by the helpers, per-week sources merged into SOURCES.md. Course page https://lanternlearn.com/courses/algebra-2-g9-12, learner app https://learn.lanternlearn.com/courses/algebra-2-g9-12.
- **Links:** rocket-and-raven-press #115 (merged), lanternlearn-site #55, rocketandraven-site #54, lantern-ui #108. Related: D145, D202, D214, D216, D219, D225.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D219: Algebra 2 method, scope and fact policy
- **Question:** How the third high-school math course is built.
- **Options:** None offered (Claude default).
- **Choice:** Method from the WWC algebra practice guide (solved problems to study, the structure of expressions, comparing solution strategies) with Monday worked examples. Scope: parent codes only from CCSS N-CN, N-RN, A-SSE, A-APR, A-CED, A-REI, F-IF, F-BF, F-LE, F-TF, S-CP, S-ID and S-IC, no (+) codes, no `.a` sub-codes; Algebra 1 9-12 (D214) and Geometry 9-12 (D216) are the feeders and each prerequisite is reviewed in a worked example. Every number question and picture comes from the math helpers (mathviz, mathviz68, mathvizalg, mathvizquad, mathvizhsgeo and the new mathvizalg2: complex arithmetic and complex roots, polynomial division, remainder and factor theorems, identities, rational expressions and extraneous solutions, radical equations, inverses, exponential and logarithm solving, geometric series, composition and transformations, unit-circle values as exact fractions and surds, sinusoid parameters, two-way tables with conditional probability as fractions, mean and standard deviation, the normal model and dot-plot simulations). Fact policy: no facts about the world, every data set the crew's own made-up Glass House log (no real cooling law, growth rate, population, sunrise time or interest rate), no money words, nothing eaten. A grown-up is present for ladders and hot water. No dashes.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Applied in all twelve weeks; check-weeks reports 0 rule errors and 0 short days; build passed CI.
- **Links:** rocket-and-raven-press #115 (merged). Related: D218, D215, D217, D249.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D220: A separate Code Crew Grades 6 to 8 coding course
- **Question:** Should a new Code Crew Grades 6 to 8 coding course fill the middle-school coding lane?
- **Options:** None offered (Claude default). Alternatives: build an unplugged CSTA Level 2 course alongside it.
- **Choice:** No new course. Code Crew: Mission Commander (`code-crew-g6-plus`, Grade 6 and up, real Python in IDLE, 12 weeks) is live and already practices CSTA Level 2 AP and DA standards, so a second 6-8 coding course would duplicate it. AI Explorers Grades 6 to 8 covers the AI side of the lane.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Nothing to build.
- **Links:** Related: D145, D173.
1626:### D247: Math courses: name, series and split
1633:### D248: Number Trail scope, sequence and method
1640:### D249: Computed math answers
1647:### D250: Coins and dollars in Grade 2 math
1654:### D251: Number Trail Grades 3 to 5
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D221: Data and Society Grades 9 to 12 course shape
- **Question:** How the second high-school course is built.
- **Options:** None offered (Claude default).
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D222: Level 3B CSTA codes in the course build
- **Question:** The course build only knew CSTA 2017 codes up to Level 3A. Add Level 3B?
- **Options:** None offered (Claude default).
- **Choice:** Add all 28 Level 3B codes (3B-CS-01 to 3B-IC-28), numbered as the 2017 standards print them, to the build's CSTA set.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** In the Data and Society press PR.
- **Links:** Related: D176, D221.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D223: Real data from families in Data and Society
- **Question:** Can the Saturday family quests collect real answers from family members?
- **Options:** Allow a fixed-choice opinion tally with a family member's yes, tally marks only, no names or details, kept at home (recommended) / made-up data only, with families tallying objects, nev
- **Choice:** Allow the opinion tally on Saturdays only, on those terms. Everything about people on the other days uses the made-up Commons Count data.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Building.
- **Links:** Related: D221.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D224: Naming a law in Data and Society
- **Question:** Can the course name a privacy law?
- **Options:** Name only Title 13 (the Census Bureau's confidentiality law), worded as the Census Bureau states it, with a "not legal advice" line (recommended) / name no law.
- **Choice:** Week 12 may name Title 13 as the source words it. No other law is named, and consent is taught as an ethical habit, not a legal rule. Children's privacy law is left out because its sourc
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Building.
- **Links:** Related: D221.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D225: The high-school cast
- **Question:** Who the new older cast for the high-school lane (D174) is.
- **Options:** None offered (Claude default; revisit names and looks any time).
- **Choice:** Two new teens, about 15 to 16, plus Nova, who already appears in every grade. Comet, a South Asian girl, is the builder who asks "What can we make?" and sometimes rushes. Wren, a Latino 
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Bible section added; courses being recast.
- **Links:** Related: D174, D175, D221.
=======
- **Links:** rocket-and-raven-press (scripts/course-gen/courses/weather-lab-g6-8). Related: D145, D173, D179 (Everyday Machines).
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D226: AI and You Grades 9 to 12 course shape
- **Question:** How the high-school AI literacy elective is built.
- **Options:** None offered (Claude default).
- **Choice:** One Rocket & Raven course in the AI Explorers series: AI and You Grades 9 to 12 (`ai-and-you-g9-12`, G6+ reading level), 12 weeks, about 20-minute days (10+ enforced), Wednesday Explorer Lab, Impact Friday and a Saturday Explorer Quest. Same D157 rules: unplugged, no live AI tool, no product names, every AI fact from the course's SOURCES.md (NIST AI 100-1, NIST AI 600-1, AI4K12, CSTA; 95 rows). High-School Crew cast (D225). Running thread: the SH-1 Review, in which Comet, Wren and the student review a proposed AI study helper for a made-up school: a hand-run next-word model (Tiny Text), a test set, the nine NIST generative AI risks as a risk register, and a final model card and go-with-conditions recommendation. It practices 12 CSTA Level 3A and 3B DA, IC and AP codes, worded per D177. Grade band `all-ages` with "Grades 9 to 12" in the title, like the other high-school courses.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Building.
- **Links:** rocket-and-raven-press #99 (scripts/course-gen/courses/ai-and-you-g9-12). Related: D157, D173, D177, D225, D227.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-11.

### D227: Careers in AI and You
- **Question:** How the course covers careers in AI.
- **Options:** None offered (Claude default). Alternative: add salary and job-growth figures from the US Bureau of Labor Statistics.
- **Choice:** Each Friday spotlights one kind of person who works on AI, using the AI actor tasks in NIST AI 100-1 Appendix A (design, development, deployment, operation and monitoring, TEVV, human factors, domain expert, impact assessment, procurement, governance and oversight). No salaries, job counts or growth figures: the BLS pages could not be fetched to verify them, so none are stated.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Building.
- **Links:** Related: D226.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-11.

### D230: Python Programming Grades 11 to 12 course shape
- **Question:** How the Grades 11 to 12 Python course that bridges Code Crew: Mission Commander to AP Computer Science A readiness is built.
- **Options:** None offered (Claude default).
- **Choice:** One Rocket & Raven course in the Code Crew series, Mission Commander rank: Python Programming Grades 11 to 12 (`python-g11-12`, G6+ reading level), 12 weeks, about 30-minute sessions (10+ minutes enforced), Wednesday Sim Lab, Trace Friday and a Saturday Mission Quest. Real Python 3 in IDLE, standard library only. Running thread: FieldSim, a made-up rover simulator on a grid test field, built up across the weeks with classes, encapsulation, has-a objects, 2D grids, tests, inheritance, searching, sorting and recursion. Weeks 11 and 12 show the same programs in Java to read and trace (no Java install). Every Python and Java program on a page is run by the course's `check-code.mjs` before publishing, and every output shown comes from that run. CSTA 2017 Level 3A and 3B Algorithms and Programming codes. Wording: "prepares for the ideas in AP Computer Science A"; course pages add that it is not an AP course and not affiliated with College Board (D177 style). Facts about Python, Java, CSTA and AP CSA come from the course SOURCES.md (CSTA, the AP CSA Course and Exam Description effective Fall 2025, docs.python.org, Oracle Java Tutorials). High-School Crew cast (D225).
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Building.
- **Links:** rocket-and-raven-press #103 (scripts/course-gen/courses/python-g11-12). Related: D177, D225, D231 to D235.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-11.

### D231: Inheritance week in Python 11-12
- **Question:** The 2025 AP CSA course description puts designing and writing inheritance outside the course and exam. Keep an inheritance week?
- **Options:** Keep it, labelled as going beyond AP CSA (recommended) / Replace it with AP CSA core material (list algorithms, text data sets).
- **Choice:** Keep week 7 on inheritance and polymorphism, labelled as going beyond AP CSA.
- **Date:** 2026-10-10. **Decided by:** owner. **Status:** Decided.
- **Progress:** Building.
- **Links:** Related: D230.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-11.

### D232: Where Python 11-12 lessons name AP Computer Science A
- **Question:** Where may lessons name AP CSA?
- **Options:** Only week 11 Monday and week 12 Saturday, with the not-affiliated line, never the exam (recommended) / Never in lessons, only on course and marketing pages.
- **Choice:** Open. Building on the recommended option until answered.
- **Date:** 2026-10-10. **Decided by:** owner (pending). **Status:** Open.
- **Links:** Related: D177, D230.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-11.

### D233: Writing recursive code in Python 11-12
- **Question:** The AP CSA course description leaves writing recursive code out of scope. Should learners write it?
- **Options:** None offered (Claude default).
- **Choice:** Yes. Week 10 has learners write small recursive functions; Trace Friday stays on reading and tracing recursion, which the course description does cover.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** Related: D230.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-11.

### D234: Testing style in Python 11-12
- **Question:** How the course tests code.
- **Options:** None offered (Claude default). Alternative: the `unittest` module.
- **Choice:** Plain `assert` test files, as in Code Crew: Mission Commander, so the tests read like the earlier course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** Related: D230.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-11.

### D235: A program checker for Python 11-12
- **Question:** How to make sure every program and output on a page is real.
- **Options:** None offered (Claude default).
- **Choice:** The course adds `check-code.mjs` and a `java()` helper: it runs every recorded Python program with python3 and compiles and runs every Java program with javac and java, and fails on any difference from the page. Code Crew: Mission Commander records programs the same way but the repo had no runner.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** Related: D230.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-11.

### D236

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`
- **Notes**:
  - [python-g11-12](python-g11-12.md): Python 11-12 live 2026-10-11 (press #103/#105), check-code.mjs, D230-D235 all decided; next free D236

### D239

- **Status**: reconstructed (see notes)
- **Source**: memory `project-history-notes`
- **Notes**:
  - Body Lab/HS thread: D220-D239.

### D240: Name of the Fox & Fern phonics courses
- **Question:** What the Fox & Fern phonics courses (Pre-K to K and Grade 1) are called.
- **Options:** Sound Trail (recommended; matches Tomorrow Trail and the Sound Map Ferris carries) / Letter Trail / Fox & Fern Phonics.
29:| D232 | Where may Python 11-12 lessons name AP Computer Science A? | Week 11 Monday and week 12 Saturday only (recommended) / course pages only | Building on the recommended option until answered. |
1410:### D232: Where Python 11-12 lessons name AP Computer Science A
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-11.

### D241: How lesson audio names a sound
- **Question:** Lesson audio is an ElevenLabs text-to-speech voice (eleven_multilingual_v2), which cannot say an isolated phoneme on cue. How do phonics lessons name sounds?
- **Options:** None offered (Claude default). Alternative: record a person saying each phoneme (better, needs a human recording session).
- **Choice:** Name a sound by its key word ("the first sound in moon"; x is "the sound at the end of box"). Stretch only sounds you can hold (mmm, sss, fff, lll, nnn, vvv, zzz); never stretch a vowel 
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #92, scripts/course-gen/phonics.mjs. Related: D34, D240.
- **Recovered from:** session transcript ...baUZp73Z, last seen 2026-10-10.

### D242: Sound Trail scope and sequence, and the decodability check
- **Question:** In what order the phonics courses teach letters and patterns, and how the build keeps "Read it yourself" text decodable.
- **Options:** None offered (Claude default).
- **Choice:** Pre-K to K (12 weeks): m s a; t p; i n; c o d; g h; e r b; u l f; k j w; v x y z qu; ff ll ss zz; ck and plural s; review. Grade 1 (12 weeks): short vowel review; sh ch tch; th wh ng nk; initial blends; final blends; a_e i_e; o_e u_e e_e; ee ea ai ay; oa ow igh and y at the end; ar or er ir ur; -s -es -ed -ing; two-syllable words. Each week follows Hear it, See it, Blend it, Build it, Read it yourself (WWC foundational-skills practice guide, recommendations 2 to 4). CCSS RF.K.1 to RF.K.4 and RF.1.1 to RF.1.4. The build (phonics.mjs) checks every word in every "Read it yourself" block: it must use only graphemes taught by that week (with traps such as vowel pairs, r- and w-controlled vowels, silent e, soft c and g, and endings on a known base word rejected until taught) or be a Word Spot heart word taught by that week; at least three such blocks a week. Days are tap-only and 10+ minutes with Word Spot sight words (K list, then Grade 1 list).
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-10 (press #92 merged). Plural -s is gated until K week 11 by the checker.
- **Links:** rocket-and-raven-press #92, scripts/course-gen/courses/phonics-prek-k/PLAN.md and SOURCES.md. Related: D123, D124, D125, D241.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D243: Sound Trail course split, series and catalog placement
- **Question:** How the phonics work is packaged and listed.
- **Options:** None offered (Claude default).
- **Choice:** Two Fox & Fern courses (`phonics-prek-k`, band K; `phonics-g1`, band G1) in a new `phonics` series, listed right after Tomorrow Trail on /courses as "Sound Trail: Phonics from Fox & Fern Books", with a new `reading` subject filter. Tomorrow Trail cast, Ferris hosts, Freddy runs Friday games, Saturday is a Sound Hunt at home. 100% free. 70+ new picture icons in the shared Tomorrow Trail icon set; covers and heroes generated in Higgsfield from the cast references.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-10 on learn.lanternlearn.com/courses (press #92) and lanternlearn.com (lanternlearn-site #35).
- **Links:** rocket-and-raven-press #92, lanternlearn-site #35. Related: D240, D242.
1390 decisions.md
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D244: Sound Trail Grade 2 scope and checker extensions
- **Question:** What Sound Trail Grade 2 teaches, and how the decodability check grows to cover it.
- **Options:** None offered (Claude default).
- **Choice:** One 12-week Fox & Fern course, `phonics-g2` ("Sound Trail: Grade 2 Phonics", band G2, series `phonics`). Weeks: review; oo ew ue ie oe; ou oi oy; aw au all al; air are ear eer ore oar; soft c and g, dge; silent letters kn wr gn mb and ph; closed and open syllables; consonant-le; suffixes -er -est -ful -less -ly -ness -y and y to i; contractions; ind ild old olt. CCSS RF.2.3 every week, RF.2.4 on fluency weeks. The checker (phonics.mjs, scope `g2`) adds these graphemes, rejects kn/wr at the start and gn/mb at the end until taught, lets a vowel team before a final soft e pass (goose, house), checks suffixes against a decodable base, and checks contractions from week 11. Same day shape and 10+ minute floor as D242; Grade 2 Word Spot heart words. 36 new shared picture icons.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** All 12 weeks pass the checker (11 to 15 min a day). Known leak: "tiger" and "bigger" pass from week 6 via the soft-g token.
- **Links:** rocket-and-raven-press #94, scripts/course-gen/courses/phonics-g2/PLAN.md. Related: D240, D242, D243.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D245: Story Trail reading comprehension course: name, series and method
- **Question:** What the Fox & Fern reading comprehension course for Grades 2 to 3 is called, where it is listed, and how it teaches.
- **Options:** None offered (Claude default; revisitable).
- **Choice:** "Story Trail: Reading Comprehension" (`story-trail-g2-3`, grades G2 and G3, band G2 caps), a new `story-trail` series listed after Sound Trail on /courses, subject `reading`. Tomorrow Trail cast at the Story Stump; Chris the Coyote is the storyteller, Ferris leads the reading, Freddy runs Friday review, Saturday is a Story Hunt with any book at home. Each week teaches one strategy or text structure (questions, story parts, characters, main topic, steps, problem and solution, cause and effect, word meaning, text features, author's purpose, fables, compare and contrast), following the five recommendations of the WWC practice guide "Improving Reading Comprehension in Kindergarten Through 3rd Grade". Tap-only checks that send the child back to the text. 10+ minutes a day. 100% free.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** scripts/course-gen/courses/story-trail-g2-3/PLAN.md and SOURCES.md. Related: D243, D246.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D246: Story Trail fact policy
- **Question:** What real-world facts a reading comprehension passage may state.
- **Options:** None offered (Claude default).
- **Choice:** Stories and Fern Hollow nonfiction (guides, signs, notes about the made-up world) carry no real-world claims. Real-world nonfiction (weeks 4, 7 and 9) uses only facts already sourced in another course's SOURCES.md, copied with their source row into Story Trail's SOURCES.md. Fables are retold from Aesop (Project Gutenberg eBook #21). Nothing else is stated as fact.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** scripts/course-gen/courses/story-trail-g2-3/PLAN.md. Related: D245.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D247: Math courses: name, series and split
- **Question:** What the new Fox & Fern K-2 math courses are called and how they are split.
- **Options:** None offered (Claude default).
- **Choice:** "Number Trail", series `number-trail`, subject math, Fox & Fern imprint with the Tomorrow Trail cast (Bennie the Bear leads). One 12-week course per grade: `math-k`, `math-g1`, `math-g2`.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** rocket-and-raven-press #100. Related: D248, D249.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D248: Number Trail scope, sequence and method
- **Question:** What the K-2 math courses teach, in what order, and how.
- **Options:** None offered (Claude default).
- **Choice:** Common Core K, 1 and 2 (codes in each course's PLAN.md). The method follows WWC practice guides 18 (Teaching Math to Young Children) and 26 (Assisting Students Struggling with Mathematics): a developmental progression, concrete then pictures then numbers, math words out loud, number lines, story problems, math every day. No timed activities. Left for later: K-2 line plots (2.MD.D.9), Grade 1 data (1.MD.C.4) and composing shapes (1.G.A.2).
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** rocket-and-raven-press #100, scripts/course-gen/courses/math-k/PLAN.md. Related: D247.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D249: Computed math answers
- **Question:** How math answers are kept correct.
- **Options:** None offered (Claude default).
- **Choice:** Every math picture and number question comes from scripts/course-gen/mathviz.mjs, which computes the answer. The build re-checks every question written as a number sentence with one "?" and fails on a wrong answer.
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** rocket-and-raven-press #100. Related: D247.
- **Recovered from:** session transcript ...bcX2KwkF, last seen 2026-10-10.

### D250: Coins and dollars in Grade 2 math
- **Question:** Add a coins week to Grade 2 math (2.MD.C.8), allowing coin and dollar words in math courses?
- **Options:** Leave coins out, keep the money-word ban for kids (recommended) / Allow coin words in math courses and add a coins week.
- **Choice:** Pending; built without coins.
- **Date:** 2026-10-10. **Decided by:** owner (pending). **Status:** Open.
- **Links:** rocket-and-raven-press #100. Related: D247, D248.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D251: Number Trail Grades 3 to 5
- **Question:** How should Number Trail extend past Grade 2, and with what checks?
- **Options:** One 12-week course per grade (math-g3, math-g4, math-g5), all Common Core 3 to 5 clusters, exact computed answers (chosen) / One combined Grades 3 to 5 course / Stop at Grade 2.
- **Choice:** One course per grade, same series, cast and day shape. Sequence follows the CCSS domains per grade (PLAN.md in each course). Sources: CCSS Grades 3 to 5, WWC practice guides 26 (struggling students, K to 6) and 15 (fractions, K to 8). Answers are computed in exact fractions and the build fails on a wrong answer, a second right choice, or a wrong true/false number sentence. Money stays out (4.MD.A.2 uses distance, time, volume and mass instead; see D250).
- **Date:** 2026-10-10. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Courses being written.
- **Links:** rocket-and-raven-press (PR to follow). Related: D247, D248, D249, D250.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D252

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `number-trail-math-d247`
- **Notes**:
  - Possible next:** Story Trail Grade 4-5, or math 6-8. Next free decision number in this thread's block: D252.
  - [number-trail-math-d247](number-trail-math-d247.md): Number Trail K-5 math live (press #100, #101), mathviz calcQ, D247-D251, D250 coins open; next free D252

### D259

- **Status**: reconstructed (see notes)
- **Source**: memory `project-history-notes`, memory `sound-trail-phonics-d179`
- **Notes**:
  - AI Explorers/Kitchen/Phonics thread: D240-D259.
  - Decision numbers: coordinator gives each thread its own block; this thread owns D240-D259 (next free D247). See [[applied-ai-d168]].

### D260

- **Status**: reconstructed (see notes)
- **Source**: memory `project-history-notes`
- **Notes**:
  - Site content thread: D260-D279.

### D279

- **Status**: reconstructed (see notes)
- **Source**: memory `project-history-notes`
- **Notes**:
  - Site content thread: D260-D279.

### D280: Fourth high-school math course
- **Question:** With Algebra 2 9-12 live, which course does the expansion thread build next?
- **Options:** Precalculus Grades 9 to 12 under Rocket & Raven with the high-school crew, finishing the high-school math line from the CCSS (+) standards and reusing the algebra, quadratic, geometry and Algebra 2 helpers (recommended) / Biology 9-12 under Rocket & Raven (NGSS HS-LS, a fact-sourcing pass first) / Civics and Government 6-8 under Rocket & Raven (C3 Framework and public-domain documents, a sourcing pass first) / Pause and wait for direction.
- **Choice:** Precalculus Grades 9 to 12, `precalculus-g9-12`, series `precalculus`, subject math, Rocket & Raven, band G6+, grade band G9-12 (D202), 12 weeks, about 20 minutes a day, Saturday "Dock Day", cast Comet, Wren and Nova (D225). Weeks: The Complex Plane; Every Polynomial Factors; Rational Functions; Inverses Everywhere; Tangent, Symmetry and the Turn; The Addition Formulas; Inverse Trig and the Water Wave; Laws of Sines and Cosines; Ellipses and Hyperbolas; Vectors; Matrices; Counting, Expected Value and Regatta Day. Running thread: the Boathouse, the old rowing shed on the lake that the crew readies for a spring Regatta Day; every week's math makes a piece of the regatta work; the student keeps a Boathouse Log. The card was posted in the project chat as D280; a different tap switches the course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-11. Twelve weeks, 72 days at 18 to 23 minutes, every number answer computed by the helpers, per-week sources merged into SOURCES.md. Course page https://lanternlearn.com/courses/precalculus-g9-12, learner app https://learn.lanternlearn.com/courses/precalculus-g9-12.
- **Links:** rocket-and-raven-press #116 (merged), lanternlearn-site #56, rocketandraven-site #55, lantern-ui #109. Related: D145, D202, D218, D281, D225.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D281: Precalculus method, scope and fact policy
- **Question:** How the fourth high-school math course is built.
- **Options:** None offered (Claude default).
- **Choice:** Method from the WWC algebra practice guide (solved problems to study, the structure of expressions, comparing solution strategies) with Monday worked examples and Thursday derivations as ordered steps. Scope: the CCSS high-school (+) standards from N-CN, N-VM, A-APR, A-REI, F-IF, F-BF, F-TF, G-SRT, G-GPE, S-CP and S-MD plus the parent codes they extend, no `.a` sub-codes; Algebra 2 9-12 (D218) and Geometry 9-12 (D216) are the feeders and each prerequisite is reviewed in a worked example. Every number question and picture comes from the math helpers (mathviz, mathviz68, mathvizalg, mathvizquad, mathvizhsgeo, mathvizalg2 and the new mathvizprecalc: exact surd trigonometry at multiples of 15 degrees, conjugates, moduli, quotients and polar form, factoring over the complex numbers, the Binomial Theorem and Pascal's triangle, rational expressions and rational function features, inverses of rational and exponential rules, the addition and double-angle formulas, inverse trig and trigonometric equations, the Laws of Sines and Cosines, ellipse and hyperbola equations with foci, vectors, 2 by 2 matrices with determinants, inverses and transformations, permutations, combinations and expected value). Fact policy: no facts about the world, every data set the crew's own made-up Boathouse log (no real current, tide, boat speed, lake or sunrise), no money words, nothing eaten. Life vests on the water and a grown-up on the dock or a ladder. No dashes.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Applied in all twelve weeks; check-weeks reports 0 rule errors and 0 short days; build passed CI.
- **Links:** rocket-and-raven-press #116 (merged). Related: D280, D219, D217, D249.
16:| Later | High school | CS and AI electives aligned to state CS graduation requirements and AP CS Principles, with a certificate and a transcript line. Core credits only once accreditation is decided. Algebra 1 9-12 live (D214), the first high-school math course. Geometry 9-12 live (D216), the second. Algebra 2 9-12 live (D218), the third. Precalculus 9-12 live (D280), the fourth. | Ten states require a CS credit (North Carolina and Louisiana from 2026-27). About 176,000 AP CSP exam takers in 2025. Secular high school programs found are all paid. |
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D282: Fifth high-school math course
- **Question:** With Precalculus 9-12 live, which course does the expansion thread build next?
- **Options:** Statistics Grades 9 to 12 under Rocket & Raven with the high-school crew, covering the CCSS S-ID, S-IC, S-CP and S-MD standards with the (+) codes and reusing the Algebra 2 and Precalculus helpers (recommended) / Biology 9-12 under Rocket & Raven (NGSS HS-LS, a fact-sourcing pass first) / Civics and Government 6-8 under Rocket & Raven (C3 Framework and public-domain documents, a sourcing pass first) / Pause and wait for direction.
- **Choice:** Statistics Grades 9 to 12, `statistics-g9-12`, series `statistics`, subject math, Rocket & Raven, band G6+, grade band G9-12 (D202), 12 weeks, about 20 minutes a day, Saturday "Track Day", cast Comet, Wren and Nova (D225). Weeks: Shape, Center and Spread; Outliers and the Normal Model; Two-Way Tables; Scatter Plots and Lines of Fit; Correlation and Causation; Samples, Surveys and Studies; Does the Model Fit?; Margin of Error; Comparing Two Treatments; Probability Rules; Counting and the Multiplication Rule; Random Variables, Expected Value and Race Day. Running thread: the Lantern Loop, the community center's first spring fun run that the crew organizes; every week's statistics makes a piece of Race Day work; the student keeps a Run Log. The card was posted in the project chat as D282; a different tap switches the course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Scaffold, art and helpers pushed (rocket-and-raven-press #117); twelve weeks being written.
- **Links:** rocket-and-raven-press #117, lanternlearn-site and rocketandraven-site PRs to follow. Related: D145, D202, D280, D283, D225.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D283: Statistics method, scope and fact policy
- **Question:** How the fifth high-school math course is built.
- **Options:** None offered (Claude default).
- **Choice:** Method from the WWC algebra practice guide (solved problems to study, the structure of formulas, comparing solution strategies) with Monday worked examples and Thursday procedures and derivations as ordered steps. Scope: all of CCSS S-ID, S-IC, S-CP and S-MD including the (+) codes in S-CP.B and S-MD, parent codes only; Algebra 1 (D214), Algebra 2 (D218) and Precalculus (D280) are the feeders and each prerequisite is reviewed in a worked example. Every number question and picture comes from the math helpers (mathviz68 displays, mathvizalg2 normal model, two-way tables, study types, margins and simulation, mathvizprecalc counting and expected value, and the new mathvizstats: shape and spread, the 1.5 IQR outlier rule, normal counts, joint, marginal and conditional relative frequencies, least-squares lines, residuals and the correlation coefficient, bias and study types, binomial models and the 2-standard-deviation consistency rule, re-randomization fractions and the 5% rule, set, addition, multiplication and conditional rules, combinations, empirical distributions and a worn-tire check in place of medical testing). Standard deviation divides by n; the margin of error is the crew's rule 2√(p(1 - p)/n). Fact policy: no facts about the world, every data set the crew's own made-up Run Log (no real race, record, survey, study, health claim or test accuracy; the standards' own examples of lung cancer, TV sets, medical tests and hockey goalies are replaced with crew situations), no money or betting words, nothing eaten, running only on the park loop with a grown-up aware. No dashes.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Applied in all twelve weeks; per-week CCSS quotes and "Left out" notes are in the course's SOURCES.md. One deviation from PLAN.md: the standard deviation procedure is week 1 Thursday's derivation and the median-resists-an-outlier proof moved to week 2 Thursday.
- **Links:** rocket-and-raven-press #117 (merged). Related: D282, D281, D219, D249.
9:## Entry format
25:## Open
33:## Log
- **Recovered from:** session transcript ...6f4sz4Hv, last seen 2026-10-11.

### D284: Grades 6 to 8 QA and polish pass
- **Question:** How the QA and polish pass Chris chose on the D212 card covers the ten live Grades 6 to 8 courses (Weather Lab, Matter Lab, Sports Physics, Cells and Systems, Earth and Space, Ratios and Data, Expressions and Equations, Geometry and Measurement, Reading and Writing, AI Explorers 6-8).
- **Options:** None offered (Claude default).
- **Choice:** Rule checks and minute audit on every week; a scan of the built workbooks for garbled text and risky answer keywords; a full read of every graded item and lesson fact against each course's SOURCES.md; every week page checked live at phone width. Fix in place without new courses or new art. Grader default: a number keyword now respects sign and fractions, so "-6", "negative 6" and "minus 6" no longer pass for 6 and "11/2" no longer passes for 1/2; typographic minus signs, "18,000" and ".8" are read as plain numbers. Short word keywords that matched wrong answers (balance in unbalanced, metres in kilometres, one in none, no in not sure) are fixed by rewording the item, not by changing the grader, so other courses are untouched. Prompt narration ("?." joins) is left alone so recorded audio is not re-made for every course.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Done 2026-10-11: rocket-and-raven-press #120 merged (CI green). It also fixed ci.yml, which had stopped parsing after the Statistics scaffold, and a share-preview test the home page change (rocket-and-raven-press #119, D300) had broken.
- **Links:** rocket-and-raven-press #120. Related: D212, D202, D39.
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

> **Number conflict:** another thread also drafted D284 (last seen 2026-10-11). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D284: First high-school science course
> - **Question:** With Statistics 9-12 live and every CCSS math band covered, which course does the expansion thread build next?
> - **Options:** Biology 9-12 under Rocket & Raven with the high-school crew, NGSS HS-LS1 to HS-LS4, every fact sourced (recommended) / Civics and Government 6-8 (C3 Framework and public-domain documents, a sourcing pass first) / Chemistry 9-12 (NGSS HS-PS1, building on Matter Lab 6-8) / Pause and wait for direction.
> - **Choice:** Biology Grades 9 to 12, `biology-g9-12`, series `biology`, subject science, Rocket & Raven, band G6+, grade band G9-12 (D202), 12 weeks, about 20 minutes a day, Saturday "Field Day", cast Comet, Wren and Nova (D225). Weeks: Systems in Layers; Keeping Balance; DNA, Chromosomes and Proteins; Dividing and Specializing; Light into Sugar, Sugar into Bodies; Releasing Energy; Carbon's Round Trip and the Energy Pyramid; How Many Can Live Here; Stable, Changing, Together; Variation and Chance; Evidence and Selection; Adaptation, Change and the Pond Yard Plan. Running thread: the Pond Yard, a community center courtyard garden and old pond the crew brings back over the season; the student keeps a Field Notebook; week 12 designs and simulates a biodiversity plan. The card was posted in the project chat as D284; a different tap switches the course.
> - **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
> - **Progress:** Scaffold, art, HS-LS allow-list and registrations pushed (rocket-and-raven-press #118); twelve weeks being written.
> - **Links:** rocket-and-raven-press #118, lanternlearn-site and rocketandraven-site PRs to follow. Related: D145, D202, D204, D282, D285.

### D285: Biology method, scope and fact policy
- **Question:** How the first high-school science course is built.
- **Options:** None offered (Claude default).
- **Choice:** Scope: all 24 NGSS HS-LS performance expectations (HS-LS1-1 to HS-LS4-6), taught inside their clarification statements and assessment boundaries (no biochemistry of protein synthesis, no steps of mitosis or meiosis to memorize, no specific chemical steps of photosynthesis or respiration, no Hardy-Weinberg or allele-frequency calculations); the codes were checked on the nextgenscience.org DCI arrangement pages and added to the course-gen allow-list. Method as in Cells and Systems 6-8 (D204): Monday phenomenon with the crew, Tuesday sourced science, Wednesday Field Lab with a safety callout, Thursday real data or a real line of evidence read as a table, Friday evaluate a claim and review, Saturday Field Day. Fact policy: "no source, no fact": every fact is quoted from a page the writer opened (OpenStax Biology 2e or Concepts of Biology, MedlinePlus Genetics, the NHGRI glossary, the National Park Service, NASA science, USDA ARS, nextgenscience.org) in the week's sources notes, merged into SOURCES.md; the crew's counts and readings are made-up Pond Yard data and the lessons say so; no medical or health advice, no diet claims, no human reproduction anatomy, no money words, nothing eaten. "Blood" stays restricted (D142; the lessons say vessels or fluid); "die", "extinct" and "extinction" are allowed where HS-LS4-5 uses them. Mathematics stays at proportional reasoning, averages, trends, simple probability and graphs, with every number answer computed in code or by a math helper (D249). No dashes.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Applied by the week writers.
- **Links:** rocket-and-raven-press #118. Related: D284, D204, D283, D249.
"""
open(p,'w').write(s)
r='roadmap.md'; t=open(r).read().replace("Statistics 9-12 live (D282), the fifth.","Statistics 9-12 live (D282), the fifth. Biology 9-12 in progress (D284), the first high-school science course.",1); open(r,'w').write(t)
EOF
git diff --stat && git add -A && git -c user.name=cbrock84 -c user.email=chris.brock@drummond.com commit -q -m "$(cat <<'EOF'
Log D284 and D285: Biology Grades 9-12

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01J7b3YJsHNN3P5q55Y3SfrQ
EOF
)" && git push -q -u origin claude/project-thread-kugb9s 2>&1 | tail -1; git rev-parse HEAD
- **Recovered from:** session transcript ...55Y3SfrQ, last seen 2026-10-11.

### D286

- **Status**: reconstructed (see notes)
- **Source**: memory `statistics-g9-12-d282`
- **Notes**:
  - ([[biology-g9-12-paused-d285]]). Next free in block: D286.

### D299

- **Status**: reconstructed (see notes)
- **Source**: memory `precalculus-g9-12-d280`, memory `project-history-notes`
- **Notes**:
  - Decision block for this thread: D281-D299 (coordinator, 2026-10-11).
  - Expansion thread: D200-D219, then D281-D299 (D280 = Precalculus card, 2026-10-11).

### D300: Launch home pages: free, K-12, find-your-grade chips
- **Question:** The launch priority (Chris, 2026-10-11) is getting families in. The learn.lanternlearn.com home page headline and description didn't say free and described only kindergarten; How it works said weeks unlock one at a time; lanternlearn.com said 15+ courses for K to Grade 6+; foxandfernbooks.com still described a workbook publisher. How should the home pages present the catalog?
- **Options:** Keep it (recommended) / Drop the grade row / Revert all copy.
- **Choice:** Say "free" and "kindergarten through high school" in every home page title, description and hero; use the round "60+ courses" (D147); describe Fox & Fern as free phonics, reading, math and life-skills courses for pre-K to Grade 5; say every week is open from day one (D139); add a "Find your kid's grade" chip row (K, 1 to 5, 6-8, 9-12, Adults) under the learn home hero linking to the catalog's grade filter. The D122 featured row is unchanged.
- **Date:** 2026-10-11. **Decided by:** owner (tapped Keep it on the card, 15:35 UTC). **Status:** Done.
- **Progress:** Live on learn.lanternlearn.com, lanternlearn.com and foxandfernbooks.com 2026-10-11.
- **Links:** rocket-and-raven-press, lanternlearn-site, foxandfernbooks-site (rocket-and-raven-press #119, lanternlearn-site #59, foxandfernbooks-site #21, lantern-ui #112, all merged). Related: D122, D139, D147, D202.
- **Recovered from:** session transcript ...T8qvQEJL, last seen 2026-10-12.

### D301: How to bring Human Atlas into Body Lab
- **Question:** Chris asked whether Human Atlas (github.com/ashemag/human-atlas, a 3D anatomy viewer) can be embedded in the Body Lab courses. Iframe the public demo, vendor the whole app, or port a kid-safe part of it?
- **Options:** Iframe the public demo (third-party host, full adult model including genitals, 33 MB download, can change anytime); vendor the full app (same content and size problems, React 19 app with its own build); port a small, self-hosted viewer with a whitelisted set of structures per lesson.
- **Choice:** Port. A self-hosted viewer at learn.lanternlearn.com/body-atlas/ (three.js, no third-party requests) loads a per-lesson model built from a whitelist; reproductive anatomy, skin and hair are blocked in the build script. First model: digestion (2.4 MB). New `model3d` lesson block.
- **Date:** 2026-10-11. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Proof of concept in Body Lab 3-5, week 6 Thursday, in a draft PR. Licenses: app code MIT, geometry BodyParts3D CC BY 4.0 (credited in the viewer and public/body-atlas/ATTRIBUTION.md). The source has no lung or whole-liver meshes, so lungs (week 5) cannot use it.
- **Links:** rocket-and-raven-press #121.
- **Recovered from:** session transcript ...T8qvQEJL, last seen 2026-10-12.

### D302: Ship the 3D body model in Body Lab?
- **Question:** Merge the D301 proof of concept (one 3D model in Body Lab 3-5 week 6 Thursday) now, or wait until after launch?
- **Options:** Ship in one lesson now, more models after launch (Recommended); hold the PR until after launch; drop it.
- **Choice:** Ship now (Chris, card tap and "Merge" in the thread, 2026-10-11).
- **Date:** 2026-10-11. **Decided by:** owner. **Status:** Done.
- **Links:** rocket-and-raven-press #121.
- **Recovered from:** session transcript ...T8qvQEJL, last seen 2026-10-12.

### D303: Keep Cloudflare Web Analytics on the lanternlearn.com sites
- **Question:** Keep Cloudflare Web Analytics on the lanternlearn.com sites?
- **Options:** Not recorded.
- **Choice:** Keep it.
- **Date:** 2026-10-11. **Decided by:** owner (card tap, 21:09). **Status:** Done.
- **Progress:** Logged late: the thread that asked could not commit the entry at the time.
- **Links:** Related: D2, D119.
- **Recovered from:** session transcript ...wnGvKgT8, last seen 2026-10-15.

> **Number conflict:** another thread also drafted D303 (last seen 2026-10-11). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D303: Cloudflare Web Analytics on the lanternlearn.com sites
> - **Question:** The live sites, the Body Lab 3D viewer included, load Cloudflare's visitor-stats script (Cloudflare Web Analytics, static.cloudflareinsights.com), which sits against the no-tracking goal for the apps. Keep it or turn it off?
> - **Options:** Keep it running; turn it off in Cloudflare.
> - **Choice:** Keep it running. No site change.
> - **Date:** 2026-10-11. **Decided by:** owner (card in the project chat). **Status:** Done.
> - **Links:** found while shipping D302 (rocket-and-raven-press #121).
> """
> open(p,'w').write(s)
> EOF
> git commit -qam "Log D303: keep Cloudflare Web Analytics
> 
> Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
> Claude-Session: https://claude.ai/code/session_011qXN4WKT4HUT17UjP1b18p" && git push -q -f -u origin claude/project-thread-y22cg8 2>&1 | tail -1; git log --oneline -1

### D304: Save a signed-in parent's work when no learner is picked
- **Question:** Chris signed in and finished an exercise, but nothing saved (2026-10-12). Saving needs a selected kid profile (the `rr_active_kid` cookie). A parent signing in on a new device, or one who never made a profile, had none, so the lesson treated them as a guest and told them to sign in. What should happen?
- **Options:** Use the parent's first profile, or make a default "Learner" profile when they have none, and save (recommended); make the parent create a profile before any lesson saves; keep guest behavior.
- **Choice:** Use the first profile, or create "Learner" (renamable from the dashboard) on the first graded or autosaved work. Sign-in also points the cookie at the account's first profile, or clears a cookie left by another account. Just opening a lesson creates nothing. The guest "sign in" link now returns to the lesson.
- **Date:** 2026-10-12. **Decided by:** owner (tapped Auto profile on the card, 15:17 UTC). **Status:** Done.
- **Progress:** Live 2026-10-12 (rocket-and-raven-press #122 merged).
- **Links:** rocket-and-raven-press #122 (src/lib/kidAuth.ts, api/grade.ts, api/save.ts, api/auth/verify.ts).
- **Recovered from:** session transcript ...d8KfLihM, last seen 2026-10-12.

### D305: How removing a kid profile works
- **Question:** Chris asked for parents to rename, delete and edit kid profiles (2026-10-12). Rename, grade and region already existed; the Remove button pointed at an endpoint that didn't exist. Should removal be immediate or recoverable?
- **Options:** Remove immediately after a confirm prompt, deleting the profile's progress and saved work (recommended); keep it 30 days like account deletion; hide it and keep the data.
- **Choice:** Remove immediately after the confirm prompt. Also: avatar can be changed, the dashboard links to each profile, and the profile page lists courses the kid started.
- **Date:** 2026-10-12. **Decided by:** Chris (card, 16:31 UTC; confirmed the Claude default). **Status:** Done. **Progress:** live on learn.lanternlearn.com 2026-10-12.
- **Links:** rocket-and-raven-press #123 (src/pages/api/kids/delete.ts, src/pages/kids/[id].astro). Related: D304.

=== D166
- **Recovered from:** session transcript ...Gtxbh2L6, last seen 2026-10-13.

### D306: Where the shared source catalog lives
- **Question:** Chris asked to review 51 free educational sites (an r/Homeschooling "50 free resources" post plus morelessonslessplanning.com) for borrowable content and for our educational sources catalog. No central catalog existed; each course keeps its own `SOURCES.md`. Where should the catalog go?
- **Options:** A new `standards/source-catalog.md` in lantern-ui, next to the content standards (recommended); a data file in rocket-and-raven-press; only per-course `SOURCES.md`.
- **Choice:** `standards/source-catalog.md`, grouped Reuse, Fact source, Link only and Avoid, with each site's license URL and the courses it fits. Content standards section 4 points to it. Course facts still go in each course's `SOURCES.md`.
- **Date:** 2026-10-12. **Decided by:** Claude (default). **Status:** Done.
- **Links:** standards/source-catalog.md. Related: D307.
- **Recovered from:** session transcript ...d8KfLihM, last seen 2026-10-12.

### D307: Adapting NonCommercial-licensed material
- **Question:** Code.org (now CodeAI) curriculum, Exploratorium Science Snacks, PhET sims published since 2026-03-29 and some Common Sense Media items are licensed NonCommercial (NC), several also ShareAlike (SA). Our courses are free and ad-free but run by Chris Brock LLC. Do we adapt NC material?
- **Options:** Link only until a licensor confirms in writing (recommended); treat our free, ad-free courses as noncommercial and adapt, with SA material in marked blocks; never use NC material.
- **Choice:** Treat our free, ad-free courses as noncommercial and adapt NC material now, with the credit each license asks for. ShareAlike material goes in a clearly marked block carrying the same license. NoDerivatives (ND) material stays link only.
- **Date:** 2026-10-12. **Decided by:** owner (card tap, 20:10 UTC). **Status:** Done.
- **Links:** standards/source-catalog.md. Related: D306.
- **Recovered from:** session transcript ...wnGvKgT8, last seen 2026-10-15.

### D308: How the foundation source list is rebuilt
- **Question:** Chris's original `sources.json` (June 2026, Pre-K to Grade 5, six subjects) was never committed and later versions were lost. He asked for it to be rebuilt with newer data and columns and made the base for all content. How should the rebuild work?
- **Options:** Keep the original verbatim and generate v2 from it plus what the live courses already cite, with a builder script (recommended); hand-write a new list from scratch; keep only the original.
- **Choice:** `standards/sources-v1-2026-06.json` is the untouched original. `standards/sources.json` (v2) is generated by `scripts/build_sources.py`: every v1 entry kept with new columns (publisher, kind, frameworks, reuse, license, cited_by, origin, url_status); grade ids 6th_8th, 9th_12th and adult and subjects coding_cs, ai_literacy, engineering_technology, health_body, nutrition_cooking and life_skills added from the live courses' cited pages; `_courses` maps each course to its keys and flags untraced content; `_open_resources` carries the source catalog with licenses. CLAUDE.md now requires content to trace to it.
- **Date:** 2026-10-12. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** v2 built: 85 keys, 725 sources, 61 courses mapped. 16 courses are flagged: 14 have no SOURCES.md (Code Crew K to G6+, Backyard Explorer, Home Helpers, Inside the Machine, Tomorrow Trail) and 2 cite sites not yet judged authoritative (Bike Shop, Everyday Machines). Seven v1 links return 404 and need replacements from the same publisher. 2026-10-12: audits for 15 courses merged (press #126); 3 still flagged: Home Helpers K-2 and 3-5 (audit in progress) and Bike Shop (tire pressure range, see D309). After D309 (press #128): 0 flagged.
- **Links:** standards/sources.json, standards/sources-v1-2026-06.json, scripts/build_sources.py. Related: D306, D307.
- **Recovered from:** session transcript ...CU4VGoB5, last seen 2026-10-15.

### D309: Unverified lesson lines found by the source audits
- **Question:** The audits of the 16 flagged courses (D308) found lesson lines no authoritative page supports. Wrong or unsafe ones are fixed in press #126 (fish washed with soap, wrong CSTA codes, moon at night only, owls, the square). About 60 low-risk lines remain (for example "A raincoat keeps you dry"), plus Bike Shop's tire "pressure range", which only a tire maker's FAQ supports. How should they be handled?
- **Options:** Fix wrong lines now and list the rest under "Needs a fix" in each SOURCES.md, sourced after launch (recommended); source or rewrite every line now; fix only the unsafe lines.
- **Choice:** Source or rewrite every line now ("Source all now"), including Bike Shop's tire pressure lesson, so every flagged course is fully traced. Chris then wrote "Ok great. Please merge/deploy when done." (project chat, 22:09 UTC).
- **Date:** 2026-10-12. **Decided by:** owner (card tap, 22:00 UTC). **Status:** Done.
- **Progress:** The project-chat card was posted labeled "D308" by mistake (D308 was already used); this entry is that card. The pass covers about 210 lines (Backyard Explorer, Inside the Machine, Tomorrow Trail, Code Crew K-2, Bike Shop) plus the Home Helpers audit findings. 2026-10-12: all 262 "Needs a fix" bullets across 10 courses are marked FIXED (D309) in their SOURCES.md, each sourced as written or reworded to match an opened page; Home Helpers K-2 and 3-5 audits added. Bike Shop week 4 now teaches the recommended pressure printed on the sidewall and never above the maximum (16 CFR 1512.10). Rebuilt sources.json: 0 flagged courses.
- **Links:** rocket-and-raven-press #126, #128. Related: D308.
- **Recovered from:** session transcript ...CU4VGoB5, last seen 2026-10-15.

### D310: Fix the still-valid Codex review findings
- **Question:** Fix the 33 still-valid Codex review findings now?
- **Options:** Fix all, one PR per repo, P1s first (recommended) / P1 only, leave P2s for after launch / Hold, report only.
- **Choice:** Fix all.
- **Date:** 2026-10-13. **Decided by:** owner (card, 15:25 UTC; confirmed "Go" in thread 16:08 UTC). **Status:** Decided.
- **Progress:** Report at /mnt/project-files/reviews/codex-findings-2026-10-13.md. rocketandraven-site #57 and lanternlearn-site #60 merged. rocket-and-raven-press #129 open (15 of 17 fixed; bike-tire wording kept per D309 sources; caption timings not used). lantern-ui fixes in this PR: build_sources.py keeps every cited page (no per-key cap) and no longer treats json.org as a standards body; SeoHead loads the imprint skin's font stylesheet; roadmap.md analytics wording; decision-log corrections (D42, D50, D53, D67, D72, D122, D145, D166, D305).
- **Links:** rocketandraven-site #57, lanternlearn-site #60, rocket-and-raven-press #129. Related: D309.
- **Recovered from:** session transcript ...CU4VGoB5, last seen 2026-10-15.

### D311: Metricool web tracking on lanternlearn.com
- **Question:** Chris asked for Metricool's tracking script on the Lantern Learn marketing site. Where does it go, and what does the privacy page say?
- **Options:** Shared layout head via `site.analytics.metricoolHash` in `SeoHead`, so every page (blog posts included) gets it and other sites can opt in (recommended); paste the snippet into lanternlearn-site's own layout only (misses blog posts, which use the shared ArticleLayout).
- **Choice:** `SiteConfig.analytics.metricoolHash` renders Metricool's loader in the shared `SeoHead`. lanternlearn.com sets it; the learn app and imprint sites are unchanged. lanternlearn.com/privacy names Metricool alongside Google Analytics 4 and Cloudflare Web Analytics (D303). No CSP header is set on lanternlearn.com, so nothing blocks tracker.metricool.com.
- **Date:** 2026-10-15. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Live 2026-10-15: every lanternlearn.com page loads the tracker.
- **Links:** lantern-ui #126, lanternlearn-site #61. Related: D2, D303.
984:- **Choice:** The shell tags its user agent `LanternLearnApp/<version>`. In app mode: no GA4, Meta Pixel or consent banner; no store, checkout, pricing or marketing links; every link out, mailto, legal page and settings screen sits behind a native parental gate; start at /dashboard. The websites keep GA4 as decided in D2.
1486:- **Choice:** One Rocket & Raven course in the Code Crew series (Mission Commander rank): Data and Society Grades 9 to 12 (`data-society-g9-12`, G6+ reading level), 12 weeks, about 20-minute days (10+ enforced), a Wednesday Count Lab, Impact Friday and a Saturday Mission Quest. It is unplugged, uses only small made-up data sets tallied and graphed by hand (the one exception is the tightly limited Saturday family opinion tally in D223), and needs no accounts, apps, spreadsheets or AI tools. Running thread: Commons Count, the crew's survey of the members of Starling Commons, a made-up community maker hall, from question to consent, collection, storage, cleaning, graphs, typical values, a dice simulation, a bias audit and a data story. Members are known only by invented IDs. It practices 14 CSTA 2017 Level 3A and 3B Data & Analysis and Impacts of Computing standards and covers AP CSP Big Ideas 2 and 5, worded per D177. Every fact comes from the course's SOURCES.md (CSTA, AP CSP CED, NCES Kids' Zone, NIST/SEMATECH e-Handbook, Census Bureau pages).
1510:- **Choice:** Week 12 may name Title 13 as the source words it. No other law is named, and consent is taught as an ethical habit, not a legal rule. Children's privacy law is left out because its source pages could not be opened to verify.
- **Recovered from:** session transcript ...CU4VGoB5, last seen 2026-10-15.

### D312: Cookie consent banner on the marketing sites
- **Question:** Chris asked whether the sites have a consent banner and to add one if not. The learn app already had one (site setting on); lanternlearn.com, rocketandraven.com and foxandfernbooks.com loaded GA4 (and Metricool on lanternlearn.com, D311) with no consent. How should the banner work?
- **Options:** One shared banner in `@lanternlearn/ui` for every site with a tracker: GA4 starts in Consent Mode with analytics storage denied, Metricool waits, and both start only after "Allow analytics"; shown to every visitor; equal "No thanks" and "Allow analytics" buttons; a "Cookie settings" footer button reopens it (recommended); region-only banner (EU/UK), with tracking on by default elsewhere; a notice-only banner with tracking on.
- **Choice:** The shared opt-in banner, for every visitor. Cloudflare Web Analytics is cookieless and is not gated. The choice is stored per domain for a year (`ll_consent` cookie plus localStorage). Each site's privacy page says analytics cookies are set only after consent. The learn app keeps its own banner (two toggles, `rr_consent`).
- **Date:** 2026-10-15. **Decided by:** owner (asked for the banner); opt-in for everyone is Claude (default). **Status:** Decided.
- **Links:** lantern-ui `ConsentBanner.astro`, `SeoHead.astro`. Related: D2, D303, D311.
- **Recovered from:** session transcript ...CU4VGoB5, last seen 2026-10-15.

### D313: "Fox & Fern", not "Fox & Fern Books"
- **Question:** Chris asked to drop "Books" from the imprint name everywhere, matching "Rocket & Raven".
- **Options:** Rename every user-facing mention (site copy, page titles, JSON-LD, RSS, manifests, certificates, logo alt text) and keep the domain foxandfernbooks.com, the hello@foxandfernbooks.com address and repo names (recommended); also move to a new domain.
- **Choice:** Rename user-facing text only. Domains, email addresses, repo names and the names of existing Canva designs stay as they are. Past entries in this log keep the old name as written.
- **Date:** 2026-10-15. **Decided by:** owner. **Status:** Decided.
- **Links:** lantern-ui `network.ts`, `brand.ts`.
- **Recovered from:** session transcript ...CU4VGoB5, last seen 2026-10-15.

### D314: No workbooks or PDF downloads on foxandfernbooks.com
- **Question:** foxandfernbooks.com still listed the Tomorrow Trail (formerly Summer Bridge) activity workbooks with covers, inside-page previews and "Download free printable pages" PDF links (hosted on catbox.moe). Chris: Tomorrow Trail is online course content only, with no downloadable or purchasable workbooks. What goes?
- **Options:** Remove the series page, the seven book pages, the cover and preview images, the sample-PDF links and the "why we made the workbooks" post; 301 the old URLs to the Fox & Fern courses; rewrite blog calls to action to point at the free courses (recommended); hide the PDF buttons only.
- **Choice:** Remove all of it and redirect. The home page lists the Fox & Fern courses instead. The PDFs themselves were anonymous catbox.moe uploads with no delete key on record, so they can't be deleted at the host; nothing on any Lantern Learn site links to them any more.
- **Date:** 2026-10-15. **Decided by:** owner. **Status:** Decided.
- **Links:** foxandfernbooks-site. Related: D102, D104.
- **Recovered from:** session transcript ...CU4VGoB5, last seen 2026-10-15.

### D315: No "Live now" badges
- **Question:** Chris: if a course is listed it's implied it's live, so remove "Live now" badges and use a badge only for "Coming soon".
- **Options:** Remove every "Live now" / "Live" badge and status line, keep "Coming soon" (recommended); keep them.
- **Choice:** Removed on the learn app course pages and home page, and on rocketandraven.com (home rank cards, Code Crew page, grade pages). "Coming soon" stays where a course isn't open yet.
- **Date:** 2026-10-15. **Decided by:** owner. **Status:** Decided.
- **Links:** rocket-and-raven-press, rocketandraven-site.
- **Recovered from:** session transcript ...CU4VGoB5, last seen 2026-10-15.

### D316: Unreadable text (contrast sweep)
- **Question:** Chris reported the "Listen to the story" button was brown on dark green and asked for a sweep of every page for unreadable text.
- **Options:** Fix every failing spot found by an automated WCAG AA contrast check of every sitemap page on the four sites plus two workbook days of every course, and give skins explicit "text on fill" colors so new pages inherit readable pairs (recommended); fix the one button.
- **Choice:** Automated sweep and fix. Root cause: Fox & Fern and Lantern Learn workbook skins put the ink color on their green and violet fills. Skins now set `--on-green` / `--on-cyan`; the navy day header, top bar and table headers take light accents; magenta labels use dark text; course page titles use the heading color; Fox & Fern site accent and small orange text darkened.
- **Date:** 2026-10-15. **Decided by:** owner. **Status:** Decided.
- **Links:** rocket-and-raven-press, foxandfernbooks-site.
1815:### D312: Cookie consent banner on the marketing sites
1822:### D313: "Fox & Fern", not "Fox & Fern Books"
1829:### D314: No workbooks or PDF downloads on foxandfernbooks.com
1836:### D315: No "Live now" badges
1843:### D316: Unreadable text (contrast sweep)
25:## Open
26-
27-| ID | Question | Options | Notes |
28-| --- | --- | --- | --- |
29-
30-## Log
- **Recovered from:** session transcript ...CU4VGoB5, last seen 2026-10-15.

### D317: Pinterest boards (revisits D75)
- **Question:** Which Pinterest boards should Lantern Learn create so Metricool can pin launch graphics and videos? D75's boards predate the K-12 catalog and were never created.
- **Options:** 4 boards by parent search topic (recommended); keep D75's 4 boards; one "Lantern Learn" board.
- **Choice:** 4 boards: Free Online Courses for Kids, Coding for Kids, Homeschool Curriculum Ideas, Homeschool High School. Each pin goes to the board matching its topic. Replaces D75.
- **Date:** 2026-10-15. **Decided by:** owner. **Status:** Decided.
- **Progress:** Chris creates the boards on Pinterest (Metricool can't create boards; Make's Pinterest connection is expired). Then the 7 launch pins get scheduled in Metricool.
- **Links:** /mnt/project-files/launch/metricool-drafts.md.
- **Recovered from:** session transcript ...7TsNFuGs, last seen 2026-10-17.

### D318: Course pages set up for search
- **Question:** How should every course page be set up so parents searching for things like "free 3rd grade science curriculum" find it?
- **Options:** Generate each course's search title, description and structured data from its metadata on both sites (recommended); hand-write copy for each of the 61 courses; leave the pages as they are.
- **Choice:** Generate from metadata. Titles lead with "Free", the grade and the subject ("Free 3rd Grade Science Course | Science Launch Grade 3 | Lantern Learn"). Descriptions open with the course length and grade, followed by the tagline. Course JSON-LD carries isAccessibleForFree, educationalLevel, a price-0 Offer, an online CourseInstance (one week at a time) and a BreadcrumbList. The learn app's home page adds a WebSite block. lanternlearn.com canonicals use the trailing-slash URLs the host serves (the slashless form 308-redirects). Both sites keep their own self-canonical course pages.
- **Date:** 2026-10-16. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Merged 2026-10-16 (press #133, lanternlearn-site #63, lantern-ui #131). Next: Chris adds lanternlearn.com to Google Search Console and submits both sitemaps.
- **Links:** [rocket-and-raven-press #133](https://github.com/cbrock84/rocket-and-raven-press/pull/133), [lanternlearn-site #63](https://github.com/cbrock84/lanternlearn-site/pull/63).
- **Recovered from:** session transcript ...7TsNFuGs, last seen 2026-10-17.

### D319: Anatomy figures in courses (pilot)
- **Question:** Should Lantern Learn use Anatomy (github.com/wheresryan22/anatomy, an MIT drawing kit for interactive isometric figures of machines) in courses and social?
- **Options:** Pilot Bike Shop week 5: the interactive gear figure in the lesson plus the Reel in the social queue (recommended); social only; samples only.
- **Choice:** Pilot Bike Shop week 5. Tuesday "Count the Teeth" gets an interactive gear figure (54-tooth front, 27-tooth back, from the Exploratorium example already in the course sources), and the gear Reel joins the social queue. Characters stay illustrated; Anatomy is used only for machines.
- **Date:** 2026-10-17. **Decided by:** owner. **Status:** Decided.
- **Progress:** New `figure` lesson block and scripts/figures build. Bike Shop wk5 Tue gear bench is in, and the gear Reel is queued for Oct 24. On Chris's "continue with all others" (2026-10-17) four more figures were added, each using facts already in the course SOURCES.md: Everyday Machines wk3 Tue pin lock, Inside the Machine 3-5 wk5 Mon signal trip, Sports Physics 6-8 wk8 Tue bounce tower, Weather Lab 6-8 wk7 Wed rain gauge. Their Reels are in /mnt/project-files/anatomy-samples/<figure>/ and are not yet uploaded or queued.
- **Links:** press #134; /mnt/project-files/anatomy-samples/README.md.
[
{
"title": "MS-LS1 DCI arrangement, LS1.A",
"url": "https://www.nextgenscience.org/dci-arrangement/ms-ls1-molecules-organisms-structures-and-processes",
"description": "Cited 23 time(s) in the SOURCES.md of: cells-systems-g6-8.",
"publisher": "NGSS (nextgenscience.org)",
"kind": "standards_body",
"frameworks": [
"NGSS"
],
"reuse": "fact_source",
"license": null,
"cited_by": [
"cells-systems-g6-8"
],
"origin": "course SOURCES.md",
"url_status": null
},
{
"title": "PS1.A: Structure and Properties of Matter, MS-PS1 DCI arrangement",
"url": "https://www.nextgenscience.org/dci-arrangement/ms-ps1-matter-and-its-interactions",
"description": "Cited 23 time(s) in the SOURCES.md of: matter-lab-g6-8.",
"publisher": "NGSS Lead States, nextgenscience.org",
"kind": "standards_body",
"frameworks": [
"NGSS"
],
"reuse": "fact_source",
"license": null,
"cited_by": [
"matter-lab-g6-8"
],
"origin": "course SOURCES.md",
"url_status": null
- **Recovered from:** session transcript ...SiDgYNpY, last seen 2026-10-19.

### D320: Step-by-step interactive figures, inspired by visual-learning.app
- **Question:** Chris asked to replicate and expand on visual-learning.app (15 everyday machines drawn on the Anatomy kit, with numbered steps, an Auto mode and live readings). How?
- **Options:** Build our own originals on the D319 figure pipeline and add the site's step-by-step format (recommended); copy the site's figures; link out to the site.
- **Choice:** Build our own. The site's figures carry no license (only the Anatomy kit underneath is MIT, already vendored under D319), so no code, drawings or wording is copied. Figures can now list steps: numbered step buttons, Auto, a row of live readings and a "big idea" line per step, and every figure page reports its height so the lesson frame fits it. Pilot: Sports Physics 6-8 wk7 Tue roller coaster (20 m hill, 19.8 m/s, mass cancels), Matter Lab 6-8 wk3 Thu heating curve (flat at 0 and 100 °C, about 70 °C on Everest), Everyday Machines wk12 Tue elevator shaft (counterweight, brake, safety brakes). Each uses facts already in the course SOURCES.md; no new sources were needed.
- **Date:** 2026-10-19. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** rocket-and-raven-press PR (claude/project-thread-qmtr0f); standards/sources.json rebuilt.
- **Recovered from:** session transcript ...xiPnsPDv, last seen 2026-10-20.

### D321: Next interactive figures
- **Question:** Which interactive figures come next after the D320 pilot?
- **Options:** Four more machines, each with new sources added to sources.json: smoke alarm (Inside the Machine 3-5), fridge moving heat (Matter Lab 6-8), capsule toy chances (Ratios and Data 6-8), four-stroke engine (Sports Physics 6-8) (recommended); add step mode to the five D319 figures first; stop at the pilot.
- **Choice:** Neither new machines nor a plain step-mode pass yet. After seeing samples, Chris (2026-10-20): "Not bad for a start but they need some polishing up. The details are not precise and don't lend themselves well to teaching physics. ... our roller coaster stretches and shrinks in size as it moves. It looks sloppy. Add the detail necessary in all the models and apply real world physics." So all eight existing figures (the three D320 ones and the five D319 ones) are rebuilt first: a new 3D helper (scripts/figures/lib/mesh.mjs) draws rigid parts at any angle, to scale, colour-shaded and outlined; motion runs in real time from real equations (energy conservation, g-force on curves, heat from friction, and each figure's own physics), with sourced constants and example values marked as examples; all eight become stepped figures with live readings. New machines wait until Chris has seen the rebuilt set.
- **Date:** 2026-10-20. **Decided by:** owner. **Status:** Done.
- **Progress:** All eight rebuilt as stepped, to-scale, real-time figures (coaster, heating curve, elevator, gear bench, pin lock, signal trip, bounce tower, rain gauge); course SOURCES.md rows rewritten with the new sources (OpenStax/LibreTexts physics pages, ITF Rules of Tennis, NIST, RFC 20, EPO EP 1 961 896 A2 background, Science Museum Group chain record) and sources.json rebuilt (0 flagged courses; data.epo.org, collection.sciencemuseumgroup.org.uk and itftennis.com judged by hand in build_sources.py). Chris reviewed the samples and tapped Merge (2026-10-20 13:44); merged.
- **Links:** rocket-and-raven-press #137, lantern-ui #134 (merged).
- **Recovered from:** session transcript ...xiPnsPDv, last seen 2026-10-20.

### D322: Four new machine figures
- **Question:** After the rebuilt set (D321), build the four new machines?
- **Options:** Four more: smoke alarm (Inside the Machine 3-5), fridge moving heat (Matter Lab 6-8), capsule-toy chances (Ratios and Data 6-8), car engine (Sports Physics 6-8), built to the D321 standard (recommended); stop at the eight.
- **Choice:** Four more. Chris tapped "Four more" (2026-10-20 13:44) and wrote "Go ahead" in the thread (14:56).
- **Date:** 2026-10-20. **Decided by:** owner. **Status:** Done.
- **Progress:** All four built and placed: capsule-toy (Ratios and Data 6-8 wk 12 Tue), fridge-heat (Matter Lab 6-8 wk 3 Fri), smoke-alarm (Inside the Machine 3-5 wk 2 Wed), car-engine (Sports Physics 6-8 wk 8 Thu). New sources in each course SOURCES.md and sources.json; nfpa.org judged a standards body. Merged 2026-10-20 (press #138, lantern-ui #135).
- **Links:** rocket-and-raven-press and lantern-ui PRs on claude/project-thread-qmtr0f.
- **Recovered from:** session transcript ...xiPnsPDv, last seen 2026-10-20.

### D323: First Blender pilot
- **Question:** Chris installed Blender (2026-10-20). Which Blender idea should be piloted first?
- **Options:** Paper-diorama course trailer: existing course art turned into a lit 2.5D set with a slow camera push, 9:16 and 16:9 (recommended); Rocket & Raven micro-short (45 to 60 s, one science question); looping lantern hero animation for the sites; 3D device mockup "how it works" ad; glTF lesson models after launch.
- **Choice:** Pilot both the diorama trailer and the Rocket & Raven micro-short. Chris (2026-10-20 20:53): "I like these ideas, especially #2 and #1. Pilot them both please and share samples for me to look at."
- **Date:** 2026-10-20. **Decided by:** owner. **Status:** Decided.
- **Progress:** Samples rendered headless in Blender 4.2 (Cycles) from existing illustrated art, no new character art: Tomorrow Trail K-1 trailer (9:16 and 16:9) and "Why does the Moon change shape?" (Rocket, Raven, Nova; facts from Science Launch Grade 1 weeks 3 and 11 and the NASA Science Moon phases page). Voices are scratch local TTS because ElevenLabs is out of credits; final voices need credits. Nothing is posted; samples and Blender scripts are in /mnt/project-files/blender-pilots/.
- **Links:** /mnt/project-files/blender-pilots/README.md.
- **Recovered from:** session transcript ...xiPnsPDv, last seen 2026-10-21.

### D324: Animated characters in Blender
- **Question:** Chris asked (2026-10-20 22:41) to render actual animation rather than still characters. Which approach?
- **Options:** Cut-out puppet rigs on the existing illustrations: lip-sync, blinks, head and arm motion (recommended); AI image-to-video clips; full 3D character models.
- **Choice:** Puppets first, leaning to 3D. Chris: "1 first but leaning 3 for the most polished look".
- **Date:** 2026-10-20. **Decided by:** owner. **Status:** Decided.
- **Progress:** The Rocket puppet test is done (rocket-puppet-test-9x16.mp4). The 3D test is a textured Rocket model generated from his illustration with Higgsfield image-to-3D, skinned in Blender with automatic weights, and animated on the same two lines for a side-by-side.
- **Links:** /mnt/project-files/blender-pilots/README.md.
- **Recovered from:** session transcript ...xiPnsPDv, last seen 2026-10-21.

### D325: American spelling only
- **Question:** Which spelling do Lantern Learn materials use?
- **Options:** Not asked; Chris set it as a rule.
- **Choice:** American spelling only, permanently ("STOP USING UK SPELLINGS!!! Colour needs to be color, and so on. Make this a permanent ru
- **Date:** 2026-10-21. **Decided by:** owner (Chris, in the tech catalog thread). **Status:** Decided.
- **Progress:** Colorfigures pages, packs, catalog and the engine's "Colour" label fixed, with a unit test that fails on UK spellings (rocke
- **Status:** Done (sweep PRs merged 2026-10-21).
- **Recovered from:** session transcript ...4vW1EMkJ, last seen 2026-10-21.

### D326: Sweep UK spellings out of old lesson text now
- **Question:** Fix the UK spellings in existing lesson text now, even though recorded narration is keyed to exact text, so each edited line
- **Options:** A Fix all now; the hourly audio job (D34) re-records changed lines with ElevenLabs (recommended) / B Fix everything except na
- **Choice:** A Fix all now (Chris typed "merge" on the sweep PRs, which do A).
- **Date:** 2026-10-21. **Decided by:** owner (Chris). **Status:** Done.
- **Links:** D325, D34.
- **Recovered from:** session transcript ...4vW1EMkJ, last seen 2026-10-21.

### D327: Simplify the web assets: fold the imprint sites into lanternlearn.com
- **Question:** rocketandraven.com and foxandfernbooks.com had drifted from the free K-12 catalog (book-era copy, missing courses, "release 
- **Options:** (1) Fold both imprint sites into lanternlearn.com: move every page and post first, then 301 each old URL; domains and email s
- **Choice:** (1) Fold both into lanternlearn.com.
- **Date:** 2026-10-21. **Decided by:** owner (Chris, "D327 1"). **Status:** Decided.
- **Progress:** lanternlearn.com gained /rocket-and-raven/, /fox-and-fern/, 23 /series/<slug>/ pages, /code-crew/ (rank ladder), per-week st
- **Links:** lanternlearn-site, rocketandraven-site, foxandfernbooks-site and lantern-ui PRs on branch claude/project-thread-3wnonz.
- **Recovered from:** session transcript ...4vW1EMkJ, last seen 2026-10-21.

### D328: Clean up leftover web assets
- **Question:** What to do with the leftovers found in the web-asset audit: dash.lanternlearn.com and kdp.lanternlearn.com DNS records pointing at dead servers, the Workers lantern-newsletter and lanternlearn-api, and the 302 redirects on tomorrowtrail.com, trailtotomorrow.com and lodestarstem.com?
- **Options:** (1) Clean up: delete the dead DNS records and unused Workers after exporting their code to lantern-ui, switch the spare domains to 301. (2) Leave them.
- **Choice:** (1) Clean up.
- **Date:** 2026-10-21. **Decided by:** owner (Chris, "D328 1"). **Status:** Done.
- **Progress:** Worker code exported to archive/workers/. Finding: lantern-newsletter is not unused; it serves emailpreferences.lanternlearn.com (unsubscribe and preference links in emails sent to the Resend audiences), so it stays (Claude default). lanternlearn-api is the Cloudflare starter and is safe to delete. The parked-redirects change is ready in archive/workers/parked-redirects/index.d328.js (tomorrowtrail.com and trailtotomorrow.com 301 to the Tomorrow Trail course, lodestarstem.com 301 to lanternlearn.com). Chris made the Cloudflare changes on 2026-10-21 (the session's permission check blocks production deploys): dash and kdp A records deleted (a replit-verify TXT on dash stays), lanternlearn-api Worker deleted, parked-redirects deployed with index.d328.js. Verified live: tomorrowtrail.com, trailtotomorrow.com and lodestarstem.com return 301.
- **Links:** archive/workers/README.md.
- **Recovered from:** session transcript ...RLgqC9pf, last seen 2026-10-22.

### D329: Google preferred sources on lanternlearn.com
- **Question:** How to add Google's "preferred sources" prompt (readers pick lanternlearn.com so our posts rank higher for them in Top Stories, AI Mode and AI Overviews)?
- **Options:** (1) Deeplink with Google's official badge image, self-hosted; no Google script. (2) Google's JavaScript button (loads news.google.com/swg/js/v1/publisher.js on the page). (3) Skip it.
- **Choice:** (1) Deeplink: badge after every blog post and on the blog index, "Add us on Google" in the footer on every page.
- **Date:** 2026-10-22. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** Shipped in lanternlearn-site #66, then hidden by D330 until Google lists the site. Chris to confirm lanternlearn.com shows up at google.com/preferences/source (needs a Google sign-in) and that the site is included in Search generative AI features in Search Console.
- **Links:** lanternlearn-site #66; https://developers.google.com/search/docs/appearance/preferred-sources.
- **Recovered from:** session transcript ...RLgqC9pf, last seen 2026-10-23.

> **Number conflict:** another thread also drafted D329 (last seen 2026-10-21). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D329: Tomorrow Trail shorts: lines and voices
> - **Question:** Chris (2026-10-21 03:20) asked for numerous short-form videos of Tomorrow Trail characters, voiced with the Cloudflare voice tools. Which lines and voices?
> - **Options:** Not asked; Claude default while Chris was away.
> - **Choice:** Six shorts, every line verbatim from the Tomorrow Trail course: greet (week 1 day 4), basket (week 2 day 3), sounds (week 2 days 1 and 4), leaves (week 5 day 4), puzzle (week 7 day 2), log (week 11 day 2). Voices are Workers AI Deepgram Aura-2 (the lesson-audio model): Chris the Coyote aries, Ferris apollo, Hazel cora, Rosie ophelia, Bennie mars, Oliver draco, Riley atlas. Until Cloudflare access works, the renders use local placeholder voices with the same timing pipeline.
> - **Date:** 2026-10-21. **Decided by:** Claude (default). **Status:** Decided.
> - **Progress:** Lines and a recording workflow are in rocket-and-raven-press #143 (draft, do not merge). Recording is blocked: the CLOUDFLARE_API_TOKEN secret returns 401 on Workers AI; it needs Account > Workers AI > Edit. Six 16:9 shorts are rendering with placeholder voices into /mnt/project-files/blender-pilots/. Nothing is posted.
> - **Links:** /mnt/project-files/blender-pilots/README.md, rocket-and-raven-press #143.
> """
> s=s.replace(old,new); open(p,'w').write(s)
> EOF
> git add decisions.md && git commit -qm "Log D329: Tomorrow Trail shorts lines and voices; update D324 progress
> 
> Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
> Claude-Session: https://claude.ai/code/session_016BnH7MQvAESgRoxiPnsPDv" && git push -q --force-with-lease -u origin claude/project-thread-8p2w6e 2>&1 | tail -2; git log --oneline -1

### D330: Google doesn't list lanternlearn.com as a preferred source yet
- **Question:** Chris checked google.com/preferences/source?q=lanternlearn.com on 2026-10-22 and the site is not listed. Google picks which sites appear and has no sign-up; its only stated rule is that "Sources that aren't updated regularly may not be available" (support.google.com/websearch/answer/16379181). The blog has 17 posts in two batches (May to June and September 27/October 10). What now?
- **Options:** (1) Hide the badge and footer link until the site is listed, publish blog posts on a regular weekly schedule, and recheck monthly. (2) Hide the badge and link, no new posting schedule. (3) Leave the badge up (it opens an empty search for readers).
- **Choice:** (1), pending Chris. The hide is done (`preferredSourceListed = false` in lanternlearn-site src/site.ts); the posting schedule needs Chris.
- **Date:** 2026-10-22. **Decided by:** Claude (default), sent to Chris. **Status:** Decided.
- **Links:** lanternlearn-site src/site.ts, src/components/PreferredSource.astro.
- **Recovered from:** session transcript ...RLgqC9pf, last seen 2026-10-23.

> **Number conflict:** another thread also drafted D330 (last seen 2026-10-21). That draft is kept below; one of the two was probably renumbered when merged.
>
> ### D330: Full-body character animation: Higgsfield AI video or Blender
> - **Question:** For full-body Tomorrow Trail character motion, buy Higgsfield credits for AI image-to-video clips, or stay with Blender cut-out rigs?
> - **Options:** (1) Higgsfield credits for AI full-body video. (2) Blender only: cut-out rigs, walk cycles and physics, no credits.
> - **Choice:** (2) Blender only.
> - **Date:** 2026-10-21. **Decided by:** owner (Chris, "d330 - 2 (blender only)"). **Status:** Decided.
> - **Progress:** No credits bought. The six Tomorrow Trail shorts (D329) are Blender cut-outs; further shorts continue the same way.
> """)
> open(p,'w').write(s)
> EOF
> git commit -qam "Log D330: Blender only for character animation
> 
> Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
> Claude-Session: https://claude.ai/code/session_016BnH7MQvAESgRoxiPnsPDv" && git push -q origin claude/project-thread-8p2w6e && git log --oneline -1

### D331: Footer social links
- **Question:** Show the footer's social links as text or brand icons, and which networks to list?
- **Options:** Icons for every connected network (Instagram, Facebook, Pinterest); Pinterest icon only; keep text links.
- **Choice:** Icons for Instagram, Facebook and Pinterest, the networks connected in Metricool. Instagram is @lanternlearn; Facebook links by page id (facebook.com/1082040684998309) because no vanity URL could be confirmed.
- **Date:** 2026-10-23. **Decided by:** owner (icons), Claude (default) (network list and URLs). **Status:** Done.
- **Links:** lantern-ui #146, lanternlearn-site #68.
commit 8ffec7bf43f78664d624fee4406e56a88775a8f6
Author: Claude <noreply@anthropic.com>
Date:   Fri Oct 23 19:00:13 2026 +0000

    Footer: render Pinterest, Instagram and Facebook links as labeled icons
    
    Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
    Claude-Session: https://claude.ai/code/session_01WDGF2ekS2iJiWG83LLg3Vv

 src/components/SiteFooter.astro | 27 +++++++++++++++++++++++----
 test/fixture.test.mjs           |  6 ++++++
 test/fixture/src/site.ts        |  4 ++++
 3 files changed, 33 insertions(+), 4 deletions(-)
commit 8ffec7bf43f78664d624fee4406e56a88775a8f6
Author: Claude <noreply@anthropic.com>
Date:   Fri Oct 23 19:00:13 2026 +0000

    Footer: render Pinterest, Instagram and Facebook links as labeled icons
    
    Co-Authored-By: Claude Opus 5.5 (1M context) <noreply@anthropic.com>
    Claude-Session: https://claude.ai/code/session_01WDGF2ekS2iJiWG83LLg3Vv

diff --git a/src/components/SiteFooter.astro b/src/components/SiteFooter.astro
index 38cb1b3..7056335 100644
--- a/src/components/SiteFooter.astro
+++ b/src/components/SiteFooter.astro
@@ -15,6 +15,16 @@ const year = new Date().getFullYear();
 const hasTrackers = !!(site.analytics?.gaId || site.analytics?.metricoolHash);
 // See SiteHeader: forwarded empty slots suppress fallback content.
 const brandHtml = Astro.slots.has('brand') ? (await Astro.slots.render('brand')).trim() : '';
+// Brand marks for known networks, matched on the link label. Unknown labels show as text.
+// Pinterest and Facebook paths are Simple Icons (CC0).
+const SOCIAL_ICONS: Record<string, string> = {
+  pinterest:
+    '<path fill="currentColor" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/>',
- **Recovered from:** session transcript ...RLgqC9pf, last seen 2026-10-23.

### D332: Featured images and listing signals for lanternlearn.com
- **Question:** Chris asked (2026-10-23) for images on the blog posts missing one, a featured image on every future post, and another look at why Google still doesn't list lanternlearn.com as a preferred source (D330). What to ship?
- **Options:** (1) Generate a featured image for each post missing one, make the build fail on any post without an image and alt text, and add the signals Google's docs ask for: `max-image-preview:large` robots meta (needed for large Discover images), an RSS `rel="alternate"` link, and real per-post `lastmod` dates in the sitemap. (2) Images only. (3) Images now, a reminder in the post template instead of a build check.
- **Choice:** (1). The images are illustrated animal scenes made with Figma's image generator (no people, no text), 1200x600 JPG in lanternlearn-site public/blog/.
- **Date:** 2026-10-23. **Decided by:** owner (images, required for future posts), Claude (default) (build check, head tags, sitemap dates). **Status:** Done.
- **Progress:** Listing stays Google's call; the only stated criterion is regular updates, so D330's weekly posting still applies.
- **Links:** lanternlearn-site src/content/config.ts, astro.config.mjs; lantern-ui src/components/SeoHead.astro.
EOF
npm test 2>&1 | grep -E '^# (pass|fail)'; npm run test:fixture 2>&1 | grep -E '^# (pass|fail)'; git checkout test/fixture/package-lock.json 2>/dev/null; git status --short
- **Recovered from:** session transcript ...RLgqC9pf, last seen 2026-10-23.

### D333: Google listing signals for lanternlearn.com
- **Question:** Chris rechecked on 2026-10-23: lanternlearn.com is still not offered at google.com/preferences/source, with AI features enabled in Search Console. What else on our side could help?
- **Options:** (1) Add the signals Google's docs ask for: `max-image-preview:large` robots meta (required for large images in Discover), an RSS `rel="alternate"` link in every page head, and real per-post `lastmod` dates in the sitemap instead of the build date. (2) No change; wait on D330's posting schedule.
- **Choice:** (1).
- **Date:** 2026-10-23. **Decided by:** Claude (default). **Status:** Done.
- **Progress:** The site is indexed and robots.txt allows Google. Listing stays Google's call; its only stated criterion is regular updates, so D330's weekly posting still applies.
- **Links:** lantern-ui src/components/SeoHead.astro; lanternlearn-site src/site.ts, astro.config.mjs.
EOF
sed -i 's/(D332)/(D333)/; ' src/types.ts; sed -i "s/test('D332: large image/test('D333: large image/" test/fixture.test.mjs; grep -n D33 src/types.ts test/fixture.test.mjs; git add -A && git stash drop -q && git status --short
- **Recovered from:** session transcript ...RLgqC9pf, last seen 2026-10-23.

### D334: Mix Rocket & Raven and general art into blog heroes
- **Question:** All blog heroes used the Fox & Fern cast. Which posts should switch to Rocket & Raven characters or general graphics?
- **Options:** (1) Swap the 8 tech, STEM and parent-guide posts: Rocket, Raven and Nova on AI literacy, STEM plan, kindergarten coding, unplugged coding and computational thinking; character-free illustrations on privacy/COPPA, choosing a course and screen time. Keep Fox & Fern on the reading, phonics, homeschool-checklist, microschool and early-grades posts. (2) Swap only the coding posts. (3) Swap all posts.
- **Choice:** (1).
- **Date:** 2026-10-23. **Decided by:** owner (mix), Claude (default) (which posts, which art). **Status:** Done.
- **Progress:** Canva image generation with the Rocket & Raven bible prompts (bibles/rocket-and-raven-art-prompts.md); illustrated, no text in art. Alt text rewritten.
- **Links:** lanternlearn-site PR (this change).
- **Recovered from:** session transcript ...kqudBxJ2, last seen 2026-10-26.

### D335: Recurring content-ideas routine
- **Question:** Chris asked for a routine that checks visual-learning.app and other sources every few days for new course, blog/site and social ideas. How often, and which sources?
- **Options:** Cadence: every 3 days (chosen), weekly. Sources: visual-learning.app plus Code.org/CSEdWeek, PhET, NASA Space Place, Exploratorium, Raspberry Pi Foundation, Scratch, CSTA and a 6-week calendar of hooks (chosen), or visual-learning.app only.
- **Choice:** A scheduled task runs every 3 days at 8:43 ET. Each run writes a dated report to /mnt/project-files/content-ideas/ and posts the top 3 ideas in the project thread. It only suggests ideas: it never publishes, schedules or opens PRs. Course ideas name their standards/sources.json keys. visual-learning.app is used for inspiration only (D320).
- **Date:** 2026-10-26. **Decided by:** owner (the routine), Claude (default) (cadence and sources). **Status:** Done.
- **Progress:** First run done 2026-10-26: 21 new visual-learning.app figures (computers, wearables, robots, drones, Starlink). Next run 2026-10-28.
- **Links:** /mnt/project-files/content-ideas/README.md, 2026-10-26.md.
- **Recovered from:** session transcript ...kqudBxJ2, last seen 2026-10-26.

### D336: First content idea to produce
- **Question:** Which idea from the first content-ideas report goes into production first?
- **Options:** (1) The "How does it work?" weekly social series built from our 12 live stepped figures, plus an Hour of AI / CSEdWeek (Dec 7-11) blog post (Recommended). (2) The blog post only. (3) Scope an Inside the Gadget 6-8 course now. (4) Hold until after launch.
- **Choice:** (1). On 2026-10-27 Chris asked to work through every idea in the report on a release schedule (D337), so all of them are now in the slate.
- **Date:** 2026-10-26. **Decided by:** Claude (default). **Status:** Done (superseded by D338).
- **Progress:** Superseded by the D338 release slate, which schedules everything this decision covered (noted 2026-10-29). The figure series starts 2026-11-04 and the Hour of AI post is dated 2026-11-12 (/mnt/project-files/releases/backlog.md).
- **Links:** /mnt/project-files/content-ideas/2026-10-26.md.
- **Recovered from:** session transcript ...kqudBxJ2, last seen 2026-10-29.

### D337: Release cadence
- **Question:** How often should new courses and content release? (Chris, 2026-10-27: "regularly scheduled updates published to the site such as new courses on a calendar basis", which resumes course expansion, paused by D285, on a schedule.)
- **Options:** (1) Release Tuesdays: a new course on the 2nd Tuesday of each month, a small drop (unit, figure pack, site feature) on the 4th Tuesday, a blog post every Thursday, and a "How does it work?" figure post every Wednesday (Recommended). (2) A new course every 2 weeks. (3) A new course every week.
- **Choice:** (1) Release Tuesdays (Chris, 2026-10-27: "D337a").
- **Date:** 2026-10-27. **Decided by:** owner. **Status:** Decided.
- **Progress:** Release-date gating, the /releases calendar, the daily release-day workflow and the producer, planner and release-day routines are live. First release is 2026-11-10.
- **Links:** /mnt/project-files/releases/README.md, rocket-and-raven-press #144, lanternlearn-site #72.
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D338: First release slate
- **Question:** Approve the first release slate?
- **Options:** (1) Nov 10 How things work gallery; Nov 24 Why AI needs chips unit (AI and You 9-12); Dec 8 Inside the Gadget 6-8 (CSEdWeek); Dec 22 new figures for live courses; Jan 12 How the Internet Reaches You 9-12; Feb 9 Robots and Drones 6-8. A blog post every Thursday from Nov 5 (Recommended). (2) The same slate, with Inside the Gadget moved to Jan 12. (3) Courses only, with no small drops.
- **Choice:** (1), the recommended slate (Chris, 2026-10-27: "d338a").
- **Date:** 2026-10-27. **Decided by:** owner. **Status:** Decided.
- **Progress:** All six items are on lanternlearn.com/releases. The weekly producer builds each item ahead of its date.
- **Links:** /mnt/project-files/releases/backlog.md, lanternlearn-site `src/data/releases.json`.
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D339: Social post approval
- **Question:** How should Chris approve the scheduled social posts?
- **Options:** (1) A weekly batch: each Tuesday the routine drafts the next week's posts in Metricool for review, and Chris approves the batch on one card (Recommended). (2) Approve each post. (3) Standing approval for posts built from templates.
- **Choice:** (3) Standing approval for template posts (Chris, 2026-10-27: "d339c"). Release announcements, the release-day sequence, the "How does it work?" figure series and the CSEdWeek countdown are scheduled directly in Metricool on every connected channel, with no card. Chris sees them in Metricool once scheduled. Any new kind of post still goes to Chris on a card first.
- **Date:** 2026-10-27. **Decided by:** owner. **Status:** Decided.
- **Progress:** The weekly producer and release-day routines were updated to schedule template posts directly.
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D340: Release and update dates on every course
- **Question:** Should courses show when they were released and last revised?
- **Options:** Asked for directly by Chris (2026-10-27: "date them along with dating any updates we make if we revise or modernize a course").
- **Choice:** Every course has `released_on`. A revision adds `{date, note}` to `updates[]` and shows "Updated <date>". A future `released_on` keeps a published course at "Coming <date>" until that day. The 19 launch-catalog courses with no recorded go-live day use the month only (October 2026).
- **Date:** 2026-10-27. **Decided by:** owner. **Status:** Decided.
- **Links:** rocket-and-raven-press #144.
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D341: Course length can vary
- **Question:** Can courses be shorter than 12 weeks?
- **Options:** Asked for directly by Chris (2026-10-27: "vary the course lengths (eg, 2 weeks or even in terms of hours ...) I don't want that to be an excuse for thin course content").
- **Choice:** A course runs 1 to 36 weeks, or states `length_hours` ("About 3 hours"). Short courses keep the same per-day floor (D123), sourcing, activity mix and checks, and the length follows the topic's real scope. The floor and rules are a Claude default.
- **Date:** 2026-10-27. **Decided by:** owner. **Status:** Decided.
- **Links:** rocket-and-raven-press #144, /mnt/project-files/releases/README.md.
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D342: Public release calendar
- **Question:** Where should the release schedule show publicly?
- **Options:** Not offered as a card.
- **Choice:** lanternlearn.com/releases ("Coming soon" in the nav), with a subscribable /releases.ics feed. A daily Release day workflow publishes future-dated posts and calendar entries on their date.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** lanternlearn-site #72.
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D343: Letter decision options
- **Question:** How should decision options be labeled?
- **Options:** Asked for directly by Chris (2026-10-27: "Also stick to lettering decision choices, not numbers").
- **Choice:** Letters (A, B, C, D), never numbers, in every decision card, routine prompt, runbook and `decisions.md` entry from now on. Older entries keep their numbers.
- **Date:** 2026-10-27. **Decided by:** owner. **Status:** Done.
- **Progress:** Added to `CLAUDE.md`, the release runbook and the three release scheduled tasks.
85 keys, 5908 entries, 62 courses, 59 catalog rows
flagged courses: 0
planned how-the-internet-reaches-you-g9-12: 28 sources, new entries {'9th_12th_coding_cs': 28}, review hosts none
planned robots-and-drones-g6-8: 26 sources, new entries {'6th_8th_coding_cs': 8, '6th_8th_science': 21}, review hosts none
 standards/sources.json | 990 +++++++++++++++++++++++++++++++++++++++++++------
 1 file changed, 873 insertions(+), 117 deletions(-)
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D344

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `overnight-slate-2026-10-27`
- **Notes**:
  - Decisions D344-D365 are logged (lantern-ui #156, #157). Planned-course sources go in standards/planned-sources.json (D344).
  - [overnight-slate-2026-10-27](overnight-slate-2026-10-27.md): Dec 8/Jan 12/Feb 9 courses + Nov 24 unit built and date-gated; site gating; D344-D365, D368; D355 B done (custom graphics); D369 A done (AI labels set)

### D350

- **Status**: reconstructed (see notes)
- **Source**: memory `overnight-slate-2026-10-27`
- **Notes**:
  - Nov 24: AI and You 9-12 bonus week 13, "Why AI needs chips" (D350). Gated by week-level `released_on`.

### D351: Inside the Gadget 6-8 shape
- **Question:** How long is Inside the Gadget 6-8, and which series is it in?
- **Options:** (A) 8 weeks, Code Crew series at the mission-commander rank, like Inside the Machine. (B) 12 weeks. (C) A new series.
- **Choice:** (A). Releases 2026-12-08 for CSEdWeek. Every day is 10.7 minutes or more.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #147
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D352: Inside the Gadget 6-8 art
- **Question:** What art does Inside the Gadget use?
- **Options:** (A) Reuse Inside the Machine art for now; make final art before Dec 8 from the image alt texts, which serve as art briefs. (B) Generate new art now with paid credits, without approval. (C) Old placeholders.
- **Choice:** (A).
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Final art is still to make before 2026-12-08.
- **Links:** rocket-and-raven-press #147
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D353: "Bluetooth" in Inside the Gadget
- **Question:** Should lessons use the trademarked name "Bluetooth"?
- **Options:** (A) Say "short-range radio link". (B) Name the brand.
- **Choice:** (A).
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #147
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D354: Fetch-execute or fetch-decode-execute
- **Question:** Which processor cycle does Inside the Gadget teach?
- **Options:** (A) Fetch-execute, which is what the cited source supports. (B) Fetch-decode-execute, which has no listed source.
- **Choice:** (A).
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #147
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D355: CSEdWeek countdown posts
- **Question:** How should the Dec 1-11 CSEdWeek countdown run? D339 (C) covers it as a template post, but this session could not schedule it overnight.
- **Options:** (A) Schedule as drafted: one free Code Crew or AI Explorers lesson a day at 10:00 ET on IG, FB and Pinterest, with course covers and #codingforkids #csedweek added. (B) Same posts, with made-to-order daily graphics. (C) Skip the countdown.
- **Choice:** Waiting on Chris. Recommended: (A).
- **Date:** 2026-10-27. **Decided by:** owner. **Status:** Open.
- **Links:** /mnt/project-files/releases/csedweek-countdown/drafts.md
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D356: How the Dec 22 figures are released
- **Question:** How do the four Dec 22 stepped figures go public?
- **Options:** (A) Date-gate each figure in releases.json so it appears on its release date, as dated courses do. (B) Publish right away, before its course week. (C) Hold the pack in a branch.
- **Choice:** (A). Each figure sits in the one course week whose facts it shows. A test enforces this. The cube figure cites CCSS only, because no NGSS code is traced to its facts.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #148
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D357: Invented numbers in labs
- **Question:** How do labs use numbers that no source gives?
- **Options:** (A) Label each one as an example value, so no unsourced number reads as fact. (B) Use only numbers from sources, which leaves too few for the labs.
- **Choice:** (A). This applies to the Dec 22 figures, How the Internet Reaches You 9-12 and Robots and Drones 6-8.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #148, #149, #150
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D358: Interim art for the Jan and Feb courses
- **Question:** What art do How the Internet Reaches You 9-12 and Robots and Drones 6-8 use?
- **Options:** (A) Reuse existing heroes and covers (Data and Society for the internet course, Sports Physics for robots), with alt text that doubles as the art brief. (B) Generate new art with paid credits. (C) Ship with no art, which breaks the cards.
- **Choice:** (A). Same approach as D352.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Decided.
- **Progress:** Final art is due before 2027-01-12 (internet) and 2027-02-09 (robots).
- **Links:** rocket-and-raven-press #149, #150
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D359: Sources for How the Internet Reaches You 9-12
- **Question:** Which sources back the Wi-Fi, cellular and radio-speed lessons?
- **Options:** (A) Princeton COS 109 notes and the FCC 6 GHz order for Wi-Fi and cellular, and the NASA electromagnetic spectrum page (S31) for radio speed. (B) Vendor pages and a physics textbook.
- **Choice:** (A). University and government sources. Vendor pages are brand-named and not on the list.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #149, standards/sources.json
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D360: Unsourced claims left out of How the Internet Reaches You 9-12
- **Question:** What happens to two claims no listed source covers: "use UDP for live audio" and "put devices on a guest network"?
- **Options:** (A) Pose UDP for live audio as a design question, and drop the guest network tip. Week 12 teaches MFA, passwords, updates and backups instead. (B) State both as facts with no source.
- **Choice:** (A).
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #149
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D361: Week 4 lost-card lab timeout
- **Question:** The week 4 lab could never finish when card 12 was lost (Codex finding). How is it fixed?
- **Options:** (A) Add a timeout-and-resend rule: no new ACK within 10 seconds means resend the card the last ACK asked for. This matches how TCP recovers a lost last segment. (B) Restrict lost cards to 1-11.
- **Choice:** (A). The Saturday partner game has the same rule.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #149
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D362: Robots and Drones 6-8 shape
- **Question:** Which series and rank is Robots and Drones 6-8 in?
- **Options:** (A) Code Crew at mission-commander rank, like Inside the Gadget 6-8. (B) A science series.
- **Choice:** (A). The course is 10 weeks and releases 2027-02-09. Every day is 10.3 minutes or more. The course keys are coding_cs and science.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #150, D349
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D363: Robots and Drones labs
- **Question:** Which hands-on labs teach lift and echoes?
- **Options:** (A) NASA JPL's "Make a Paper Mars Helicopter" (new source S26), dropped by a grown-up and never from stairs, plus a walking-echo model kids can measure by hand. (B) A fan demo and clap timing. The fan demo has no source and uses a motor, and claps are too fast to time.
- **Choice:** (A). D347 still holds: the course never asks anyone to fly a drone.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #150
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D364: Robots and Drones facts
- **Question:** Which figures do the lessons give for sound speed and Ingenuity?
- **Options:** (A) 343 m/s at 20 °C from OpenStax (S8). Give Ingenuity's Earth weight of 1.8 kg and 2,400 rpm, and leave out "0.68 kg on Mars", because mass doesn't change between planets. (B) Convert NASA's 1,100 ft/s, and keep the Mars mass line.
- **Choice:** (A). SOURCES.md also gained rows F75-F77, and the MS-PS2-2 weeks were corrected to 7 and 8, so every line traces to a source.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** rocket-and-raven-press #150
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D365: Medical sites for the pulse oximeter figure
- **Question:** How are Yale Medicine and the American Thoracic Society, cited by the Dec 22 pulse oximeter figure, classified in sources.json?
- **Options:** (A) yalemedicine.org as a university (the Yale School of Medicine's clinical practice), and thoracic.org as an education organization (a medical society's patient education series). Facts only, no copying. (B) Replace both with MedlinePlus only.
- **Choice:** (A). MedlinePlus is also cited. No course is flagged.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** scripts/build_sources.py, rocket-and-raven-press #148
EOF
S=/tmp/claude-0/-home-user/1278f684-cfa9-54a6-a3b8-1e8d716dff0c/scratchpad/press-main
python3 scripts/build_sources.py $S 2>&1 | tail -1; python3 scripts/build_sources.py $S >/dev/null; git diff --stat; npm test 2>&1 | grep -E "^# (pass|fail)"; python3 -c "
import json;d=json.load(open('standards/sources.json'));print(d['_courses']['robots-and-drones-g6-8']['keys'])"
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D366: Pinterest board for the "How does it work?" figures
- **Question:** Should the weekly figure pins move to a new "How Things Work for Kids" board?
- **Options:** (A) Keep pinning to the existing "Free Online Courses for Kids" board. (B) Create the new board and move future pins to it.
- **Choice:** (A). The figure series and the CSEdWeek countdown already pin to the existing board, so nothing waits on a new one. The session tried to create the board: both Make Pinterest connections return 401 and Zapier has no Pinterest account, so (B) would need Chris to reconnect Pinterest first.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
"""
open(p,'w').write(s)
EOF
git diff --stat
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-10-27.

### D367

- **Status**: reconstructed (see notes)
- **Source**: memory `blender-ideas`
- **Notes**:
  - 2026-10-21: Chris said the Rocket puppet and 3D "still look weird" and asked for body motion with Tomorrow Trail characters. Made tomorrow-trail-meet-16x9.mp4 (Ferris meets Hazel) and tomorrow-trail-basket-16x9.mp4 (Bennie counts to ten): flat cut-outs with walk cycles (source/tt_*.py). D367 (card said D330): Chris chose Blender only (no Higgsfield credits), 2026-10-21.

### D368

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `overnight-slate-2026-10-27`
- **Notes**:
  - D368 (Claude default): figure pins stay on board "Free Online Courses for Kids" (id 1096485909218176508). Make Pinterest connections (both) return 401; Zapier has no Pinterest account.
  - [overnight-slate-2026-10-27](overnight-slate-2026-10-27.md): Dec 8/Jan 12/Feb 9 courses + Nov 24 unit built and date-gated; site gating; D344-D365, D368; D355 B done (custom graphics); D369 A done (AI labels set)

### D369: AI disclosure on the CSEdWeek countdown posts
- **Question:** The 11 countdown graphics (D355 B) are Canva AI art. Should the 22 Instagram and Pinterest posts that use them carry each platform's "AI-generated" label?
- **Options:** (A) Mark them as AI-generated (Recommended): both platforms ask for AI-made images to be declared, and the label is small. (B) Leave them unmarked.
- **Choice:** (A) Mark them. Chris: "D369-A".
- **Date:** 2026-10-27. **Decided by:** Chris. **Status:** Done.
- **Progress:** On 2026-10-27 all 22 posts (Instagram and Pinterest, Dec 1-11) were updated in Metricool with isAiGenerated true (Pinterest also isAiGeneratedPerson false, since the art shows cartoon kids, not realistic people). Each update response was checked. Facebook posts have no such flag and were left unchanged. The new post ids are in scheduled-posts.md.
- **Links:** /mnt/project-files/releases/csedweek-countdown/scheduled-posts.md
- **Recovered from:** session transcript ...JwjSHFkL, last seen 2026-10-27.

### D370: Content Signals ai-train setting
- **Question:** robots.txt Content Signals for lanternlearn.com and learn.lanternlearn.com. search=yes and ai-input=yes are set either way so AI answers can cite and link the courses. Allow AI training too?
- **Options:** (A) ai-train=no (Recommended): AI companies are asked not to train models on the courses; citation and linking in AI answers is unaffected. (B) ai-train=yes: allows training too; more model exposure, but training sends no links or traffic and can't be undone for already-trained models.
- **Choice:** (A), as the default while the card is open.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Open.
- **Progress:** Live on A in both robots.txt files.
- **Links:** lanternlearn-site #80, rocket-and-raven-press #152, docs/aeo-agent-readiness.md.
- **Recovered from:** session transcript ...JwjSHFkL, last seen 2026-10-27.

### D371: Markdown for Agents in code
- **Question:** How to answer `Accept: text/markdown` requests (Cloudflare "Markdown for Agents").
- **Options:** (A) In code (Recommended): a build-time Markdown copy of each lanternlearn.com page served by a Pages middleware, and on-the-fly conversion in the platform middleware; versioned and plan-independent. (B) Cloudflare's zone-level Markdown for Agents toggle.
- **Choice:** (A).
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** lanternlearn-site #80, rocket-and-raven-press #152.
- **Recovered from:** session transcript ...JwjSHFkL, last seen 2026-10-27.

### D372: Agent discovery files (API catalog, OpenAPI, Link headers, agent skill, WebMCP)
- **Question:** What to publish for agent discovery.
- **Options:** (A) Only what is real (Recommended): an RFC 9727 API catalog listing the one public API (the catalog feed) with a new OpenAPI description and /developers docs; home-page Link headers; a find-free-courses agent skill; /courses.json and /releases.json; read-only WebMCP tools on lanternlearn.com. (B) Also list internal or account APIs.
- **Choice:** (A). No admin, account or progress APIs are listed, and no health endpoint was invented.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Done.
- **Links:** lanternlearn-site #80, rocket-and-raven-press #152, docs/aeo-agent-readiness.md.
- **Recovered from:** session transcript ...JwjSHFkL, last seen 2026-10-27.

### D373: Agent sign-in (auth.md, OAuth/OIDC discovery, OAuth Protected Resource Metadata)
- **Question:** The platform has magic-link sign-in for parents and teachers and no OAuth server; all content opens without sign-in. What to publish for agent sign-in?
- **Options:** (A) An honest auth.md saying no sign-in or agent registration is needed or offered; skip OAuth discovery and protected-resource metadata (Recommended). (B) Build a real OAuth server so agents can act for a parent account: passes those checks, but a large security- and COPPA-sensitive build with no current use case.
- **Choice:** (A), as the default while the card is open.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Open.
- **Progress:** /auth.md live on both hosts; the oauthDiscovery and oauthProtectedResource checks stay failing by design.
- **Links:** lanternlearn-site #80, rocket-and-raven-press #152, docs/aeo-agent-readiness.md.
- **Recovered from:** session transcript ...JwjSHFkL, last seen 2026-10-27.

### D374: Public read-only MCP/A2A course-catalog server
- **Question:** Build an agent server so the MCP Server Card, A2A Agent Card and DNS-AID items can be published honestly?
- **Options:** (A) Not now (Recommended): document all three as not applicable; revisit if agent traffic to the catalog shows up. (B) Build a small read-only MCP server on learn.lanternlearn.com (search courses, get a course, list releases; no accounts, no kid data) and publish its server card and a DNS-AID record (needs DNSSEC turned on). (C) B plus an A2A agent and agent card.
- **Choice:** (A), as the default while the card is open.
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Open.
- **Links:** docs/aeo-agent-readiness.md.
- **Choice:** (A), as the default while the card is open.$
- **Date:** 2026-10-27. **Decided by:** Claude (default). **Status:** Open.$
- **Links:** docs/aeo-agent-readiness.md.$
- **Recovered from:** session transcript ...JX8KcQ5s, last seen 2026-10-28.

### D375: Little Alchemy 2 (littlealchemy2.com)
- **Question:** How should Little Alchemy 2 be used in courses?
- **Options:** (A) Our own combine-and-check figure with real reactions for Matter Lab 6-8 W7 and Science Launch G5 W4 (Recommended). (B) Link the web game in those weeks with a "game vs. real chemistry" prompt. (C) Both. (D) Skip for now.
- **Choice:** (A) Our own combine-and-check figure.
- **Date:** 2026-10-28. **Decided by:** owner (Chris, "I accept all your recommendations", relayed 2026-10-28). **Status:** Done.
- **Progress:** Built figure combine-check (press scripts/figures/combine-check.mjs): seven changes (ice, salt water, sawdust, baking soda and vinegar, rust, browning banana, bread), each with a physical or chemical verdict and its evidence, all from Matter Lab week 7 sources. Shown in Matter Lab 6-8 W7 Monday and Science Launch G5 W4 Tuesday; Science Launch G5 SOURCES.md gained the rows. Facts checked 2026-10-27/28: Web game: no ad hosts seen, no account. Android app lists ads and in-app purchases. No terms or license posted.
- **Links:** Web toys review https://claude.ai/artifact/RTy8ToHADXFUG5f7J6B8aD; thread "Evaluate fun web toys for courses"; rocket-and-raven-press #153, lantern-ui #166 (2026-10-28).
- **Recovered from:** session transcript ...kqudBxJ2, last seen 2026-10-28.

### D376: Orb.Farm (orb.farm)
- **Question:** How should Orb.Farm be used in courses?
- **Options:** (A) Link as a credited activity in Science Launch G5 W8 Food Webs and Grow It 3-5 W10 (Recommended). (B) Host an adapted copy of the MIT-licensed code; the owner decides the license use and art credits. (C) Our own pond food-web figure inspired by it. (D) Skip for now.
- **Choice:** None yet; waiting on the owner. No default applied, and no course content changes until answered.
- **Date:** 2026-10-28. **Decided by:** owner (pending). **Status:** Open.
- **Progress:** Facts checked 2026-10-27/28: No ads, no account. Source repo MaxBittker/orb.farm is MIT.
- **Links:** Web toys review https://claude.ai/artifact/RTy8ToHADXFUG5f7J6B8aD; thread "Evaluate fun web toys for courses".
- **Recovered from:** session transcript ...JX8KcQ5s, last seen 2026-10-28.

### D377: Slow Roads (slowroads.io)
- **Question:** How should Slow Roads be used in courses?
- **Options:** (A) Link in Ratios and Data 6-8 W2 as a speed, distance and time activity (Recommended). (B) Link in Data and Society 9-12 W10 and Intro CS 9-10 W10 as a procedural-generation example. (C) Both. (D) Skip for now.
- **Choice:** None yet; waiting on the owner. No default applied, and no course content changes until answered.
- **Date:** 2026-10-28. **Decided by:** owner (pending). **Status:** Open.
- **Progress:** Facts checked 2026-10-27/28: No ads, no account. Page states CC BY-NC-ND 4.0. Links to a paid Steam version and a Discord server.
- **Links:** Web toys review https://claude.ai/artifact/RTy8ToHADXFUG5f7J6B8aD; thread "Evaluate fun web toys for courses".
- **Recovered from:** session transcript ...JX8KcQ5s, last seen 2026-10-28.

### D378: Incredibox (incredibox.com)
- **Question:** How should Incredibox be used?
- **Options:** (A) Park in the roadmap for a future music course (Recommended). (B) Link the free demo now in Science Launch G4 W6 with "don't share your mix" guidance. (C) Our own beat-loop figure for Code Crew loop weeks. (D) Skip.
- **Choice:** None yet; waiting on the owner. No default applied, and no course content changes until answered.
- **Date:** 2026-10-28. **Decided by:** owner (pending). **Status:** Open.
- **Progress:** Facts checked 2026-10-27/28: Free demo, no ad hosts seen. Saved mixes are public with votes. Paid ad-free schools version. No music course exists.
- **Links:** Web toys review https://claude.ai/artifact/RTy8ToHADXFUG5f7J6B8aD; thread "Evaluate fun web toys for courses".
- **Recovered from:** session transcript ...JX8KcQ5s, last seen 2026-10-28.

### D379: Townscaper
- **Question:** How should Townscaper be used in courses?
- **Options:** (A) Our own neighbor-rules tile figure for Intro CS 9-10 W2 and Geometry and Measurement 6-8 W2 (Recommended). (B) Link the official free browser version (rawfury.com/playtownscaper) as an optional design activity. (C) Both. (D) Skip for now.
- **Choice:** None yet; waiting on the owner. No default applied, and no course content changes until answered.
- **Date:** 2026-10-28. **Decided by:** owner (pending). **Status:** Open.
- **Progress:** Facts checked 2026-10-27/28: townscaper.com is a dead page. Free browser version: small grid, no saving, buy links. Paid game.
- **Links:** Web toys review https://claude.ai/artifact/RTy8ToHADXFUG5f7J6B8aD; thread "Evaluate fun web toys for courses".
- **Recovered from:** session transcript ...JX8KcQ5s, last seen 2026-10-28.

### D380: Drive & Listen (driveandlisten.app)
- **Question:** How should Drive & Listen be used?
- **Options:** (A) Our own trip-around-the-world map figure from listed sources, no live radio (Recommended). (B) Link for grades 9-12 and adults from How the Internet Reaches You, with an ads and live-radio warning. (C) Link in Weather Lab 6-8 W10 with a parent note. (D) Skip for now.
- **Choice:** None yet; waiting on the owner. No default applied, and no course content changes until answered.
- **Date:** 2026-10-28. **Decided by:** owner (pending). **Status:** Open.
- **Progress:** Facts checked 2026-10-27/28: Google ad hosts loaded. Live, unfiltered local radio. Embedded YouTube driving videos. No terms posted.
- **Links:** Web toys review https://claude.ai/artifact/RTy8ToHADXFUG5f7J6B8aD; thread "Evaluate fun web toys for courses".
- **Recovered from:** session transcript ...JX8KcQ5s, last seen 2026-10-28.

### D381: Neal.fun
- **Question:** How should Neal.fun pages be used in courses?
- **Options:** (A) Link Size of Space, Size of Life, The Deep Sea, Constellation Draw and Draw a Perfect Circle in the mapped weeks, with a parent note on the 13+ policy (Recommended). (B) Link all listed pages, including Infinite Craft, Spend Bill Gates' Money and Sandboxels, for grades 6-12 only. (C) Our own scale and circle figures, no links. (D) Skip for now.
- **Choice:** None yet; waiting on the owner. No default applied, and no course content changes until answered.
- **Date:** 2026-10-28. **Decided by:** owner (pending). **Status:** Open.
- **Progress:** Facts checked 2026-10-27/28: Privacy policy: service does not address anyone under 13; names Google AdSense. No ad hosts loaded on 9 pages tested. Accounts only for Infinite Craft.
- **Links:** Web toys review https://claude.ai/artifact/RTy8ToHADXFUG5f7J6B8aD; thread "Evaluate fun web toys for courses".
- **Recovered from:** session transcript ...JX8KcQ5s, last seen 2026-10-28.

### D382: Solar System Scope (solarsystemscope.com)
- **Question:** How should Solar System Scope be used in courses?
- **Options:** (A) Use its CC BY 4.0 planet textures in our own Earth and Space 6-8 and Astronomy Year figures, credited; the owner confirms the license use (Recommended). (B) Link the 3D model with an ads note for parents. (C) Both. (D) Skip for now.
- **Choice:** None yet; waiting on the owner. No default applied, and no course content changes until answered.
- **Date:** 2026-10-28. **Decided by:** owner (pending). **Status:** Open.
- **Progress:** Facts checked 2026-10-27/28: Google ad hosts loaded. Textures page states CC BY 4.0.
- **Links:** Web toys review https://claude.ai/artifact/RTy8ToHADXFUG5f7J6B8aD; thread "Evaluate fun web toys for courses".
- **Recovered from:** session transcript ...JX8KcQ5s, last seen 2026-10-28.

### D383: teardown 3D machine simulators
- **Choice:** (A) Pilot one 3D engine figure and a Reel.
- **Date:** 2026-10-31. **Decided by:** owner (Chris, "Let's go with A"). **Status:** Done.
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-11-02.

### D384: NVIDIA SimReady 3D models
- **Choice:** (A) Pilot the robot-arm figure, then plan many more if it looks good.
- **Date:** 2026-10-31. **Decided by:** owner (Chris, "Let's pilot A and then plan for many more if it looks good"). **Status:** Done.
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-11-02.

### D385: SimReady wave 1
- **Choice:** (A) Wave 1, six figures.
- **Date:** 2026-10-31. **Decided by:** owner (Chris, "A"). **Status:** Done.
9th_12th_coding_cs list 87
6th_8th_coding_cs list 115
- **Recovered from:** session transcript ...S4df7aBo, last seen 2026-11-02.

### D386

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `pstack-review-d386`, memory `releases-pipeline-d337`
- **Notes**:
  - D386 sent to coordinator, Open. Rec A: (1) rule table in lantern-ui CLAUDE.md pairing each standing rule with its enforcing check, add lints for unenforced rules (D343 lettered options, D106 no "preview"); (2) unslop-style plain-words warning check for blog/social copy in lanternlearn-site prebuild; (3) feature map for driving learn.lanternlearn.com with Playwright so course PRs carry screensho...
  - Why:** build nothing until D386 is answered (coordinator instruction).
  - 2026-11-02 planner run (January 2027): added Jan 26 short course Build Your First Web Page 6-8 (site #81) and Jan 14/21/28 blogs; D387 A approved by Chris 2026-11-03 (lantern-ui #172, then Decided). Next free decision number: D390 (D388, D389 used for social formats; D386 is pstack, open).
  - [simready-glb-review-d384](simready-glb-review-d384.md): SimReady 3D models (CC BY 4.0): D384 robot arm + D385 wave 1 (six figures, press #157-#161, lantern-ui #171) done 2026-10-31; how to add one; next free D386

### D387: January 2027 release slate
- **Question:** Approve the January 2027 slate from the monthly planner (D337 cadence)?
- **Options:** (A) Approve as planned (Recommended): Jan 12 How the Internet Reaches You 9-12 (already built); Jan 26 new short course Build Your First Web Page 6-8, about 4 hours (D341), HTML and CSS with a text editor and a browser; Thursday blogs Jan 14 (passwords and two-step sign-in), Jan 21 (What is HTML?, preview), Jan 28 (how a computer stores a photo). (B) Swap or drop an item. (C) Hold the month: remove the Jan 26 entry.
- **Choice:** (A) Approve as planned. Chris: "A" (2026-11-03, card relayed by the coordinator).
- **Date:** 2026-11-03. **Decided by:** Chris. **Status:** Decided.
- **Progress:** The Jan 26 entry is planned in releases.json (lanternlearn-site #81). Sources to add before the build: WHATWG HTML Living Standard, W3C CSS, MDN Learn web development (CC BY-SA; link only or in marked blocks per D307), CSTA 2-AP rows under 6th_8th_coding_cs; CISA Secure Our World and NIST SP 800-63B for the Jan 14 post.
- **Links:** lanternlearn-site #81; /mnt/project-files/releases/backlog.md
- **Recovered from:** session transcript ...w2HPKxQz, last seen 2026-11-03.

### D388: Fresh social formats
- **Question:** Which new post formats (from Chris's reference screenshots) go into the weekly social mix?
- **Options:** (A) All three (Recommended): follow the line, Rocket trail and swipe to reveal, each about once a week alongside the course Reels. (B) Only the animated ones (Rocket trail Reel, swipe-to-reveal Reel). (C) Only the static carousels. (D) None yet; revise first.
- **Choice:** (A) All three. Chris: "D388 a" (2026-11-03, relayed by the coordinator).
- **Date:** 2026-11-03. **Decided by:** Chris. **Status:** Done.
- **Progress:** 2026-11-03: generator `/mnt/project-files/social/fresh/make_fresh.py`. First of each scheduled in Metricool on every channel: follow-the-line carousel Nov 9, Rocket-trail Reel Nov 10, swipe-to-reveal carousel (Inside the Machine 3-5) Nov 11. The weekly social scheduled task now adds one of each format per week with new subjects and clues.
- **Links:** /mnt/project-files/social/README.md; /mnt/project-files/social/fresh/out/; weekly configs in /mnt/project-files/social/fresh/weeks/. Originally logged in GitHub lantern-ui #174.
- **Recovered from:** session transcript ...w2HPKxQz, last seen 2026-11-03.

### D389: New music for course Reels
- **Question:** Re-score the course Reels already scheduled for Nov 6-12, which use the old, repetitive music bed?
- **Options:** (A) Yes (Recommended): rotate 5 new tracks across all queued Reels and replace the scheduled posts in Metricool. (B) New music only from the Nov 13 batch on. (C) Instagram's own trending audio on IG Reels, new tracks on FB and Pinterest.
- **Choice:** (A) Yes. Chris: "D389 a" (2026-11-03, relayed by the coordinator).
- **Date:** 2026-11-03. **Decided by:** Chris. **Status:** Done.
- **Progress:** 2026-11-03: five 20-second instrumental tracks (marimba, lo-fi, chiptune, ukulele, cinematic) in `/mnt/project-files/social/music/`. All 64 course Reels re-scored by queue order and uploaded to R2 `launch-media/course-videos-v2/`. The 20 scheduled Reel posts for Nov 3-12 swapped to the new videos. queue.json records each entry's track. build.py scores new courses from the rotation and no longer uses the old bed.
- **Links:** /mnt/project-files/social/queue.json; /mnt/project-files/social/build.py. Originally logged in GitHub lantern-ui #174 (GitHub suspended 2026-11-05).
- **Recovered from:** session transcript ...w2HPKxQz, last seen 2026-11-03.

### D390

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `electronics-101-teardown-d390`, memory `releases-pipeline-d337`
- **Notes**:
  - D390 ANSWERED 2026-11-06 by Chris in thread: A, plus later a large catalog of circuit figures and upgrades to existing diagrams where appropriate. Quick samples built: /mnt/project-files/circuit-samples/circuit-samples.html (3 standalone figures: loop, Ohm's law, LED burn-out; one lesson object each with params/solve/maths/build/schematic, live current dots, chart, build/diagram toggle). Chris ...
  - 2026-11-02 planner run (January 2027): added Jan 26 short course Build Your First Web Page 6-8 (site #81) and Jan 14/21/28 blogs; D387 A approved by Chris 2026-11-03 (lantern-ui #172, then Decided). Next free decision number: D390 (D388, D389 used for social formats; D386 is pstack, open).
  - D390 A (Chris 2026-11-06): Electronics 101 teardown (teardowns/2026-11-06-electronics-101-teardown.md); samples circuit-samples/; catalog circuit-catalog/ (44 planned, CATALOG-PLAN.md); wiring into courses waits for recovery.

### D391

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `admin-insights-d391`
- **Notes**:
  - D391 ANSWERED C by Chris 2026-11-06 ("Scaffold and plan while we await the source code rebuild"). Options were: A = nightly `stats:` rollup cron + Course Usage page + Accounts columns + home KPIs from existing data; B = A + lesson-open/time events (privacy policy first); C = full incl. cohorts/teacher/email; D = hold until GitHub.
  - D391 C (Chris 2026-11-06): full admin insights set; scaffold on GitLab press branch feature/admin-insights-d391 (plan docs/ADMIN_INSIGHTS_PLAN.md); lesson-view counting off until privacy update (draft docs/privacy/d391-privacy-policy-update.md, needs Chris/lawyer review); merge waits for live source. Next free D392.

### D392

- **Status**: Decided (B)
- **Date**: 2026-11-25
- **Question**: Which new social animation styles should we pilot first?
- **Options**: A = pilot 3 (Crayon Science, Locked Tip Cards, Day Counter), then one new style per week; B = pilot all 9 recommended styles (one Reel + one carousel each) before review; C = skip pilots, add all 9 to the weekly run one per week; D = hold.
- **Recommendation**: A
- **Answer**: B (Chris, decision card, 2026-11-25)
- **Notes**:
  - Styles come from the Notion guide "Animation styles you can build with Claude (or Codex)"; write-up: https://claude.ai/artifact/QnnuRHRJHPMDQDWEe95iAz
  - The 9: Crayon Science, Locked Tip Cards, Day Counter, Retro CRT Glow, Timeline, Blue Grid, Math Space, Scale Lineup, Pencil to Blueprint.
  - Pilots render to /mnt/project-files/social/styles/ (HTML + Playwright frames + ffmpeg; characters only from existing illustrated art). Nothing is scheduled in Metricool until Chris reviews. Next free D393.

### D404: 2027 awareness-date posts
- **Question:** Use the 2027 Cision content calendar for posts? Chris asked (2026-11-28) for applicable dates as inspiration for 2027 social and blog posts, then said to proceed with all 71 plus any others recommended, on the calendar and with fresh content.
- **Options:** Not offered as a card; Chris gave the instruction directly.
- **Choice:** All 71 Cision dates plus 8 added dates (Read Across America Day, Pi Day, back-to-school, World Space Week, Ada Lovelace Day, Mole Day, National STEM Day, CSEdWeek and Hour of AI): 79 in total. The monthly planner verifies and slots them; the weekly producer makes fresh art and copy 8 to 21 days ahead and sends each week's batch for review.
- **Date:** 2026-11-28. **Decided by:** owner. **Status:** Decided.
- **Links:** `/mnt/project-files/releases/awareness-2027/` (README.md, dates.json); `/mnt/project-files/content-ideas/2027-cision-calendar-ideas.md`; artifact https://claude.ai/artifact/RJGnkU1vdzog4ep5pMkaYV

### D405: Awareness posts: approval, timing and collision rules
- **Question:** How awareness posts get approved and where they go when they share a day with a release or another post.
- **Options:** Not offered; Claude default.
- **Choice:** Review, not standing approval: social posts go in with `createScheduledPostForReview`, with one coordinator card per weekly batch (A approve all / B edits / C skip listed / D hold). Release Tuesdays and Wednesday figure posts keep their slots, and awareness posts move to the morning (IG 08:30 ET, FB and Pinterest 09:00). Other days: IG 11:30, FB and Pinterest 12:00. An awareness blog on a Thursday becomes that week's Thursday post, unless the Thursday is a release preview. At most 3 a week. Trademarked event names stay out of post copy.
- **Date:** 2026-11-28. **Decided by:** Claude (default). **Status:** Decided.
- **Links:** `/mnt/project-files/releases/awareness-2027/README.md`

### D406: Build the body-levers figure and the arm-tracking coding unit now, or park them
- **Question:** Build two originals from the Dec 1 content-ideas scan now, or park them until expansion resumes (D285): (1) a "your body is levers" stepped figure for Body Lab 3-5 and Sports Physics 6-8, (2) a "how a computer tracks a moving arm" coding unit for AI Explorers 6-8 or Python 11-12.
- **Options:** A (Recommended) Park both until D285 lifts / B Build the lever figure only, now / C Build both now.
- **Choice:** C, build both now, with the new sources added to `standards/sources.json` (with licenses) in the same PRs.
- **Date:** 2026-12-01. **Decided by:** Chris (owner), via the coordinator. **Status:** Done (figures embedded; live after the next production deploy).
- **Claude defaults inside D406:** the coding unit is a five-step stepped figure (`/figures/arm-tracker.html`) in AI Explorers 6-8 week 2 Thursday (sensors, hardware and software, 2-CS-02), written in the course's uppercase pseudocode, not a new week or Python 11-12. The lever figure (`/figures/body-levers.html`) is placed in Body Lab 3-5 week 3 Tuesday ("Pull, Never Push") and Sports Physics 6-8 week 2 Wednesday (balanced forces). Both are ungraded figure blocks. Lever numbers are OpenStax College Physics 2e Example 9.4 (470 N, 7.38 times, 407 N); the empty-hand pull, the 16 cm book position and the 40 degree turn are worked out with the same equation or are flagged example values. Tracker points are labeled made-up example data. The calf raise was left out (no source opened for it). The parent blog idea was not part of this decision.
- **Sources added:** OpenStax College Physics 2e 9.6 (CC BY-NC-SA 4.0, fact source; NC allowed by D307), Google AI Edge MediaPipe Pose Landmarker guide (docs CC BY 4.0, code Apache 2.0, fact source), Python `math` docs (PSF License Version 2, fact source). `ai.google.dev` added to `EDU_ORG_HOSTS` in `scripts/build_sources.py` so a rebuild keeps the MediaPipe guide as a trusted fact source rather than flagging it for review (Claude default).
- **Links:** cbrock84/rocket-and-raven-press#165, cbrock84/lantern-ui (this PR), `/mnt/project-files/content-ideas/2026-12-01.md`

### D408: Which animation styles from the Notion "Animation styles" guide (Part 8) to pilot for social
- **Question:** The guide's Part 8 offers four 3D styles not yet in the styles harness. Pilot which of them as Reel + carousel drafts: Machine Room, Factory Pass, Pop-up Book, ASCII Render.
- **Options:** A (Recommended) Pilot Machine Room and Factory Pass (3D explainers tied to course figures) / B Pilot Pop-up Book and ASCII Render / C Pilot one only / D Skip Part 8.
- **Choice:** A and B, pilot all four. (Sent as D407; that number was taken elsewhere, so it is logged here as D408.)
- **Date:** 2026-12-01. **Decided by:** Chris (owner), via the coordinator. **Status:** Done (pilots built). Keep/cut answered in D409.
- **Claude defaults inside D408:** each pilot is one course fact, drawn from course content only. Machine Room: inside a fridge as a plant room, Matter Lab 6-8 week 3 (press `scripts/figures/fridge-heat.mjs`: 1 to 10 bar, 40 °C condenser, −26 °C evaporator), music lofi. Factory Pass: a can-sorting belt with a cross-belt magnet, Science Launch grade 5 week 3 (steel is magnetic, aluminum is not), music marimba. Pop-up Book: a paper book opening to Ferris, Hazel and Oliver (existing illustrated art, cut out with a paper border, no shape-built characters), Tomorrow Trail K-1 (12 stops, Forest Gate to Tomorrow Peak, every line read aloud), music ukulele. ASCII Render: a 3D launch scene redrawn as a colored character grid with a typed title, Code Crew: Mission Commander grade 6 and up (12 missions, IDLE, Mission Log, about 30 minutes a session; lanternlearn-site `src/data/courses.json`), music chiptune; the rocket is a plain object, not the Rocket character.
- **Links:** `/mnt/project-files/social/styles/{machine-room,factory-pass,popup-book,ascii-render}/index.html`; outputs in `/mnt/project-files/social/styles/out/<style>/`; source guide https://ruby-cotija-fb5.notion.site/Animation-styles-you-can-build-with-Claude-or-Codex-3fa28691eca3814ebb34c73a7cc261bf

### D409: Keep or cut the four Part 8 style pilots
- **Question:** Keep which of the D408 pilots (Machine Room, Factory Pass, Pop-up Book, ASCII Render) as reusable styles?
- **Options:** No card was needed; Chris answered the open keep/cut review in words.
- **Choice:** Keep all four, with light polish ("I like them all a lot. Probably a slight bit of polishing needed").
- **Date:** 2026-12-02. **Decided by:** Chris (owner), in the thread. **Status:** Done. Polish applied 2026-12-02: Machine Room end camera pulls back; Factory Pass gets Magnet, Steel and Aluminum labels; Pop-up Book cut-outs larger and the banner no longer covers them; ASCII Render flame and smoke readable, lighter character density.
- **Links:** `/mnt/project-files/social/styles/`, review gallery https://claude.ai/artifact/5X1Wj728Q2w6DGVeR5ABKF

### D410: Where to seed the kept styles (courses, social, stories)
- **Question:** Chris asked to seed the styles into courses, social posts and stories. For stories: Instagram/Facebook Story cuts, a pop-up story scene for a K-2 read-aloud, or both?
- **Options:** A Story cuts only / B Pop-up read-aloud scene only / C (Recommended) Both / D Neither for now.
- **Choice:** C, both.
- **Date:** 2026-12-02. **Decided by:** Chris (owner), on a card. **Status:** Done. Course figures merged in press #166 (live after the next production deploy); social scheduling in D411.
- **Claude defaults inside D410:** courses get step-through lesson figures (Back/Next, arrow keys, "free" lines hidden) embedded before each lesson's closing message: Factory Pass in Science Launch G5 week 3 Friday, Pop-up Book in Tomorrow Trail K-1 Stop 1 Monday, ASCII Render in Code Crew G6+ week 1 Monday, and the pop-up story in Tomorrow Trail K-1 Stop 1 Thursday. Machine Room is not embedded because Matter Lab week 3 Friday already has two fridge figures. The pop-up story is the lesson's own read-aloud "Oliver loves patterns", word for word, with Ferris, Hazel, Oliver and Bennie from existing illustrated art (Bennie cut out from `tomorrow-trail-k1/characters/bennie.jpg`). Story cuts are 1080x1920 with the header and footer moved inside Instagram's safe zones and a dark pill behind the footer (`build-story.sh`, `?story=1`). Social: the styles fill daily Reel slots from Dec 17, when the course queue runs out, as drafts for Chris's OK.
- **Links:** cbrock84/rocket-and-raven-press#166, `/mnt/project-files/social/styles/popup-story/`, `/mnt/project-files/social/styles/out/<style>/story.mp4`

### D411: Schedule the five style Reels for Dec 17 to 21
- **Question:** The course Reel queue ends Dec 16. Schedule the five kept style Reels (Machine Room, Factory Pass, Pop-up Book, ASCII Render, Pop-up Story) for Dec 17 to 21?
- **Options:** A (Recommended) Schedule Dec 17-21, one a day at 9 AM ET on IG, FB and Pinterest, plus the Story cut the same day / B One a week from Dec 17 / C Hold for the Dec 6 social run.
- **Choice:** A.
- **Date:** 2026-12-02. **Decided by:** Chris (owner), on a card. **Status:** Done. 20 Metricool items scheduled (5 IG Reels, 5 FB Reels, 5 Pinterest video pins, 5 IG+FB Stories); media at R2 `launch-media/styles/`; ids in the series file. Dec 22 onward is still for the Dec 6 social run.
- **Claude defaults inside D411:** Pinterest boards: Free Online Courses for Kids (Matter Lab, Science Launch), Homeschool Curriculum Ideas (Tomorrow Trail), Coding for Kids (Code Crew). Facebook captions link to learn.lanternlearn.com course pages.
- **Links:** `/mnt/project-files/social/styles/series/2026-12-17.json`, gallery https://claude.ai/artifact/5X1Wj728Q2w6DGVeR5ABKF

### D407: Deploy the D406 figures to learn.lanternlearn.com now

- **Options:** A deploy now from Chris's Mac via Remote Control (Recommended) / B hold for the next deploy / C Chris deploys by hand.
- **Choice:** A. **Date:** 2026-12-01. **Decided by:** Chris (owner), on a card. **Status:** Done (superseded by D412). The Mac's permission check blocked `npx wrangler pages deploy`. A Dec 1 card in the same thread (numbered D408 there, which clashed with the animation-styles D408) chose B: Chris allows the wrangler deploy for Claude on his Mac. A second Dec 1 card (numbered D409 there) chose A: delete the duplicate Mac scheduled task "Lantern Learn content ideas scan", so only the cloud routine trig_01FTXqzxGRymxo7VbEQwBunL runs. Its deletion has not been confirmed.

### D412: Deploy the waiting course figures and lesson pictures to learn.lanternlearn.com

- **Options:** A deploy now from Chris's Mac (Recommended) / B deploy only the D406 and D410 figures from the Dec 2 commit / C hold until Chris is back.
- **Choice:** A. **Date:** 2026-12-13. **Decided by:** Chris (owner), on a card in the content-ideas thread. **Status:** Done. The deploy check on the Mac found production already on press `d511a42a` (rebuild/2026-11-18-full head, which includes press #165, #166, #167 and #168). That is deployment 9266c8c6-45b4-473c-935c-dfa09fb192a8, which is also the rollback point. No second upload was made. The build passed 122/122 tests. On learn.lanternlearn.com these pages return 200 and match the fresh build: `/`, `/figures/body-levers`, `/figures/arm-tracker` and `/figures/styles/{ascii-render,factory-pass,machine-room,popup-book,popup-story}`.

### D413: What fills the noon Reel slot from Dec 17 (weekly social)

- **Options:** A second pass of course Reels, new hooks and a new track, oldest first, 7 a week (Recommended) / B more Reels in the Part 8 styles / C fewer posts / D holiday pause Dec 22 to Jan 1, then A.
- **Choice:** A (default). **Date:** 2026-12-13. **Decided by:** card unanswered; the Dec 7 card (labeled D412 in the weekly-social thread, a number already taken by the figures deploy) said the Dec 13 run goes with A if nothing is picked. **Status:** Done for Dec 17 to 23 (Metricool ids 466929867 to 466931466). `social/secondpass.py` reuses each `videos-v2` Reel with a 3-second hook card and a different music track; files in R2 `launch-media/course-videos-v3/`. Later weekly runs continue the second pass unless Chris picks another option.

### D414: How Apple App Store marks appear in Lantern Learn iOS app marketing

- **Options:** A official black "Download on the App Store" badge (Apple Marketing Tools), unmodified, one per layout, at least 40 px tall, still in videos; real App Store screenshots inside official iPhone 18 Pro Max and iPad Pro 13" bezels with no tilt, shadow or motion; Apple trademark line on the site (Recommended) / B screenshots without bezels.
- **Choice:** A. **Date:** 2026-12-14. **Decided by:** Default (Claude), following Apple's App Store marketing guidelines. **Status:** Done. Assets in project files `ios-launch/` (badge/, bezels/, framed/, reels/). Site: lanternlearn-site PR #86.

### D415: Where and when the iOS app launch posts run in Metricool

- **Options:** A 8:00 AM ET Instagram, 8:15 AM ET Facebook + Pinterest, daily Dec 15 to 26, around the existing 9 AM to 7:30 PM slots; links go to the App Store page (Recommended) / B replace existing posts.
- **Choice:** A. **Date:** 2026-12-14. **Decided by:** Default (Claude); scheduling approved by Chris's request in the iOS launch thread. **Status:** Done. 5 Reels, 3 carousels, 4 stills; Metricool ids 468583734 to 468588460. Media in R2 `launch-media/ios-app/`.

### D416: Deploy the iOS app page, home band, footer badge and launch post to lanternlearn.com

- **Options:** A deploy merged main 1ce3c84 with build:release (Recommended) / B hold.
- **Choice:** A. **Date:** 2026-12-15. **Decided by:** Chris (owner), on a card in the iOS launch thread. **Status:** Done. Production deployment cbda2883 (main 1ce3c84); /, /app/, the launch post, /blog/, /how-things-work/ and /releases/ return 200 on lanternlearn.com. Rollback: a32b5a4c.

### D417: Tomorrow Trail kart racing game coming-soon page on lanternlearn.com

- **Options:** A /games/tomorrow-trail page with the course art, no App Store badge until the listing is live, footer link, deploy now (Recommended) / B hold until Apple approves.
- **Choice:** A. **Date:** 2026-12-15. **Decided by:** Chris (owner), on a card in the iOS launch thread. **Status:** Done. lanternlearn-site PR #87; production deployment 8e1fc8e3 (main 37edbce). Rollback: cbda2883. Add the badge and App Store link once the listing is live.

### D418: Rebuild the Tomorrow Trail game page from the real game and deploy it

- **Question:** Deploy the rebuilt Tomorrow Trail game page to lanternlearn.com?
- **Options:** A: Deploy now (Recommended): the live page gets all 13 racers, the game's screenshots and the 12 tracks. B: Hold for changes.
- **Choice:** A
- **Date:** 2026-12-19
- **Decided by:** Chris (decision card)
- **Status:** Done
- **Why:** Chris said the D417 page was inaccurate, had no game screenshots and was missing the racers. The rebuild takes every fact from cbrock84/games-v1 (store/app-store/tomorrow-trail/listing.md, web/kart-trail/src/racers.js and track.js) and uses the game's App Store screenshots in Apple bezels (landscape) and its cast portraits. Still no App Store badge until the listing (app 6847152618) is live.
- **Links:** lanternlearn-site PR #90 (f9611c4); production deployment f2407be0; rollback 8e1fc8e3. Asset script /mnt/project-files/ios-launch/src/tt_assets.py.

### D419: Which December audit fixes to start first

- **Question:** Choose which audit fixes to start first
- **Options:** A: Trust, schedule, and learner fixes (Recommended). B: Trust and schedule only. C: All four batches. D: Report only.
- **Choice:** C
- **Date:** 2026-12-21
- **Decided by:** Chris (decision card)
- **Status:** Decided. The website fixes are live (D425). The app change waits on an App Store release.
- **Links:** [Audit report](https://claude.ai/artifact/43SpKQLaHKEKRyMYDJuT2Q); https://github.com/cbrock84/rocket-and-raven-press/pull/172; https://github.com/cbrock84/lanternlearn-site/pull/91; https://github.com/cbrock84/apps-v1/pull/99

### D420: When a lesson counts as complete

- **Options:** A: 70% correct, with more tries allowed. B: 100% correct. C: Any submitted try.
- **Choice:** A. **Date:** 2026-12-21. **Decided by:** Default (Claude). **Status:** Done, live 2026-12-21.
- **Why:** A wrong first try used to lock the lesson. The 70% mark leaves room for a mistake without counting an empty try.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/172

### D421: Which day a learning streak uses

- **Options:** A: Eastern time. B: UTC. C: Each family's own time zone.
- **Choice:** A. **Date:** 2026-12-21. **Decided by:** Default (Claude). **Status:** Done, live 2026-12-21.
- **Why:** UTC ended the day in the early evening for US families. Releases already use Eastern time. Accounts store no time zone.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/172

### D422: Analytics choice in the learning site's cookie banner

- **Options:** A: One analytics choice, and the Google tag loads only after it is allowed. B: Separate analytics and marketing choices.
- **Choice:** A. **Date:** 2026-12-21. **Decided by:** Default (Claude). **Status:** Done, live 2026-12-21.
- **Why:** No marketing pixel is in use, and lanternlearn.com already works this way. The cookie page text changed to match and has not been reviewed by a lawyer.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/172

### D423: Who gets the weekly progress email

- **Options:** A: Sundays, only to families with activity that week. B: Every family, every week. C: No weekly email.
- **Choice:** A. **Date:** 2026-12-21. **Decided by:** Default (Claude). **Status:** Scheduled 2026-12-21 (D427).
- **Why:** The setting existed, but the email was never scheduled. The first send is Sunday, December 27, 2026.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/172

### D424: What signed-out visitors see at /teacher

- **Options:** A: A public page that explains teacher accounts. B: The sign-in form.
- **Choice:** A. **Date:** 2026-12-21. **Decided by:** Default (Claude). **Status:** Done, live 2026-12-21.
- **Why:** The site had no description of teacher accounts. Everything under /teacher still needs sign-in.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/172

### D425: Deploy the December audit fixes to the live sites

- **Question:** Deploy the audit fixes to the live sites?
- **Options:** A: Deploy both sites (Recommended). B: Learning site only. C: Hold for review.
- **Choice:** A
- **Date:** 2026-12-21
- **Decided by:** Chris (decision card)
- **Status:** Done. Learning site: deployment 3edc638f (6f6e7b79), rollback 727b2f0c. lanternlearn.com: deployment f4113a2e (8b9a759), rollback 37725b88. The stored journal text has not been purged.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/171; https://github.com/cbrock84/rocket-and-raven-press/pull/172; https://github.com/cbrock84/lanternlearn-site/pull/91

### D426: The January 26 course, Build Your First Web Page

- **Question:** Build the announced January 26 course, or move it?
- **Options:** A: Build it for January 26 (Recommended). B: Move it to February 23. C: Take it off the calendar.
- **Choice:** A
- **Date:** 2026-12-21
- **Decided by:** Chris (decision card)
- **Status:** Done. Built 2026-12-22 and dated 2027-01-26; merged and deployed 2026-12-22 (D436); opens 2027-01-26.
- **Links:** rocket-and-raven-press `scripts/course-gen/courses/first-web-page-g6-8/`, `astro-src/src/content/courses/first-web-page-g6-8/meta.json`; lantern-ui `standards/sources.json` (23 new pages); D430 to D436

### D430: Shape of Build Your First Web Page

- **Options:** A: Two weeks, six 20-minute days a week, about 4 hours (`length_hours` 4). B: Four weeks at the same pace. C: One week.
- **Choice:** A. **Date:** 2026-12-22. **Decided by:** Default (Claude). **Status:** Done.
- **Why:** The calendar announced a short course of about 4 hours (D387). Week 1 writes the page in HTML; week 2 styles it with CSS. Each Saturday is a family Web Night.
- **Links:** rocket-and-raven-press `scripts/course-gen/courses/first-web-page-g6-8/PLAN.md`

### D431: Story and project for Build Your First Web Page

- **Options:** A: Rocket, Raven and Nova help the Beacon Station library make a Kite Day page; learners build a how-to page on a topic they know, offline in a text editor. B: Learners build a personal "about me" page. C: An online code editor.
- **Choice:** A. **Date:** 2026-12-22. **Decided by:** Default (Claude). **Status:** Done.
- **Why:** An about-me page invites personal details, and an online editor needs an account and a third-party site. The lessons teach keeping private details off a page (CSTA 2-IC-23), and nothing is ever posted online.
- **Links:** `PLAN.md`, `week01.mjs`, `week02.mjs`

### D432: Accent color for Build Your First Web Page

- **Options:** A: Teal #00897B, used by no other course. B: Reuse the Code Crew blue.
- **Choice:** A. **Date:** 2026-12-22. **Decided by:** Default (Claude). **Status:** Done.
- **Links:** `astro-src/src/content/courses/first-web-page-g6-8/meta.json`

### D433: How the Coming page and catalog card are made for a new rebuild course

- **Options:** A: A reusable script, `scripts/rebuild/add-coming-course.mjs <slug> --like <course>`, that writes the Coming page, workbook index, catalog card, catalog feed, manifest and sitemap from a similar course and fails on template drift. B: Copy and edit the pages by hand, as for the February 9 course.
- **Choice:** A. **Date:** 2026-12-22. **Decided by:** Default (Claude). **Status:** Done.
- **Why:** The static mirror has no page generator for new courses, and hand copies left other courses' text behind before. The next planned course can reuse it.
- **Links:** rocket-and-raven-press `scripts/rebuild/add-coming-course.mjs`

### D434: How MDN Web Docs are used

- **Options:** A: Facts only, reworded in our own words, with the page cited; no prose or code copied. B: Quote and adapt MDN text under its license.
- **Choice:** A. **Date:** 2026-12-22. **Decided by:** Default (Claude). **Status:** Done.
- **Why:** MDN prose is CC BY-SA 2.5 or later, and copying it would make lessons share-alike. WHATWG (CC BY 4.0) and W3C pages are also cited for facts only.
- **Links:** `standards/sources.json` (`6th_8th_coding_cs`), course `SOURCES.md`

### D435: Art for Build Your First Web Page

- **Options:** A: Generate the cover, banner and two lesson pictures with Workers AI FLUX from the crew reference art, checked by the `ops/art/day_art.py` vision checks (no writing, hands, eyes, on model). B: Ship without art until it is drawn by hand.
- **Choice:** A. **Date:** 2026-12-22. **Decided by:** Default (Claude). **Status:** Done.
- **Why:** Same pipeline as the lesson-day pictures (D146, D147). Every course in the catalog has a cover, and a catalog test fails without one.
- **Links:** rocket-and-raven-press `site/assets/courses/first-web-page-g6-8/`

### D436: Merge the January 26 course

- **Question:** Merge the Build Your First Web Page pull request into the production branch?
- **Options:** A: Merge and deploy now; it stays hidden until January 26 (Recommended). B: Merge closer to January 26. C: Hold for changes.
- **Choice:** A
- **Date:** 2026-12-22
- **Decided by:** Chris (decision card)
- **Status:** Done. Press #175 merged (34adf342) and auto-deployed (ee121b57); production head 9e20b1eb also holds #174. lanternlearn-site #92 merged (594e528) and deployed (be90e22c, rollback f4113a2e). Course page says "Coming January 26, 2027"; lessons, the blog post and the site course page open on their dates.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/175

### D427: Account erasure and the weekly progress email

- **Question:** Turn on account erasure and the weekly progress email?
- **Options:** A: Turn on both (Recommended). B: Erasure only. C: Leave both off.
- **Choice:** A
- **Date:** 2026-12-21
- **Decided by:** Chris (decision card)
- **Status:** Done. `lantern-platform-cron` version 398c9f55 is live with the feedback, purge-accounts (daily, 05:30 UTC), and weekly-digest (Sundays, 21:00 UTC) jobs. Rollback version 18e60c72.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/blob/rebuild/2026-11-18-full/ops/platform-cron/wrangler.toml

### D428: Count the journal text saved on the server

- **Question:** Let me read learners' saved answers to count journal text?
- **Options:** A: Count only, then ask (Recommended). B: Count, then delete it. C: Leave it in storage.
- **Choice:** A
- **Date:** 2026-12-21
- **Decided by:** Chris (decision card)
- **Status:** Done. 366 saved answer sets; 127 typed entries from 22 learners sit outside the answer keys. The count deleted nothing. Deletion is D437.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/176

### D429: Follow-up fixes to the learning site

- **Question:** Merge and deploy two follow-up fixes to the learning site?
- **Options:** A: Merge and deploy now (Recommended). B: Ship with the January 26 course. C: Hold.
- **Choice:** A
- **Date:** 2026-12-21
- **Decided by:** Chris (decision card)
- **Status:** Done. Deployment f3485906 (9e20b1eb), which also holds the January 26 course (press #175). Rollback ee121b57.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/pull/174

### D437: Delete the journal text already saved on the server

- **Question:** Delete the journal text already saved on the server?
- **Options:** A: Delete it (Recommended). B: Delete journal entries only. C: Keep it.
- **Choice:** A
- **Date:** 2026-12-22
- **Decided by:** Chris (decision card)
- **Status:** Done. Another Claude session had already run the same deletion on 2026-12-22 at 11:45 AM ET, before this answer: 270 answers removed from 264 lessons, blanks included. A recount after the answer found none left. No approval for that earlier run was found.
- **Links:** https://github.com/cbrock84/rocket-and-raven-press/actions/runs/51113251002; https://github.com/cbrock84/rocket-and-raven-press/pull/177

### D438: January 2027 awareness batch (Jan 1, Jan 2, Jan 6)

- **Question:** Approve the first 2027 awareness-date batch: New Year's Day quote card (Jan 1), Science Fiction Day carousel teasing Robots and Drones (Jan 2), and the CES-week "What's inside the new gadgets?" post plus blog (Jan 6)?
- **Options:** A: Approve all as drafted (Recommended). B: Approve with edits. C: Skip the listed items. D: Hold all.
- **Choice:** A (approve all as drafted)
- **Date:** 2026-12-22 (20:20 ET)
- **Decided by:** Chris (card in the weekly release producer thread)
- **Status:** Done
- **Why:** D404/D405 flow. Fresh Canva art and copy. The 7 review posts were made live with the same content (new ids: IG 481575919, FB+Pin 481575931; IG 481575940, FB 481575956, Pin 481575971; IG 481575979, FB+Pin 481575996). PR #95 merged (670ae39) and deployed with D440. CES dates (Jan 6-9) checked on the CES official Facebook post. The Jan 6 blog needs a lanternlearn.com deploy before Jan 6.
- **Links:** lanternlearn-site PR #95; /mnt/project-files/releases/awareness-2027/dates.json; art in awareness-2027/art-2027-01/.

### D439: Dec 22 figure-pack release posts (Default, Claude)

- **Question:** The Dec 8 and Dec 15 producer runs did not fire, so the Dec 22 figure pack had no announce, preview or teaser. What to schedule?
- **Options:** A: A launch post on release day only (chosen). B: Launch plus a T+7 recap on Dec 29.
- **Choice:** A
- **Date:** 2026-12-22
- **Decided by:** Default (Claude)
- **Status:** Done
- **Why:** Dec 29 already carries the Jan 12 course announce and two queue posts; a recap of a same-week launch adds little. Launch posts: IG 480479943 (20:30 ET), FB 480479969 and Pinterest 480480003 (21:00 ET), linking learn.lanternlearn.com/figure/noise-cancel. The figures are not yet in the lanternlearn.com /how-things-work gallery.
- **Links:** /mnt/project-files/releases/figures-winter-2026/.

### D440: Merge the Dec 24 post and sources, then deploy lanternlearn.com

- **Question:** Merge lanternlearn-site PR #94 (Dec 24 noise-canceling post) and lantern-ui PR #191, then deploy lanternlearn.com before Dec 24?
- **Options:** A: Merge both and deploy now (Recommended); the deploy also carries PR #95 if D438 is A. B: Merge only, no deploy. C: Hold.
- **Choice:** A (merge both and deploy now; PR #95 included because D438 is A)
- **Date:** 2026-12-22 (20:20 ET)
- **Decided by:** Chris (card in the weekly release producer thread)
- **Status:** Done
- **Why:** Auto mode blocked the producer from merging green PRs; production deploys need Chris's card. Merged site #94 (6d5173d), #95 (670ae39), lantern-ui #191 (10a22cb). lanternlearn.com production deployment 8a95143f (main 670ae39, npm run build:release); rollback f5d1d028. Live check: both post URLs gated until their dates (Dec 24, Jan 6), overlays present, /_rel/ 404, existing pages 200.
- **Links:** lanternlearn-site PR #94, #95; lantern-ui PR #191.

### D441: Merge the last two audit pull requests

- **Question:** Merge the last two audit pull requests? (The card is headed "D438", a number already taken by the January awareness batch.)
- **Options:** A: Merge both (Recommended). B: Decision log only. C: Leave both open.
- **Choice:** A
- **Date:** 2026-12-22
- **Decided by:** Chris (decision card)
- **Status:** Done. lantern-ui #189 merged. apps-v1 #99 merged under D442.
- **Why:** The card said neither merge deploys anything. That was wrong for apps-v1, where every merge that touches `apps/` publishes a Dewli preview update and redeploys Dewli's website.
- **Links:** https://github.com/cbrock84/apps-v1/pull/99; https://github.com/cbrock84/lantern-ui/pull/189

### D442: Merge the app's privacy policy link, with its Dewli side effects

- **Question:** Merge the app's privacy link, which also republishes Dewli?
- **Options:** A: Merge now (Recommended). B: Merge with the next app release. C: Leave it open.
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Chris (decision card)
- **Status:** Done. apps-v1 #99 merged (1dead2b). Dewli's website redeployed with no changed files, and its preview update published. The link reaches people with the Lantern Learn update after 1.0.1.
- **Why:** The pull request changes no Dewli files, so the republished Dewli site and preview carry the code already on main.
- **Links:** https://github.com/cbrock84/apps-v1/pull/99; https://github.com/cbrock84/apps-v1/blob/main/.github/workflows/eas.yml; https://github.com/cbrock84/apps-v1/blob/main/.github/workflows/deploy-site.yml

### D443: Repair the GitLab backup

- **Question:** How should the GitLab backup be repaired? It failed in lanternlearn-site (since 2026-12-22) and lantern-ui because three branches (`claude/project-thread-sixd5g` in both, `claude/project-thread-c0y9gu` in lantern-ui) had commits on GitLab that GitHub no longer had, after those branches were restarted on GitHub.
- **Options:** A: Save the GitLab changes, then repair (Recommended). B: Overwrite GitLab without saving first.
- **Choice:** A
- **Date:** 2026-12-23
- **Decided by:** Chris (decision card)
- **Status:** Done (2026-12-23: all eight PRs merged, backup green on main in all eight repos)
- **Why:** The backup workflow now saves any GitLab-only branch tip to GitHub as `gitlab-saved/<branch>-<sha8>` (also backed up to GitLab), then moves the GitLab branch to the GitHub tip with a lease. Making this automatic for future cases, in all eight repos, is a Default (Claude). The GitLab-only commits found: lanternlearn-site a1282ec1 (iOS app launch), lantern-ui ca010141 (D414-D416 log), 67c03ab2 and b031ab21 (D438-D440 logs); their content later landed on main through PRs #86, #185 and #191.
- **Links:** `.github/workflows/mirror-to-gitlab.yml` in each repo; PRs on branch `claude/project-thread-tqvmi0`.

### D444: Merge the eight GitLab backup PRs

- **Question:** Merge the eight GitLab backup PRs (one card version said this redeploys lanternlearn.com)?
- **Options:** A: Merge all 8 now (Recommended). B: Merge 7, hold the site PR. C: Leave all 8 open.
- **Choice:** A, on condition that nothing on lanternlearn.com is degraded or missed.
- **Date:** 2026-12-23
- **Decided by:** Chris (written answer in the project chat)
- **Status:** Done
- **Why:** Check before merging: Git builds are off on every Cloudflare Pages project (lanternlearn-site-v2, rocket-and-raven-courses, foxandfernbooks-site, hollyandhare-site-v2, rocketandraven-site-v2: deployments_enabled false, preview none). The "Cloudflare Pages" checks on site commits come from manual wrangler deploys, so the card's redeploy warning was wrong and no merge deploys anything. Live lanternlearn.com stayed on deployment 8a95143f (main 670ae39, build:release, the D440 deploy with the Dec 24 and Jan 6 overlays) before and after the merges; page content unchanged. Merged: site #96, lantern-ui #193, press #178, R&R #63, F&F #28, H&H #15, ops #5, kdp #6.
- **Links:** PRs above.

### D445: When Claude asks Chris, and when it decides

- **Question:** Which decisions still go to Chris?
- **Options:** Chris's instruction, not a card.
- **Choice:** Chris, 2026-12-24: "Read every decision I've made here. Write the patterns as rules in docs/PRODUCT.md, docs/DESIGN.md, and docs/SECURITY.md. Decide and log anything those rules cover. Ask me only about money, legal, publishing, or irreversible changes." Interpretation, Default (Claude), from the coordinator's reading: anything that goes live counts as publishing, including a production deploy and a merge into a branch that deploys on its own. Those four kinds still go on a lettered decision card (D343, 2026-11-14 card rule). Everything else that the rules cover is decided by Claude and logged as `Default (Claude)`.
- **Date:** 2026-12-24
- **Decided by:** Chris (owner), in the project thread; interpretation Default (Claude)
- **Status:** Done
- **Why:** Narrows the 2026-11-14 rule that put every decision on a card.
- **Links:** `docs/PRODUCT.md` section 0; `CLAUDE.md`.

### D446: Where the standing rules live (Default, Claude)

- **Question:** "docs/" names no repo. Where do PRODUCT.md, DESIGN.md and SECURITY.md go?
- **Options:** A: lantern-ui `docs/`, next to the decision log and sources.json, with a pointer from `CLAUDE.md` (chosen). B: A copy in every repo.
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Default (Claude)
- **Status:** Done
- **Why:** D12 already makes lantern-ui the home for the log, standards and bibles, and every other repo's `CLAUDE.md` points here. Copies would drift.
- **Links:** `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/SECURITY.md`.

### D447: D19, tag lantern-ui v0.1.0 (Default, Claude)

- **Question:** D19 has been open since 2026-09-23. Tag `v0.1.0`?
- **Options:** A: Close it; no tag needed (chosen). B: Ask Chris to make the tag.
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Default (Claude)
- **Status:** Done
- **Why:** The sites now vendor lantern-ui (`file:vendor/lantern-ui`) instead of pinning a commit, and the repo has no tags. A tag can be made whenever one is needed.

### D448: D20, how reading level is set (Default, Claude)

- **Question:** How is reading level set and checked per grade band?
- **Options:** A: Keep the interim rule: vocabulary expected at the band's lowest grade and one action per instruction sentence (chosen). B: A formal readability measure. C: Grade-level word lists.
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Default (Claude)
- **Status:** Decided
- **Why:** Every live course was written to the interim rule, and the course generators already enforce word lists (Dolch and Fry, D124). A formal measure can be added later.
- **Links:** `standards/content-standards.md` section 2; `docs/PRODUCT.md` section 4.

### D449: D21, narration voice per imprint (Default, Claude)

- **Question:** One narration voice everywhere, or one per imprint?
- **Options:** A: One voice, "Sparkles for Kids", for every imprint (chosen). B: A voice per imprint, picked by Chris in ElevenLabs.
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Default (Claude)
- **Status:** Decided
- **Why:** All existing narration uses it, and new voices would mean paying for new narration, which is a money decision (D445).

### D450: D22, paper size for printable PDFs (Default, Claude)

- **Question:** US Letter only, or US Letter and A4?
- **Options:** A: US Letter only (chosen). B: Both.
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Default (Claude)
- **Status:** Decided
- **Why:** Lantern Learn is a US product for US families (D325), and the ESA packs are for US states (D149).

### D451: D23, short-story length per grade band (Default, Claude)

- **Question:** Who sets story length and structure per grade band?
- **Options:** A: No separate table; a story day fits the course's daily time, at least 10 minutes (D123), and follows the read-aloud rules (chosen). B: A length table per band.
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Default (Claude)
- **Status:** Decided
- **Why:** The daily-time floor already sets length for every live story day.

### D452: D24, Fox & Fern character cast (Default, Claude)

- **Question:** What cast does Fox & Fern use?
- **Options:** A: The existing Tomorrow Trail cast and the logo fox; no new cast (chosen). B: A new cast.
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Default (Claude)
- **Status:** Decided
- **Why:** Chris asked to keep and reuse every character already made (2026-10-10), and the Tomorrow Trail characters already star in Fox & Fern shorts.

### D453: Close D240, Sound Trail course name (Default, Claude)

- **Question:** D240 (phonics course name) was still marked open.
- **Options:** A: Mark it Done as "Sound Trail" (chosen).
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Default (Claude)
- **Status:** Done
- **Why:** Sound Trail K, G1 and G2 have been live under that name since 2026-10-10.

### D454: D386, rule table (Default, Claude)

- **Question:** D386 recommended A: a table pairing each standing rule with the check that enforces it, plus new lints for rules with no check.
- **Options:** A: Count the three rule docs as the rule table, naming the enforcing check where one exists (chosen). B: Leave D386 open.
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Default (Claude)
- **Status:** Decided. The rule docs are done; the new lints (lettered options, no "preview" wording) are follow-up work.
- **Links:** `docs/`.

### D455: Close D250, coins and dollars in Number Trail (Default, Claude)

- **Question:** Teach coins and dollars (CCSS 2.MD.C.8) in kid math, though the generators ban money words?
- **Options:** A: Leave them out and keep the money-word rule (chosen). B: Add a money exception for that standard.
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Default (Claude)
- **Status:** Done
- **Why:** The money-word rule (`MONEY_RE` in course-gen rules.mjs) keeps kid content free of buying and paying, and Number Trail is live without that standard.

### D456: Lawyer review of the privacy and cookie wording

- **Question:** The learning site's cookie page and the app section of the privacy page changed on 2026-12-21 (D422), and the feedback privacy note (D400) is live. None has been reviewed by a lawyer. Get a review?
- **Options:** A: Keep the wording as is for now and review when revenue starts (Recommended). B: Get a lawyer review now (costs money). C: Claude rewrites the wording more conservatively, for Chris to approve.
- **Choice:** A (keep the wording as is; review when revenue starts or a paid product launches)
- **Date:** 2026-12-24
- **Decided by:** Chris (decision card)
- **Status:** Decided
- **Why:** Legal and money, so it goes to Chris (D445).
- **Links:** `docs/SECURITY.md` section 10.

### D457: Close the old open cards that live work already settled (Default, Claude)

- **Question:** D161 to D164 (Fox & Fern Kitchen) and D168 to D171 (Applied AI) were still marked open in project memory.
- **Options:** A: Mark them Done as built and live (chosen).
- **Choice:** A
- **Date:** 2026-12-24
- **Decided by:** Default (Claude)
- **Status:** Done
- **Why:** Checked 2026-12-24: learn.lanternlearn.com/courses/kitchen-g3-5 and its week 1 workbook return 200, so the course is published (Chris pressed "Publish now" on D161, 2026-10-10). Both courses were built on the recommended option of each open card and have been live since October.

### D458: D109 is already settled (Default, Claude)

- **Question:** D109 (how Lantern Learn appears on Teachers Pay Teachers) was still in the Open table. Does it still need Chris?
- **Options:** A: Log it as decided; Chris settled it on 2026-10-07 (chosen). B: Ask again on a card.
- **Choice:** A. D109 = free, self-contained sample packs with no links to learn.lanternlearn.com or any store, which TpT rules require. Chris approved the three packs (Code Crew K, Builder's Lab, Science Launch K) on 2026-10-07 and posts them himself.
- **Date:** 2026-12-24
- **Decided by:** Default (Claude), recording Chris's 2026-10-07 approval
- **Status:** Decided. Listings are ready to paste in project files `launch/tpt.md`; whether they are posted is up to Chris.
- **Why:** All courses being free (D106) doesn't change it: TpT still bars links out, so the packs stay self-contained.
- **Links:** /mnt/project-files/launch/tpt.md; lantern-ui #48.

### D463: Restore roadmap.md
- **Question:** roadmap.md was missing from main after the November rebuild, though docs/PRODUCT.md points to it (D378). Restore it?
- **Options:** A restore the 2026-10-27 copy and add a status check / B leave it out.
- **Choice:** A. **Date:** 2026-12-27. **Decided by:** Default (Claude), under D445. **Status:** Done.
- **Links:** `roadmap.md`, thread "Review Lantern Learn roadmap and plan".

## Reconstructed entries D26 and later (2026-11-06)

The only surviving copy of this log is the Sep 23 version above (D1 to D25).
GitHub was suspended on 2026-11-05, so every later entry is rebuilt here from
project memory (the notes threads saved as they worked). Each entry lists the
memory lines that mention it, verbatim, and the memory note they came from.
Options and exact wording were usually not saved, so most entries record the
outcome only. Numbers with no surviving mention are listed at the end.
On 2026-12-31 (D479) the real entries D19 to D392 that survived on branch
`recovery/2026-11-14-decisions` were restored into the Log above, and the
reconstructed stubs they replace were removed. Stubs below remain only for
numbers that branch does not have. Restored entries show their status as of
2026-11-25; where a later entry on main disagrees, the later entry wins.

### Numbers with no surviving record

D185, D186, D187, D188, D189, D190, D191, D192, D193, D194, D195, D196, D197, D198, D199, D228, D229, D237, D238, D253, D254, D255, D256, D257, D258, D261, D262, D263, D264, D265, D266, D267, D268, D269, D270, D271, D272, D273, D274, D275, D276, D277, D278, D287, D288, D289, D290, D291, D292, D293, D294, D295, D296, D297, D298, D345, D346, D347, D348, D349

Some of these were never used (threads took blocks of numbers, for example D300-D399 for the coordinator), and some were used by threads whose notes did not survive.

### D464: Add the Robots and Drones 6-8 sources to sources.json
- **Question:** Robots and Drones 6-8 opens 2027-02-09, but `standards/sources.json` had no `_courses` entry for it, and 24 of the 28 sources in its SOURCES.md were missing (the SOURCES.md says they were already listed, but they were not on main after the November rebuild). Add them?
- **Options:** A add all of them now, with licenses as recorded in the course SOURCES.md / B wait for the release producer.
- **Choice:** A. **Date:** 2026-12-27. **Decided by:** Default (Claude), under the sources rule (project instruction 2026-10-12, D445). **Status:** Done.
- **Details:** 24 entries added (robotics, sensing, control and the 3D models under `6th_8th_coding_cs`; sound, lift, thrust, Ingenuity and FAA drone rules under `6th_8th_science`). The 3D models (NVIDIA SimReady, CodePawl GLB, both CC BY 4.0) are marked `reuse`; everything else is `fact_source`. CSTA 2017 and three NGSS pages gain the course in `cited_by`. `_courses` entry added. Also needed by the Feb 23 "How robots sense" figure pack (plan: `/mnt/project-files/releases/2027-02-23-drop/plan.md`).
- **Links:** `standards/sources.json`; rocket-and-raven-press `scripts/course-gen/courses/robots-and-drones-g6-8/SOURCES.md`.

### D459: Project instructions match the D445 card rule
- **Question:** Update the project instructions so decision cards cover only money, legal, publishing and irreversible changes, matching D445?
- **Choice:** A. Cards cover only money, legal, publishing (including production deploys and merges that auto-deploy) and irreversible changes; everything else is decided from the lantern-ui rule docs and logged.
- **Date:** 2026-12-27. **Decided by:** Chris (owner), on a card in the project chat. **Status:** Done.

### D462: January growth push
- **Question:** Focus January on getting users while course releases keep running?
- **Options:** A (Recommended) Add a January growth push / B Keep the current plan / C Pause new courses until traffic grows.
- **Choice:** A. **Date:** 2026-12-27. **Decided by:** Chris (owner), on a card in the thread "Review Lantern Learn roadmap and plan". **Status:** In progress.
- **Why:** 60+ courses shipped, but traffic has been flat since October (about 1,400 learn visits a month, about 40 from Google) and there were 0 feedback reports in December.
- **Plan:** `/mnt/project-files/growth/2027-01-growth-push.md` (search audit, canonical fix, four search-aimed parent posts, microschool email draft). Target: double Google referrals and course-page views by 2027-02-01.

### D465: One canonical URL per course page
- **Question:** Every course page exists on both lanternlearn.com and learn.lanternlearn.com, and each copy names itself canonical. Which copy is canonical?
- **Options:** A learn.lanternlearn.com (where families start and sign up; it holds the Course structured-data @id) / B lanternlearn.com.
- **Choice:** A. **Date:** 2026-12-27. **Decided by:** Default (Claude), under D445 and D462. **Status:** Decided; to build in lanternlearn-site. Going live needs a lanternlearn.com deploy card.

### D460: Restart the ESA printable course packs
- **Question:** Restart the $15 printable course packs for ESA families (press #79)?
- **Options:** A (Recommended) Rebuild packs on the live site / B Keep parked until traffic grows / C Drop the ESA pack plan.
- **Choice:** A. **Date:** 2026-12-27. **Decided by:** Chris (owner), on a card in the thread "Review Lantern Learn roadmap and plan" and in words in the project chat. **Status:** In progress.
- **Notes:** The store is rebuilt on press `rebuild/2026-11-18-full` and stays hidden until the Stripe price for the pack is set (D151, D153). ESA wave 1 applications (D149) are drafted for Chris. Printing and shipping automation is a separate thread ("Automate course pack printing and shipping").

### D461: Pop-up Book homepage hero
- **Question:** Deploy the Pop-up Book homepage hero (lanternlearn-site #85) to lanternlearn.com?
- **Options:** A (Recommended) Merge and deploy / B Close it.
- **Choice:** A. **Date:** 2026-12-27. **Decided by:** Chris (owner), on a card. **Status:** Done. #85 merged (186a1bde). `npm run build:release` and `npm test` passed (21/21). lanternlearn.com deployment 49b6426b, rollback 8a95143f. Checked live on desktop and phone.

### D466: Printed course packs: fulfillment route and price
- **Question:** Chris asked (2026-12-27, with D460 A) for automation that prints, packs and ships the course packs on demand. The packs are 251 to 475 US Letter pages, and four are mostly color. How should printed packs be fulfilled and priced?
- **Options:** A Lulu Print API; printed edition at $35 black and white and $45 color; PDF stays $15 (rec) / B Lulu Print API; slim printed workbook (about 140 pages) at $15 / C own printer with automated print queue and postage labels; $15 to $20 / D no printing, PDF packs only.
- **Choice:** A. **Date:** 2026-12-27 (asked and answered). **Decided by:** Chris (owner), on a card in the project chat (money; reverses D1 and D102 "no print products or mailed items"). **Status:** In progress: deployed hidden (D469); waiting on Lulu and Stripe setup, a privacy policy card and a sandbox test.
- **Details:** Lulu API price calculator, checked 2026-12-27 (US Letter, 60# white, glossy): coil B&W $6.94 + $0.0385/page, coil standard color $6.95 + $0.0562/page, glued spine $4.79 less, Mail shipping $5.69, fulfillment fee $0.75 per order. Landed per pack: $23 to $26 B&W, $35 to $39 color. $15 covers no full printed pack on Lulu (break-even about 147 pages, glued B&W). Own printer lands near $10 to $14 for B&W but needs 15 to 25 minutes of Chris's time per order. Shipping addresses are new personal data, so a privacy policy line (legal card) comes before launch. The store rebuild itself is D460 A.
- **Build:** rocket-and-raven-press #180 (stacked on #179): Stripe collects the address, the webhook sends Lulu a print job, Lulu's status webhook records tracking and emails the family once, admin can resend a failed job. Closed until real `STRIPE_PRICE_PRINTED_BW` / `STRIPE_PRICE_PRINTED_COLOR` and Lulu keys are set; Lulu stays on its sandbox until `LULU_API_BASE=https://api.lulu.com`. Addresses are not stored (SECURITY: keep only what a feature needs). Packs over 470 pages get no print files until a glued cover is checked with Lulu.
- **Links:** options doc https://claude.ai/artifact/24kzFV7HEWSLzrNmPrfe4z; rocket-and-raven-press #179, #180; D153.

### D467: Merge the printable pack store
- **Question:** Merge the printable pack store (press #179)? Merging deploys learn.lanternlearn.com.
- **Options:** A (Recommended) Merge and deploy, store hidden / B Wait for the Stripe price / C Close it.
- **Choice:** A. **Date:** 2026-12-27 (ET). **Decided by:** Chris (owner), on a card. **Status:** Done. press #179 merged (712067fd); build and 153/153 tests passed; learn.lanternlearn.com deployment 8f379119, rollback f3485906. Checked live: /store and /store/<course> still redirect to /courses; course, workbook and account routes match the previous deployment. (The card says "D466"; D466 is the printing question in lantern-ui #202, so this is logged as D467.)
- **Notes:** press #179 supersedes #79 (closed). The store is closed until STRIPE_PRICE_COURSE_PACK is a real price and STRIPE_SECRET_KEY + STRIPE_WEBHOOK_SECRET are set. Default (Claude) choices in it, covered by D148/D151/D153: one pack per open course whose PDF is in R2; seats = students; packs are printed from the live lesson pages (scripts/print-packs/build-packs.mjs) with answer keys left online; admin grant form for ESA marketplace orders. Sample: /mnt/project-files/esa/packs/code-crew-g3-pack-sample.pdf.

### D468: Deploy the search fixes
- **Question:** Deploy the search fixes (one canonical per course, blog index) to lanternlearn.com?
- **Options:** A (Recommended) Deploy after merge / B Hold until after Jan 1 / C Don't ship.
- **Choice:** A. **Date:** 2026-12-27 (ET). **Decided by:** Chris (owner), on a card. **Status:** Done. #97 merged (df12646e); `npm run build:release` passed; lanternlearn.com deployment f25b0483, rollback 49b6426b. Checked live: course pages carry the learn.lanternlearn.com canonical, the sitemap lists no course pages, the blog index has its structured data. **Links:** lanternlearn-site #97 (implements D465).

### D469: Merge the printed course packs
- **Question:** Merge the printed packs (press #180, D466 A) into the live branch? Merging deploys learn.lanternlearn.com.
- **Options:** A (Recommended) Merge and deploy, kept hidden / B Wait until Lulu is set up / C Close it.
- **Choice:** A. **Date:** 2026-12-28. **Decided by:** Chris (owner), on a card in the thread "Automate course pack printing and shipping". **Status:** Done. press #180 squash-merged as 070637ee; learn.lanternlearn.com deployment e54a6a44, rollback 8f379119. Checked live: store pages still redirect, /api/print/webhook and /api/store/checkout-print return 404 (closed).
- **Notes:** Hidden until `STRIPE_PRICE_PRINTED_BW`, `STRIPE_PRICE_PRINTED_COLOR`, `LULU_CLIENT_KEY` and `LULU_CLIENT_SECRET` are set; Lulu sandbox until `LULU_API_BASE=https://api.lulu.com`. press tests 159/159, CI green. Base is `rebuild/2026-11-18-full` since #179 merged (D467).

### D470: Deploy the pack store fixes and the blog title fix
- **Question:** Merge and deploy press #181 (review fixes for #179 and #180) and deploy lanternlearn-site #98 (plain blog titles in the blog index data)?
- **Options:** A (Recommended) Merge and deploy both / B Merge only, deploy later / C Hold both.
- **Choice:** A. **Date:** 2026-12-31. **Decided by:** Chris (owner), on a card in the thread "Review Lantern Learn roadmap and plan". **Status:** Done. press #181 squash-merged into `rebuild/2026-11-18-full` as b337f313 (179/179 tests); learn.lanternlearn.com deployment cfa33f6e, rollback e54a6a44. lanternlearn.com deployment 4531f22f (main 506a827, includes #98), rollback f25b0483. Checked live: /store still redirects to /courses; blog index JSON-LD has plain titles.
- **Notes:** Merging into the press live branch does not deploy (Cloudflare Git builds are off); deploys are manual wrangler runs.

### D473: Close the parked press PRs
- **Question:** What to do with press #143 (Tomorrow Trail voice lines, marked do not merge) and #118 (Biology 9-12, paused under D285), both far behind the live branch?
- **Options:** A Close them and keep the branches / B Leave them open / C Rebase them.
- **Choice:** A. **Date:** 2026-12-31. **Decided by:** Default (Claude), under D445 (not money, legal, publishing or irreversible: branches are kept). **Status:** Done. Both closed with a comment; branches kept. GitLab MRs press !3, !5 and lantern-ui !3 stay as backup history only (GitHub is the home, see the GitHub-home rule).

### D474: Open the $15 printable pack store
- **Question:** Open the $15 printable course pack store for ESA families?
- **Options:** A (Recommended) Open it after #181 ships: Claude uploads the pack files; Chris creates the $15 Stripe price and store webhook, then does one test buy and refund / B Keep it closed, admin grants only / C Wait for ESA approvals.
- **Choice:** A. **Date:** 2026-12-31. **Decided by:** Chris (owner), on a card in the thread "Review Lantern Learn roadmap and plan". **Status:** Open (waiting on Chris for the Stripe price, webhook and test buy). Pack files uploaded 2026-12-31 by Claude: 62 packs, 51 covers and 51 print.json to R2 rocket-and-raven-media `pdfs/`, 164/164 OK, sizes spot-checked. Built by the print thread at press 4ca066f8 (tree identical to b337f313); index /mnt/project-files/printed-packs/files/INDEX.md. 11 packs over 470 pages are PDF only; all 51 printable packs are color ($45).
- **Notes:** The store stays hidden until `STRIPE_PRICE_COURSE_PACK` is a real price ID. Pack keys: R2 rocket-and-raven-media `pdfs/<slug>-pack.pdf`.

### D475: File ESA wave 1 vendor applications
- **Question:** File the ESA wave 1 vendor applications now?
- **Options:** A (Recommended) File Alabama, email the other 3 / B Wait for the store / C Pause.
- **Choice:** A. **Date:** 2026-12-31. **Decided by:** Chris (owner), on a card in the thread "Review Lantern Learn roadmap and plan". **Status:** Open (Chris files; drafts at https://claude.ai/artifact/E2JTfojPTw4KMyrgZ5mCxS).

### D471: Privacy policy section for printed-pack mailing addresses
- **Question:** Add a "Printed course packs" section to the learn.lanternlearn.com privacy policy, saying how mailing addresses are handled?
- **Options:** A (Recommended) Add it as drafted / B Add it and email all parents / C Change the wording first / D Hold printed packs.
- **Choice:** A. **Date:** 2026-12-31. **Decided by:** Chris (owner), on a card. **Status:** In progress: press #182 adds the section; goes live with the next learn.lanternlearn.com deploy, before printed packs open.
- **Details:** Wording and the code behind each sentence: `/mnt/project-files/printed-packs/privacy-wording-d471.md`. Stripe collects name, US address and phone; they go to Lulu Press, Inc. only to print, mail and track; not stored in KV (press `server/print.js`; #181 masks them in saved Lulu errors).

### D472: Sales tax on printed packs
- **Question:** Printed packs ($35 / $45) are physical goods mailed across states, and checkout adds no tax. How should sales tax work?
- **Options:** A (Recommended) Ask the accountant first; printed packs stay closed until then / B Add Stripe Tax to printed checkout / C Absorb any tax in the price.
- **Choice:** A. **Date:** 2026-12-31. **Decided by:** Chris (owner), on a card. **Status:** Waiting on the accountant. Printed packs stay closed (no Lulu keys or printed prices set) until the answer; then checkout is set up their way.
- **Links:** setup guide `/mnt/project-files/printed-packs/setup-guide.md`.

### D480: February 23 release: "How robots sense" figure pack
- **Question:** What ships on Release Tuesday, February 23, 2027?
- **Options:** A (Recommended in the plan) "How robots sense": three stepped figures (echo-ranger, line-follower, feedback-loop) in Robots and Drones 6-8, a Feb 18 preview post and a calendar entry / B A new short course / C A figure gallery only. Plan: /mnt/project-files/releases/2027-02-23-drop/plan.md.
- **Choice:** A. **Date:** 2026-12-31. **Decided by:** Default (Claude), under D445 (the coordinator chose the plan's recommendation; not money, legal, publishing or irreversible). **Status:** Decided (built; going live waits on D483).
- **Progress:** Figures in press #183 (merged as 260f01da into `rebuild/2026-11-18-full`): week 2 Tue and week 6 Tue (line-follower), week 3 Tue (echo-ranger), week 4 Tue (feedback-loop), each 404 or hidden before 2027-02-23. Facts F10, F14, F15, F19, F27-F29, F32-F35 from S3, S6 and S8, already in `standards/sources.json`; no new source. Every model number not in a source is labeled as an example on the figure.
- **Links:** cbrock84/rocket-and-raven-press#183, cbrock84/lanternlearn-site#101.

### D481: Date-gate single lesson blocks with `released_on`
- **Question:** How do new figures appear inside a course that is already live, without changing the lesson before the release date?
- **Options:** A A `released_on` field on a figure block; the release build renders each affected day twice (before and on the date) and keeps block ids stable / B Ship the figures as a new bonus week / C Add them with no date gate.
- **Choice:** A. **Date:** 2026-12-31. **Decided by:** Default (Claude), under D445. **Status:** Done (press #183).
- **Notes:** `figure(name, { released_on })` in course-gen lib.mjs; `lessonAsOf(day, date)` in releases.mjs; a `figures` release with `lessons` re-renders only the days that hold blocks dated that day. Block ids are assigned before the filter, so saved answers keep their ids. Known gap: lesson audio for those four days does not narrate the figure intros.

### D482: Feb 18 preview post and hero image
- **Question:** Write the release's preview post and hero?
- **Options:** A Post "How Does a Robot Know Where the Wall Is?" on Feb 18 with a Rocket, Raven, Nova and Scout hero (D332, D334) / B No preview post.
- **Choice:** A. **Date:** 2026-12-31. **Decided by:** Default (Claude), under D337/D339 (release sequence) and D445. **Status:** Decided (site #101 merged as a88e44ba; live when D483 deploys lanternlearn.com).
- **Links:** cbrock84/lanternlearn-site#101 (`src/content/blog/how-does-a-robot-know-where-the-wall-is.md`, calendar entry `figures-how-robots-sense`).

### D483: Deploy the February 23 robot sensing release
- **Question:** Deploy learn.lanternlearn.com (press #183) and lanternlearn.com (site #101) so the Feb 18 post and Feb 23 figures go live on their dates?
- **Options:** A (Recommended) Merge site #101 and deploy both now; everything stays hidden until its date except the new calendar entry / B Merge only and deploy before Feb 16 / C Hold both.
- **Choice:** Waiting. **Date asked:** 2026-12-31. **Decided by:** owner (card in the thread "Build February 23 robot sensing figures"). **Status:** Open.
- **Notes:** Press branch head before #183 was b337f313, already live (D470), so the press deploy ships only #183. The lanternlearn.com deploy ships site main, which also holds the date-gated Jan 14 and Jan 28 posts (#100, D476).

### D479: Restore the recovered decision log D19 to D392
- **Question:** Main was missing most entries below D404 after the November rebuild; the "Reconstructed entries" section held memory-based stubs. Branch `recovery/2026-11-14-decisions` (backup of GitLab lantern-ui !3) has the real entries D1 to D392 as of 2026-11-25. Restore them?
- **Options:** A restore every entry main lacks and replace the stubs they cover / B leave the stubs.
- **Choice:** A. **Date:** 2026-12-31. **Decided by:** Default (Claude), under D445 (the coordinator asked for the port). **Status:** Done.
- **Details:** 313 entries restored into the Log in number order (98 that main lacked entirely, 215 that replace reconstructed stubs). Entries main already had in full (D1 to D18, D25) were kept as they are. Stubs remain only for numbers the recovery branch does not have, and the "Numbers with no surviving record" list now names only those. Restored entries show their status as of 2026-11-25; where a later entry disagrees, the later entry wins. The recovery file's old Open table was not copied: current open items stay in the Open table above.
- **Links:** `decisions.md`; branch `recovery/2026-11-14-decisions`.

### D484: Add the Dec 22 and Feb 23 figures to the How Things Work gallery
- **Question:** Add the four Dec 22 figures (live) and the three Feb 23 figures (gated to their day) to lanternlearn.com/how-things-work?
- **Options:** A Add all seven, with dated cards appearing on each figure's release day / B Only the Dec 22 four / C Leave the gallery as is.
- **Choice:** A. **Date:** 2026-12-31. **Decided by:** Default (Claude), under D445 (alternate C of the Feb 23 plan, picked by the coordinator). **Status:** Decided (lanternlearn-site #103, draft, held unmerged; it goes live only with a lanternlearn.com deploy on a card).
- **Notes:** noise-cancel, pulse-sensor and cube-permutations are not placed in any lesson in the press rebuild. Their cards link to the courses the Dec 22 plan named (Inside the Machine 3-5, Body Lab 3-5, Statistics 9-12), with no week.
