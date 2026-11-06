# Lantern Learn repos: findings (read-only analysis, 2026-10-04)

Scope: `/home/claude/lantern-ui`, `/home/claude/lanternlearn-site`, `/home/claude/lanternlearn-ops-api`, `/home/claude/kdp-admin-dashboard`. Paths below are relative to `/home/claude/`. Nothing was modified.

Git state is the same in all four. The checked-out branch `claude/project-thread-twihyv` is at the same commit as `main` and `origin/main`, and the working trees are clean. Every repo has exactly these branches: `main`, `claude/project-thread-twihyv`, `remotes/origin/main` and `remotes/origin/claude/project-thread-twihyv`. The GitHub owner is `cbrock84`.

---

## 1. lantern-ui (`@lanternlearn/ui` v0.2.1)

- **Purpose:** this is the central repo. It holds:
  - the shared Astro component package used by the 4 marketing sites and the learning platform;
  - the decision log (`decisions.md`);
  - the content standards (`standards/`);
  - the imprint bibles (`bibles/`).
  
  Sources: `lantern-ui/CLAUDE.md`, `lantern-ui/README.md`, decision D12.
- **Stack:**
  - TypeScript/Astro components with a peer dependency on astro ^5 and tailwindcss ^3.4, plus @tailwindcss/typography.
  - Node >=22.18.
  - Tests use `node --test`: unit tests, plus a fixture Astro site built from the packed tarball (`lantern-ui/package.json`).
  - CI runs both test suites on pushes to main and on PRs (`lantern-ui/.github/workflows/ci.yml`).
- **Deploy:** not deployed itself. Sites install it from git, pinned to a commit. All 4 site repos pin `63c9bd787c…` (v0.2.1, `*/package.json`). There is no source drift between `63c9bd7` and HEAD in `src/`, `tailwind-preset.mjs` or `package.json`; later commits only touch the docs.
- **Exports** (`lantern-ui/README.md`, `lantern-ui/src/*`):
  - **Site list:** `FAMILY`/`familyExcept` (`src/network.ts`). It lists 4 sites: lanternlearn.com (umbrella), foxandfernbooks.com, hollyandhare.com and rocketandraven.com.
  - **Brand system:** `BASE`/`SKINS`/`PLATFORM`/`coursesFor` (`src/brand.ts`). `PLATFORM` points at learn.lanternlearn.com `/courses`, `/login` and `/dashboard`. Platform imprint ids are `rocket-and-raven`, `fox-and-fern` and `holly-and-hare`.
  - **Article schema:** `articleSchema` (`src/content.ts`). It supports sources, relatedSites and an optional `requireSources`.
  - **JSON-LD:** `src/jsonld.ts` provides Organization (with parent/sub organizations), BlogPosting with citations, and BreadcrumbList.
  - **Phone menu:** `initMenu` (`src/menu.ts`, D63).
  - **Components:** SiteLayout, ArticleLayout, SeoHead (GA4, verification tags, theme variables), SiteHeader, SiteFooter, FamilyBar, FamilyLinks, SourceList, ArticleCard.
  - **Tailwind preset:** `tailwind-preset.mjs`.
- **Design tokens** (`src/brand.ts`):

  | Brand | Fonts | Colours | Radius / mode |
  | --- | --- | --- | --- |
  | Lantern Learn base (`src/brand.ts:36-56`) | Cinzel wordmark, Inter UI | bg `#faf6e9`, text navy `#0a1626`, accent `#a73b04`, bar/footer navy with `#e7c988` accents | n/a |
  | Rocket & Raven (`src/brand.ts:101-118`) | Orbitron display, Inter body | brand `#3aa9ff`, accent `#ff8a3a`, bg `#0b1226` | radius 6, dark |
  | Fox & Fern (`src/brand.ts:119-136`) | Fredoka display, Nunito body | brand `#527143`, accent `#b5541a`, bg `#fdf3ea`, text `#6e3618` | radius 18 |
  | Holly & Hare (`src/brand.ts:137-154`) | Cardo display, Crimson Text body | brand `#214a35`, accent `#1a2c4f`, bg `#f1eee2` | radius 4 |
- **State:** working. v0.2.0 added the design system (D57-D60) and v0.2.1 added the phone menu (D63). Nothing is stubbed and there are no TODO/FIXME markers in `src/` or `test/`.
- **Commit history:** 68 commits in total. The first is `09c9f88` (2026-09-23). The last 15:
  ```
  141dd66 2026-09-29 Decisions: log D99-D101; D80, D81 and D98 progress (#42)
  70e138b 2026-09-28 Log D85 to D95 (character continuity audit); bibles follow D86, D91, D92 (#41)
  9275987 2026-09-28 Log D81 to D84: Code Crew art scope (#40)
  9df3caf 2026-09-28 Log D77 to D80; Bennie/Bruce swap in the bible; no shape-built characters (#39)
  fd4fd9a 2026-09-27 Mark D76 done (nine parent guides live) (#38)
  f56e163 2026-09-27 Log D74 to D76 (social plan, Pinterest boards, blogs next) (#37)
  3ac582a 2026-09-27 Mark D70 to D73 done (#36)
  df49b15 2026-09-27 Log D70 to D73 (certificates, email sender, operator line, support address) (#35)
  d53ac6c 2026-09-27 Mark D59, D62 to D67 and D69 done (#34)
  63c9bd7 2026-09-27 Phone menu button in SiteHeader (D63), v0.2.1; log D66 pick and D69 (#33)
  d047d3a 2026-09-27 D62 supersedes D59's lanternlearn.com menu (#32)
  6682083 2026-09-27 Log D62 to D68 and close D48, D51, D52, D55 (#31)
  58c3754 2026-09-27 Mark D60 and D61 done, record D59 progress (#30)
  6d0f345 2026-09-27 Log D61 (list Tomorrow Trail) and D60 progress (#29)
  943cc18 2026-09-27 Design system v0.2.0: Lantern Learn base, imprint skins, family bar (D57-D60) (#28)
  ```

