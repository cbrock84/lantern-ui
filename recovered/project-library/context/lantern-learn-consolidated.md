# Lantern Learn: consolidated context

As of 2026-10-04. Sources: 8 repos (cbrock84), 3 prior Claude sessions, Gmail, Canva, Drive, Notion, Stripe, Cloudflare, Resend, Make, Metricool. Everything was read-only. Detailed source reports are in [sources/](sources/). Claims marked *(inferred)* are not stated in any source.

## 1. Bottom line

- **Revenue to date: $0, as far as can be verified.** Stripe (Chris Brock LLC) has $0 balance and no brand charges in the last 100. There are no KDP royalty amounts or sales reports. Chris said "there are no paid customers yet" on Jul 30.
- **KDP is closed regardless.** Amazon terminated the KDP account on 2026-05-21 over alleged imitation on the Summer Bridge 2nd to 3rd title. The appeal was rejected 05-22: all titles removed, no royalties paid, **no new KDP account allowed**. So D89's "rebuild Science Launch covers before KDP" has no publishing path on Amazon.
- **All courses are free.** `FREE_ACCESS_MODE = true` (rocket-and-raven-press `src/lib/entitlements.ts:17`). Stripe prices exist but are dormant (D5).
- **Audience is near zero.** Pinterest had 1 follower and 4 impressions in July. No Resend broadcast has ever been sent. rocketandraven.com was robots-blocked (05-25) and courses.rocketandraven.com set noindex (07-27).
- **Known recurring costs:** Resend Marketing Pro $40/mo (account shared with other brands), ElevenLabs Creator $220/yr. Cloudflare, Canva, Metricool and Ahrefs costs are unknown. Claude session spend on this work was about $4,850.

## 2. Business structure

**Chris Brock LLC dba Lantern Learn** (D72). Umbrella "independent educational publisher" with three imprints. Support: hello@lanternlearn.com (D73). Email sender "Lantern Learn" (D71).

| | Rocket & Raven | Fox & Fern Books | Holly & Hare |
|---|---|---|---|
| Lane | STEM and coding | Everyday workbook practice | Gifted and test prep, critical thinking |
| Audience | K to G6+ (sites say K-5 or ages 5-12) | Pre-K to G6, ages 4-11 (D91) | G3-5, ages 8-11 |
| Domain | rocketandraven.com | foxandfernbooks.com | hollyandhare.com |
| Cast | Rocket (boy, D101), Raven (Black girl), Nova (AI drone, she/her, D86) | 13 Tomorrow Trail animals led by Ferris the Fox, incl. Lucy the Ladybug (D54) | None by design (D14) |
| Live product | Code Crew K, G1, G2, G3 courses (12 weeks each) | Tomorrow Trail K→1 course (12 stops, 13 intro videos) | Nothing |
| Planned | Code Crew G4, G5, G6+; Science Launch K-G5; Builder's Lab; Astronomy Year (all empty scaffolds) | Tomorrow Trail for 6 more grade bands | Gifted Puzzle Prep G3-5; three more named series |
| Fonts | Orbitron, Inter | Fredoka, Nunito | Cardo, Crimson Text, Inter |
| Palette | Bible: orange lead, cyan accents. lantern-ui skin: blue `#3aa9ff` lead (conflict) | `#D77939`, `#752E17`, `#527143`, cream | `#1A2C4F`, `#F1EEE2`, `#214A35`, `#C9A859`, `#BB3939` |

Lantern Learn base: cream `#faf6e9`, navy `#0a1626`, copper `#a73b04`, gold `#e7c988`; Cinzel and Inter.

## 3. Timeline

