# Product rules

Standing rules for Lantern Learn, Fox & Fern and Rocket & Raven, distilled from
Chris's decisions in [`../decisions.md`](../decisions.md), the project
instructions and project memory as of 2026-12-24. Each rule cites the decision
it comes from. Design rules are in [`DESIGN.md`](DESIGN.md); security and
privacy rules are in [`SECURITY.md`](SECURITY.md).

## 0. How to use these rules

- **The latest decision wins.** When two decisions conflict, follow the newer
  one. The rules below already reflect that; superseded decisions are named
  where it matters.
- **Decide what the rules cover, then log it.** If a rule here answers the
  question, Claude decides, does the work, and logs the choice in
  `decisions.md` as `Default (Claude)` so Chris can revisit it (D445).
- **Ask Chris only about these four kinds of decision (D445):**
  1. **Money**: anything that spends, charges, sets a price or uses paid
     credits.
  2. **Legal**: privacy policy, cookie, terms or license wording; anything a
     lawyer would review.
  3. **Publishing**: anything that goes live to the public. That includes a
     production deploy, a merge into a branch that deploys automatically, a
     social post of a new kind, and a store release.
  4. **Irreversible changes**: deleting user data, deleting repos or
     branches others use, force-pushing, or anything else with no rollback.
- **How to ask:** one decision card per question, options lettered A to D, the
  recommended option first as A (D343, decision-card rule 2026-11-14). A press
  on the card is Chris's approval; never ask him to type an approval phrase.
  The thread doing the work posts its own card (coordinator note 2026-11-25).
  Keep working on the recommended option while waiting, unless the step can't
  be undone.
- **Numbering:** take the next free `D<n>` from `decisions.md` and any open
  lantern-ui PRs.

## 1. Brands and identity

- **One marketing site.** lanternlearn.com is the only marketing site.
  rocketandraven.com and foxandfernbooks.com are per-page redirects only; new
  imprint pages go on lanternlearn-site (D327).
- **Learning platform:** learn.lanternlearn.com for every imprint (D13).
- **Imprints:** Rocket & Raven for STEM and coding; Fox & Fern for phonics,
  reading, math and life skills (D300). Write "Fox & Fern" in user-facing
  text; domains, mailboxes and repo names keep "foxandfernbooks" (D313).
- **Holly & Hare is sunset.** hollyandhare.com redirects to lanternlearn.com
  (D103). Do not add it back to menus, the family bar or the catalog.
- **KDP is gone for good.** The account was terminated in May 2026 and a new
  one is not allowed. Never plan around KDP or print books (D89, D104).
- **Courses only** (D102). No books, print products or mailed items (D1).
- **Publisher identity:** chrisbrockllc.com everywhere, never ChrisBrock.io.
  Legal name "Chris Brock LLC dba Lantern Learn". App id
  `com.chrisbrockllc.lanternlearn` (D140).
- **Contact and sender:** hello@lanternlearn.com (D107, D393).

## 2. Price and access

- **Every course is free, start to finish**, Code Crew included (D5, D106).
- **Never call anything a preview, sample, free week or trial.** Copy says
  "100% free" (D138).
- **Every week opens without signing in.** Signing in only saves progress
  (D139).
- **Paid products need Chris.** The only paid product planned is the ESA
  printable pack at $15 per pack per student, and the store stays hidden until
  its Stripe price is set (D148 to D153). Any new price, discount, paid tool or
  paid generation is a money decision (D445).

## 3. Catalog direction

- **Launch and users first;** new courses are applied STEM, coding and
  computers first (D285; Chris 2026-10-11).
- **Kindergarten through high school, plus adults** (D202, D168). Grade bands:
  K-2, 3-5, G6-8, G9-12, adult.
- **Rocket and Raven stay in K-8.** High school uses Comet, Wren and Nova
  (D174, D225).
- **Every new course is built to this checklist:**
  - At least 10 minutes a day, every day (D123). Length may be set in weeks or
    hours but is never thin (D341).
  - `released_on` is set; the course opens at midnight Eastern on a Release
    Tuesday (D337, D342). Revisions add an `updates[]` entry (D340).
  - Registered in `BUNDLED_WORKBOOK_SLUGS` (D167) and given a cover (D435).
  - Coming page, catalog card, feed and sitemap made with
    `scripts/rebuild/add-coming-course.mjs` (D433), and lanternlearn.com
    course pages regenerated from the platform (D158).
  - Sources added to `standards/sources.json` in the same PR (section 4).
- **Show "Coming soon", never "Live now"** (D315). Never post about a course
  before it opens.
- **Parked ideas** go in `roadmap.md` under "Parked for later" (D378).

## 4. Course content

- **Sources:** all educational content comes from sources in
  `standards/sources.json`. Read it before writing or changing content. Add a
  new source, with its license, in the same PR. Never delete it or move it
  (D306, D308, D309, D406; project instruction 2026-10-12).