## 2. lanternlearn-site (lanternlearn.com)

- **Purpose:** marketing site for the Lantern Learn umbrella brand.
- **Stack:**
  - Astro ^5.1, Tailwind 3, @astrojs/sitemap and @astrojs/rss.
  - `@lanternlearn/ui` pinned to `63c9bd7` (`lanternlearn-site/package.json`).
  - Static output with `site: https://lanternlearn.com`. The sitemap leaves out `/blog` while the blog has no published post (`astro.config.mjs`).
- **Deploy:** the repo contains no deploy config (no wrangler file).
  - `privacy.astro:93` says "Cloudflare hosts and protects this site".
  - `.gitignore` lists `.wrangler`.
  - The exact mechanism (likely Cloudflare Pages git integration) cannot be confirmed from the repo.
- **Pages:** `/` (index), `/about`, `/imprints`, `/contact`, `/methodology`, `/privacy`, `/blog`, `/blog/[slug]`, `/rss.xml`.
- **Robots:** `robots.txt` disallows `/admin`.
- **Site config** (`src/site.ts`):
  - **Nav:** Imprints, Courses (learn.lanternlearn.com/courses), For parents (/methodology), Blog, About, plus a "Browse courses" CTA.
  - **Contact:** hello@lanternlearn.com.
  - **Social:** Pinterest `pinterest.com/lanternlearn/`.
  - **Analytics:** GA4 `G-GLBH0QXT52`.
  - **Verification:** Google, Bing and Pinterest verification codes are set.
- **Content:**
  - 3 blog posts, all dated 2026-09-27, author "Lantern Learn", with sources from the AAP, HealthyChildren, FTC and WHO (`src/content/blog/*.md`, D76):
    - `how-to-choose-an-online-course-for-your-kid`
    - `kids-privacy-online-coppa-explained-for-parents`
    - `screen-time-that-counts`
  - The home page fetches the Fox & Fern RSS feed at build time for its "Latest from our imprints" section (`src/pages/index.astro:44`).
- **Other contacts:** wholesale@lanternlearn.com (group licensing) and press@lanternlearn.com (`about.astro`, `contact.astro`).
- **State:** working, but some copy is stale (see Gaps). The README is a one-line stub (`lanternlearn-site/README.md`).
- **Commit history:** 62 commits, from 2026-04-30 (`8821ce6`) to now. The last 15:
  ```
  6352313 2026-09-27 Add the first three sourced parent guides to the blog (D76) (#9)
  488601b 2026-09-27 Blog in the menu (D62), phone menu via lantern-ui 0.2.1 (D63) (#8)
  58c6005 2026-09-27 Adopt lantern-ui v0.2.0 design system and D59 navigation (#7)
  a1281ac 2026-09-26 Merge pull request #6 from cbrock84/claude/lantern-learn-repo-analysis-71xqpz
  ab82814 2026-09-26 Move the lantern-ui pin to 607ca1b (D40)
  b97b7e5 2026-09-24 Merge pull request #5 ...
  d0259f1 2026-09-25 Point platform links at learn.lanternlearn.com (D13)
  19063c4 2026-09-23 Merge pull request #4 ...
  5821802 2026-09-23 Point to the shared Lantern Learn working rules and decision log
  a840f2c 2026-09-23 Merge pull request #3 ...
  917f716 2026-09-23 Keep the empty blog index out of the sitemap
  2b0783b 2026-09-23 Keep one Organization JSON-LD node on pages that supply their own
  372079b 2026-09-23 Migrate to @lanternlearn/ui shared layout and add blog structure
  a051be4 2026-09-23 Merge pull request #2 ...
  614cb5b 2026-09-23 Add Rocket & Raven courses CTA and update print-era copy
  ```

## 3. lanternlearn-ops-api (RETIRED)

- **Status:** the README marks it RETIRED (July 2026): "a scaffold only … never deployed, and never wired to any client". It was retired with the KDP paperback line "when the Lantern Learn business moved to digital-only online courses in July 2026" (`lanternlearn-ops-api/README.md:3-5`).
- **Intended purpose:** a FastAPI backend behind `admin.lanternlearn.com` for:
  - catalog CRUD;
  - scheduled jobs: KDP sales-rank scrapes, Pinterest queue refill, weekly catalog audit;
  - long-running "runs": cover regeneration, metadata rebuild, AI image cleanup, batch upload.
- **Stack:**
  - Python >=3.11, FastAPI, SQLAlchemy 2 (SQLite by default), pydantic-settings, APScheduler, httpx, boto3, structlog, ULID (`pyproject.toml`).
  - Auth is a single shared bearer token (`app/auth.py`).
- **Intended deploy:**
  - DigitalOcean Droplet `kdp-runner-01` (1 vCPU / 2 GB, `deploy/lanternlearn-ops-api.service:24`).
  - systemd + uvicorn on 127.0.0.1:8000.
  - Cloudflare Tunnel to `api.lanternlearn.com` (`deploy/cloudflared-config.yml`; the tunnel ID is still `TUNNEL_ID_PLACEHOLDER`).
  - DigitalOcean Spaces bucket `kdp-output-d2764c` in nyc3 (`.env.example`).
  - A webhook to a Cloudflare Worker `ops-callback.lanternlearn.workers.dev/runs`, HMAC-signed, with a dead-letter queue (`app/services/webhook.py`).
  - Resend audiences and a Make/Google Sheets Pinterest bridge (`.env.example`).