| When | What |
|---|---|
| 2026-04 | KDP pipeline built (Make scenarios, kdp-admin-dashboard, ops-api scaffold). Four marketing sites launched. Resend domains verified. |
| 04-28 to 04-30 | Fox & Fern Summer Bridge paperbacks live on KDP, Pre-K→K to 4→5. |
| 05-21 / 05-22 | KDP account terminated; appeal rejected; permanent. |
| Late May | Pivot to digital PDFs; Summer Bridge renamed Tomorrow Trail (05-29). |
| June | Pivot to online courses on the Rocket & Raven platform. Code Crew G1/G2 JSON authored. Work paused 06-26. |
| Jul 27-31 | Chris: "Courses only... digital only... retire anything KDP related", archive PDFs, prioritize Rocket & Raven. ops-api and kdp-admin-dashboard retired. Code Crew K and G1 built. |
| Sep 23-29 | Main session (about $4,758): D1-D101 logged. learn.lanternlearn.com becomes the shared platform (D13, 09-25). lantern-ui design system v0.2.x across all sites. Tomorrow Trail K→1 built and listed. Character continuity and art fixes. 9 sourced blog posts. Science Launch covers redone in Canva. |
| Sep 29 04:25 | Session stopped, waiting on Chris to approve the Science Launch G2-G4 covers. |

## 4. Repos

| Repo | Role | State |
|---|---|---|
| lantern-ui | Shared Astro components, `decisions.md` (D1-D101), standards, 3 bibles | Working, v0.2.1. All sites pin `63c9bd7`. |
| rocket-and-raven-press | **The shared course platform**, learn.lanternlearn.com. Astro 4 SSR on Cloudflare Pages; 7 KV, 2 R2, Resend, dormant Stripe, 10 cron jobs | Working. 5 of 16 courses live; 11 are scaffolds with sales copy only. |
| rocketandraven-site | R&R marketing site, pulls the platform catalog at build | Working; catalog snapshot (09-25) is missing Tomorrow Trail. |
| foxandfernbooks-site | F&F marketing site | Working; all 7 books "coming soon"; covers and samples hosted on catbox.moe. |
| hollyandhare-site | H&H marketing site | Working; no 404 or terms page; its "Courses" link shows zero H&H courses. |
| lanternlearn-site | Umbrella marketing site | Working; stale copy ("waitlist" for a live course, "Enroll today", "books"). |
| lanternlearn-ops-api | FastAPI KDP ops backend | **Retired** July; never deployed; all stubs. |
| kdp-admin-dashboard | React KDP admin on Worker `kdp-admin` (admin.lanternlearn.com) | **Retired** July; localStorage only; README says tear down Worker and revoke its Anthropic key. Worker still exists (modified 09-29). |

No other repos relate to these brands. vibld/vibld was attached to the main session but Chris said to ignore it. games-v1 and apps-v1 are unrelated *(inferred from session metadata)*.

## 5. Revenue and viability by initiative

| Initiative | Revenue evidence | Costs | Viability read |
|---|---|---|---|
| **KDP paperbacks** (F&F Summer Bridge, planned Science Launch, Puzzle Prep, Code Crew G3) | Live about 3.5 weeks; $0 verifiable; no royalties paid after termination | Author copies (amounts not read); Make scenarios inactive | **Not viable.** Account permanently banned; no new account allowed. Sunset fully. |
| **kdp-admin-dashboard, ops-api** | None | Worker `kdp-admin` still deployed; Anthropic key on it | **Sunset.** Archive repos, delete Worker, revoke key. |
| **Code Crew courses** (R&R) | $0. July session said G3 and K were "selling", but Stripe shows no brand charges and courses went free (D5). RR_PURCHASES KV not read. | ElevenLabs, Workers AI audio (~$21), Higgsfield credits | Only path with built product and payment code ($19/course, $69 5-pack, $149/yr pass, $15/mo). Unproven: no buyers, no audience, never charged. |
| **Tomorrow Trail** (F&F) | $0; free by design (D10) | Higgsfield video, ElevenLabs voices | No revenue model defined. Built as a free funnel *(inferred)*. |
| **Science Launch** (R&R) | $0 | Canva cover work | Covers exist; no course content; print path dead. |
| **Holly & Hare** | $0 | Site only | Nothing built beyond the site. Cheapest to sunset. |
| **Lantern Learn umbrella and blogs** | $0 | Resend $40/mo (shared) | Supports the others; no own revenue path (wholesale@ mailto only). |
| **Social (Pinterest, IG)** | 1 follower, 4 impressions | Metricool, Make | Effectively not started; Make Pinterest auth broken (D74). |

## 6. Open items