- **Never invent facts, sources, standards codes or citations.** If it can't
  be verified, leave it out and say so (CLAUDE.md). Story fiction may only
  state real facts already sourced elsewhere in the catalog (D246).
- **Licenses:** adapt NonCommercial material with credit; keep ShareAlike
  material in marked blocks; NoDerivatives material is linked, never adapted
  (D307). MDN Web Docs are cited for facts only, never copied (D434).
- **Standards wording:** say a course "covers" a framework's ideas. Never say
  "aligned to", never imply an AP course or affiliation (D177).
- **Answers are computed and checked,** never typed by hand: math uses the
  mathviz helpers (D249) and code runs through `check-code.mjs` (D230 to D235).
- **Lesson completion** counts at 70% correct, with more tries allowed (D420).
  Streaks use Eastern time (D421).
- **Multiple-choice options** show in a stable shuffled order (D131).
- **Kid word lists:** money words stay out of kid content, so coin and dollar
  standards are skipped (D250, D455). Words like "blood" are allowed only
  where `WORD_EXCEPTIONS` lists the course (D142).
- **Phonics:** name a sound by its key word, never with slash notation, since
  narration can't say a lone phoneme (D241).
- **No URLs in lessons.** Grown-up notes name outside sites in words only, with
  an under-13 privacy line where the site needs one (D376, D377, D381).
- **Reading level:** use vocabulary expected at the band's lowest grade and one
  action per sentence in instructions (D448).
- **US English only,** everywhere, forever (D325; CI test blocks regressions).
- **Printable PDFs** are US Letter only (D450).
- **Narration** uses one voice, ElevenLabs "Sparkles for Kids", for every
  imprint (D449). Buying credits for new narration is a money decision.

## 5. Marketing and social

- **Round numbers** in marketing: "15+ courses", "nearly 20", never exact
  counts (D147).
- **Every post goes to every connected Metricool channel** (Instagram,
  Facebook, Pinterest). Instagram says "Link in bio"; Facebook carries the real
  link (Chris 2026-10-15). Pinterest uses the existing boards (D368).
- **What posts without asking:** template posts (figure series, release
  sequence, countdowns) are scheduled directly (D339). Any new kind of post,
  and every awareness-date batch, goes in "for review" with one card per batch
  (D405). Launch posts in other channels (Reddit, TpT, Facebook groups) are
  drafts until Chris says go.
- **AI-made media** carries the AI label on Instagram and Pinterest (D369).
- **Blog posts** need a hero image and alt text; the build fails without them
  (D332). STEM and coding posts use Rocket, Raven and Nova; privacy, screen-time
  and course-choice posts use character-free art (D334).
- **Release cadence:** Release Tuesdays, Wednesday figure posts; awareness
  posts move around them (D337, D405).

## 6. Apps

- **Free, no ads, no tracking** (D132 to D137). App mode loads no analytics,
  store or checkout, and links out sit behind a parental gate (D137). Apple
  Kids Category 6-8 (D135).
- **Apple marks** follow Apple's marketing guidelines (D414).
- **apps-v1 merges publish.** Any merge touching `apps/` or `packages/`
  publishes a Dewli preview update, and every green main redeploys Dewli's
  website. Treat those merges as publishing (D441, D442).

## 7. Repos, merges and deploys

- **GitHub (cbrock84) is home; GitLab is an automatic backup.** Never push to
  GitLab by hand (Chris 2026-11-27, D443).
- **Work on `claude/*` branches and open a PR.** Merge PRs once they are ready
  and green (Chris 2026-10-10), unless the merge deploys (section 0).
- **Which merges deploy:**
  - rocket-and-raven-press `rebuild/2026-11-18-full` is the learning site's
    production branch; merging into it deploys.
  - lanternlearn.com and the Pages projects deploy only by a manual
    `wrangler` deploy (`npm run build:release` for lanternlearn.com); Cloudflare
    Git builds are off, and turning them on needs a card (D444).
  - Merging to main in lantern-ui, lanternlearn-site and the redirect repos
    deploys nothing by itself (D444).
- **Every production deploy** records its deployment id and the rollback id in
  `decisions.md` (D416 onward).
- **Preview first.** Build on a branch, test on the preview, then send the
  deploy card (D400).
- **Rebuild parity:** nothing on the live sites may go missing in a rebuild;
  re-test means a full end-to-end pass over every page and route (Chris
  2026-11-22).

## 8. Video and animation

- Load the `video-expert` skill first for any video or animation task and
  follow its routing table, sources and checklist. End each video deliverable
  with "Ship it, or change it?" (project instruction 2026-12-16).
- Paid generation (Higgsfield, ElevenLabs credits) is a money decision.