- **Endpoints:** all under `/v1`, all bearer-protected except `/v1/admin/health`.

  | Area | Endpoints |
  | --- | --- |
  | admin | `/health`, `/version`, `/system`, `/cron`, `/cron/{job}/pause`, `/cron/{job}/resume`, `/cron/{job}/run-now`, `/logs`, `/webhook-dlq` (`app/routers/admin.py`) |
  | catalog | `/summary`, `/books` (GET, POST), `/books/{id}` (GET, PATCH, DELETE), `/books/{id}/transition`, `/books/{id}/scrapes`, `/books/{id}/runs` (`app/routers/catalog.py`) |
  | imprints | list, get, stats |
  | series | list, get, books in series |
  | runs | list, get, create, cancel, logs, artifacts |
  | pinterest | `/queue` CRUD, `/refill` |
  | scrapes | list, `/timeseries`, get, `/run` |
  | email | `/audiences`, `/audiences/{id}`, `/audiences/{id}/subscribers`, `/summary` |
  | storybook | `/projects`, `/projects/{id}`, `/projects/{id}/sync`, `/sync-all` |

  - Book status machine: idea → staged → draft → review → live → archived (`app/routers/catalog.py:19-26`).
- **Jobs:** all ship paused, times in America/New_York (`app/scheduler/jobs.py`).
  - `kdp_scrape_daily`: 03:00 daily.
  - `pinterest_refill_daily`: 06:00 daily.
  - `catalog_audit_weekly`: Sunday 09:00. It emails the owner's address, which is hardcoded at `jobs.py:51`.
- **Data model** (`app/models/__init__.py`): Imprint, Series, Book (spec / price / kdp JSON, review_flags, status_history), Run, CatalogScrape (asin, sales rank, reviews, rating, list price), PinterestQueueItem, EmailAudience, StorybookProject, WebhookDeliveryDLQ.
- **Seed data** (`app/seed/from_kdp_review.py`): 4 imprints, 5 series and 18 books (details under Business structure). Imprint palettes were updated to match the bibles in D90 (commit `aa29b15`).
- **State:**
  - Every run handler is a stub: it sleeps and then succeeds with `stub: True` (`app/services/runner.py:76-98`).
  - Resend subscribers are stubbed (`app/routers/email.py:41`).
  - Storybook sync is a placeholder (`app/routers/storybook.py:39`).
  - `services/spaces.py` is never called.
  - Tests: `tests/test_health.py` has 8 tests.
- **Commit history** (4 commits):
  ```
  aa29b15 2026-09-28 Seed imprint data from the bibles (D90) (#2)
  0d978d6 2026-07-27 Merge pull request #1 from cbrock84/claude/lantern-learn-review-9bve8l
  63a30d2 2026-07-27 docs: mark project retired (July 2026)
  72623c9 2026-05-08 Initial commit: lanternlearn ops api source
  ```

## 4. kdp-admin-dashboard (RETIRED)

- **Status:** the README marks it RETIRED (July 2026), because all KDP paperback operations ended. Teardown instructions (`kdp-admin-dashboard/README.md`):
  - The deployment at `admin.lanternlearn.com` (Cloudflare Worker `kdp-admin`) "can be torn down".
  - The secrets `BASIC_AUTH_USER`, `BASIC_AUTH_PASS` and `ANTHROPIC_API_KEY` should be revoked.
  - The repo does not show whether this has been done.
- **What it does:** a React 19 + Vite + React Router single-page app with 5 views (`src/App.jsx:21-27`).
  1. **Dashboard** (`KdpDashboard.jsx`): a "pipeline console" (Fetch Sources → Niche Select → Content Gen → Build PDF → Canva Cover). It manages educational source URLs and has a setup checklist.
  2. **Bulk Listings** (`BulkListingGenerator.jsx`): sends up to 10 niches to Claude and gets back KDP listings.
  3. **Pricing** (`PricingOptimizer.jsx`): KDP paperback print-cost and royalty calculator for Amazon US, UK and DE, with revenue projections.
  4. **Upload Assistant** (`UploadAssistant.jsx`): book library with KDP fields (7 keywords, 2 categories, specs, status pending/uploaded/live/rejected) and Claude-based optimizing of the title, subtitle, description and keywords.
  5. **Help** (`Help.jsx`).
- **Brands served:** Fox & Fern Books, Holly & Hare and Rocket & Raven, with per-imprint badges taken from the bibles (D90, `src/App.jsx:15-19`). Lantern Learn itself has no entry.
- **Data model:**
  - Browser `localStorage` only, scoped per imprint: `kdp-books:<imprint>`, `kdp-sources:<imprint>`, `kdp-pricing:<imprint>`, `kdp-last-imprint`.
  - Legacy `kdp-books` data migrates to Fox & Fern (`UploadAssistant.jsx:26-49`).
  - No D1, KV or R2. The Help page mentions D1/KV only as a future step (`Help.jsx:212`).
- **Integrations:**
  - **Cloudflare Worker** (`worker/index.js`): Basic Auth on every request, failing closed with 503 if the secrets are missing; `run_worker_first: true` (`wrangler.jsonc`).
  - **Anthropic proxy:** `POST /api/anthropic/messages`, model `claude-sonnet-4-20250514` hardcoded (`BulkListingGenerator.jsx:43`, `UploadAssistant.jsx:55`).
  - **Not connected:** there are no calls to KDP, the ops-api, Canva or Make. The checklist lists "CANVA_MCP_TOKEN", "Import Make blueprint" and "Deploy webhook server (Railway/Render)" as setup steps only (`KdpDashboard.jsx:476-487`).