**Waiting on Chris**
1. Which initiatives to sunset (see the D102 question in the thread).
2. Science Launch G2-G4 Canva covers: approve, move title lower, or discard. They are unsaved drafts in "Archive (off-model)". Given the KDP ban, their only use would be course cover art.
3. Next course to build (earlier order: G4, G5, G6+, then Science Launch).
4. Whether to turn on paid access (flip `FREE_ACCESS_MODE`).
5. Re-authorize Make Pinterest (D74); create IG, FB, TikTok accounts.
6. Tear down Worker `kdp-admin` and revoke its key; archive the two retired repos.

**Unverified state**
- rocket-and-raven-press #67 (Code Crew art) merged 09-29; live check never done.
- Scheduled check-in trigger `trig_01KX5tmCG6JSuMQF1yeCDcRC` may still exist.
- Repo secrets from July (ELEVENLABS_API_KEY, CLOUDFLARE_API_TOKEN, RR_SITE_DEPLOY_HOOK) unconfirmed.

**Inconsistencies to fix if kept**
- Standards say F&F is Pre-K-G5; D91 says Pre-K-G6.
- R&R lantern-ui skin leads blue; bible and D90 say orange.
- Unverified claims on sites: "reviewed by educators and families", "authored with classroom science teachers", "Each cover lists its Common Core alignment". These break the never-invent-facts rule.
- R&R FAQ contradicts itself on needing a device. Code Crew 5-pack advertises K-G4 but G4 is empty.
- F&F site shows Tomorrow Trail K→1 as "coming soon" while the course is live and free.
- Platform and rocketandraven.com share GA4 `G-0ZZP354M0K`.
- Support addresses differ between platform (hello@lanternlearn.com) and R&R site (hello@rocketandraven.com).
- `decisions.md`: D80, D81, D90, D99, D101 integrated but still "Decided"; entries out of order.

## 7. Key IDs

- **Cloudflare** (Chris Brock LLC, `860ca208a567958b70703647fb8d2189`): Pages `rocket-and-raven-courses`; Workers `lanternlearn-api`, `kdp-admin`, `lantern-newsletter`; R2 `lanternlearn-assets`, `rocket-and-raven-pdfs`, `rocket-and-raven-media`, `rocket-and-raven-kv-backups`.
- **GA4:** lanternlearn `G-GLBH0QXT52`; platform and R&R `G-0ZZP354M0K`; F&F `G-HYXX2PS98H`; H&H `G-QZBN1Q4MKP`.
- **Canva:** F&F brand kit `kAHIuXNobTQ`; Archive (off-model) `FAHWiS7ANzE`; KDP Publishing Pipeline `FAHG-eRm6KA`; Science Launch covers G2 `DAHH4VqffAQ`, G3 `DAHH4ffWm18`, G4 `DAHH4cX5jLY`; Puzzle Prep G3-5 `DAHH4ecy3Yc`, `DAHH4TFhCXs`, `DAHH4ZMj3ds`.
- **Notion:** Lantern Learn hub `3548f9e9-8036-81cd-b875-d6536c93497b` (Books, Manuscripts, Courses, Series, Blog databases).
- **Stripe:** Chris Brock LLC `acct_1CSbzJCwwyBfQxie`.
- **Make:** Pinterest queue `4699536`; KDP pipeline `4679077`, `4679093`, `4679263`, `4679268` (all inactive).
- **Metricool:** brand `6238542`.
- **Decision log:** next number D102.
- **Prior artifacts:** [Portfolio Audit](https://claude.ai/artifact/2CJfvmxiNSVnkf3rb9NT7M), [Design System](https://claude.ai/artifact/KKpN3Q1HCVQW3HyNCEuq2F), [Art Review](https://claude.ai/artifact/NKbH9AqcH1HqEZMPzrGgX8), [Voice Auditions](https://claude.ai/artifact/AKvLNSgTrnumoWacKHo6F1), [Meet Lucy](https://claude.ai/artifact/Echvg7ypkTPQMdiTRCySWg).

## 8. Coverage gaps

- The Sep 23-28 part of the main session transcript was not read line by line; `decisions.md` covers its decisions.
- RR_PURCHASES KV contents, GA4 traffic numbers, Amazon author-copy amounts and Notion page bodies were not read.
- About 60 plugin connectors failed (proxy 403); the main Canva, Gmail, Drive and Notion connectors worked.
