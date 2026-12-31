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

### D25: Merge the rules PRs
- **Question:** Merge lantern-ui #3 and the `CLAUDE.md` pointer PRs?
- **Options:** Merge all now / lantern-ui #3 only / review first.
- **Choice:** Merge all now.
- **Date:** 2026-09-23. **Decided by:** owner. **Status:** Decided.
- **Links:** lantern-ui #3, lanternlearn-site #4, foxandfernbooks-site #4, hollyandhare-site #5, rocketandraven-site #11.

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
When GitHub returns, replace this section with the real decisions.md.

### D34

- **Status**: reconstructed (see notes)
- **Source**: memory `project-history-notes`
- **Notes**:
  - 2026-10-07 card decisions: D115/D116 rocketandraven.com Books->Courses rename + Builder's Lab/Astronomy listed (site #22, lantern-ui #47); D117 standards remap (press #71, site #23, lantern-ui #49); launch drafts approved, final in /mnt/project-files/launch, Chris posts them (lantern-ui #48). 2026-10-09: all 9 draft PRs merged plus UI pin bumps; D119 (lanternlearn.com alerts = mailto to hello@,...

### D58

- **Status**: reconstructed (see notes)
- **Source**: memory `site-redesign-d127`
- **Notes**:
  - D127 (Decided 2026-10-10: C Playground; lantern-ui PR #57; D123-D126 belong to the lesson-length thread): A Lantern Glow (recommended, keeps D58) https://claude.ai/artifact/3EdbQLyLb3P44vzCUnUsaJ / B Night Launch (dark, reverses D58) https://claude.ai/artifact/5DRzCAyXnDdNjNzN5xNZFJ / C Playground https://claude.ai/artifact/X3sYbRYpQVJtuXhH8DJYFE. Mockup sources in the thread's scratchpad only.

### D89

- **Status**: reconstructed (see notes)
- **Source**: memory `lantern-learn-revenue-and-kdp`
- **Notes**:
  - KDP account.** Amazon terminated it on 2026-05-21 for alleged imitation on the Summer Bridge 2nd-3rd title. The appeal was rejected on 05-22. All titles were removed, no royalties were paid, and no new KDP account is allowed (source: Gmail). Any plan that says "before KDP" (such as D89 for the Science Launch covers) therefore has no Amazon path.

### D102

- **Status**: reconstructed (see notes)
- **Source**: memory `all-courses-built-d110`, memory `d106-all-courses-free`, memory `lantern-learn-business`, memory `lantern-learn-revenue-and-kdp`, memory `project-history-notes`
- **Notes**:
  - Why:** courses-only focus (D102), with everything free (D106).
  - D106 (owner, 2026-10-05): every course launches free, Code Crew included; overrides D102's paid Code Crew. Logged in lantern-ui PR stacked on #43 (also D107 contact hello@lanternlearn.com, D108 G3 fill, D109 TPT approach Open).
  - Holly & Hare: sunset 2026-10-05 (D102, D103). hollyandhare.com redirects to lanternlearn.com; @lanternlearn/ui 0.3.0 has only Lantern Learn, Fox & Fern, Rocket & Raven.
  - D102 (2026-10-05): courses only. Keep Code Crew (go paid) and Tomorrow Trail (free funnel); sunset KDP tooling, Science Launch print, Holly & Hare. Plan: /mnt/project-files/context/sunset-plan.md. Logged in lantern-ui PR #43. Done by 2026-10-05: Holly & Hare removed everywhere, hollyandhare.com redirects to lanternlearn.com (D103); Worker kdp-admin deleted, its Anthropic key revoked, Make KDP s...
  - D102 (2026-10-05): focus is courses only. Decisions are logged in lantern-ui PR #43 (decisions.md).
  - 2026-10-05: Chris says ALL courses launch free, Code Crew included (overrides D102's "Code Crew goes paid"). Launch channels planned: TpT, Reddit, Facebook groups, directories. Drafts only; posting needs Chris's OK. Market everything as 100% free, never as "preview" or "weeks 1-4" (D138). Every week opens without sign-in; sign-in only saves progress (D139).

### D103

- **Status**: reconstructed (see notes)
- **Source**: memory `lantern-learn-business`, memory `lantern-learn-revenue-and-kdp`, memory `project-history-notes`
- **Notes**:
  - Holly & Hare: sunset 2026-10-05 (D102, D103). hollyandhare.com redirects to lanternlearn.com; @lanternlearn/ui 0.3.0 has only Lantern Learn, Fox & Fern, Rocket & Raven.
  - D102 (2026-10-05): courses only. Keep Code Crew (go paid) and Tomorrow Trail (free funnel); sunset KDP tooling, Science Launch print, Holly & Hare. Plan: /mnt/project-files/context/sunset-plan.md. Logged in lantern-ui PR #43. Done by 2026-10-05: Holly & Hare removed everywhere, hollyandhare.com redirects to lanternlearn.com (D103); Worker kdp-admin deleted, its Anthropic key revoked, Make KDP s...
  - D103: hollyandhare.com redirects to lanternlearn.com (hollyandhare-site PR #11), and H&H is being removed from the family bar and catalog.

### D104

- **Status**: reconstructed (see notes)
- **Source**: memory `lantern-learn-revenue-and-kdp`, memory `project-history-notes`, memory `site-fixes-d312`
- **Notes**:
  - D102 (2026-10-05): courses only. Keep Code Crew (go paid) and Tomorrow Trail (free funnel); sunset KDP tooling, Science Launch print, Holly & Hare. Plan: /mnt/project-files/context/sunset-plan.md. Logged in lantern-ui PR #43. Done by 2026-10-05: Holly & Hare removed everywhere, hollyandhare.com redirects to lanternlearn.com (D103); Worker kdp-admin deleted, its Anthropic key revoked, Make KDP s...
  - D104: KDP is being torn down. Make scenarios deleted, kdp-admin Worker deleted, API key revoked. Chris will archive kdp-admin-dashboard and lanternlearn-ops-api later.
  - D314: no workbooks/PDFs on foxandfernbooks.com; /books/* and /series/* 301 to learn F&F courses. Old catbox.moe PDFs can't be deleted (no key), only unlinked. KDP banned (D104).

### D105

- **Status**: reconstructed (see notes)
- **Source**: memory `project-history-notes`
- **Notes**:
  - D105: Science Launch G2-G4 covers kept as course art in Rocket & Raven Sample Covers.

### D106

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `all-courses-built-d110`, memory `d106-all-courses-free`, memory `lantern-learn-business`, memory `pstack-review-d386`
- **Notes**:
  - Why:** courses-only focus (D102), with everything free (D106).
  - D106 (owner, 2026-10-05): every course launches free, Code Crew included; overrides D102's paid Code Crew. Logged in lantern-ui PR stacked on #43 (also D107 contact hello@lanternlearn.com, D108 G3 fill, D109 TPT approach Open).
  - Free-launch PRs (rocket-and-raven-press #69, rocketandraven-site #19, lanternlearn-site #11, foxandfernbooks-site #10) and lantern-ui #44 (D106-D109) all merged 2026-10-06. Pre-launch as of 2026-10-10: narration done (audio job finished 2026-10-07 for all 16), indexing verified on live robots.txt; still open: Chris's phone signup test and hello@ inbox test. D122 (featured order, drop 'ships mon...
  - Shared rules, the decision log and the bibles live in cbrock84/lantern-ui (decisions.md). The next decision number is D106 as of 2026-10-05. lanternlearn-ops-api and kdp-admin-dashboard are retired.
  - D386 sent to coordinator, Open. Rec A: (1) rule table in lantern-ui CLAUDE.md pairing each standing rule with its enforcing check, add lints for unenforced rules (D343 lettered options, D106 no "preview"); (2) unslop-style plain-words warning check for blog/social copy in lanternlearn-site prebuild; (3) feature map for driving learn.lanternlearn.com with Playwright so course PRs carry screensho...
  - [d106-all-courses-free](d106-all-courses-free.md): D106 all free; launch drafts; D109 TPT open

### D107

- **Status**: reconstructed (see notes)
- **Source**: memory `d106-all-courses-free`
- **Notes**:
  - D106 (owner, 2026-10-05): every course launches free, Code Crew included; overrides D102's paid Code Crew. Logged in lantern-ui PR stacked on #43 (also D107 contact hello@lanternlearn.com, D108 G3 fill, D109 TPT approach Open).

### D108

- **Status**: reconstructed (see notes)
- **Source**: memory `d106-all-courses-free`
- **Notes**:
  - D106 (owner, 2026-10-05): every course launches free, Code Crew included; overrides D102's paid Code Crew. Logged in lantern-ui PR stacked on #43 (also D107 contact hello@lanternlearn.com, D108 G3 fill, D109 TPT approach Open).

### D109

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `d106-all-courses-free`
- **Notes**:
  - D106 (owner, 2026-10-05): every course launches free, Code Crew included; overrides D102's paid Code Crew. Logged in lantern-ui PR stacked on #43 (also D107 contact hello@lanternlearn.com, D108 G3 fill, D109 TPT approach Open).
  - Free-launch PRs (rocket-and-raven-press #69, rocketandraven-site #19, lanternlearn-site #11, foxandfernbooks-site #10) and lantern-ui #44 (D106-D109) all merged 2026-10-06. Pre-launch as of 2026-10-10: narration done (audio job finished 2026-10-07 for all 16), indexing verified on live robots.txt; still open: Chris's phone signup test and hello@ inbox test. D122 (featured order, drop 'ships mon...
  - Launch copy is FINAL, ready to paste (2026-10-07, Chris approved): /mnt/project-files/launch/README.md has a what-to-post-where table covering all 16 courses, plus the open pre-launch items. TPT has 3 free sample-pack PDFs in launch/tpt/ (Code Crew K, Builder's Lab, Science Launch K), and D109 was updated in lantern-ui #48. Chris posts everything himself.
  - [d106-all-courses-free](d106-all-courses-free.md): D106 all free; launch drafts; D109 TPT open

### D110

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `all-courses-built-d110`
- **Notes**:
  - 2026-10-07 (overnight, owner asked to build and publish all remaining courses): Code Crew G4, G5, G6+, Science Launch K to G5, Builder's Lab and Astronomy Year were built as text workbooks and published free. They went out in rocket-and-raven-press #70 (merged), and decisions D110-D114 are logged in lantern-ui #46. The next decision number is D117 (D115-D116: rocketandraven.com Books→Courses an...
  - [all-courses-built-d110](all-courses-built-d110.md): all 16 courses built/published 2026-10-07 (D110-D114)

### D114

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `all-courses-built-d110`
- **Notes**:
  - 2026-10-07 (overnight, owner asked to build and publish all remaining courses): Code Crew G4, G5, G6+, Science Launch K to G5, Builder's Lab and Astronomy Year were built as text workbooks and published free. They went out in rocket-and-raven-press #70 (merged), and decisions D110-D114 are logged in lantern-ui #46. The next decision number is D117 (D115-D116: rocketandraven.com Books→Courses an...
  - [all-courses-built-d110](all-courses-built-d110.md): all 16 courses built/published 2026-10-07 (D110-D114)

### D115

- **Status**: reconstructed (see notes)
- **Source**: memory `all-courses-built-d110`, memory `project-history-notes`
- **Notes**:
  - 2026-10-07 (overnight, owner asked to build and publish all remaining courses): Code Crew G4, G5, G6+, Science Launch K to G5, Builder's Lab and Astronomy Year were built as text workbooks and published free. They went out in rocket-and-raven-press #70 (merged), and decisions D110-D114 are logged in lantern-ui #46. The next decision number is D117 (D115-D116: rocketandraven.com Books→Courses an...
  - 2026-10-07 card decisions: D115/D116 rocketandraven.com Books->Courses rename + Builder's Lab/Astronomy listed (site #22, lantern-ui #47); D117 standards remap (press #71, site #23, lantern-ui #49); launch drafts approved, final in /mnt/project-files/launch, Chris posts them (lantern-ui #48). 2026-10-09: all 9 draft PRs merged plus UI pin bumps; D119 (lanternlearn.com alerts = mailto to hello@,...

### D116

- **Status**: reconstructed (see notes)
- **Source**: memory `all-courses-built-d110`, memory `project-history-notes`
- **Notes**:
  - 2026-10-07 (overnight, owner asked to build and publish all remaining courses): Code Crew G4, G5, G6+, Science Launch K to G5, Builder's Lab and Astronomy Year were built as text workbooks and published free. They went out in rocket-and-raven-press #70 (merged), and decisions D110-D114 are logged in lantern-ui #46. The next decision number is D117 (D115-D116: rocketandraven.com Books→Courses an...
  - 2026-10-07 card decisions: D115/D116 rocketandraven.com Books->Courses rename + Builder's Lab/Astronomy listed (site #22, lantern-ui #47); D117 standards remap (press #71, site #23, lantern-ui #49); launch drafts approved, final in /mnt/project-files/launch, Chris posts them (lantern-ui #48). 2026-10-09: all 9 draft PRs merged plus UI pin bumps; D119 (lanternlearn.com alerts = mailto to hello@,...

### D117

- **Status**: reconstructed (see notes)
- **Source**: memory `all-courses-built-d110`, memory `project-history-notes`
- **Notes**:
  - 2026-10-07 (overnight, owner asked to build and publish all remaining courses): Code Crew G4, G5, G6+, Science Launch K to G5, Builder's Lab and Astronomy Year were built as text workbooks and published free. They went out in rocket-and-raven-press #70 (merged), and decisions D110-D114 are logged in lantern-ui #46. The next decision number is D117 (D115-D116: rocketandraven.com Books→Courses an...
  - 2026-10-07 card decisions: D115/D116 rocketandraven.com Books->Courses rename + Builder's Lab/Astronomy listed (site #22, lantern-ui #47); D117 standards remap (press #71, site #23, lantern-ui #49); launch drafts approved, final in /mnt/project-files/launch, Chris posts them (lantern-ui #48). 2026-10-09: all 9 draft PRs merged plus UI pin bumps; D119 (lanternlearn.com alerts = mailto to hello@,...

### D118

- **Status**: reconstructed (see notes)
- **Source**: memory `qa-e2e-2026-10-08`
- **Notes**:
  - PRs: rocket-and-raven-press #72 MERGED 2026-10-09 (dashboard Start links bounced, hints visible before tap, invisible day subtitle, "Members"/free-preview copy, grade labels, contrast), lantern-ui #50 (family bar tap targets + D118 Open), lanternlearn-site #13 (right-sized logos). lantern-ui #50 merged 2026-10-09 (1303026); pin bumps in lanternlearn-site #13, rocketandraven-site #24, foxandfern...
  - D118 Done 2026-10-09: lanternlearn.com copy (incl. methodology, privacy) rewritten for free courses, lanternlearn-site #13 + lantern-ui #53 merged. All QA PRs merged. Next decision per decisions.md.

### D119

- **Status**: reconstructed (see notes)
- **Source**: memory `project-history-notes`
- **Notes**:
  - 2026-10-07 card decisions: D115/D116 rocketandraven.com Books->Courses rename + Builder's Lab/Astronomy listed (site #22, lantern-ui #47); D117 standards remap (press #71, site #23, lantern-ui #49); launch drafts approved, final in /mnt/project-files/launch, Chris posts them (lantern-ui #48). 2026-10-09: all 9 draft PRs merged plus UI pin bumps; D119 (lanternlearn.com alerts = mailto to hello@,...

### D121

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `brand-icons-bimi-d120`
- **Notes**:
  - D121 quarantine applied 2026-10-09 via Cloudflare API (CLOUDFLARE_API_TOKEN env var, added by Chris); default._bimi TXT records added. M365 DKIM selector1/2 CNAMEs live and signing enabled on all 4 domains (verified 2026-10-09). hollyandhare.com: DMARC p=none, no BIMI (redirect domain, left as is). DNS steps for Chris in /mnt/project-files/brand-icons/README.md.
  - [brand-icons-bimi-d120](brand-icons-bimi-d120.md): favicons/BIMI, D121 quarantine; CLOUDFLARE_API_TOKEN env var available for DNS

### D122

- **Status**: reconstructed (see notes)
- **Source**: memory `brand-icons-bimi-d120`, memory `d106-all-courses-free`, memory `project-history-notes`
- **Notes**:
  - Next decision number: D122.
  - Free-launch PRs (rocket-and-raven-press #69, rocketandraven-site #19, lanternlearn-site #11, foxandfernbooks-site #10) and lantern-ui #44 (D106-D109) all merged 2026-10-06. Pre-launch as of 2026-10-10: narration done (audio job finished 2026-10-07 for all 16), indexing verified on live robots.txt; still open: Chris's phone signup test and hello@ inbox test. D122 (featured order, drop 'ships mon...
  - 2026-10-10: Launch readiness check found no technical blockers. Chris still needs to do the phone signup test and the hello@ inbox test. D122 (home page order) is in press #73 and lantern-ui #56.

### D123

- **Status**: reconstructed (see notes)
- **Source**: memory `d106-all-courses-free`, memory `site-redesign-d127`
- **Notes**:
  - Free-launch PRs (rocket-and-raven-press #69, rocketandraven-site #19, lanternlearn-site #11, foxandfernbooks-site #10) and lantern-ui #44 (D106-D109) all merged 2026-10-06. Pre-launch as of 2026-10-10: narration done (audio job finished 2026-10-07 for all 16), indexing verified on live robots.txt; still open: Chris's phone signup test and hello@ inbox test. D122 (featured order, drop 'ships mon...
  - D127 (Decided 2026-10-10: C Playground; lantern-ui PR #57; D123-D126 belong to the lesson-length thread): A Lantern Glow (recommended, keeps D58) https://claude.ai/artifact/3EdbQLyLb3P44vzCUnUsaJ / B Night Launch (dark, reverses D58) https://claude.ai/artifact/5DRzCAyXnDdNjNzN5xNZFJ / C Playground https://claude.ai/artifact/X3sYbRYpQVJtuXhH8DJYFE. Mockup sources in the thread's scratchpad only.

### D124

- **Status**: reconstructed (see notes)
- **Source**: memory `longer-lessons-d123`
- **Notes**:
  - Sight words: `scripts/sight-words/` (Dolch + Fry merged, D124). Tomorrow Trail teaches the full K list; Code Crew and Science Launch K/G1/G2 have a daily Word Spot (D125).

### D125

- **Status**: reconstructed (see notes)
- **Source**: memory `longer-lessons-d123`
- **Notes**:
  - Sight words: `scripts/sight-words/` (Dolch + Fry merged, D124). Tomorrow Trail teaches the full K list; Code Crew and Science Launch K/G1/G2 have a daily Word Spot (D125).

### D126

- **Status**: reconstructed (see notes)
- **Source**: memory `site-redesign-d127`
- **Notes**:
  - D127 (Decided 2026-10-10: C Playground; lantern-ui PR #57; D123-D126 belong to the lesson-length thread): A Lantern Glow (recommended, keeps D58) https://claude.ai/artifact/3EdbQLyLb3P44vzCUnUsaJ / B Night Launch (dark, reverses D58) https://claude.ai/artifact/5DRzCAyXnDdNjNzN5xNZFJ / C Playground https://claude.ai/artifact/X3sYbRYpQVJtuXhH8DJYFE. Mockup sources in the thread's scratchpad only.

### D127

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `project-history-notes`, memory `site-redesign-d127`
- **Notes**:
  - 2026-10-10: Playground redesign (D127) is live, built from vibld.com templates (overrides the older "ignore vibld" note).
  - D127 (Decided 2026-10-10: C Playground; lantern-ui PR #57; D123-D126 belong to the lesson-length thread): A Lantern Glow (recommended, keeps D58) https://claude.ai/artifact/3EdbQLyLb3P44vzCUnUsaJ / B Night Launch (dark, reverses D58) https://claude.ai/artifact/5DRzCAyXnDdNjNzN5xNZFJ / C Playground https://claude.ai/artifact/X3sYbRYpQVJtuXhH8DJYFE. Mockup sources in the thread's scratchpad only.
  - [site-redesign-d127](site-redesign-d127.md): D127 Playground redesign + D128 logos

### D128

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `characters-illustrated-only`, memory `site-redesign-d127`
- **Notes**:
  - Why:** the D128 Playground logos replaced the illustrated fox and Rocket & Raven kid art with flat vector shape marks; Chris dislikes that style and plans animated learning-adventure shorts with the existing cast.
  - Build (2026-10-10): kit v0.4.0 on lantern-ui branch claude/project-thread-bwq92e (PR #57, merge first; sites pin f6bbe2b, bump to main after merge). Draft PRs: lanternlearn-site #15, rocketandraven-site #27, foxandfernbooks-site #15, rocket-and-raven-press #75 (app, emails via src/lib/emailBrand.ts, cert images). D128 = new logos. Generator/exporters/social_kit.cjs in /mnt/project-files/brand-i...
  - [site-redesign-d127](site-redesign-d127.md): D127 Playground redesign + D128 logos

### D129

- **Status**: reconstructed (see notes)
- **Source**: memory `site-redesign-d127`
- **Notes**:
  - Build (2026-10-10): kit v0.4.0 on lantern-ui branch claude/project-thread-bwq92e (PR #57, merge first; sites pin f6bbe2b, bump to main after merge). Draft PRs: lanternlearn-site #15, rocketandraven-site #27, foxandfernbooks-site #15, rocket-and-raven-press #75 (app, emails via src/lib/emailBrand.ts, cert images). D128 = new logos. Generator/exporters/social_kit.cjs in /mnt/project-files/brand-i...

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

### D132

- **Status**: reconstructed (see notes)
- **Source**: memory `free-everywhere-d138`, memory `store-apps-plan-d132`
- **Notes**:
  - 2026-10-10: Chris asked that everything be marketed as 100% free, the full course and not just a preview. Logged as D138 (D132-D137 belong to the store-apps PR, lantern-ui #60).
  - Owner decided 2026-10-10: D132 Capacitor hybrid, D133 LLC org accounts (D-U-N-S first), D134 Amazon Appstore too, D135 Apple Kids Category 6-8.

### D133

- **Status**: reconstructed (see notes)
- **Source**: memory `store-apps-plan-d132`
- **Notes**:
  - Owner decided 2026-10-10: D132 Capacitor hybrid, D133 LLC org accounts (D-U-N-S first), D134 Amazon Appstore too, D135 Apple Kids Category 6-8.

### D134

- **Status**: reconstructed (see notes)
- **Source**: memory `store-apps-plan-d132`
- **Notes**:
  - Owner decided 2026-10-10: D132 Capacitor hybrid, D133 LLC org accounts (D-U-N-S first), D134 Amazon Appstore too, D135 Apple Kids Category 6-8.

### D135

- **Status**: reconstructed (see notes)
- **Source**: memory `store-apps-plan-d132`
- **Notes**:
  - Owner decided 2026-10-10: D132 Capacitor hybrid, D133 LLC org accounts (D-U-N-S first), D134 Amazon Appstore too, D135 Apple Kids Category 6-8.

### D136

- **Status**: reconstructed (see notes)
- **Source**: memory `store-apps-plan-d132`
- **Notes**:
  - D136 Claude default: in-app sign-in via 6-digit code in the magic-link email + review account. D137 Claude default: app mode via UA `LanternLearnApp/`, no GA4/Meta/store/checkout, parental gate on links out.

### D137

- **Status**: reconstructed (see notes)
- **Source**: memory `free-everywhere-d138`, memory `store-apps-plan-d132`
- **Notes**:
  - 2026-10-10: Chris asked that everything be marketed as 100% free, the full course and not just a preview. Logged as D138 (D132-D137 belong to the store-apps PR, lantern-ui #60).
  - D136 Claude default: in-app sign-in via 6-digit code in the magic-link email + review account. D137 Claude default: app mode via UA `LanternLearnApp/`, no GA4/Meta/store/checkout, parental gate on links out.

### D138

- **Status**: reconstructed (see notes)
- **Source**: memory `agent-readiness-d370`, memory `direction-signals-2026-10`, memory `free-everywhere-d138`, memory `project-history-notes`
- **Notes**:
  - Fail by design: authMd, oauthDiscovery, oauthProtectedResource (D373 A, Chris 2026-10-28; no agent registration or OAuth exists). mcpServerCard, a2aAgentCard, dnsAid (D374 A, Chris 2026-10-28; B = build read-only MCP server; DNS-AID also needs DNSSEC, off for lanternlearn.com). Web Bot Auth and commerce (ACP, AP2, MPP, UCP, x402) not applicable (D138, everything free).
  - ESA marketplaces (ClassWallet: AZ, AL, ID; Odyssey: TX, UT, LA, IA, GA, WY, MO; TN Oct 2026) accept small vendors. Only realistic revenue path seen since KDP: ESA-funded add-ons while courses stay free (D138). Not yet decided.
  - 2026-10-10: Chris asked that everything be marketed as 100% free, the full course and not just a preview. Logged as D138 (D132-D137 belong to the store-apps PR, lantern-ui #60).
  - 2026-10-05: Chris says ALL courses launch free, Code Crew included (overrides D102's "Code Crew goes paid"). Launch channels planned: TpT, Reddit, Facebook groups, directories. Drafts only; posting needs Chris's OK. Market everything as 100% free, never as "preview" or "weeks 1-4" (D138). Every week opens without sign-in; sign-in only saves progress (D139).

### D139

- **Status**: reconstructed (see notes)
- **Source**: memory `free-everywhere-d138`, memory `project-history-notes`
- **Notes**:
  - Press: in FREE_ACCESS_MODE the course page CTA is "Start the course, free". The welcome email says 100% free. meta.json still has free_weeks 4, but D139 (owner, press #78) makes checkWeekAccess return access for every week in FREE_ACCESS_MODE before the session check, so signed-out visitors can open every week. Signing in only saves progress.
  - 2026-10-05: Chris says ALL courses launch free, Code Crew included (overrides D102's "Code Crew goes paid"). Launch channels planned: TpT, Reddit, Facebook groups, directories. Drafts only; posting needs Chris's OK. Market everything as 100% free, never as "preview" or "weeks 1-4" (D138). Every week opens without sign-in; sign-in only saves progress (D139).

### D140

- **Status**: reconstructed (see notes)
- **Source**: memory `project-history-notes`, memory `store-apps-plan-d132`
- **Notes**:
  - Publisher identity (Chris, 2026-10-10): use chrisbrockllc.com, not ChrisBrock.io, for everything published (app ids, store listings, publisher links). App id is com.chrisbrockllc.lanternlearn (D140). Keep "Chris Brock LLC dba Lantern Learn": the DBA isn't filed yet, but Chris is filing it.
  - All 3 store accounts already exist for Chris Brock LLC (games-v1 docs/store-accounts.md; Apple approved 2026-08-10, D140 bundle id decided: com.chrisbrockllc.lanternlearn). Reuse games-v1 mobile/quiet-klondike Capacitor shell + PrivacyInfo.xcprivacy; apps-v1 docs/platforms-and-compliance.md covers Fire/no-GMS and Texas age-verification law. Chris has MacBook + iPhone/iPad/Android/Fire for builds.

### D141

- **Status**: reconstructed (see notes)
- **Source**: memory `bike-shop-d165`, memory `direction-signals-2026-10`, memory `everyday-machines-d179`, memory `expansion-courses-d141`, memory `project-history-notes`
- **Notes**:
  - 2026-10-10: Bike Shop (how a bicycle works and how to keep one safe, Rocket & Raven, new `bike-shop` series) was built in rocket-and-raven-press scripts/course-gen as one course, `bike-shop-g3-5` (G3 band, 12 weeks). It is the G3+ reframe of the deferred vehicle-repair idea from the expansion study (D141). The decision is D165 (Claude default), logged on lantern-ui main via #73 as D161, renumbe...
  - 2026-10-10: Chris said "cement these into our plans". Done as lantern-ui roadmap.md plus D145 (decided) and D146 decided: ESA vendor registration approved for research (Chris reversed "not now"; plan in the "ESA states expansion plan" thread) in lantern-ui (PR #62 merged 2026-10-10, main now has roadmap.md and D141-D146). Next decision number: D154 (D148-D153 are the ESA plan, see [[esa-plan-d1...
  - Why:** Expansion idea 5 from D141; the queue Home Helpers -> Backyard Explorer -> Everyday Machines is now finished.
  - Inside the Machine (D141) was built 2026-10-10 in this thread. Slugs `inside-the-machine-g1-g2` (G1 cap, tap-only, Word Spot G1) and `inside-the-machine-g3-g5` (G3 cap). 12 weeks each via scripts/course-gen; every day 10+ min. Logged as D155 (Claude default) in lantern-ui #70. Press PR #81; home-page PRs rocketandraven-site #32 and lanternlearn-site #20 (both built on top of the Body Lab PRs #3...
  - 2026-10-10: Expansion research (lantern-ui #62): D141 build Inside the Machine first, D142 "blood" exception for Body Lab, D143 Kitchen as its own Fox & Fern course, D144 region field for Backyard Explorer.

### D142

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `body-lab-d154`, memory `project-history-notes`
- **Notes**:
  - D142 is implemented as `WORD_EXCEPTIONS` in course-gen rules.mjs. Only the Body Lab slugs may use "blood". "kill" is still banned, so lessons say soap "washes germs away".
  - 2026-10-10: Expansion research (lantern-ui #62): D141 build Inside the Machine first, D142 "blood" exception for Body Lab, D143 Kitchen as its own Fox & Fern course, D144 region field for Backyard Explorer.
  - [body-lab-d154](body-lab-d154.md): Body Lab K-2 + 3-5 built, D142 allowlist, D154, PRs press #80 etc; next D155

### D143

- **Status**: reconstructed (see notes)
- **Source**: memory `kitchen-d166`, memory `project-history-notes`
- **Notes**:
  - 2026-10-10: Fox & Fern Kitchen Grades 3 to 5 (`kitchen-g3-5`, D143/D166) was built in rocket-and-raven-press #86 (merged 2026-10-10, still held). It has 12 weeks and every day runs 10.9+ minutes.
  - 2026-10-10: Expansion research (lantern-ui #62): D141 build Inside the Machine first, D142 "blood" exception for Body Lab, D143 Kitchen as its own Fox & Fern course, D144 region field for Backyard Explorer.

### D144

- **Status**: reconstructed (see notes)
- **Source**: memory `backyard-explorer-d178`, memory `project-history-notes`
- **Notes**:
  - Backyard Explorer (D144 refined by D178, 2026-10-10): two Rocket & Raven science courses, `backyard-explorer-k2` (band G1, Explorer Day) and `backyard-explorer-g3-5` (band G3), series `backyard-explorer`, press repo.
  - Why:** D144 originally planned one workbook variant per region; the render-time field guide avoids 9x workbooks. Chris may want to revisit.
  - 2026-10-10: Expansion research (lantern-ui #62): D141 build Inside the Machine first, D142 "blood" exception for Body Lab, D143 Kitchen as its own Fox & Fern course, D144 region field for Backyard Explorer.

### D145

- **Status**: reconstructed (see notes)
- **Source**: memory `cells-systems-d204`, memory `direction-signals-2026-10`, memory `project-history-notes`
- **Notes**:
  - Why:** Last roadmap gap in the Grades 6-8 science lane (D145). Expansion thread block is D200-D219; next free number is D205.
  - 2026-10-10: Chris said "cement these into our plans". Done as lantern-ui roadmap.md plus D145 (decided) and D146 decided: ESA vendor registration approved for research (Chris reversed "not now"; plan in the "ESA states expansion plan" thread) in lantern-ui (PR #62 merged 2026-10-10, main now has roadmap.md and D141-D146). Next decision number: D154 (D148-D153 are the ESA plan, see [[esa-plan-d1...
  - Vision (Chris, 2026-10-10): Lantern Learn will expand through high school and possibly adult training such as coding. Young kids are the early focus, not the limit. Don't pigeonhole the brand as little-kids-only. The roadmap is in lantern-ui roadmap.md (D145).

### D146

- **Status**: reconstructed (see notes)
- **Source**: memory `direction-signals-2026-10`, memory `esa-plan-d146`
- **Notes**:
  - 2026-10-10: Chris said "cement these into our plans". Done as lantern-ui roadmap.md plus D145 (decided) and D146 decided: ESA vendor registration approved for research (Chris reversed "not now"; plan in the "ESA states expansion plan" thread) in lantern-ui (PR #62 merged 2026-10-10, main now has roadmap.md and D141-D146). Next decision number: D154 (D148-D153 are the ESA plan, see [[esa-plan-d1...
  - Chris reversed "not now" on ESAs (2026-10-10). Plan artifact: https://claude.ai/artifact/GrTF4QcoTv4YsHoX7yCeny. Logged in lantern-ui #65 (merged): D146 progress, roadmap.md "Reach and revenue", D148-D152.

### D147

- **Status**: reconstructed (see notes)
- **Source**: memory `round-marketing-numbers-d147`
- **Notes**:
  - Chris's standing rule (2026-10-10, D147): round catalog counts in all public marketing copy. Say "15+ courses" or "nearly 20 courses", never "16 courses". The same goes for series and lesson totals.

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

### D151

- **Status**: reconstructed (see notes)
- **Source**: memory `esa-plan-d146`
- **Notes**:
  - Owner answered 2026-10-10 (all recommended): D148 PDF packs, D149 wave 1 WY/AL/AZ/NH, D150 Texas in wave 2, D151 reopen store, packs only (lantern-ui #66). D152 = Claude defaults. D153 $15 per pack per student (lantern-ui #67 merged). Store built in press #79: 16 pack products, store hidden until STRIPE_PRICE_COURSE_PACK is a real price_ ID (isStoreOpen), admin 'Grant a printable pack' form on ...

### D152

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `esa-plan-d146`
- **Notes**:
  - Chris reversed "not now" on ESAs (2026-10-10). Plan artifact: https://claude.ai/artifact/GrTF4QcoTv4YsHoX7yCeny. Logged in lantern-ui #65 (merged): D146 progress, roadmap.md "Reach and revenue", D148-D152.
  - Owner answered 2026-10-10 (all recommended): D148 PDF packs, D149 wave 1 WY/AL/AZ/NH, D150 Texas in wave 2, D151 reopen store, packs only (lantern-ui #66). D152 = Claude defaults. D153 $15 per pack per student (lantern-ui #67 merged). Store built in press #79: 16 pack products, store hidden until STRIPE_PRICE_COURSE_PACK is a real price_ ID (isStoreOpen), admin 'Grant a printable pack' form on ...
  - [esa-plan-d146](esa-plan-d146.md): ESA states plan, D148-D152, wave 1 WY/AL/AZ/NH

### D153

- **Status**: reconstructed (see notes)
- **Source**: memory `direction-signals-2026-10`, memory `esa-plan-d146`
- **Notes**:
  - 2026-10-10: Chris said "cement these into our plans". Done as lantern-ui roadmap.md plus D145 (decided) and D146 decided: ESA vendor registration approved for research (Chris reversed "not now"; plan in the "ESA states expansion plan" thread) in lantern-ui (PR #62 merged 2026-10-10, main now has roadmap.md and D141-D146). Next decision number: D154 (D148-D153 are the ESA plan, see [[esa-plan-d1...
  - Owner answered 2026-10-10 (all recommended): D148 PDF packs, D149 wave 1 WY/AL/AZ/NH, D150 Texas in wave 2, D151 reopen store, packs only (lantern-ui #66). D152 = Claude defaults. D153 $15 per pack per student (lantern-ui #67 merged). Store built in press #79: 16 pack products, store hidden until STRIPE_PRICE_COURSE_PACK is a real price_ ID (isStoreOpen), admin 'Grant a printable pack' form on ...

### D154

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `body-lab-d154`, memory `direction-signals-2026-10`, memory `esa-plan-d146`, memory `expansion-courses-d141`, memory `grow-it-d160`, memory `site-content-d158`
- **Notes**:
  - D154 records the course shape, set by Claude as a default.
  - 2026-10-10: Chris said "cement these into our plans". Done as lantern-ui roadmap.md plus D145 (decided) and D146 decided: ESA vendor registration approved for research (Chris reversed "not now"; plan in the "ESA states expansion plan" thread) in lantern-ui (PR #62 merged 2026-10-10, main now has roadmap.md and D141-D146). Next decision number: D154 (D148-D153 are the ESA plan, see [[esa-plan-d1...
  - Next free decision number after this: D154 (check main + open PRs first).
  - Multi-grade courses: `grade_band` (youngest) plus a `grades` list in meta.json; `courseHasGrade`/`courseGradeLabel` in brand.ts. This came from the Body Lab thread (D154, press #80); Inside the Machine adopted it. Don't add range bands like "G1-G2".
  - PRs (all merged and live 2026-10-10): press #84, rocketandraven-site #35, lanternlearn-site #26, lantern-ui #73 (also marks D154 and D160 Done, logs D161 Bike Shop).
  - D154 collided with Body Lab; D155 is Inside the Machine (lantern-ui #70). Next free after D158: check main.

### D155

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `expansion-courses-d141`, memory `site-content-d158`
- **Notes**:
  - Inside the Machine (D141) was built 2026-10-10 in this thread. Slugs `inside-the-machine-g1-g2` (G1 cap, tap-only, Word Spot G1) and `inside-the-machine-g3-g5` (G3 cap). 12 weeks each via scripts/course-gen; every day 10+ min. Logged as D155 (Claude default) in lantern-ui #70. Press PR #81; home-page PRs rocketandraven-site #32 and lanternlearn-site #20 (both built on top of the Body Lab PRs #3...
  - D154 collided with Body Lab; D155 is Inside the Machine (lantern-ui #70). Next free after D158: check main.
  - [body-lab-d154](body-lab-d154.md): Body Lab K-2 + 3-5 built, D142 allowlist, D154, PRs press #80 etc; next D155

### D157

- **Status**: reconstructed (see notes)
- **Source**: memory `ai-and-you-g9-12`, memory `ai-explorers-g6-8-d173`
- **Notes**:
  - 2026-10-10: AI and You Grades 9 to 12 (`ai-and-you-g9-12`, AI Explorers series, band G6+, 12 weeks, unplugged per D157) went live. Press #99, lantern-ui #90 (D226 shape, D227 careers from NIST AI 100-1 actor tasks, no BLS), lanternlearn-site #41, rocketandraven-site #44, all merged.
  - D157 rules apply. The course is unplugged, uses no live AI tool, and every fact comes from the SOURCES.md fact bank (AI4K12, NIST AI 100-1, NIST AI 600-1, CSTA).

### D158

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `home-helpers-d159`, memory `site-content-d158`
- **Notes**:
  - lanternlearn-site main now has /courses pages generated by scripts/sync-courses.py from the platform (D158): after a press course PR merges, re-run the sync so new courses get pages.
  - 2026-10-10 (D158, Claude default, lantern-ui #72): lanternlearn.com now has /courses, /courses/<slug> for every course, and /how-it-works (parent FAQ, FAQPage JSON-LD). Nav "Courses" opens /courses, not the learn app (lanternlearn-site #21, #23 merged).
  - D154 collided with Body Lab; D155 is Inside the Machine (lantern-ui #70). Next free after D158: check main.
  - [site-content-d158](site-content-d158.md): lanternlearn.com course pages + how-it-works, sync-courses.py, D158

### D159

- **Status**: reconstructed (see notes)
- **Source**: memory `backyard-explorer-d178`, memory `grow-it-d160`, memory `home-helpers-d159`
- **Notes**:
  - 2026-10-10: LIVE. press #90 merged; site listings lanternlearn-site #34 + rocketandraven-site #39 merged; lantern-ui #79 marked D178 and D159 Done. Next in the expansion queue: Everyday Machines.
  - The decision is D160. D159 was taken on another branch.
  - Home Helpers was built 2026-10-10 in the expansion thread: `home-helpers-k2` (G1 cap, tap-only, Word Spot G1) and `home-helpers-g3-5` (G3 cap), 12 weeks each, Fern Hollow setting, Ferris/Hazel/Bennie/Lucy/Lizzy/Oliver host. Logged as D159 (Claude default) in lantern-ui (branch claude/project-thread-kugb9s, PR #70). Ships in rocket-and-raven-press #81 together with Inside the Machine. Home tiles...

### D160

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `grow-it-d160`
- **Notes**:
  - The decision is D160. D159 was taken on another branch.
  - PRs (all merged and live 2026-10-10): press #84, rocketandraven-site #35, lanternlearn-site #26, lantern-ui #73 (also marks D154 and D160 Done, logs D161 Bike Shop).
  - [grow-it-d160](grow-it-d160.md): Grow It live (D160); stringify build-only fix; Bike Shop is D165

### D161

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `bike-shop-d165`, memory `body-lab-d154`, memory `grow-it-d160`, memory `kitchen-d166`, memory `project-history-notes`, memory `simready-glb-review-d384`
- **Notes**:
  - 2026-10-10: Bike Shop (how a bicycle works and how to keep one safe, Rocket & Raven, new `bike-shop` series) was built in rocket-and-raven-press scripts/course-gen as one course, `bike-shop-g3-5` (G3 band, 12 weeks). It is the G3+ reframe of the deferred vehicle-repair idea from the expansion study (D141). The decision is D165 (Claude default), logged on lantern-ui main via #73 as D161, renumbe...
  - Next free decision number: check branches (D161-D164 Kitchen, D165 Bike Shop).
  - PRs (all merged and live 2026-10-10): press #84, rocketandraven-site #35, lanternlearn-site #26, lantern-ui #73 (also marks D154 and D160 Done, logs D161 Bike Shop).
  - Open owner cards are D161 to D164: the review, naming allergens, the food guide, and the name. The course was built on the recommended option for each. They are logged in lantern-ui #75.
  - 2026-10-10 23:21: per the coordinator, Chris tapped "Publish now" on D161. The unhold edits are staged in the scratchpad kitchen2-wt (branch kitchen-live), but auto mode blocked the step until Chris's own tap is relayed. D162-D164 cards were re-posted in the AI Explorers/Kitchen/Phonics thread.
  - FEEDBACK (Chris, 2026-10-11, angry that Kitchen was held): every open owner decision goes on an ask_decision card in the project chat, posted by the coordinator. Threads can't see card taps. When Chris taps, the coordinator relays it to the thread right away with message_thread (the card id itself is refused; describe the tap in text). Never ask Chris to re-type an answer. Threads send card det...

### D162

- **Status**: reconstructed (see notes)
- **Source**: memory `kitchen-d166`
- **Notes**:
  - Generator: `foodRules: 'kitchen'`, plus the `allergyLabels(lines)` marker in course-gen lib.mjs (D162).
  - 2026-10-10 23:21: per the coordinator, Chris tapped "Publish now" on D161. The unhold edits are staged in the scratchpad kitchen2-wt (branch kitchen-live), but auto mode blocked the step until Chris's own tap is relayed. D162-D164 cards were re-posted in the AI Explorers/Kitchen/Phonics thread.

### D164

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `bike-shop-d165`, memory `body-lab-d154`, memory `kitchen-d166`
- **Notes**:
  - 2026-10-10: Bike Shop (how a bicycle works and how to keep one safe, Rocket & Raven, new `bike-shop` series) was built in rocket-and-raven-press scripts/course-gen as one course, `bike-shop-g3-5` (G3 band, 12 weeks). It is the G3+ reframe of the deferred vehicle-repair idea from the expansion study (D141). The decision is D165 (Claude default), logged on lantern-ui main via #73 as D161, renumbe...
  - Next free decision number: check branches (D161-D164 Kitchen, D165 Bike Shop).
  - Open owner cards are D161 to D164: the review, naming allergens, the food guide, and the name. The course was built on the recommended option for each. They are logged in lantern-ui #75.
  - 2026-10-10 23:21: per the coordinator, Chris tapped "Publish now" on D161. The unhold edits are staged in the scratchpad kitchen2-wt (branch kitchen-live), but auto mode blocked the step until Chris's own tap is relayed. D162-D164 cards were re-posted in the AI Explorers/Kitchen/Phonics thread.
  - [kitchen-d166](kitchen-d166.md): Fox & Fern Kitchen G3-5 built, HELD (draft) pending D161; D161-D164 open; press #86, lantern-ui #75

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

### D166

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `ai-explorers-g6-8-d173`, memory `kitchen-d166`
- **Notes**:
  - 2026-10-10: AI Explorers Grades 6 to 8 (`ai-explorers-g6-8`, band G6+, 12 weeks, about 20-minute days) is live on learn.lanternlearn.com, rocketandraven.com/series/ai-explorers/ and lanternlearn.com. It is the first course in the roadmap's grades 6-8 lane. The decision is D173 (Claude default). D166 to D172 belong to Kitchen and Applied AI. D173 is still marked Decided, not Done; mark it Done i...
  - 2026-10-10: Fox & Fern Kitchen Grades 3 to 5 (`kitchen-g3-5`, D143/D166) was built in rocket-and-raven-press #86 (merged 2026-10-10, still held). It has 12 weeks and every day runs 10.9+ minutes.
  - [ai-explorers-g6-8-d173](ai-explorers-g6-8-d173.md): AI Explorers 6-8 (D173), press #87, LL #30; D166-D172 used by Kitchen/Applied AI; next free D174+

### D167

- **Status**: reconstructed (see notes)
- **Source**: memory `kitchen-d166`
- **Notes**:
  - D167: workbooks are served as private static assets. A new course needs its slug in `BUNDLED_WORKBOOK_SLUGS` in src/lib/workbooks.ts.

### D168

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `applied-ai-d168`
- **Notes**:
  - D168-D172 are logged in lantern-ui #76 (merged). The D168-D171 cards are still open; D172 is a Claude default. D173 (AI Explorers 6-8) and D174 (Backyard Explorer) are taken by other threads; verify before logging.
  - [applied-ai-d168](applied-ai-d168.md): Applied AI adult course, press #88 + LL #32, adult band rules, guest grading, D168-D172

### D171

- **Status**: reconstructed (see notes)
- **Source**: memory `applied-ai-d168`
- **Notes**:
  - D168-D172 are logged in lantern-ui #76 (merged). The D168-D171 cards are still open; D172 is a Claude default. D173 (AI Explorers 6-8) and D174 (Backyard Explorer) are taken by other threads; verify before logging.

### D172

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `ai-explorers-g6-8-d173`, memory `applied-ai-d168`
- **Notes**:
  - 2026-10-10: AI Explorers Grades 6 to 8 (`ai-explorers-g6-8`, band G6+, 12 weeks, about 20-minute days) is live on learn.lanternlearn.com, rocketandraven.com/series/ai-explorers/ and lanternlearn.com. It is the first course in the roadmap's grades 6-8 lane. The decision is D173 (Claude default). D166 to D172 belong to Kitchen and Applied AI. D173 is still marked Decided, not Done; mark it Done i...
  - D168-D172 are logged in lantern-ui #76 (merged). The D168-D171 cards are still open; D172 is a Claude default. D173 (AI Explorers 6-8) and D174 (Backyard Explorer) are taken by other threads; verify before logging.
  - [ai-explorers-g6-8-d173](ai-explorers-g6-8-d173.md): AI Explorers 6-8 (D173), press #87, LL #30; D166-D172 used by Kitchen/Applied AI; next free D174+
  - [applied-ai-d168](applied-ai-d168.md): Applied AI adult course, press #88 + LL #32, adult band rules, guest grading, D168-D172

### D173

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `ai-explorers-g6-8-d173`, memory `applied-ai-d168`, memory `backyard-explorer-d178`
- **Notes**:
  - 2026-10-10: AI Explorers Grades 6 to 8 (`ai-explorers-g6-8`, band G6+, 12 weeks, about 20-minute days) is live on learn.lanternlearn.com, rocketandraven.com/series/ai-explorers/ and lanternlearn.com. It is the first course in the roadmap's grades 6-8 lane. The decision is D173 (Claude default). D166 to D172 belong to Kitchen and Applied AI. D173 is still marked Decided, not Done; mark it Done i...
  - D168-D172 are logged in lantern-ui #76 (merged). The D168-D171 cards are still open; D172 is a Claude default. D173 (AI Explorers 6-8) and D174 (Backyard Explorer) are taken by other threads; verify before logging.
  - Decision numbers: D165 is Bike Shop (another thread), D173 AI Explorers 6-8; Backyard Explorer is D178.
  - [ai-explorers-g6-8-d173](ai-explorers-g6-8-d173.md): AI Explorers 6-8 (D173), press #87, LL #30; D166-D172 used by Kitchen/Applied AI; next free D174+

### D174

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `applied-ai-d168`, memory `data-society-g9-12`, memory `intro-cs-g9-10`
- **Notes**:
  - D168-D172 are logged in lantern-ui #76 (merged). The D168-D171 cards are still open; D172 is a Claude default. D173 (AI Explorers 6-8) and D174 (Backyard Explorer) are taken by other threads; verify before logging.
  - High-school cast (D174 answered by Chris: new characters; D225):** Comet is a South Asian teen girl, the builder (she/her). Wren is a Latino teen boy, the analyst (he/him). Nova stays. Rocket and Raven stay in K-8 only.
  - Decisions: D175 course shape, D176 uses the CSTA 2017 3A codes (added to course-gen rules.mjs CSTA set), D177 alignment wording ("covers the AP CSP big ideas / practices CSTA 3A", never "aligned to" or "AP course"; not affiliated with College Board). All three are Claude defaults. D174 is answered: Chris chose a new older cast, so the course was recast to Comet and Wren (D225; see [[data-societ...
  - [ai-explorers-g6-8-d173](ai-explorers-g6-8-d173.md): AI Explorers 6-8 (D173), press #87, LL #30; D166-D172 used by Kitchen/Applied AI; next free D174+
  - [intro-cs-g9-10](intro-cs-g9-10.md): Intro to CS 9-10 live (press #89), D175-D177, needs rank in ranks.ts; recast to Comet/Wren (D174, D225)

### D175

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `intro-cs-g9-10`
- **Notes**:
  - Decisions: D175 course shape, D176 uses the CSTA 2017 3A codes (added to course-gen rules.mjs CSTA set), D177 alignment wording ("covers the AP CSP big ideas / practices CSTA 3A", never "aligned to" or "AP course"; not affiliated with College Board). All three are Claude defaults. D174 is answered: Chris chose a new older cast, so the course was recast to Comet and Wren (D225; see [[data-societ...
  - [intro-cs-g9-10](intro-cs-g9-10.md): Intro to CS 9-10 live (press #89), D175-D177, needs rank in ranks.ts; recast to Comet/Wren (D174, D225)

### D176

- **Status**: reconstructed (see notes)
- **Source**: memory `intro-cs-g9-10`
- **Notes**:
  - Decisions: D175 course shape, D176 uses the CSTA 2017 3A codes (added to course-gen rules.mjs CSTA set), D177 alignment wording ("covers the AP CSP big ideas / practices CSTA 3A", never "aligned to" or "AP course"; not affiliated with College Board). All three are Claude defaults. D174 is answered: Chris chose a new older cast, so the course was recast to Comet and Wren (D225; see [[data-societ...

### D177

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `intro-cs-g9-10`
- **Notes**:
  - Decisions: D175 course shape, D176 uses the CSTA 2017 3A codes (added to course-gen rules.mjs CSTA set), D177 alignment wording ("covers the AP CSP big ideas / practices CSTA 3A", never "aligned to" or "AP course"; not affiliated with College Board). All three are Claude defaults. D174 is answered: Chris chose a new older cast, so the course was recast to Comet and Wren (D225; see [[data-societ...
  - [intro-cs-g9-10](intro-cs-g9-10.md): Intro to CS 9-10 live (press #89), D175-D177, needs rank in ranks.ts; recast to Comet/Wren (D174, D225)

### D178

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `backyard-explorer-d178`
- **Notes**:
  - Backyard Explorer (D144 refined by D178, 2026-10-10): two Rocket & Raven science courses, `backyard-explorer-k2` (band G1, Explorer Day) and `backyard-explorer-g3-5` (band G3), series `backyard-explorer`, press repo.
  - Decision numbers: D165 is Bike Shop (another thread), D173 AI Explorers 6-8; Backyard Explorer is D178.
  - 2026-10-10: LIVE. press #90 merged; site listings lanternlearn-site #34 + rocketandraven-site #39 merged; lantern-ui #79 marked D178 and D159 Done. Next in the expansion queue: Everyday Machines.
  - [backyard-explorer-d178](backyard-explorer-d178.md): Backyard Explorer courses, region field, field_guide block, GBIF script; LIVE 2026-10-10, D178 Done; next Everyday Machines

### D179

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `everyday-machines-d179`
- **Notes**:
  - Everyday Machines (`everyday-machines`, Rocket & Raven, band G2 reading, grade_band all-ages K-5) went live 2026-10-10. 12 weeks, 72 days, 13-15 min/day, one home machine per week (zipper, lock, faucet, toilet, light switch, magnets, fridge, thermostat, springs, car, elevator, Machine Show). D179 Done (Claude default).
  - [everyday-machines-d179](everyday-machines-d179.md): Everyday Machines K-5 live 2026-10-10 (D179 Everyday Machines, Done); number shared with Sound Trail's D179

### D183

- **Status**: reconstructed (see notes)
- **Source**: memory `project-history-notes`
- **Notes**:
  - Numbers up to about D183 were used ad hoc.

### D200

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `algebra-2-g9-12-d218`, memory `cells-systems-d204`, memory `earth-space-d205`, memory `expressions-equations-d208`, memory `matter-lab-d201`, memory `project-history-notes`, memory `sports-physics-d203`, memory `weather-lab-d200`
- **Notes**:
  - Decision block D200-D219 is now fully used. Next course's number must
  - Why:** Last roadmap gap in the Grades 6-8 science lane (D145). Expansion thread block is D200-D219; next free number is D205.
  - Expansion thread block is D200-D219; next free number is D208. All four NGSS MS science domains plus space are covered; Ratios and Data 6-8 followed as D206 (see [[ratios-data-d206]]).
  - Why:** second middle-school math course in the expansion block D200-D219.
  - Matter Lab Grades 6 to 8 (`matter-lab-g6-8`, series `matter-lab`, Rocket & Raven, band G6+, 12 weeks, Saturday "Bench Day", 20 min) went LIVE 2026-10-11 as the second middle-school science course, D201 Done (Claude default, after Weather Lab D200; Chris also had a D201 card: Matter Lab / Sports Physics / Cells and Systems). Running thread: "the Bench", a kitchen-table chemistry bench with kitch...
  - Expansion thread: D200-D219, then D281-D299 (D280 = Precalculus card, 2026-10-11).

### D201

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `matter-lab-d201`, memory `sports-physics-d203`, memory `weather-lab-d200`
- **Notes**:
  - Matter Lab Grades 6 to 8 (`matter-lab-g6-8`, series `matter-lab`, Rocket & Raven, band G6+, 12 weeks, Saturday "Bench Day", 20 min) went LIVE 2026-10-11 as the second middle-school science course, D201 Done (Claude default, after Weather Lab D200; Chris also had a D201 card: Matter Lab / Sports Physics / Cells and Systems). Running thread: "the Bench", a kitchen-table chemistry bench with kitch...
  - Why:** completes the physical-science pair after Weather Lab (D200) and Matter Lab (D201).
  - This thread's decision block is D200-D219 (D201 = Matter Lab 6-8, in progress; next free D202). Related: [[everyday-machines-d179]], [[ai-explorers-g6-8-d173]].
  - [matter-lab-d201](matter-lab-d201.md): Matter Lab 6-8 LIVE 2026-10-11 (D201 Done); next free D203

### D202

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `grade-bands-d202`, memory `python-g11-12`, memory `weather-lab-d200`
- **Notes**:
  - Chris chose "Add both bands" on 2026-10-10 (D202). The platform's grade model (press src/content/config.ts GRADE_BAND_VALUES, src/lib/brand.ts GRADE_ORDER, src/lib/kids.ts GRADE_BANDS) gains `G6-8` and `G9-12`. Weather Lab, AI Explorers 6-8 and Matter Lab move to G6-8; Intro to CS and Data and Society move to G9-12. Mission Commander (code-crew-g6-plus), Builder's Lab, Astronomy Year and Everyd...
  - 2026-10-11: Python Programming Grades 11 to 12 (`python-g11-12`) went live. It is a Code Crew course at the Mission Commander rank, band G9-12 (D202), reading level G6+, 12 weeks. PRs: press #103 (course) and #105 (band); lanternlearn-site #46; rocketandraven-site #46; lantern-ui #95 and #97 (D230-D235).
  - Gotcha:** a course branched before D202 copied `all-ages` from an older meta. Check grade_band against the G6-8 / G9-12 bands.
  - This thread's decision block is D200-D219 (D201 = Matter Lab 6-8, in progress; next free D202). Related: [[everyday-machines-d179]], [[ai-explorers-g6-8-d173]].
  - [grade-bands-d202](grade-bands-d202.md): D202 DONE 2026-10-11: G6-8 and G9-12 grade bands live (press #102, LL-site #44)

### D203

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `sports-physics-d203`
- **Notes**:
  - Sports Physics Grades 6 to 8 (`sports-physics-g6-8`, series `sports-physics`, Rocket & Raven, band G6+, grade band G6-8, 12 weeks, 72 days at 17 to 20 min, Saturday "Game Day") went LIVE 2026-10-11, D203 Done (Claude default). Running thread: "the Field" and a Field Log, backyard gear only (soft ball, tape measure, timer, masking tape, cardboard ramp, rubber band, fridge magnet). Weeks: measuri...
  - [matter-lab-d201](matter-lab-d201.md): Matter Lab 6-8 LIVE 2026-10-11 (D201 Done); next free D203
  - [sports-physics-d203](sports-physics-d203.md): Sports Physics 6-8 LIVE 2026-10-11 (D203 Done; press #104, LL #45, RR #45, lantern-ui #96); next free D204

### D204

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `cells-systems-d204`, memory `sports-physics-d203`
- **Notes**:
  - Cells and Systems Grades 6 to 8 (`cells-systems-g6-8`, series `cells-systems`, MS-LS1-1 to MS-LS1-8 + MS-ETS1-1) went LIVE 2026-10-11. D204 Done. PRs: rocket-and-raven-press #107 (merged), lanternlearn-site #47 (merged), rocketandraven-site #47 and lantern-ui #100 (merging once green). Manifest now 51 courses. All four NGSS middle-school science domains are covered (Weather Lab, Matter Lab, Spo...
  - This thread's decision block is D200-D219; next free D204. Related: [[matter-lab-d201]], [[weather-lab-d200]], [[grade-bands-d202]], [[decision-cards-in-project-chat]].
  - [sports-physics-d203](sports-physics-d203.md): Sports Physics 6-8 LIVE 2026-10-11 (D203 Done; press #104, LL #45, RR #45, lantern-ui #96); next free D204
  - [cells-systems-d204](cells-systems-d204.md): Cells and Systems 6-8 LIVE 2026-10-11 (D204 Done; press #107, LL #47, RR #47, lantern-ui #100); all 4 MS science domains covered; next free D205

### D205

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `cells-systems-d204`, memory `earth-space-d205`
- **Notes**:
  - Why:** Last roadmap gap in the Grades 6-8 science lane (D145). Expansion thread block is D200-D219; next free number is D205.
  - Earth and Space Grades 6 to 8 (`earth-space-g6-8`, series `earth-space`, Rocket & Raven, MS-ESS1-1..4 + MS-ESS2-1 + MS-ETS1-1) is LIVE as of 2026-10-11. D205 Done in lantern-ui decisions.md.
  - [cells-systems-d204](cells-systems-d204.md): Cells and Systems 6-8 LIVE 2026-10-11 (D204 Done; press #107, LL #47, RR #47, lantern-ui #100); all 4 MS science domains covered; next free D205
  - [earth-space-d205](earth-space-d205.md): Earth and Space 6-8 LIVE 2026-10-11 (D205 Done; press #108, LL #48, RR #48, lantern-ui #101)

### D206

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `earth-space-d205`, memory `expressions-equations-d208`, memory `ratios-data-d206`
- **Notes**:
  - Expansion thread block is D200-D219; next free number is D208. All four NGSS MS science domains plus space are covered; Ratios and Data 6-8 followed as D206 (see [[ratios-data-d206]]).
  - Expressions and Equations Grades 6 to 8 (slug expressions-equations-g6-8, series expressions-equations, Rocket & Raven, CCSS 6.EE/7.EE/8.EE/8.F) went live 2026-10-11. D208 and D209 are Done in lantern-ui decisions.md. PRs: press #110, lanternlearn-site #50, rocketandraven-site #50, lantern-ui #103. Thread: the Puzzle Post garage workshop (coat-hanger balance, beans, envelopes, rule machine). Wi...
  - Ratios and Data Grades 6 to 8 (`ratios-data-g6-8`, series `ratios-data`, Rocket & Raven, CCSS 6.RP/6.NS/6.SP/7.RP/7.NS/7.SP/8.SP.A.1) went live 2026-10-11: press #109, lanternlearn-site #49, rocketandraven-site #49, lantern-ui #102. D206 and D207 are Done in decisions.md. Expansion thread's next free number is D208.
  - [ratios-data-d206](ratios-data-d206.md): Ratios and Data 6-8 LIVE 2026-10-11 (D206/D207 Done; press #109, LL #49, RR #49, lantern-ui #102); mathviz68 helpers

### D207

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `ratios-data-d206`
- **Notes**:
  - Ratios and Data Grades 6 to 8 (`ratios-data-g6-8`, series `ratios-data`, Rocket & Raven, CCSS 6.RP/6.NS/6.SP/7.RP/7.NS/7.SP/8.SP.A.1) went live 2026-10-11: press #109, lanternlearn-site #49, rocketandraven-site #49, lantern-ui #102. D206 and D207 are Done in decisions.md. Expansion thread's next free number is D208.
  - [ratios-data-d206](ratios-data-d206.md): Ratios and Data 6-8 LIVE 2026-10-11 (D206/D207 Done; press #109, LL #49, RR #49, lantern-ui #102); mathviz68 helpers

### D208

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `earth-space-d205`, memory `expressions-equations-d208`, memory `ratios-data-d206`
- **Notes**:
  - Expansion thread block is D200-D219; next free number is D208. All four NGSS MS science domains plus space are covered; Ratios and Data 6-8 followed as D206 (see [[ratios-data-d206]]).
  - Expressions and Equations Grades 6 to 8 (slug expressions-equations-g6-8, series expressions-equations, Rocket & Raven, CCSS 6.EE/7.EE/8.EE/8.F) went live 2026-10-11. D208 and D209 are Done in lantern-ui decisions.md. PRs: press #110, lanternlearn-site #50, rocketandraven-site #50, lantern-ui #103. Thread: the Puzzle Post garage workshop (coat-hanger balance, beans, envelopes, rule machine). Wi...
  - Ratios and Data Grades 6 to 8 (`ratios-data-g6-8`, series `ratios-data`, Rocket & Raven, CCSS 6.RP/6.NS/6.SP/7.RP/7.NS/7.SP/8.SP.A.1) went live 2026-10-11: press #109, lanternlearn-site #49, rocketandraven-site #49, lantern-ui #102. D206 and D207 are Done in decisions.md. Expansion thread's next free number is D208.
  - [expressions-equations-d208](expressions-equations-d208.md): Expressions and Equations 6-8 LIVE 2026-10-11 (D208/D209 Done; press #110, LL #50, RR #50, lantern-ui #103); mathvizalg helpers; MS math complete; next free D210

### D209

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `expressions-equations-d208`
- **Notes**:
  - Expressions and Equations Grades 6 to 8 (slug expressions-equations-g6-8, series expressions-equations, Rocket & Raven, CCSS 6.EE/7.EE/8.EE/8.F) went live 2026-10-11. D208 and D209 are Done in lantern-ui decisions.md. PRs: press #110, lanternlearn-site #50, rocketandraven-site #50, lantern-ui #103. Thread: the Puzzle Post garage workshop (coat-hanger balance, beans, envelopes, rule machine). Wi...
  - [expressions-equations-d208](expressions-equations-d208.md): Expressions and Equations 6-8 LIVE 2026-10-11 (D208/D209 Done; press #110, LL #50, RR #50, lantern-ui #103); mathvizalg helpers; MS math complete; next free D210

### D210

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `geometry-measurement-d210`
- **Notes**:
  - 2026-10-11 as D210 (third middle-school math course; D211 = method/scope
  - [expressions-equations-d208](expressions-equations-d208.md): Expressions and Equations 6-8 LIVE 2026-10-11 (D208/D209 Done; press #110, LL #50, RR #50, lantern-ui #103); mathvizalg helpers; MS math complete; next free D210
  - [geometry-measurement-d210](geometry-measurement-d210.md): Geometry and Measurement 6-8 LIVE 2026-10-11 (D210/D211 Done; press #111, LL #51, RR #51, lantern-ui #104 all merged); mathvizgeo.mjs; every CCSS 6-8 math domain covered

### D211

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `geometry-measurement-d210`
- **Notes**:
  - 2026-10-11 as D210 (third middle-school math course; D211 = method/scope
  - [geometry-measurement-d210](geometry-measurement-d210.md): Geometry and Measurement 6-8 LIVE 2026-10-11 (D210/D211 Done; press #111, LL #51, RR #51, lantern-ui #104 all merged); mathvizgeo.mjs; every CCSS 6-8 math domain covered

### D212

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `course-focus-applied-stem`, memory `g6-8-qa-polish-d284`, memory `geometry-measurement-d210`, memory `project-history-notes`, memory `reading-writing-d212`
- **Notes**:
  - Came right after he tapped Pause on the expansion next-course cards and QA and polish on D212.
  - D284 (QA and polish of the ten live Grades 6-8 courses, chosen by Chris on the D212 card) is Done: rocket-and-raven-press #120 merged 2026-10-11. Log entry in lantern-ui #113.
  - [[ratios-data-d206]]. D212 (next course: Reading and Writing 6-8 recommended) was sent to the coordinator 2026-10-11; next free number D213.
  - 2026-10-10 "keep building autonomously" is SUPERSEDED by the launch priority above. 2026-10-11 13:41 Chris tapped Pause on next-course cards and QA and polish on D212; a "Grades 6-8 QA and polish" thread was started.
  - first middle-school English language arts course, started 2026-10-11 as D212
  - rocketandraven-site #52, lantern-ui #105 (D212/D213 Done).

### D213

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `geometry-measurement-d210`, memory `reading-writing-d212`
- **Notes**:
  - [[ratios-data-d206]]. D212 (next course: Reading and Writing 6-8 recommended) was sent to the coordinator 2026-10-11; next free number D213.
  - (D213 = method/scope/fact policy default). LIVE 2026-10-11 at
  - rocketandraven-site #52, lantern-ui #105 (D212/D213 Done).
  - [reading-writing-d212](reading-writing-d212.md): Reading and Writing 6-8 LIVE 2026-10-11 (D212/D213 Done; press #112, LL #52, RR #52, lantern-ui #105 merged); The Signal newsroom

### D214

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `algebra-1-d214`, memory `reading-writing-d212`
- **Notes**:
  - "Loft Day") is the first high-school math course, D214 (D215 = method/scope/fact
  - rocketandraven-site #53, lantern-ui #106 (D214/D215 Done).
  - Story Trail's reading-week shape. D214 (next course: Algebra 1 9-12 recommended) sent to the coordinator
  - [algebra-1-d214](algebra-1-d214.md): Algebra 1 9-12 LIVE 2026-10-11 (D214/D215 Done; press #113, LL #53, RR #53, lantern-ui #106 merged); the Loft, HS crew; mathvizquad.mjs

### D215

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `algebra-1-d214`, memory `reading-writing-d212`
- **Notes**:
  - "Loft Day") is the first high-school math course, D214 (D215 = method/scope/fact
  - rocketandraven-site #53, lantern-ui #106 (D214/D215 Done).
  - 2026-10-11; next free decision number D215.
  - [algebra-1-d214](algebra-1-d214.md): Algebra 1 9-12 LIVE 2026-10-11 (D214/D215 Done; press #113, LL #53, RR #53, lantern-ui #106 merged); the Loft, HS crew; mathvizquad.mjs

### D216

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `algebra-1-d214`, memory `geometry-g9-12-d216`
- **Notes**:
  - HS cast and ranks in [[intro-cs-g9-10]]. D216 (next course: Geometry 9-12
  - D216 (D217 = method/scope/fact policy default). Cast Comet, Wren, Nova.
  - merged; RR #54 and lantern-ui #107 (D216/D217 Done) merging when green.
  - [geometry-g9-12-d216](geometry-g9-12-d216.md): Geometry 9-12 LIVE 2026-10-11 (D216/D217 Done; press #114, LL #54, RR #54, lantern-ui #107); the Scene Shop; mathvizhsgeo.mjs

### D217

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `algebra-1-d214`, memory `geometry-g9-12-d216`
- **Notes**:
  - recommended) sent to the coordinator 2026-10-11; next free decision number D217.
  - D216 (D217 = method/scope/fact policy default). Cast Comet, Wren, Nova.
  - merged; RR #54 and lantern-ui #107 (D216/D217 Done) merging when green.
  - [geometry-g9-12-d216](geometry-g9-12-d216.md): Geometry 9-12 LIVE 2026-10-11 (D216/D217 Done; press #114, LL #54, RR #54, lantern-ui #107); the Scene Shop; mathvizhsgeo.mjs

### D218

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `algebra-2-g9-12-d218`, memory `geometry-g9-12-d216`
- **Notes**:
  - D218 (D219 = method/scope/fact policy default). Cast Comet, Wren, Nova.
  - lantern-ui #108 (D218/D219 Done) merge when green. Learner page
  - pipeline and CCSS_RE notes in [[algebra-1-d214]]; D218 (next course) sent to the coordinator; next free decision number D219.
  - [algebra-2-g9-12-d218](algebra-2-g9-12-d218.md): Algebra 2 9-12 LIVE 2026-10-11 (D218/D219 Done; press #115 merged; LL #55, RR #54, lantern-ui #108); the Glass House; mathvizalg2.mjs

### D219

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `algebra-2-g9-12-d218`, memory `cells-systems-d204`, memory `earth-space-d205`, memory `expressions-equations-d208`, memory `geometry-g9-12-d216`, memory `project-history-notes`, memory `sports-physics-d203`, memory `weather-lab-d200`
- **Notes**:
  - D218 (D219 = method/scope/fact policy default). Cast Comet, Wren, Nova.
  - lantern-ui #108 (D218/D219 Done) merge when green. Learner page
  - Decision block D200-D219 is now fully used. Next course's number must
  - Why:** Last roadmap gap in the Grades 6-8 science lane (D145). Expansion thread block is D200-D219; next free number is D205.
  - Expansion thread block is D200-D219; next free number is D208. All four NGSS MS science domains plus space are covered; Ratios and Data 6-8 followed as D206 (see [[ratios-data-d206]]).
  - Why:** second middle-school math course in the expansion block D200-D219.

### D220

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `data-society-g9-12`, memory `project-history-notes`
- **Notes**:
  - Decisions:** D220 says no separate Code Crew 6-8 course (Code Crew G6+ covers it). D222 adds the 3B CSTA codes to rules.mjs.
  - Body Lab/HS thread: D220-D239.
  - [data-society-g9-12](data-society-g9-12.md): Data and Society 9-12 live (press #93), D220-D225, high-school cast Comet and Wren

### D222

- **Status**: reconstructed (see notes)
- **Source**: memory `data-society-g9-12`
- **Notes**:
  - Decisions:** D220 says no separate Code Crew 6-8 course (Code Crew G6+ covers it). D222 adds the 3B CSTA codes to rules.mjs.

### D223

- **Status**: reconstructed (see notes)
- **Source**: memory `data-society-g9-12`
- **Notes**:
  - Running thread:** Commons Count, a survey of a made-up maker hall (members M01-M40). The only real data is the Saturday family opinion tally (D223). Title 13 is the only law named (D224).

### D224

- **Status**: reconstructed (see notes)
- **Source**: memory `data-society-g9-12`
- **Notes**:
  - Running thread:** Commons Count, a survey of a made-up maker hall (members M01-M40). The only real data is the Saturday family opinion tally (D223). Title 13 is the only law named (D224).

### D225

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `data-society-g9-12`, memory `intro-cs-g9-10`
- **Notes**:
  - High-school cast (D174 answered by Chris: new characters; D225):** Comet is a South Asian teen girl, the builder (she/her). Wren is a Latino teen boy, the analyst (he/him). Nova stays. Rocket and Raven stay in K-8 only.
  - Decisions: D175 course shape, D176 uses the CSTA 2017 3A codes (added to course-gen rules.mjs CSTA set), D177 alignment wording ("covers the AP CSP big ideas / practices CSTA 3A", never "aligned to" or "AP course"; not affiliated with College Board). All three are Claude defaults. D174 is answered: Chris chose a new older cast, so the course was recast to Comet and Wren (D225; see [[data-societ...
  - [intro-cs-g9-10](intro-cs-g9-10.md): Intro to CS 9-10 live (press #89), D175-D177, needs rank in ranks.ts; recast to Comet/Wren (D174, D225)
  - [data-society-g9-12](data-society-g9-12.md): Data and Society 9-12 live (press #93), D220-D225, high-school cast Comet and Wren

### D226

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `ai-and-you-g9-12`
- **Notes**:
  - 2026-10-10: AI and You Grades 9 to 12 (`ai-and-you-g9-12`, AI Explorers series, band G6+, 12 weeks, unplugged per D157) went live. Press #99, lantern-ui #90 (D226 shape, D227 careers from NIST AI 100-1 actor tasks, no BLS), lanternlearn-site #41, rocketandraven-site #44, all merged.
  - [ai-and-you-g9-12](ai-and-you-g9-12.md): AI and You 9-12 live (press #99), D226-D227, books.json gotcha; Python 11-12 next, D231 answered, D232 open

### D227

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `ai-and-you-g9-12`
- **Notes**:
  - 2026-10-10: AI and You Grades 9 to 12 (`ai-and-you-g9-12`, AI Explorers series, band G6+, 12 weeks, unplugged per D157) went live. Press #99, lantern-ui #90 (D226 shape, D227 careers from NIST AI 100-1 actor tasks, no BLS), lanternlearn-site #41, rocketandraven-site #44, all merged.
  - [ai-and-you-g9-12](ai-and-you-g9-12.md): AI and You 9-12 live (press #99), D226-D227, books.json gotcha; Python 11-12 next, D231 answered, D232 open

### D230

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `ai-and-you-g9-12`, memory `python-g11-12`
- **Notes**:
  - Next in this lane: Python Programming 11-12 (`python-g11-12`, FieldSim rover sim, check-code.mjs runs every Python/Java program). D231 (keep inheritance week, labelled beyond AP CSA) answered by Chris; D232 (where lessons name AP CSA) card open; D230, D233-D235 Claude defaults, to log.
  - 2026-10-11: Python Programming Grades 11 to 12 (`python-g11-12`) went live. It is a Code Crew course at the Mission Commander rank, band G9-12 (D202), reading level G6+, 12 weeks. PRs: press #103 (course) and #105 (band); lanternlearn-site #46; rocketandraven-site #46; lantern-ui #95 and #97 (D230-D235).
  - [python-g11-12](python-g11-12.md): Python 11-12 live 2026-10-11 (press #103/#105), check-code.mjs, D230-D235 all decided; next free D236

### D231

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `ai-and-you-g9-12`, memory `python-g11-12`
- **Notes**:
  - Next in this lane: Python Programming 11-12 (`python-g11-12`, FieldSim rover sim, check-code.mjs runs every Python/Java program). D231 (keep inheritance week, labelled beyond AP CSA) answered by Chris; D232 (where lessons name AP CSA) card open; D230, D233-D235 Claude defaults, to log.
  - Story:** the FieldSim rover simulator, with the HS cast Comet, Wren and Nova. Weeks 1-10 are Python classes, grids, assert tests, inheritance (D231: kept, labelled as beyond AP CSA), searching, sorting and recursion. Weeks 11-12 read the same programs in Java.
  - [ai-and-you-g9-12](ai-and-you-g9-12.md): AI and You 9-12 live (press #99), D226-D227, books.json gotcha; Python 11-12 next, D231 answered, D232 open

### D232

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `ai-and-you-g9-12`, memory `python-g11-12`
- **Notes**:
  - Next in this lane: Python Programming 11-12 (`python-g11-12`, FieldSim rover sim, check-code.mjs runs every Python/Java program). D231 (keep inheritance week, labelled beyond AP CSA) answered by Chris; D232 (where lessons name AP CSA) card open; D230, D233-D235 Claude defaults, to log.
  - D232 (Chris, 2026-10-11):** "Two mentions": AP CSA is named only on week 11 Monday and week 12 Saturday. Logged in lantern-ui #98.
  - [ai-and-you-g9-12](ai-and-you-g9-12.md): AI and You 9-12 live (press #99), D226-D227, books.json gotcha; Python 11-12 next, D231 answered, D232 open

### D233

- **Status**: reconstructed (see notes)
- **Source**: memory `ai-and-you-g9-12`
- **Notes**:
  - Next in this lane: Python Programming 11-12 (`python-g11-12`, FieldSim rover sim, check-code.mjs runs every Python/Java program). D231 (keep inheritance week, labelled beyond AP CSA) answered by Chris; D232 (where lessons name AP CSA) card open; D230, D233-D235 Claude defaults, to log.

### D235

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `ai-and-you-g9-12`, memory `python-g11-12`
- **Notes**:
  - Next in this lane: Python Programming 11-12 (`python-g11-12`, FieldSim rover sim, check-code.mjs runs every Python/Java program). D231 (keep inheritance week, labelled beyond AP CSA) answered by Chris; D232 (where lessons name AP CSA) card open; D230, D233-D235 Claude defaults, to log.
  - 2026-10-11: Python Programming Grades 11 to 12 (`python-g11-12`) went live. It is a Code Crew course at the Mission Commander rank, band G9-12 (D202), reading level G6+, 12 weeks. PRs: press #103 (course) and #105 (band); lanternlearn-site #46; rocketandraven-site #46; lantern-ui #95 and #97 (D230-D235).
  - [python-g11-12](python-g11-12.md): Python 11-12 live 2026-10-11 (press #103/#105), check-code.mjs, D230-D235 all decided; next free D236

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

### D240

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `project-history-notes`, memory `sound-trail-phonics-d179`
- **Notes**:
  - AI Explorers/Kitchen/Phonics thread: D240-D259.
  - D240 (course name) is OPEN, recommended "Sound Trail"; D241 (TTS can't say lone phonemes: name sounds by key word, no /x/ slash notation), D242 (scope and sequence + checker), D243 (split/series) are Claude defaults.
  - Decision numbers: coordinator gives each thread its own block; this thread owns D240-D259 (next free D247). See [[applied-ai-d168]].
  - [sound-trail-phonics-d179](sound-trail-phonics-d179.md): Sound Trail phonics K, G1, G2 + Story Trail comprehension G2-3 (all live), decodable checker, D240 open, D241-D246; next free D247

### D241

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `sound-trail-phonics-d179`
- **Notes**:
  - D240 (course name) is OPEN, recommended "Sound Trail"; D241 (TTS can't say lone phonemes: name sounds by key word, no /x/ slash notation), D242 (scope and sequence + checker), D243 (split/series) are Claude defaults.
  - [sound-trail-phonics-d179](sound-trail-phonics-d179.md): Sound Trail phonics K, G1, G2 + Story Trail comprehension G2-3 (all live), decodable checker, D240 open, D241-D246; next free D247

### D242

- **Status**: reconstructed (see notes)
- **Source**: memory `sound-trail-phonics-d179`
- **Notes**:
  - D240 (course name) is OPEN, recommended "Sound Trail"; D241 (TTS can't say lone phonemes: name sounds by key word, no /x/ slash notation), D242 (scope and sequence + checker), D243 (split/series) are Claude defaults.

### D243

- **Status**: reconstructed (see notes)
- **Source**: memory `sound-trail-phonics-d179`
- **Notes**:
  - D240 (course name) is OPEN, recommended "Sound Trail"; D241 (TTS can't say lone phonemes: name sounds by key word, no /x/ slash notation), D242 (scope and sequence + checker), D243 (split/series) are Claude defaults.

### D244

- **Status**: reconstructed (see notes)
- **Source**: memory `sound-trail-phonics-d179`
- **Notes**:
  - LIVE 2026-10-10: Sound Trail Grade 2 (`phonics-g2`, press #94, D244) and Story Trail: Reading Comprehension G2-3 (`story-trail-g2-3`, series `story-trail`, press #95, D245 name/method, D246 fact policy: real facts only if already sourced in another course's SOURCES.md; Aesop Gutenberg #21). lanternlearn.com lists both (site #39). Checker tightened after Codex review (press #97): vowel+vowel-tok...

### D245

- **Status**: reconstructed (see notes)
- **Source**: memory `sound-trail-phonics-d179`
- **Notes**:
  - LIVE 2026-10-10: Sound Trail Grade 2 (`phonics-g2`, press #94, D244) and Story Trail: Reading Comprehension G2-3 (`story-trail-g2-3`, series `story-trail`, press #95, D245 name/method, D246 fact policy: real facts only if already sourced in another course's SOURCES.md; Aesop Gutenberg #21). lanternlearn.com lists both (site #39). Checker tightened after Codex review (press #97): vowel+vowel-tok...

### D246

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `reading-writing-d212`, memory `sound-trail-phonics-d179`
- **Notes**:
  - the text, journal, closing. Fact policy = Story Trail D246; only outside
  - LIVE 2026-10-10: Sound Trail Grade 2 (`phonics-g2`, press #94, D244) and Story Trail: Reading Comprehension G2-3 (`story-trail-g2-3`, series `story-trail`, press #95, D245 name/method, D246 fact policy: real facts only if already sourced in another course's SOURCES.md; Aesop Gutenberg #21). lanternlearn.com lists both (site #39). Checker tightened after Codex review (press #97): vowel+vowel-tok...
  - [sound-trail-phonics-d179](sound-trail-phonics-d179.md): Sound Trail phonics K, G1, G2 + Story Trail comprehension G2-3 (all live), decodable checker, D240 open, D241-D246; next free D247

### D247

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `number-trail-math-d247`, memory `sound-trail-phonics-d179`
- **Notes**:
  - Decisions:** D247 (name and split), D248 (scope and method, WWC guides 18 and 26) and D249 (computed answers) are Claude defaults.
  - Decision numbers: coordinator gives each thread its own block; this thread owns D240-D259 (next free D247). See [[applied-ai-d168]].
  - [sound-trail-phonics-d179](sound-trail-phonics-d179.md): Sound Trail phonics K, G1, G2 + Story Trail comprehension G2-3 (all live), decodable checker, D240 open, D241-D246; next free D247
  - [number-trail-math-d247](number-trail-math-d247.md): Number Trail K-5 math live (press #100, #101), mathviz calcQ, D247-D251, D250 coins open; next free D252

### D248

- **Status**: reconstructed (see notes)
- **Source**: memory `number-trail-math-d247`
- **Notes**:
  - Decisions:** D247 (name and split), D248 (scope and method, WWC guides 18 and 26) and D249 (computed answers) are Claude defaults.

### D249

- **Status**: reconstructed (see notes)
- **Source**: memory `number-trail-math-d247`
- **Notes**:
  - Decisions:** D247 (name and split), D248 (scope and method, WWC guides 18 and 26) and D249 (computed answers) are Claude defaults.

### D250

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `number-trail-math-d247`
- **Notes**:
  - D250 is OPEN, with a card posted: coins/dollars (2.MD.C.8) are left out because MONEY_RE bans money words for kids.
  - [number-trail-math-d247](number-trail-math-d247.md): Number Trail K-5 math live (press #100, #101), mathviz calcQ, D247-D251, D250 coins open; next free D252

### D251

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `number-trail-math-d247`
- **Notes**:
  - Grades 3-5 (D251, 2026-10-11):** math-g3/g4/g5 merged in press #101; site #43 lists them. mathviz adds `calcQ(expr)` (exact rationals: whole, fraction, decimal), roundQ (exact), fracNameQ, compareValuesQ, area/perimeter/volume/pointQ/angleTypeQ, and pictures (groups, grid, rect, fracBar(s), fracLine, tickLine, decGrid, placeChart, angle(s), lines, coord, prism, linePlot, jug). checkArithmetic n...
  - [number-trail-math-d247](number-trail-math-d247.md): Number Trail K-5 math live (press #100, #101), mathviz calcQ, D247-D251, D250 coins open; next free D252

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

### D280

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `algebra-2-g9-12-d218`, memory `precalculus-g9-12-d280`, memory `project-history-notes`
- **Notes**:
  - coordinator 2026-10-11 09:22 asking for a D280+ number.
  - come from the coordinator (D280+ range per memory).
  - "Dock Day") is the fourth high-school math course, started 2026-10-11 as D280
  - LL #56, RR #55, lantern-ui #109 (D280/D281 Done) merge when green.
  - Expansion thread: D200-D219, then D281-D299 (D280 = Precalculus card, 2026-10-11).
  - [precalculus-g9-12-d280](precalculus-g9-12-d280.md): Precalculus 9-12 LIVE 2026-10-11 (D280/D281 Done; press #116, LL #56, RR #55, lantern-ui #109 all merged); the Boathouse; mathvizprecalc.mjs

### D281

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `precalculus-g9-12-d280`, memory `project-history-notes`
- **Notes**:
  - (coordinator-posted card; D281 = method/scope/fact policy default). Built
  - LL #56, RR #55, lantern-ui #109 (D280/D281 Done) merge when green.
  - Decision block for this thread: D281-D299 (coordinator, 2026-10-11).
  - Expansion thread: D200-D219, then D281-D299 (D280 = Precalculus card, 2026-10-11).
  - [precalculus-g9-12-d280](precalculus-g9-12-d280.md): Precalculus 9-12 LIVE 2026-10-11 (D280/D281 Done; press #116, LL #56, RR #55, lantern-ui #109 all merged); the Boathouse; mathvizprecalc.mjs

### D282

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `precalculus-g9-12-d280`, memory `statistics-g9-12-d282`
- **Notes**:
  - D282 (next course: Statistics 9-12 recommended) sent 2026-10-11 10:13.
  - "Track Day") is the fifth high-school math course, started 2026-10-11 as D282
  - (D282/D283 Done) merged. Branches reset to main after each.
  - [statistics-g9-12-d282](statistics-g9-12-d282.md): Statistics 9-12 LIVE 2026-10-11 (D282/D283 Done; press #117, LL #57, RR #56, lantern-ui #110 all merged); the Lantern Loop fun run; mathvizstats.mjs

### D283

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `precalculus-g9-12-d280`, memory `statistics-g9-12-d282`
- **Notes**:
  - Next free: D283.
  - (coordinator-posted card, recommended option; D283 = method/scope/fact policy
  - (D282/D283 Done) merged. Branches reset to main after each.
  - [statistics-g9-12-d282](statistics-g9-12-d282.md): Statistics 9-12 LIVE 2026-10-11 (D282/D283 Done; press #117, LL #57, RR #56, lantern-ui #110 all merged); the Lantern Loop fun run; mathvizstats.mjs

### D284

- **Status**: reconstructed (see notes)
- **Source**: memory `g6-8-qa-polish-d284`, memory `statistics-g9-12-d282`
- **Notes**:
  - D284 (QA and polish of the ten live Grades 6-8 courses, chosen by Chris on the D212 card) is Done: rocket-and-raven-press #120 merged 2026-10-11. Log entry in lantern-ui #113.
  - D284 = G6-8 QA pass (other thread); D285 = expansion paused for launch

### D285

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `biology-g9-12-paused-d285`, memory `electronics-101-teardown-d390`, memory `releases-pipeline-d337`, memory `statistics-g9-12-d282`
- **Notes**:
  - D285 (lantern-ui #111 merged 2026-10-11, Decided by owner): no new courses until after launch; then applied STEM, coding first ([[course-focus-applied-stem]]).
  - Why:** applied STEM gap between Inside the Machine and CS courses; launch-first and D285 pause still apply.
  - Chris (2026-10-27) asked to work through every idea in content-ideas/2026-10-26.md and automate course, blog and social releases on a calendar, with advance social posts, a public release calendar and preview blogs. This resumes course expansion (paused by D285) on a schedule. He also asked for dated releases plus "updated" dates for revisions (D340), and for variable course length in weeks or ...
  - D284 = G6-8 QA pass (other thread); D285 = expansion paused for launch
  - [biology-g9-12-paused-d285](biology-g9-12-paused-d285.md): D285 expansion paused for launch; Biology 9-12 scaffold parked unmerged on press #118, LL #58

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

### D300

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `launch-readiness-d300`, memory `project-history-notes`
- **Notes**:
  - D300 (Claude default): learn home title/description/hero say free + kindergarten through high school, "60+ courses", Fox & Fern = phonics/reading/math/life skills, How it works no longer says weeks unlock, "Find your kid's grade" chips. Merged: press #119, lanternlearn-site #59, foxandfernbooks-site #21, lantern-ui #112.
  - Coordinator or new threads: D300+.
  - Decision blocks: coordinator/new threads use D300+; take the next free number from decisions.md.

### D301

- **Status**: reconstructed (see notes)
- **Source**: memory `body-atlas-3d-d301`, memory `project-history-notes`
- **Notes**:
  - 2026-10-11: Chris asked to embed github.com/ashemag/human-atlas into Body Lab. Iframing it was rejected: it's an adult male model with genitals, 33 MB, on a third-party host. It was ported instead (D301, Claude default). D302: Chris chose "Ship now" (he tapped the card, then typed "Merge" in the thread). Live at learn.lanternlearn.com/courses/body-lab-g3-5/workbook/6/thu.
  - 2026-10-11: D301/D302 Human Atlas: a kid-safe 3D digestion model is LIVE in Body Lab 3-5 week 6 Thursday (press #121, lantern-ui #116). Thread permission checks refuse to merge or commit on a relayed card tap alone; for D302 Chris typed "merge" in the thread. D303 (keep Cloudflare Web Analytics) now logged in lantern-ui #121.

### D302

- **Status**: reconstructed (see notes)
- **Source**: memory `body-atlas-3d-d301`, memory `project-history-notes`
- **Notes**:
  - 2026-10-11: Chris asked to embed github.com/ashemag/human-atlas into Body Lab. Iframing it was rejected: it's an adult male model with genitals, 33 MB, on a third-party host. It was ported instead (D301, Claude default). D302: Chris chose "Ship now" (he tapped the card, then typed "Merge" in the thread). Live at learn.lanternlearn.com/courses/body-lab-g3-5/workbook/6/thu.
  - 2026-10-11: D301/D302 Human Atlas: a kid-safe 3D digestion model is LIVE in Body Lab 3-5 week 6 Thursday (press #121, lantern-ui #116). Thread permission checks refuse to merge or commit on a relayed card tap alone; for D302 Chris typed "merge" in the thread. D303 (keep Cloudflare Web Analytics) now logged in lantern-ui #121.

### D303

- **Status**: reconstructed (see notes)
- **Source**: memory `admin-dashboard-access`, memory `project-history-notes`
- **Notes**:
  - Traffic is not in the admin: Cloudflare dashboard > Web Analytics (beacon edge-injected, D303). The CLOUDFLARE_API_TOKEN env token can't read Pages or KV.
  - 2026-10-11: D301/D302 Human Atlas: a kid-safe 3D digestion model is LIVE in Body Lab 3-5 week 6 Thursday (press #121, lantern-ui #116). Thread permission checks refuse to merge or commit on a relayed card tap alone; for D302 Chris typed "merge" in the thread. D303 (keep Cloudflare Web Analytics) now logged in lantern-ui #121.

### D304

- **Status**: reconstructed (see notes)
- **Source**: memory `progress-save-d304`
- **Notes**:
  - Fix D304 (Chris tapped Auto profile): `resolveKidAuth` falls back to first kid; on writes (grade, save POST) creates `learner-<parentId>` "Learner" profile (stable id avoids grade/autosave race). verify.ts sets/clears rr_active_kid on sign-in (try/catch) and only redirects to same-site `next`. Live 2026-10-12.

### D305

- **Status**: reconstructed (see notes)
- **Source**: memory `progress-save-d304`
- **Notes**:
  - D305 (Chris tapped Delete now 16:31 UTC; lantern-ui #120): POST /api/kids/delete (hard delete after confirm), avatar edit, dashboard "Edit <name>" links, kid page lists started courses in free mode. press #123 + lantern-ui #118 merged 2026-10-12 (D305 Done).

### D306

- **Status**: reconstructed (see notes)
- **Source**: memory `project-history-notes`
- **Notes**:
  - FOUNDATIONAL (Chris, 2026-10-12): the June `sources.json` (seeded into the old R&R admin Source Library DB; never in a repo) is THE foundational source list for Lantern Learn, Fox and Fern, etc. All educational content must be based on sources in it. Thread "Free resources list review" is recovering it and folding in the new catalog (lantern-ui #121, standards/source-catalog.md, D306). D307 (Ch...

### D307

- **Status**: reconstructed (see notes)
- **Source**: memory `project-history-notes`
- **Notes**:
  - FOUNDATIONAL (Chris, 2026-10-12): the June `sources.json` (seeded into the old R&R admin Source Library DB; never in a repo) is THE foundational source list for Lantern Learn, Fox and Fern, etc. All educational content must be based on sources in it. Thread "Free resources list review" is recovering it and folding in the new catalog (lantern-ui #121, standards/source-catalog.md, D306). D307 (Ch...

### D308

- **Status**: reconstructed (see notes)
- **Source**: memory `sources-json-foundation`
- **Notes**:
  - `standards/sources.json` v2 (D308): generated by `scripts/build_sources.py ../rocket-and-raven-press`. Keys `{grade_id}_{subject_slug}`; grade ids add 6th_8th, 9th_12th, adult; subjects add coding_cs, ai_literacy, engineering_technology, health_body, nutrition_cooking, life_skills. Entry columns: title,url,description,publisher,kind,frameworks,reuse,license,cited_by,origin,url_status. `_courses...
  - 2026-10-12 later: audits for 15 flagged courses + wrong-line fixes merged (press #126); lantern-ui #123 rebuild leaves 3 flagged (Home Helpers K2/3-5 pending audit, Bike Shop tire range). D309 (Open; card mislabeled D308) = how to handle ~60 low-risk unverified lines; working on 'fix wrong now, list rest'. Host authority overrides live in build_sources.py HOST_KINDS / URL_PREFIX_KINDS. `_media`...

### D309

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `codex-findings-d310`, memory `sources-json-foundation`
- **Notes**:
  - Skipped on purpose: bike-tire "safe range" (D309 sources only support sidewall pressure); captions.json timings (unused, burned into videos).
  - 2026-10-12 later: audits for 15 flagged courses + wrong-line fixes merged (press #126); lantern-ui #123 rebuild leaves 3 flagged (Home Helpers K2/3-5 pending audit, Bike Shop tire range). D309 (Open; card mislabeled D308) = how to handle ~60 low-risk unverified lines; working on 'fix wrong now, list rest'. Host authority overrides live in build_sources.py HOST_KINDS / URL_PREFIX_KINDS. `_media`...
  - 2026-10-12 end: D309 DONE (Chris: "Source all now", then "merge/deploy when done"). press #128 merged: all 262 "Needs a fix" bullets in 10 courses FIXED (sourced or reworded), Home Helpers audited; lantern-ui #124 rebuild = 0 flagged courses. New hosts get classified in build_sources.py MUSEUM_HOSTS/EDU_ORG_HOSTS/HOST_KINDS. press also has a `phet` workbook block (self-hosted sims in public/sim...
  - [sources-json-foundation](sources-json-foundation.md): Chris's foundational sources.json (standards per grade+subject), now (lantern-ui standards/sources.json); D309 Done 2026-10-12, 0 flagged courses; content must be based on it

### D310

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `codex-findings-d310`
- **Notes**:
  - D310 Fix all (Chris card 15:25 UTC, typed "Go" 16:08). All merged 2026-10-13: press #129, lanternlearn-site #60, rocketandraven-site #57, lantern-ui #125.
  - [codex-findings-d310](codex-findings-d310.md): D310 2026-10-13 Codex backlog fixed (press #129, LL #60, RR #57, lantern-ui #125 merged); Stripe subs check open

### D312

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `site-fixes-d312`
- **Notes**:
  - D312: shared opt-in ConsentBanner in lantern-ui (GA4 Consent Mode denied by default, Metricool waits; `ll_consent` cookie; footer "Cookie settings"). Learn app keeps its own `rr-consent` banner. CF Web Analytics not gated (cookieless).
  - [site-fixes-d312](site-fixes-d312.md): D312-D316 live 2026-10-15: consent banner, "Fox & Fern" rename, F&F PDFs removed, no Live now badges, contrast tokens; next free D317

### D313

- **Status**: reconstructed (see notes)
- **Source**: memory `site-fixes-d312`
- **Notes**:
  - D313: imprint name is "Fox & Fern" in user-facing text; domain foxandfernbooks.com, emails and repo names unchanged.

### D314

- **Status**: reconstructed (see notes)
- **Source**: memory `site-fixes-d312`
- **Notes**:
  - D314: no workbooks/PDFs on foxandfernbooks.com; /books/* and /series/* 301 to learn F&F courses. Old catbox.moe PDFs can't be deleted (no key), only unlinked. KDP banned (D104).

### D315

- **Status**: reconstructed (see notes)
- **Source**: memory `site-fixes-d312`
- **Notes**:
  - D315: never show "Live now"; only "Coming soon".

### D316

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `site-fixes-d312`
- **Notes**:
  - D316: workbook skins set `--on-green`/`--on-cyan`/`--on-magenta` for text on fills; new skins must set them. WCAG AA audit script pattern: Playwright walk of sitemap pages + workbook days.
  - [site-fixes-d312](site-fixes-d312.md): D312-D316 live 2026-10-15: consent banner, "Fox & Fern" rename, F&F PDFs removed, no Live now badges, contrast tokens; next free D317

### D317

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`
- **Notes**:
  - [site-fixes-d312](site-fixes-d312.md): D312-D316 live 2026-10-15: consent banner, "Fox & Fern" rename, F&F PDFs removed, no Live now badges, contrast tokens; next free D317

### D318

- **Status**: reconstructed (see notes)
- **Source**: memory `metricool-all-channels`
- **Notes**:
  - 2026-10-16 (Chris picked socials ideas 1, 6, 8): one 14.5s course video per course (text + music; ElevenLabs out of credits, so no narration), queued one/day Oct 17-Dec 16 in /mnt/project-files/social/queue.json; tools + README in /mnt/project-files/social/. Scheduled task "Weekly social posts" (trig_01Dw4Z3QhFHF83BuPtZPPPF4, Sundays 19:55 ET) schedules the next 7 Reels + 3 extra posts each wee...

### D319

- **Status**: reconstructed (see notes)
- **Source**: memory `anatomy-figures`, memory `substack-figures-post`, memory `teardown-3d-sims-review`
- **Notes**:
  - The pilot decision (Bike Shop week 5 lesson + Reel / social only / park) is D319 (card posted 2026-10-17); no PRs or posts until it is answered.
  - 2026-10-17 03:23: Chris tapped "Pilot" on D319. Built, uncommitted: figure block (lib.mjs `figure(name,{title,intro})`, rules, WorkbookBlock, courseImport, pageReadAloud, minutes, test/unit/figures.test.mjs), scripts/figures/{build.mjs,gear-bench.mjs,vendor/iso-kit.mjs}, public/figures/gear-bench.html, Bike Shop wk5 Tue block; lantern-ui D319 entry. Commit was refused on the relayed tap alone, ...
  - 2026-10-17 04:10: press #134 commit b87d7df adds pin-lock (Everyday Machines wk3 Tue), signal-trip (Inside the Machine 3-5 wk5 Mon), bounce-tower (Sports Physics wk8 Tue), rain-gauge (Weather Lab wk7 Wed). build.mjs now passes all kit exports and snaps steps to target. lantern-ui #132 D319 updated. R2 upload of the 4 new Reels was refused by the permission check (needs Chris's word); queue.json...
  - 2026-10-21: Chris typed "upload". 4 Reels on R2 (course-videos/{everyday-machines-lock,inside-the-machine-g3-g5-signal,sports-physics-g6-8-bounce,weather-lab-g6-8-rain-gauge}.mp4) and scheduled in Metricool Oct 25-28, IG 11:00 + FB/Pinterest 11:30 ET; queue.json entries status scheduled. D319 work complete.
  - Press #141 (draft): US spellings in the 12 D319-D322 figures ([[us-spelling-only]], D325 owned by the Colorfigures thread). Merge before the post goes out.
  - teardown not added to source catalog (code, not content; same as Anatomy D319).

### D320

- **Status**: reconstructed (see notes)
- **Source**: memory `colorfigures-pilot`, memory `electronics-101-teardown-d390`, memory `stepped-figures-d320`
- **Notes**:
  - Next pilot subjects: traffic light controller, keyboard key, gumball machine, bike pump. Skip gear and engine subjects, which overlap the D320/D322 figures.
  - No license published: borrow ideas only, never code/art/copy (same as visual-learning.app in D320). Our catalog has no circuits course.
  - D320 (2026-10-19, merged press #136, lantern-ui #133): stepped machine figures inspired by visual-learning.app (no license there; nothing copied; Anatomy kit MIT).

### D321

- **Status**: reconstructed (see notes)
- **Source**: memory `stepped-figures-d320`
- **Notes**:
  - D321 (Chris 2026-10-20): "details not precise... coaster stretches and shrinks... apply real world physics". All 8 figures rebuilt: coaster-hill, bounce-tower (Sports Physics wk7/wk8), heating-curve (Matter Lab wk3), elevator-shaft + pin-lock (Everyday Machines wk12/wk3), gear-bench (Bike Shop wk5), signal-trip (Inside the Machine 3-5 wk5), rain-gauge (Weather Lab wk7). Press #137 + lantern-ui ...

### D322

- **Status**: reconstructed (see notes)
- **Source**: memory `colorfigures-pilot`, memory `stepped-figures-d320`, memory `substack-figures-post`
- **Notes**:
  - Pilot decisions are numbered **CF-D<n>**, starting from Chris's CF-D3, so they never clash with D1-D322. They are mirrored in decisions.md. CF-D4 to CF-D10 are all decided (CF-D4 free during launch, CF-D5 existing boards via Metricool for review, CF-D6 standalone pages only). Next free: CF-D11.
  - Next pilot subjects: traffic light controller, keyboard key, gumball machine, bike pump. Skip gear and engine subjects, which overlap the D320/D322 figures.
  - D322 (Chris 2026-10-20 "Four more" + "Go ahead"): capsule-toy (Ratios&Data wk12 Tue), fridge-heat (Matter Lab wk3 Fri), smoke-alarm (Inside the Machine 3-5 wk2 Wed), car-engine (Sports Physics wk8 Thu). MERGED 2026-10-20 press #138, lantern-ui #135 (D322 Done in lantern-ui #136); nfpa.org added to HOST_KINDS.
  - Press #141 (draft): US spellings in the 12 D319-D322 figures ([[us-spelling-only]], D325 owned by the Colorfigures thread). Merge before the post goes out.

### D323

- **Status**: reconstructed (see notes)
- **Source**: memory `blender-ideas`
- **Notes**:
  - 2026-10-20: Chris installed Blender locally. On D323, Chris said: "especially #2 and #1. Pilot them both". The two pilots are the paper-diorama course trailer (Tomorrow Trail K-1, 9:16 and 16:9) and the Rocket & Raven micro-short "Why does the Moon change shape?". D323 is logged in lantern-ui #139 (draft).

### D324

- **Status**: reconstructed (see notes)
- **Source**: memory `blender-ideas`
- **Notes**:
  - D324 (2026-10-20, logged in lantern-ui #139): Chris wants real character animation, "1 first but leaning 3": puppets first, then 3D.

### D325

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `american-spelling-d325`, memory `substack-figures-post`
- **Notes**:
  - Why:** Chris, angry, 2026-10-21: "STOP USING UK SPELLINGS!!! Colour needs to be color, and so on. Make this a permanent rule. Always and forever." Logged as D325 in lantern-ui decisions.md; rule in lantern-ui CLAUDE.md and standards/content-standards.md section 6.
  - Press #141 (draft): US spellings in the 12 D319-D322 figures ([[us-spelling-only]], D325 owned by the Colorfigures thread). Merge before the post goes out.
  - [american-spelling-d325](american-spelling-d325.md): PERMANENT RULE 2026-10-21 (D325): American spelling only, everywhere; old content swept 2026-10-21 (D326 Done), CI test blocks regressions

### D326

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`
- **Notes**:
  - [american-spelling-d325](american-spelling-d325.md): PERMANENT RULE 2026-10-21 (D325): American spelling only, everywhere; old content swept 2026-10-21 (D326 Done), CI test blocks regressions

### D327

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `web-consolidation-d327`
- **Notes**:
  - D327 (Chris, 2026-10-21): rocketandraven.com and foxandfernbooks.com are redirect-only. All imprint content lives on lanternlearn.com: /rocket-and-raven/, /fox-and-fern/, /series/<slug>/ (23 guides from src/data/series-guides.json), /code-crew/, /blog/<slug>/ (imprint posts moved). Merged: LL-site #65, lantern-ui #141, RR-site #59/#60, F&F-site #24/#25.
  - [web-consolidation-d327](web-consolidation-d327.md): D327/D328 done 2026-10-21: R&R and F&F sites folded into lanternlearn.com (per-page 301s, BIMI kept); Cloudflare cleanup done by Chris (session can't deploy to prod Cloudflare)

### D328

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `web-consolidation-d327`
- **Notes**:
  - D328 DONE 2026-10-21 (Chris did the Cloudflare steps; this session's permission check blocks production Cloudflare deploys, so give Chris dashboard links instead): dash/kdp A records deleted, lanternlearn-api Worker deleted, parked-redirects deployed (tomorrowtrail.com and trailtotomorrow.com 301 to the Tomorrow Trail course, lodestarstem.com 301 to lanternlearn.com). Worker code archived in la...
  - [web-consolidation-d327](web-consolidation-d327.md): D327/D328 done 2026-10-21: R&R and F&F sites folded into lanternlearn.com (per-page 301s, BIMI kept); Cloudflare cleanup done by Chris (session can't deploy to prod Cloudflare)

### D329

- **Status**: reconstructed (see notes)
- **Source**: memory `google-preferred-sources-d329`, memory `substack-figures-post`
- **Notes**:
  - D329 (Claude default, 2026-10-22): lanternlearn.com links to https://www.google.com/preferences/source?q=lanternlearn.com via Google's official badge (public/badges/google-preferred-source*.png, src/components/PreferredSource.astro) after every blog post and on /blog/, plus "Add us on Google" in footerLinks (src/site.ts `preferredSourceUrl`). Deeplink chosen over Google's JS button (publisher.j...
  - 2026-10-21 00:50: Chris chose D329 option 2 (browser Claude builds the Substack draft from a pasted prompt). Images + post.html + post.md uploaded to R2 bucket lanternlearn-assets at launch-media/substack-figures/ (public base https://pub-08b2afe3c3b74da0b8d7a5e754c7df79.r2.dev/). Prompt: /mnt/project-files/substack-figures/browser-prompt.md. Substack has no posts API/connector.

### D330

- **Status**: reconstructed (see notes)
- **Source**: memory `blender-ideas`, memory `google-preferred-sources-d329`
- **Notes**:
  - 2026-10-21: Chris said the Rocket puppet and 3D "still look weird" and asked for body motion with Tomorrow Trail characters. Made tomorrow-trail-meet-16x9.mp4 (Ferris meets Hazel) and tomorrow-trail-basket-16x9.mp4 (Bennie counts to ten): flat cut-outs with walk cycles (source/tt_*.py). D367 (card said D330): Chris chose Blender only (no Higgsfield credits), 2026-10-21.
  - D330 (2026-10-22): Chris checked; lanternlearn.com is NOT listed. Google picks sites, no sign-up; only stated rule: "Sources that aren't updated regularly may not be available." Badge + footer link hidden via `preferredSourceListed = false` (LL-site #67). Recommended weekly blog posts and a monthly recheck (card sent via coordinator). Flip the flag once Chris sees the site listed.

### D331

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `footer-socials-d331`, memory `google-preferred-sources-d329`
- **Notes**:
  - D331 (2026-10-23, lantern-ui #146, LL-site #68 merged): footer social links are icons. SiteFooter maps labels Pinterest/Instagram/Facebook to inline SVGs; any other label renders as text.
  - D333 (2026-10-23): Chris still not listed with AI features on. Site is indexed, robots.txt OK. Added max-image-preview:large robots meta + RSS rel=alternate (lantern-ui #148, SiteConfig.feed) and per-post sitemap lastmod from pubDate/updatedDate (LL-site #70). Featured images (D332, LL-site #69, scripts/check-blog-images.mjs) and footer icons (D331, LL-site #68) were done by other threads the s...
  - [footer-socials-d331](footer-socials-d331.md): footer IG/FB/Pinterest icons live 2026-10-23 (D331); profile URLs; how to add a network

### D332

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `blog-featured-images-d332`, memory `google-preferred-sources-d329`
- **Notes**:
  - D332 (2026-10-23, Chris asked): all 17 lanternlearn.com blog posts now have a hero (lanternlearn-site #69, lantern-ui #147). `scripts/check-blog-images.mjs` runs as `prebuild` and in the "Blog featured images" PR workflow; it fails a build when a published post lacks `heroImage`, `heroAlt`, or `public/blog/<slug>.jpg`.
  - D333 (2026-10-23): Chris still not listed with AI features on. Site is indexed, robots.txt OK. Added max-image-preview:large robots meta + RSS rel=alternate (lantern-ui #148, SiteConfig.feed) and per-post sitemap lastmod from pubDate/updatedDate (LL-site #70). Featured images (D332, LL-site #69, scripts/check-blog-images.mjs) and footer icons (D331, LL-site #68) were done by other threads the s...
  - [blog-featured-images-d332](blog-featured-images-d332.md): D332 2026-10-23: every blog post needs heroImage+heroAlt (prebuild check, LL-site #69); Canva gen recipe with style refs; D334 cast mix (R&R for tech/STEM, general art for parent guides); Higgsfield/ElevenLabs out of credits

### D333

- **Status**: reconstructed (see notes)
- **Source**: memory `google-preferred-sources-d329`
- **Notes**:
  - D333 (2026-10-23): Chris still not listed with AI features on. Site is indexed, robots.txt OK. Added max-image-preview:large robots meta + RSS rel=alternate (lantern-ui #148, SiteConfig.feed) and per-post sitemap lastmod from pubDate/updatedDate (LL-site #70). Featured images (D332, LL-site #69, scripts/check-blog-images.mjs) and footer icons (D331, LL-site #68) were done by other threads the s...

### D334

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `blog-featured-images-d332`
- **Notes**:
  - D334 (2026-10-23, Chris: "mix in non fox and fern images"): AI/STEM/coding posts use Rocket, Raven and Nova (prompts from lantern-ui bibles/rocket-and-raven-art-prompts.md); privacy, course-choice and screen-time posts use character-free illustrations; reading/phonics/homeschool/early-grades posts keep Fox & Fern (LL-site #71, lantern-ui #149). Pick the cast that fits each new post's topic. Can...
  - [blog-featured-images-d332](blog-featured-images-d332.md): D332 2026-10-23: every blog post needs heroImage+heroAlt (prebuild check, LL-site #69); Canva gen recipe with style refs; D334 cast mix (R&R for tech/STEM, general art for parent guides); Higgsfield/ElevenLabs out of credits

### D335

- **Status**: reconstructed (see notes)
- **Source**: memory `content-ideas-routine-d335`
- **Notes**:
  - D335 logged Done, D336 (first idea to produce; recommended the "How does it work?" figure social series plus an Hour of AI/CSEdWeek blog post) logged in lantern-ui PR #150; on 2026-10-29 marked Done, superseded by the D338 release slate (lantern-ui PR #167).

### D336

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `content-ideas-routine-d335`, memory `releases-pipeline-d337`
- **Notes**:
  - D335 logged Done, D336 (first idea to produce; recommended the "How does it work?" figure social series plus an Hour of AI/CSEdWeek blog post) logged in lantern-ui PR #150; on 2026-10-29 marked Done, superseded by the D338 release slate (lantern-ui PR #167).
  - 2026-10-28 run: no new visual-learning.app figures. Every Oct 26 idea is already on the release slate (/mnt/project-files/releases/backlog.md, D336-D338), so check that file before pitching ideas. PhET, Raspberry Pi, Exploratorium, CSTA and the Code.org blog return nothing to curl; use WebFetch or Firecrawl for them.
  - Live (merged 2026-10-27): press #144 (meta.json `released_on` is required and gates "Coming <date>" until midnight ET; `updates[]`; `length_hours`; feed fields); lanternlearn-site #72 (/releases, /releases.ics, src/data/releases.json, the daily "Release day" workflow that commits release-log.json so Pages rebuilds for future-dated posts); lantern-ui #151 (D336-D342).
  - [content-ideas-routine-d335](content-ideas-routine-d335.md): every-3-days content ideas scan (visual-learning.app + others), reports in /mnt/project-files/content-ideas/, D336 done (superseded by D338)

### D337

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `releases-pipeline-d337`
- **Notes**:
  - Chris 2026-10-27 "D337a, d338a, d339c": D337 (1) Release Tuesdays, D338 (1) recommended slate, D339 (3) standing approval for template posts (figure series, release sequence, CSEdWeek countdown). Logged in lantern-ui #152.
  - [releases-pipeline-d337](releases-pipeline-d337.md): 2026-10-27 scheduled releases (Release Tuesdays), /releases calendar, course released_on/updates/length_hours, producer/planner/release-day routines; D337-D339 decided (template posts scheduled without a card)

### D338

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `content-ideas-routine-d335`, memory `releases-pipeline-d337`
- **Notes**:
  - D335 logged Done, D336 (first idea to produce; recommended the "How does it work?" figure social series plus an Hour of AI/CSEdWeek blog post) logged in lantern-ui PR #150; on 2026-10-29 marked Done, superseded by the D338 release slate (lantern-ui PR #167).
  - 2026-10-28 run: no new visual-learning.app figures. Every Oct 26 idea is already on the release slate (/mnt/project-files/releases/backlog.md, D336-D338), so check that file before pitching ideas. PhET, Raspberry Pi, Exploratorium, CSTA and the Code.org blog return nothing to curl; use WebFetch or Firecrawl for them.
  - Chris 2026-10-27 "D337a, d338a, d339c": D337 (1) Release Tuesdays, D338 (1) recommended slate, D339 (3) standing approval for template posts (figure series, release sequence, CSEdWeek countdown). Logged in lantern-ui #152.
  - [content-ideas-routine-d335](content-ideas-routine-d335.md): every-3-days content ideas scan (visual-learning.app + others), reports in /mnt/project-files/content-ideas/, D336 done (superseded by D338)

### D339

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `releases-pipeline-d337`
- **Notes**:
  - Chris 2026-10-27 "D337a, d338a, d339c": D337 (1) Release Tuesdays, D338 (1) recommended slate, D339 (3) standing approval for template posts (figure series, release sequence, CSEdWeek countdown). Logged in lantern-ui #152.
  - [releases-pipeline-d337](releases-pipeline-d337.md): 2026-10-27 scheduled releases (Release Tuesdays), /releases calendar, course released_on/updates/length_hours, producer/planner/release-day routines; D337-D339 decided (template posts scheduled without a card)

### D340

- **Status**: reconstructed (see notes)
- **Source**: memory `releases-pipeline-d337`
- **Notes**:
  - Chris (2026-10-27) asked to work through every idea in content-ideas/2026-10-26.md and automate course, blog and social releases on a calendar, with advance social posts, a public release calendar and preview blogs. This resumes course expansion (paused by D285) on a schedule. He also asked for dated releases plus "updated" dates for revisions (D340), and for variable course length in weeks or ...

### D341

- **Status**: reconstructed (see notes)
- **Source**: memory `releases-pipeline-d337`
- **Notes**:
  - Chris (2026-10-27) asked to work through every idea in content-ideas/2026-10-26.md and automate course, blog and social releases on a calendar, with advance social posts, a public release calendar and preview blogs. This resumes course expansion (paused by D285) on a schedule. He also asked for dated releases plus "updated" dates for revisions (D340), and for variable course length in weeks or ...

### D342

- **Status**: reconstructed (see notes)
- **Source**: memory `releases-pipeline-d337`
- **Notes**:
  - Live (merged 2026-10-27): press #144 (meta.json `released_on` is required and gates "Coming <date>" until midnight ET; `updates[]`; `length_hours`; feed fields); lanternlearn-site #72 (/releases, /releases.ics, src/data/releases.json, the daily "Release day" workflow that commits release-log.json so Pages rebuilds for future-dated posts); lantern-ui #151 (D336-D342).

### D343

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `pstack-review-d386`
- **Notes**:
  - D386 sent to coordinator, Open. Rec A: (1) rule table in lantern-ui CLAUDE.md pairing each standing rule with its enforcing check, add lints for unenforced rules (D343 lettered options, D106 no "preview"); (2) unslop-style plain-words warning check for blog/social copy in lanternlearn-site prebuild; (3) feature map for driving learn.lanternlearn.com with Playwright so course PRs carry screensho...
  - [decision-options-lettered-d343](decision-options-lettered-d343.md): RULE 2026-10-27 (D343): decision options lettered A-D, never numbered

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

### D351

- **Status**: reconstructed (see notes)
- **Source**: memory `overnight-slate-2026-10-27`
- **Notes**:
  - Dec 8: Inside the Gadget 6-8, press #147 (D351-D354).

### D352

- **Status**: reconstructed (see notes)
- **Source**: memory `overnight-slate-2026-10-27`
- **Notes**:
  - Final art DONE 2026-10-27 13:14Z (press #151, lantern-ui #158; D352/D358 Done), live on learn.lanternlearn.com. Paid generation was not used.

### D354

- **Status**: reconstructed (see notes)
- **Source**: memory `overnight-slate-2026-10-27`
- **Notes**:
  - Dec 8: Inside the Gadget 6-8, press #147 (D351-D354).

### D355

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `overnight-slate-2026-10-27`
- **Notes**:
  - D355 B DONE 2026-10-27 (Chris chose B): 33 CSEdWeek posts scheduled Dec 1-11 10:00 ET, each with a custom Canva graphic (R2 launch-media/csedweek/csedweek-decNN.jpg; ids in /mnt/project-files/releases/csedweek-countdown/scheduled-posts.md). Updating a Metricool post changes its id, but the uuid stays the same.
  - [overnight-slate-2026-10-27](overnight-slate-2026-10-27.md): Dec 8/Jan 12/Feb 9 courses + Nov 24 unit built and date-gated; site gating; D344-D365, D368; D355 B done (custom graphics); D369 A done (AI labels set)

### D356

- **Status**: reconstructed (see notes)
- **Source**: memory `overnight-slate-2026-10-27`
- **Notes**:
  - Dec 22: figure pack, press #148 (D356). Dated figures are served at learn.lanternlearn.com/figure/<name> and 404 before release; old figures stay at /figures/<name>.

### D358

- **Status**: reconstructed (see notes)
- **Source**: memory `overnight-slate-2026-10-27`
- **Notes**:
  - Final art DONE 2026-10-27 13:14Z (press #151, lantern-ui #158; D352/D358 Done), live on learn.lanternlearn.com. Paid generation was not used.

### D359

- **Status**: reconstructed (see notes)
- **Source**: memory `overnight-slate-2026-10-27`
- **Notes**:
  - Jan 12: How the Internet Reaches You 9-12, press #149 (D359-D361).

### D361

- **Status**: reconstructed (see notes)
- **Source**: memory `overnight-slate-2026-10-27`
- **Notes**:
  - Jan 12: How the Internet Reaches You 9-12, press #149 (D359-D361).

### D362

- **Status**: reconstructed (see notes)
- **Source**: memory `overnight-slate-2026-10-27`
- **Notes**:
  - Feb 9: Robots and Drones 6-8, press #150 (D362-D364).

### D364

- **Status**: reconstructed (see notes)
- **Source**: memory `overnight-slate-2026-10-27`
- **Notes**:
  - Feb 9: Robots and Drones 6-8, press #150 (D362-D364).

### D365

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `overnight-slate-2026-10-27`
- **Notes**:
  - Decisions D344-D365 are logged (lantern-ui #156, #157). Planned-course sources go in standards/planned-sources.json (D344).
  - [overnight-slate-2026-10-27](overnight-slate-2026-10-27.md): Dec 8/Jan 12/Feb 9 courses + Nov 24 unit built and date-gated; site gating; D344-D365, D368; D355 B done (custom graphics); D369 A done (AI labels set)

### D366

- **Status**: reconstructed (see notes)
- **Source**: memory `blender-ideas`
- **Notes**:
  - 2026-10-21 (Chris: "Much better... numerous short form videos... keep building autonomously"): v2 physics pass done; six TT shorts (greet, basket, sounds, leaves, puzzle, log) via source/tt_short.py, lines verbatim in press #143 video/tt-shorts/voices.json (D366, lantern-ui #139 merged 2026-10-27). 2026-10-27: Chris fixed the session env CLOUDFLARE_API_TOKEN; 42 Aura-2 lines recorded locally (p...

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

### D369

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `overnight-slate-2026-10-27`, memory `releases-pipeline-d337`
- **Notes**:
  - D369 A DONE 2026-10-27 (Chris typed "D369-A"): all 22 IG and Pinterest countdown posts have isAiGenerated=true (Pinterest isAiGeneratedPerson=false); FB has no flag. New ids are in scheduled-posts.md. Logged in lantern-ui #161.
  - Release sequence posts reuse the release's preview blog hero (lanternlearn.com/blog/<slug>.jpg) as media; set isAiGenerated true on IG and Pinterest (D369 precedent). 2026-11-03 producer run scheduled the Nov 24 chips unit announce on Nov 10.
  - [overnight-slate-2026-10-27](overnight-slate-2026-10-27.md): Dec 8/Jan 12/Feb 9 courses + Nov 24 unit built and date-gated; site gating; D344-D365, D368; D355 B done (custom graphics); D369 A done (AI labels set)

### D370

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `agent-readiness-d370`
- **Notes**:
  - Live: robots.txt Content-Signal search=yes, ai-input=yes, ai-train=no (D370 A, Chris 2026-10-28). Markdown for Agents in code (D371): LL-site postbuild scripts/agent-files.mjs writes index.md per page + functions/_middleware.js (first Pages Function on LL-site; public/_routes.json excludes images); press src/lib/agentReadiness.ts via sequence(agents, platform) in middleware. D372: /.well-known/...
  - [agent-readiness-d370](agent-readiness-d370.md): 2026-10-27 Cloudflare agent-readiness/AEO items live (D370-D374); D370/D373/D374 all A (Chris 2026-10-28); authMd/OAuth/MCP/A2A/DNS-AID fail by design

### D371

- **Status**: reconstructed (see notes)
- **Source**: memory `agent-readiness-d370`
- **Notes**:
  - Live: robots.txt Content-Signal search=yes, ai-input=yes, ai-train=no (D370 A, Chris 2026-10-28). Markdown for Agents in code (D371): LL-site postbuild scripts/agent-files.mjs writes index.md per page + functions/_middleware.js (first Pages Function on LL-site; public/_routes.json excludes images); press src/lib/agentReadiness.ts via sequence(agents, platform) in middleware. D372: /.well-known/...

### D372

- **Status**: reconstructed (see notes)
- **Source**: memory `agent-readiness-d370`
- **Notes**:
  - Live: robots.txt Content-Signal search=yes, ai-input=yes, ai-train=no (D370 A, Chris 2026-10-28). Markdown for Agents in code (D371): LL-site postbuild scripts/agent-files.mjs writes index.md per page + functions/_middleware.js (first Pages Function on LL-site; public/_routes.json excludes images); press src/lib/agentReadiness.ts via sequence(agents, platform) in middleware. D372: /.well-known/...

### D373

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `agent-readiness-d370`
- **Notes**:
  - Fail by design: authMd, oauthDiscovery, oauthProtectedResource (D373 A, Chris 2026-10-28; no agent registration or OAuth exists). mcpServerCard, a2aAgentCard, dnsAid (D374 A, Chris 2026-10-28; B = build read-only MCP server; DNS-AID also needs DNSSEC, off for lanternlearn.com). Web Bot Auth and commerce (ACP, AP2, MPP, UCP, x402) not applicable (D138, everything free).
  - [agent-readiness-d370](agent-readiness-d370.md): 2026-10-27 Cloudflare agent-readiness/AEO items live (D370-D374); D370/D373/D374 all A (Chris 2026-10-28); authMd/OAuth/MCP/A2A/DNS-AID fail by design

### D374

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `agent-readiness-d370`
- **Notes**:
  - Fail by design: authMd, oauthDiscovery, oauthProtectedResource (D373 A, Chris 2026-10-28; no agent registration or OAuth exists). mcpServerCard, a2aAgentCard, dnsAid (D374 A, Chris 2026-10-28; B = build read-only MCP server; DNS-AID also needs DNSSEC, off for lanternlearn.com). Web Bot Auth and commerce (ACP, AP2, MPP, UCP, x402) not applicable (D138, everything free).
  - [agent-readiness-d370](agent-readiness-d370.md): 2026-10-27 Cloudflare agent-readiness/AEO items live (D370-D374); D370/D373/D374 all A (Chris 2026-10-28); authMd/OAuth/MCP/A2A/DNS-AID fail by design

### D375

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `web-toys-review-d375`
- **Notes**:
  - Chris (2026-10-27) asked what Lantern Learn can use from 7 web toys. Review: https://claude.ai/artifact/RTy8ToHADXFUG5f7J6B8aD. On 2026-10-28 Chris accepted all recommendations (D375-D382 all A, Done). Implemented in press #153 and lantern-ui #166 (both merged 2026-10-28).
  - Figures in press scripts/figures: combine-check (D375), tile-rules (D379), world-trip (D380, NOAA NCEI WMO + US normals, Natural Earth outline), planet-sizes (D382, Solar System Scope CC BY 4.0 textures pre-rendered as WebP data URIs inside draw()).
  - [web-toys-review-d375](web-toys-review-d375.md): 2026-10-28 web toys review; D375-D382 all A (Done), 4 figures + linked-activity notes; press #153, lantern-ui #166

### D376

- **Status**: reconstructed (see notes)
- **Source**: memory `web-toys-review-d375`
- **Notes**:
  - Grown-up notes name outside sites in words only (lesson build bans URLs): Orb.Farm (D376), Slow Roads (D377), 5 neal.fun pages with the under-13 privacy line (D381).

### D377

- **Status**: reconstructed (see notes)
- **Source**: memory `web-toys-review-d375`
- **Notes**:
  - Grown-up notes name outside sites in words only (lesson build bans URLs): Orb.Farm (D376), Slow Roads (D377), 5 neal.fun pages with the under-13 privacy line (D381).

### D378

- **Status**: reconstructed (see notes)
- **Source**: memory `web-toys-review-d375`
- **Notes**:
  - Incredibox parked in roadmap.md "Parked for later" (D378).

### D379

- **Status**: reconstructed (see notes)
- **Source**: memory `web-toys-review-d375`
- **Notes**:
  - Figures in press scripts/figures: combine-check (D375), tile-rules (D379), world-trip (D380, NOAA NCEI WMO + US normals, Natural Earth outline), planet-sizes (D382, Solar System Scope CC BY 4.0 textures pre-rendered as WebP data URIs inside draw()).

### D380

- **Status**: reconstructed (see notes)
- **Source**: memory `web-toys-review-d375`
- **Notes**:
  - Figures in press scripts/figures: combine-check (D375), tile-rules (D379), world-trip (D380, NOAA NCEI WMO + US normals, Natural Earth outline), planet-sizes (D382, Solar System Scope CC BY 4.0 textures pre-rendered as WebP data URIs inside draw()).

### D381

- **Status**: reconstructed (see notes)
- **Source**: memory `web-toys-review-d375`
- **Notes**:
  - Grown-up notes name outside sites in words only (lesson build bans URLs): Orb.Farm (D376), Slow Roads (D377), 5 neal.fun pages with the under-13 privacy line (D381).

### D382

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `web-toys-review-d375`
- **Notes**:
  - Chris (2026-10-27) asked what Lantern Learn can use from 7 web toys. Review: https://claude.ai/artifact/RTy8ToHADXFUG5f7J6B8aD. On 2026-10-28 Chris accepted all recommendations (D375-D382 all A, Done). Implemented in press #153 and lantern-ui #166 (both merged 2026-10-28).
  - Figures in press scripts/figures: combine-check (D375), tile-rules (D379), world-trip (D380, NOAA NCEI WMO + US normals, Natural Earth outline), planet-sizes (D382, Solar System Scope CC BY 4.0 textures pre-rendered as WebP data URIs inside draw()).
  - [web-toys-review-d375](web-toys-review-d375.md): 2026-10-28 web toys review; D375-D382 all A (Done), 4 figures + linked-activity notes; press #153, lantern-ui #166

### D383

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `teardown-3d-sims-review`
- **Notes**:
  - D383: Chris chose A on 2026-10-31 ("Let's go with A"). Built:
  - [teardown-3d-sims-review](teardown-3d-sims-review.md): D383 A 3D car engine (teardown, MIT) built, press #155 + lantern-ui #168 merged 2026-10-31; figures3d pipeline; Reel for 2027-01-27 awaiting go

### D384

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `simready-glb-review-d384`
- **Notes**:
  - D384 A: robot-arm-3d (R&D 6-8 W4 Thu), press #156.
  - [simready-glb-review-d384](simready-glb-review-d384.md): SimReady 3D models (CC BY 4.0): D384 robot arm + D385 wave 1 (six figures, press #157-#161, lantern-ui #171) done 2026-10-31; how to add one; next free D386

### D385

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `simready-glb-review-d384`
- **Notes**:
  - D385 A (Chris 2026-10-31), Done same day: small-robot-3d (R&D 6-8 W1 Fri, #157), toaster-3d + fridge-3d (Everyday Machines W10 Tue / W8 Mon, #158; fridge not in F&F Kitchen since D161 hold), desktop-computer-3d (Inside the Gadget 6-8 W1 Mon, 4 models, #159), pulse-oximeter-3d (Body Lab 3-5 W4 Thu, live, beside dated pulse-sensor, #160), differential-3d (Sports Physics 6-8 W1 Mon, MIT 2.972 sour...
  - How to add one: scripts/figures3d/<name>/{main.js,page.json(css ../lib/simready.css),style.css}; startFigure({model|models,...}) returns S (joints, part, frame, pick, tint, onTick); partTag for labels; models in public/figures/models (<6 MB, page <1 MB); add to SIMREADY array in test/unit/figures3d.test.mjs; SOURCES.md "SimReady 3D figures (D385)" table + PLAN.md section.
  - [simready-glb-review-d384](simready-glb-review-d384.md): SimReady 3D models (CC BY 4.0): D384 robot arm + D385 wave 1 (six figures, press #157-#161, lantern-ui #171) done 2026-10-31; how to add one; next free D386

### D386

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `pstack-review-d386`, memory `releases-pipeline-d337`
- **Notes**:
  - D386 sent to coordinator, Open. Rec A: (1) rule table in lantern-ui CLAUDE.md pairing each standing rule with its enforcing check, add lints for unenforced rules (D343 lettered options, D106 no "preview"); (2) unslop-style plain-words warning check for blog/social copy in lanternlearn-site prebuild; (3) feature map for driving learn.lanternlearn.com with Playwright so course PRs carry screensho...
  - Why:** build nothing until D386 is answered (coordinator instruction).
  - 2026-11-02 planner run (January 2027): added Jan 26 short course Build Your First Web Page 6-8 (site #81) and Jan 14/21/28 blogs; D387 A approved by Chris 2026-11-03 (lantern-ui #172, then Decided). Next free decision number: D390 (D388, D389 used for social formats; D386 is pstack, open).
  - [simready-glb-review-d384](simready-glb-review-d384.md): SimReady 3D models (CC BY 4.0): D384 robot arm + D385 wave 1 (six figures, press #157-#161, lantern-ui #171) done 2026-10-31; how to add one; next free D386

### D387

- **Status**: reconstructed (see notes)
- **Source**: memory `releases-pipeline-d337`
- **Notes**:
  - 2026-11-02 planner run (January 2027): added Jan 26 short course Build Your First Web Page 6-8 (site #81) and Jan 14/21/28 blogs; D387 A approved by Chris 2026-11-03 (lantern-ui #172, then Decided). Next free decision number: D390 (D388, D389 used for social formats; D386 is pstack, open).

### D388

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `releases-pipeline-d337`, memory `social-fresh-formats-d388`
- **Notes**:
  - 2026-11-02 planner run (January 2027): added Jan 26 short course Build Your First Web Page 6-8 (site #81) and Jan 14/21/28 blogs; D387 A approved by Chris 2026-11-03 (lantern-ui #172, then Decided). Next free decision number: D390 (D388, D389 used for social formats; D386 is pstack, open).
  - D388 A + D389 A (Chris, 2026-11-03), logged in lantern-ui #174.
  - [social-fresh-formats-d388](social-fresh-formats-d388.md): D388/D389 2026-11-03: 3 fresh carousel/Reel formats weekly + 5 rotating music tracks; old bed retired

### D389

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`, memory `releases-pipeline-d337`, memory `social-fresh-formats-d388`
- **Notes**:
  - 2026-11-02 planner run (January 2027): added Jan 26 short course Build Your First Web Page 6-8 (site #81) and Jan 14/21/28 blogs; D387 A approved by Chris 2026-11-03 (lantern-ui #172, then Decided). Next free decision number: D390 (D388, D389 used for social formats; D386 is pstack, open).
  - D388 A + D389 A (Chris, 2026-11-03), logged in lantern-ui #174.
  - [social-fresh-formats-d388](social-fresh-formats-d388.md): D388/D389 2026-11-03: 3 fresh carousel/Reel formats weekly + 5 rotating music tracks; old bed retired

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

- **Status**: reconstructed (see notes)
- **Source**: memory `MEMORY`
- **Notes**:
  - D391 C (Chris 2026-11-06): full admin insights set; scaffold on GitLab press branch feature/admin-insights-d391 (plan docs/ADMIN_INSIGHTS_PLAN.md); lesson-view counting off until privacy update (draft docs/privacy/d391-privacy-policy-update.md, needs Chris/lawyer review); merge waits for live source. Next free D392.

### Numbers with no surviving record

D26, D27, D28, D29, D30, D31, D32, D33, D35, D36, D37, D38, D39, D40, D41, D42, D43, D44, D45, D46, D47, D48, D49, D50, D51, D52, D53, D54, D55, D56, D57, D59, D60, D61, D62, D63, D64, D65, D66, D67, D68, D69, D70, D71, D72, D73, D74, D75, D76, D77, D78, D79, D80, D81, D82, D83, D84, D85, D86, D87, D88, D90, D91, D92, D93, D94, D95, D96, D97, D98, D99, D100, D101, D111, D112, D113, D120, D156, D163, D169, D170, D180, D181, D182, D184, D185, D186, D187, D188, D189, D190, D191, D192, D193, D194, D195, D196, D197, D198, D199, D221, D228, D229, D234, D237, D238, D253, D254, D255, D256, D257, D258, D261, D262, D263, D264, D265, D266, D267, D268, D269, D270, D271, D272, D273, D274, D275, D276, D277, D278, D287, D288, D289, D290, D291, D292, D293, D294, D295, D296, D297, D298, D311, D345, D346, D347, D348, D349, D353, D357, D360, D363.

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