- **Commit history** (9 commits):
  ```
  901028b 2026-09-28 Imprint badges follow the bibles (D90) (#3)
  92a77c3 2026-07-27 Merge pull request #2 from cbrock84/claude/lantern-learn-review-9bve8l
  ef404cf 2026-07-27 docs: mark project retired (July 2026) and replace template README
  77929e4 2026-04-21 Add /api/anthropic/messages proxy through Worker
  ae016e1 2026-04-21 Force Worker to run before static assets
  cda11c3 2026-04-21 Gate dashboard behind Basic Auth at the Worker layer
  ab1a924 2026-04-21 Per-imprint data scoping, imprint badge in header, and Help page
  362b85c 2026-04-21 Add Rocket & Raven imprint; readability + contrast QC sweep
  3a0848e 2026-04-21 Remove _redirects; wrangler.jsonc handles SPA routing (...)
  23c4da2 2026-04-20 Initial scaffold of unified KDP admin dashboard
  ```

---

## 5. Business structure

**Legal entity.** The platform's Terms, Privacy and Cookies pages read "operated by Chris Brock LLC dba Lantern Learn" (D72, `decisions.md:516-520`). Claude flagged that a dba is a legal registration, and the owner chose this wording anyway.

**Parent brand: Lantern Learn.**
- Positioned as an "independent educational publisher" of three imprints (`lanternlearn-site/src/site.ts` footerBlurb, `index.astro`).
- In JSON-LD the imprints get `parentOrganization` Lantern Learn (`lantern-ui/src/jsonld.ts:118-124`).
- Support address hello@lanternlearn.com, with mail on Microsoft 365 (D73).
- Emails go out under the sender name "Lantern Learn" (D71).

**Learning platform: learn.lanternlearn.com.**
- Shared by all imprints (D13). Live since 2026-09-25; courses.rocketandraven.com returns a 301 to it.
- The code lives in `rocket-and-raven-press`, which is outside this report's scope.
- Lantern Learn header and footer; each course page wears its imprint's skin (D47, D57).
- Catalog: 16 courses as of D61.

**Business model pivot.** Both retired READMEs say that in July 2026 the business moved to digital-only online courses and the KDP paperback line ended (`lanternlearn-ops-api/README.md:5`, `kdp-admin-dashboard/README.md`). Planned formats are:
- free online workbooks;
- an optional free PDF (US Letter only, D22);
- short stories readable on a tablet (D10).

### Rocket & Raven (rocketandraven.com)

- **Focus:** STEM and coding.
- **Audience:** standards §2 says "K through Grade 6+ (Code Crew, Science Launch)" (`standards/content-standards.md:32`); the lanternlearn-site card says "grades K-5" (`src/data/imprints.ts`).
- **Cast** (bible v1.0, D9):
  - Rocket: boy inventor, about 10-12.
  - Raven: Black girl explorer.
  - Nova: AI drone, she/her (D86).
- **Courses (Code Crew):** K, G1, G2 (12 weeks, published D29) and G3. Tap-only, no typing (D31). G2 includes the auto-pilot bug storyline (D32).
- **Print series:** Science Launch K-G5 and Code Crew G3 appear in the ops seed.
- **Pricing:** courses are free for now (`FREE_ACCESS_MODE`), with Stripe kept dormant (D5).
- **Logo:** option B, the two kids in a starry navy badge with an Orbitron wordmark (D66).

### Fox & Fern Books (foxandfernbooks.com)

- **Focus:** everyday workbook practice.
- **Audience:** Pre-K through Grade 6, ages 4-11 (D91; `bibles/fox-and-fern.md:24`).
- **Series: Tomorrow Trail Activity Workbooks.**
  - Seven grade-band books: Pre-K→K, K→1, 1→2, 2→3, 3→4, 4→5 and 5→6.
  - 12 "trail stops", each a week of 5 online days (D45).
  - K→1 is live and listed at `learn.lanternlearn.com/courses/tomorrow-trail-k1`, with QR links at `/trail/k1/stop-N` (D42-D46, D48, D61).
- **Cast:** 13 woodland characters (D24, D54, D77; see section 7).
- **Platform pricing:** free online (D10).
- **Old print series** (ops seed): Summer Bridge PreK→K through 5→6, and Story Time Bk 1 "Pinecone Mystery".

### Holly & Hare (hollyandhare.com)

- **Focus:** rigor-leaning gifted, test and critical-thinking prep.
- **Audience:** Grades 3-5, ages 8-11 (`bibles/holly-and-hare.md:21`).
- **Characters:** no cast or mascots (D14).
- **Series:**
  - Gifted & Talented Puzzle Prep G3/G4/G5.
  - Named on the site but undefined: Critical Thinking Lab, Common Core Test Prep, Advanced Math Adventures.
- **Courses:** none on the platform yet. The Courses link shows the full catalog with an "on the way" note (D64).
- **Disclaimer:** it must state that it is not affiliated with the CogAT®/NNAT® publishers.

### Titles, prices and identifiers

Paperback prices from the ops seed (`app/seed/from_kdp_review.py:113-197`, status "review", not live):

| Title | Price | Notes |
| --- | --- | --- |
| Summer Bridge PreK→K | $7.99 | 98 pp |
| Summer Bridge K→1 | $8.99 | KDP draft id `4KTWA50NKCZ` |
| Summer Bridge 1→2, 2→3 | $9.99 | |
| Summer Bridge 3→4, 4→5 | $10.99 | |
| Summer Bridge 5→6 | $11.99 | |
| Story Time Bk 1 "Pinecone Mystery" | $9.99 paperback / $4.99 Kindle | |
| Gifted Puzzle Prep G3/G4/G5 | $14.99 | |
| Science Launch K-G5 | $12.99 | |
| Code Crew G3 | $13.99 | |

**No ISBNs or ASINs appear anywhere in these four repos.** The schema has ASIN fields, but they are empty.

---

## 6. decisions.md digest (`lantern-ui/decisions.md`)

**Overview.**
- 101 entries, D1 to D101, with no gaps and no duplicates.
- Entries are out of order in the file: D19-D24 appear after D33/D36.
- The **"Open" table is empty** (`decisions.md:22-25`): nothing is waiting on the owner.
- Status counts: 49 Decided and 52 Done.

Format below: **Dn**: topic → choice [status].

**D1-D18**
- D1: Crew Recruit reward → drop the mailed sticker pack; use the digital diploma [Done].
- D2: GA4 → keep it, with the corrected privacy text [Decided].
- D3: Bundles (5-pack, subscription) have fewer courses than advertised → no discount; add an "unlocks as it ships" note [Decided].
- D4: CI not running → investigated; the workflow had been disabled and was re-enabled [Done].
- D5: R&R course pricing → free for now (`FREE_ACCESS_MODE`); Stripe dormant [Done].
- D6: Standardize the 4 sites → shared package `@lanternlearn/ui`; blogs get structure only [Done].
- D7: Parent feedback → stored per parent, emailed to SUPPORT_EMAIL, listed at /admin/feedback; parent pages only [Done, Claude default].
- D8: ElevenLabs narration → port it; every story day [Done].
- D9: R&R canon → Character Bible v1.0 (kids, not mascots) [Done].
- D10: F&F and H&H formats → free online workbooks, optional free PDF, tablet stories [Decided].
- D11: Draft standards and skeleton bibles now [Decided].
- D12: Log, standards and bibles live in lantern-ui [Done].
- D13: Platform at learn.lanternlearn.com, with a 301 from courses.rocketandraven.com [Done].
- D14: Holly & Hare stays mascot-free [Done].
- D15: F&F blog keeps the shared article style [Done].
- D16: Merge rocket-and-raven-press #40 [Done].
- D17: Claude drafts the feedback privacy text [Done].
- D18: Remove the Nike swoosh from character art with an AI edit [Done].

**D19-D24**
- D19: Don't tag v0.1.0; stay pinned to `7add6fe` [Done; superseded by D40].
- D20: Reading level → sentence caps per band, enforced by a test [Decided].
- D21: "Sparkles for Kids" voice for narration in every imprint [Decided].
- D22: PDFs in US Letter only [Decided].
- D23: Story length and structure table in standards §2 [Decided].
- D24: F&F cast = the 12 Tomorrow Trail characters [Done].

**D25-D44**
- D25: Merge the rules PRs [Done].
- D26: Merge the feedback privacy wording [Done].
- D27: Build Code Crew G2 weeks 2-12 [Decided].
- D28: G2 uses light pages with big type [Decided].
- D29: Merge and publish G2 [Done].
- D30: Drop CCSS SL.2.1 [Done].
- D31: G2 is tap-only, no text mode [Done, default].
- D32: G2 bug: `if steps over 4` should be `if height over 4` [Done, default].
- D33: Exercise audio → Cloudflare Workers AI Deepgram Aura-2, about $21, speaker `luna` [Decided].
- D34: Auto-record exercise lines and stories on publish [Done].
- D35: Auto-play on by default, with a switch [Decided].
- D36: Feedback waits until the question finishes [Decided].
- D37: Tomorrow Trail companion pages live on learn.lanternlearn.com [Decided].
- D38: The Tomorrow Trail cast covers all of F&F [Done].
- D39: TT time grade-banded (10-15 min for the youngest two bands, else 15-20); answers checked live; no page-count target [Decided, default].
- D40: Move the sites' lantern-ui pin [Decided]. This appears done: all pins are at `63c9bd7`.
- D41: Exercise-line reading level → leave for now [Done].
- D42: Next build → Tomorrow Trail [Decided].
- D43: K→1 first [Decided].
- D44: Stop 1 end to end, unlisted [Done].

**D45-D60**
- D45: Five online days per stop [Decided].
- D46: `/courses/tomorrow-trail-k1`, with `/trail/k1/stop-N` QR links [Decided].
- D47: Neutral Lantern Learn shell on the platform [Done].
- D48: Next → Stop 2; all 12 stops are now live [Done].
- D49: AI art for Stop 2, owner-reviewed [Done].
- D50: Same for Stops 3-12; Canva art preferred; 52 pictures approved [Done].
- D51: Intro videos are a HyperFrames + Higgsfield hybrid [Done].
- D52: Each character voices its own intro (ElevenLabs voices listed) [Done].
- D53: Videos in 16:9 and 9:16 [Decided].
- D54: Lucy the Ladybug joins the cast (kindness and feelings; voice Luna) [Decided].
- D55: One Higgsfield shot per intro [Done].
- D56: Videos hosted on R2 bucket `rocket-and-raven-media` [Done].
- D57: One Lantern Learn design system with imprint skins [Decided].
- D58: Warm-light base [Decided].
- D59: Family bar plus short menus [Done].
- D60: Build everything in one pass [Done].

**D61-D76**
- D61: List Tomorrow Trail in the catalog [Done].
- D62: Blog link in the menus [Done].
- D63: Phone menu button [Done].
- D64: H&H Courses link → full catalog until a course exists [Done].
- D65: Platform hero rewritten in the Lantern Learn voice [Done].
- D66: Logos → F&F transparent; R&R option B [Done].
- D67: No family bar on kids' pages; add a "Back to course" link [Done].
- D68: Close D48, D51, D52 and D55 [Done].
- D69: Ship empty blog links [Done].
- D70: Certificates name the imprint, with Lantern Learn as issuer [Done].
- D71: Sender name "Lantern Learn" [Done].
- D72: "Chris Brock LLC dba Lantern Learn" [Done].
- D73: Support address hello@lanternlearn.com [Done].
- D74: Social → Pinterest now; the owner creates IG/FB/TikTok [Decided]. **Blocked:** both Make Pinterest connections return 401 and need re-authorizing by the owner (`decisions.md:533`).
- D75: Pinterest boards by parent need (4 boards) [Decided].
- D76: Fill the blogs → 9 sourced guides [Done].

**D77-D101**
- D77: Bear renamed Bennie, bobcat renamed Bruce [Decided, being applied].
- D78: Voices stay with the animal [Decided].
- D79: Letter sounds as whole words only [Decided].
- D80: R&R art from the bible references; never shape-built [Decided; approved and integrated in #67].
- D81: Non-cast animals get generated art [Decided; integrated].
- D82: K robot → Nova [Decided].
- D83: Rewrite "Raven teaches a baby crow" [Decided].
- D84: Regenerate 8 Code Crew covers and heroes [Decided].
- D85: Per-character voices in lessons, about 300 lines re-recorded [Decided].
- D86: Nova is she/her and appears in G3 [Decided].
- D87: K diploma signatures as equals [Decided].
- D88: More off-model art fixed [Decided].
- D89: Archive off-model Canva designs [Decided]. Mentions "Science Launch covers rebuilt … before KDP".
- D90: Internal tools copy the bibles' imprint data [Decided]. Implemented in ops-api `aa29b15` and the dashboard `901028b`.
- D91: F&F is Pre-K-G6, ages 4-11, 7 books [Done].
- D92: Lucy is used in the course; bible roles updated [Decided].
- D93: Emails are imprint-neutral [Decided].
- D94: F&F favicon is a crop of the logo fox [Decided].
- D95: F&F blog images use Tomorrow Trail art in the repo [Decided].
- D96: Jacket patches are allowed [Done].
- D97: Use Higgsfield to edit the owner's art; sheets approved [Decided].
- D98: All Tomorrow Trail scenes updated; casts randomized [Decided]. Art is in rocket-and-raven-press #66 and foxandfernbooks-site #9.
- D99: Nova in K weeks 3, 4, 5, 7, 10 and 12 [Decided, #67].
- D100: Keep the waist-up crops in G1/G2 [Decided].
- D101: The K "Rocket" cards show the boy [Decided, #67].

**Open items:** none in the Open table. Effectively pending owner action:
- D74: Make/Pinterest re-auth.
- D74: owner to create the IG/FB/TikTok accounts.
- D88/D97: approval sheets. Progress notes don't say whether every sheet is approved; the Rocket & Raven sheets are approved, but D97 doesn't say whether the Tomorrow Trail result sheet is.

The next free number is **D102**.

---

## 7. Content standards and imprint bibles

### Content standards (`standards/content-standards.md`, Draft v0.1)

- **Principles (§1):**
  - Children are capable learners; never mock mistakes.
  - Build strategy, not memorized answers.
  - Short daily sessions; inclusive.
  - Never: weapons, bullying, mean humour, scary imagery, brand parodies, pop culture, corporate logos.
- **§2 audiences, sentence caps and lengths:**

  | Band | Sentence cap (words) | Day story (words) | Short story (words) |
  | --- | --- | --- | --- |
  | Pre-K | 6 | 10-20 | 150-300 |
  | K | 8 | 12-25 | 200-400 |
  | G1 | 10 | 15-30 | 300-500 |
  | G2 | 12 | 30-60 | 400-700 |
  | G3 | 15 | 40-80 | 600-1,000 |
  | G4-5 | 18 | 60-120 | 800-1,500 |
  | G6+ | 22 | 80-150 | 1,000-2,000 |

  §2 also has a table of words per screen, screens per story and illustrations.
- **§3 standards:** CCSS, NGSS and CSTA codes must be real and genuinely match the activity; omit any uncertain code.
- **§4 sources:** cited in frontmatter; priority order is standards bodies > government > peer-reviewed research > education organizations; never fabricate.
- **§5 child safety:**
  - No child accounts, no personal information typed by children, no analytics on kid pages.
  - Proposed: no external links and no chat on kid pages.
- **§6 read-aloud:** spell out symbols; "Sparkles for Kids" (ElevenLabs) for stories; Workers AI Aura-2 for exercise lines.
- **§7 art:**
  - Match the bible; never build characters from primitive shapes (D80).
  - No text or logos in generated art; alt text; WCAG AA.
  - Proposed: a person reviews AI art.
- **§8 formats:**
  - Workbooks: weeks and days; hint before showing the answer.
  - PDFs: free, readable in B&W, answer key, US Letter.
  - Short stories: on a tablet, with narration.
  - Articles: for parents, cited.
- **§9:** pre-publish checklist.

### Rocket & Raven bible (`bibles/rocket-and-raven.md` v1.0, transcribed from the owner's docx)

- **Brand belief:** "I can figure this out."
- **Style:** premium stylized 3D cartoon.
- **Rocket:** brown messy hair, orange round glasses, orange/white hoodie, utility belt, cargo pants, high-tops, rocket pack, tablet. Sayings: "Let's build it!" and others.
- **Raven:** twin puffs, orange headband, orange/white adventure jacket, explorer pack, wrist computer.
- **Nova:** she/her; a football-sized black drone with cyan accents and blue eyes; gives hints, never answers; not a robot and not a literal bird.
- **Educational formula:** 6 steps.
- **Colours:** orange lead with teal/cyan tech accents (bible lines 125, 203).
- **Missing:** no palette hex values and no fonts in the bible.
- **Art prompts** (`rocket-and-raven-art-prompts.md`): style and character prompt text; reference image `crew-v1.png`; D96 allows the jacket patches.

### Fox & Fern bible (`bibles/fox-and-fern.md` v0.2)

- **Voice:** warm and playful; instructions face the child.
- **Palette:** fox orange `#D77939`, auburn `#752E17`, fern `#5C8C44`/`#527143`, cream.
- **Fonts:** Fredoka and Nunito.
- **Cast (13):**

  | Character | Role |
  | --- | --- |
  | Ferris the Fox | reading |
  | Hazel the Hedgehog | writing |
  | Rosie the Rabbit | encouragement |
  | Lizzy the Lizard | science |
  | Bennie the Bear | math |
  | Oliver the Owl | logic |
  | Donnie the Deer | nature |
  | Riley the Raccoon | puzzles |
  | Samantha the Squirrel | facts |
  | Bruce the Bobcat | challenges |
  | Chris the Coyote | narrator |
  | Freddy the Frog | Friday review |
  | Lucy the Ladybug | feelings |

- **Tomorrow Trail structure:** 7 books, 12 stops, and 11 pages per stop in print, mapped to 5 online days.
- **To define:** core belief, sample phrases, illustration style, art prompts, short-story premise, F&F-specific "never" rules.

### Holly & Hare bible (`bibles/holly-and-hare.md`, skeleton v0.1)

- **Voice:** respectful and calm; never promises outcomes.
- **Palette:** navy `#1A2C4F`, cream `#F1EEE2`, holly green `#214A35`, gold `#C9A859`, berry `#BB3939`.
- **Fonts:** Cardo, Crimson Text, Inter.
- **Puzzle structure:** strategy explainer → worked example → warm-up/build/challenge → timed Challenge Set → answer key with reasoning.
- **Question types:** figure matrices, paper folding and rotation, verbal analogies, quantitative reasoning.
- **To define:** item-writing spec, difficulty calibration, illustrations, other series, stories.

---

## 8. Monetization

**Lantern Learn umbrella (lanternlearn-site)**
- No checkout or payment code.
- Revenue paths shown on the site: mailto group licensing at wholesale@ (`about.astro`, `contact.astro`).
- Release-alert sign-up posts to `https://learn.lanternlearn.com/api/notify`, falling back to a mailto link (`src/pages/index.astro:294-340`). The privacy page says the list is delivered through Resend.
- Analytics: GA4 `G-GLBH0QXT52` (`src/site.ts`), loaded by the lantern-ui SeoHead (`lantern-ui/src/components/SeoHead.astro:45-85`).
- Hosting: Cloudflare (`privacy.astro:93`). No costs are recorded.

**Learning platform / courses** (code in rocket-and-raven-press, outside these 4 repos)
- D5: R&R courses are free via `FREE_ACCESS_MODE`; Stripe wiring stays dormant.
- D3: 5-pack and subscription bundles exist, with an "unlocks as it ships" note and no discount.
- D10: F&F and H&H workbooks are free, with free PDFs.
- So no active revenue is evident.
- Content-production costs recorded in decisions:
  - Workers AI Aura-2 audio: about $0.03 per 1,000 characters, about $21 for 3 courses (D33).
  - Higgsfield: 35 credits per 5-second shot, about 420 credits for 12 intros (D55).
  - ElevenLabs: subscription cost not recorded.

**KDP print line (retired July 2026)**
- Prices: ops seed `Book.price` {paperback_usd, kindle_usd} (`app/schemas/__init__.py:95-97`), values in section 5.
- Sales tracking was designed but never built:
  - `CatalogScrape` (sales rank, reviews, rating, list price; `app/models/__init__.py:106-119`);
  - `/v1/scrapes/timeseries`;
  - `kdp_scrape_daily` job, a stub.
- There is no royalty or sales ingestion anywhere. The kdp-admin-dashboard has only a royalty calculator, with:
  - royalty = price × 0.60 − print cost;
  - print cost = $0.85 + $0.012/page (B&W) or $0.07/page (colour) (`src/views/PricingOptimizer.jsx:5-46`).

  Help.jsx:201 says these figures are "Amazon's published 2024 printing costs"; this was not verified. No real sales data is stored; the only state is localStorage.
- Hosting costs:
  - Planned DigitalOcean Droplet (1 vCPU / 2 GB) and Spaces; the README says it was never deployed.
  - Cloudflare Worker `kdp-admin`.
  - Anthropic API spend via the proxy.
  - No cost figures appear in the repos.

---

## 9. Gaps, TODOs and inconsistencies

1. **The standards contradict D91.** Fox & Fern appears as "Pre-K through Grade 5, ages 4 to 10" (`lantern-ui/standards/content-standards.md:33`), but D91 and the bible say Pre-K-G6, ages 4-11 (`bibles/fox-and-fern.md:24`).
2. **Stale daily time.** The standards say "Fox & Fern publishes 15 to 20 minutes a day" (`content-standards.md:160`) and the bible's "Established" section says "15 to 20 minutes a day" (`bibles/fox-and-fern.md:94`). Both conflict with D39's grade-banded 10-15 / 15-20 for the digital version; the bible explains this only further down (lines 110-122).
3. **Rocket & Raven skin leads with blue.** The skin's brand colour is cyan `#3aa9ff` with orange as the accent (`lantern-ui/src/brand.ts:107-109`). The bible (orange lead, lines 125, 203) and D90 ("leads with orange and cyan accents") say orange leads. The ops seed and dashboard were changed in D90; the lantern-ui skin was not.
4. **Display-font mismatch for Rocket & Raven.** The ops seed uses "Exo 2" with an Orbitron fallback (`lanternlearn-ops-api/app/seed/from_kdp_review.py:88-89`); the lantern-ui skin and the D66 wordmark use Orbitron.
5. **Lantern Learn brand data mismatch.** The ops seed has palette `#1A2230` / `#C9933C` / `#F0E7D7` and fonts Tiempos/Söhne (`from_kdp_review.py:32-39`). lantern-ui BASE and lanternlearn-site have navy `#0a1626`, copper `#a73b04`, gold `#e7c988` and Cinzel/Inter. D90 covered only the imprints.
6. **Series names and grades in the ops seed are outdated.**
   - "Summer Bridge" (`from_kdp_review.py:95`) versus the current series name Tomorrow Trail (D95 calls the Summer Bridge covers "old").
   - Code Crew listed as grades 3-5 (`:107-109`), versus live Code Crew K, G1, G2 and G3 courses.
   - The Summer Bridge description reads "K through 5→6" while `first_grade` is PreK (`:96-97`).
7. **The pivot conflicts with D89.** The retired READMEs say KDP paperback operations ended in July 2026, but D89 (2026-09-29) says Science Launch covers are "rebuilt … before KDP". Unclear whether print is coming back.
8. **D90 changed retired repos.** Both commits (`aa29b15`, `901028b`) went into repos whose READMEs say they won't run again.
9. **lanternlearn-site copy is stale.**
   - The Tomorrow Trail section says "Titles are still in progress: join the waitlist" (`src/pages/index.astro:215-219`), but K→1 has been live and listed since 2026-09-27 (D61).
   - "Enroll today" (`index.astro:143`) while courses are free (D5).
   - R&R described as "grades K-5" (`src/data/imprints.ts`) versus K-G6+ in the standards.
   - The about and privacy pages talk about selling "books" (`about.astro`, `privacy.astro` "sell our books"), versus the digital-only pivot.
   - The privacy page was last updated 2026-07-27 (`privacy.astro`).
10. **Unverifiable claims on the site, at odds with the never-invent-facts rule.**
    - `methodology.astro` says "Every title gets reviewed by a small panel of educators and a handful of families before it ships" and "every page maps to a named standard".
    - The home page says "tested with parents and teachers before it ships" (`index.astro:201`).
    - The repos contain no evidence for these claims.
11. **Blog posts aren't forced to cite sources.** lanternlearn-site defines the blog with `articleSchema(z, { defaultAuthor })` and no `requireSources: true` (`src/content/config.ts`), although standards §4 requires citations.
12. **Docs are thin or stale.**
    - The lanternlearn-site README is a one-line stub.
    - The lantern-ui README tells users to install `#7add6fe… # v0.1.0` (`README.md` "Using it in a site" step 1), but every site now pins `63c9bd7` (v0.2.1, D40).
    - D40 is still marked Decided although all four site pins have moved.
13. **Bible gaps.**
    - The Rocket & Raven bible has no palette hex values or fonts.
    - The F&F and H&H bibles have many "To define" sections: core belief, illustration style, art prompts, item-writing spec, short stories.
    - The standards are still "Draft v0.1" with several **Proposed** rules that are not yet approved (§3, §4, §5, §7).
14. **D74 is blocked.** The Make Pinterest connections return 401 and need the owner to re-authorize (`decisions.md:533`).
15. **ops-api has several broken or missing pieces.**
    - `deploy.sh` says it runs from GitHub Actions, but there is no `.github/` in the repo.
    - The README links a `LL_OPS_API_CONTRACT.md` that is not in the repo.
    - The Cloudflare tunnel ID is still a placeholder (`deploy/cloudflared-config.yml:10-11`).
    - The default `api_key="dev-only-do-not-ship"` means the API accepts that token whenever the environment variable is unset (`app/config.py:15`).
    - The CORS origin `"https://*.admin.lanternlearn.com"` will not match anything: Starlette's `allow_origins` needs exact origins or `*`; wildcard subdomains need `allow_origin_regex` (`app/main.py:68`).
    - `run_now` returns a "queued:…" string instead of a Run id (`app/scheduler/jobs.py:117`).
    - Every run kind is a stub (`app/services/runner.py:76-98`).
    - `services/spaces.py` is never used.
    - The owner's address is hardcoded as the audit recipient (`app/scheduler/jobs.py:51`).
16. **kdp-admin-dashboard has fake or incorrect logic.**
    - The pipeline "Run" button is fake: it waits 900 ms and reports "Started" without any network call (`src/views/KdpDashboard.jsx:231-237`). The server URL defaults to `https://your-server.com` (`:197`).
    - The UK and DE marketplaces reuse the USD print costs and only swap the currency symbol (`src/views/PricingOptimizer.jsx:5-14`).
    - The model id is hardcoded (`BulkListingGenerator.jsx:43`, `UploadAssistant.jsx:55`).
    - The owner's email is hardcoded in the sidebar (`src/App.jsx:75`).
    - Data lives only in localStorage.
    - The README says the Worker and its secrets (including `ANTHROPIC_API_KEY`) should be torn down and revoked; whether that happened can't be verified from the repo.
17. **Decision log hygiene.**
    - Entries are out of numeric order (D19-D24 sit after D36; D24 after D36).
    - Several "Decided" entries say their work is integrated or approved (D80, D81, D99, D101 "In rocket-and-raven-press #67"; D90, implemented) without being marked Done.
18. **Out of scope.** Platform code (Stripe dormant mode, `/api/notify`, the courses) lives in rocket-and-raven-press, and the imprint sites are separate repos; none of them are covered here.
