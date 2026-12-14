# Release backlog and slate

The source of truth for public dates is lanternlearn-site `src/data/releases.json`. This file holds the internal plan and the queue behind it.

## Slate (D338 recommended, 2026-10-27)
| Date | Kind | Release | sources.json keys | Preview post (Thursday) |
| --- | --- | --- | --- | --- |
| 2026-11-10 | site | How things work gallery: BUILT (lanternlearn-site #74, gated); release posts scheduled Oct 27, Nov 9, Nov 10, Nov 17 (how-things-work-gallery/calls.json) | figures already sourced per course | none |
| 2026-11-24 | unit | Why AI needs chips (AI and You 9-12) | 9th_12th_ai_literacy | 2026-11-19 "Why AI needs chips" |
| 2026-12-08 | course | Inside the Gadget 6-8 (CSEdWeek Dec 7-11) | 6th_8th_coding_cs (CSTA 2-CS-01, 2-CS-02), 6th_8th_science (MS-PS4) | 2026-12-03 "What's inside a smartphone?" |
| 2026-12-22 | figures | Noise canceling (Inside the Machine 3-5), pulse sensor (Body Lab 3-5), drone propeller pairs (Sports Physics 6-8), cube permutations (Statistics 9-12) | per course | none |
| 2027-01-12 | course | How the Internet Reaches You 9-12 | 9th_12th_coding_cs (CSTA 3A-NI-04 to 3A-NI-08) | 2027-01-07 |
| 2027-02-09 | course | Robots and Drones 6-8 | 6th_8th_coding_cs, 6th_8th_science (MS-ETS1, MS-PS2); add robotics sources first | 2027-02-04 |
| 2027-01-26 | course (short, about 4 hours, D341) | Build Your First Web Page 6-8: HTML and CSS with a text editor and a browser. PLANNED 2026-11-02 (site #81), D387 A approved 2026-11-03 | 6th_8th_coding_cs; ADD FIRST: WHATWG HTML Living Standard, W3C CSS, MDN Learn web development (CC BY-SA, link or marked blocks per D307), CSTA 2-AP rows | 2027-01-21 "What is HTML?" |

## Blog plan (Thursdays)
| pubDate | Post | Hero cast (D334) |
| --- | --- | --- |
| 2026-11-05 | Free coding courses for high schoolers | Comet and Wren (high school) |
| 2026-11-12 | Hour of AI at home: a free week of computer science in December | Rocket, Raven and Nova |
| 2026-11-19 | Why AI needs chips (unit preview) | Rocket, Raven and Nova |
| 2026-11-26 | Everyday machines to talk about at dinner (Thanksgiving) | Rocket and Raven |
| 2026-12-03 | What's inside a smartphone? (Inside the Gadget preview) | Rocket, Raven and Nova |
| 2027-01-14 | Strong passwords and two-step sign-in: a family guide (sources to add first: CISA Secure Our World, NIST SP 800-63B) | Rocket and Raven |
| 2027-01-21 | What is HTML? (Build Your First Web Page preview) | Rocket, Raven and Nova |
| 2027-01-28 | How a computer stores a photo: pixels, color and file size | Rocket, Raven and Nova |

## Social series
- SCHEDULED through 2027-01-20 (D339 C): Nov 4 coaster-hill, Nov 11 smoke-alarm, Nov 18 gear-bench, Nov 25 fridge-heat (scheduled 2026-10-27); Dec 2 capsule-toy, Dec 9 car-engine, Dec 16 bounce-tower, Dec 23 elevator-shaft, Dec 30 pin-lock, Jan 6 heating-curve, Jan 13 rain-gauge, Jan 20 signal-trip (24 more posts, scheduled 2026-10-27). IG carousel 15:00, FB carousel + Pinterest pin 15:30 ET, Pinterest board "Free Online Courses for Kids" until Chris makes "How Things Work for Kids". Slides: R2 launch-media/how-it-works/<name>-<n>.jpg; tool and payloads in figure-series/ (shot.cjs, meta.jsonl, calls.json). Jan 27 is TAKEN by the D383 3D car engine Reel (IG 15:00, FB+Pin 15:30; scheduled 2026-10-31). Next: Feb 3 onward needs new figures: candidates are the 2026-12-22 figure pack (noise canceling, pulse sensor, drone propeller pairs, cube permutations) once live; pick and schedule them by the Tuesday producer run of 2027-01-12.
- "How does it work?" every Wednesday from 2026-11-04, one live stepped figure a week (12 figures, so 12 weeks). Pinterest board "How Things Work for Kids" (Chris to create).
- CSEdWeek countdown Dec 1-11, one post a day with a free activity from Code Crew or AI Explorers.
- "Guess the gadget" Story poll: hold. Metricool Stories support is unconfirmed.

## Queue (after the slate)
Pull from the content-ideas reports. Applied STEM, with coding, software and computers first.

## Dec 22 figure pack (BUILT, press #148, gated to 2026-12-22)
noise-cancel (Inside the Machine 3-5), pulse-sensor (Body Lab 3-5), propeller-pairs (Sports Physics 6-8), cube-permutations (Statistics 9-12). Dated figures are served at learn.lanternlearn.com/figure/<name> (404 before release), not /figures/<name>. When the Jan 12 producer run picks these for the Wednesday series from Jan 27, point shot.cjs at /figure/<name>.

## Overnight 2026-10-27 status
- Built and gated: Nov 24 chips unit (press #146), Inside the Gadget 6-8 Dec 8 (#147), Dec 22 figures (#148), How the Internet Reaches You 9-12 Jan 12 (#149), Robots and Drones 6-8 Feb 9 (#150).
- Site: release gating (#76) and catalog sync (#77) merged. sources.json rebuilt (lantern-ui #157), 0 flags. Decisions D344-D365 logged.
- Jan 7 and Feb 4 preview blogs merged (site #78).
- Still needed: final art for Dec 8, Jan 12 and Feb 9 (D352, D358); D355 CSEdWeek approval; Pinterest board "How Things Work for Kids"; figures for Wednesdays from Jan 27, chosen from the Dec 22 pack.

### Producer run 2026-10-27 12:45Z
- Oct 29 Thursday post merged: "Boo in Binary" (site #79, 317c7f6), links Inside the Machine G1-2/G3-5 and Intro to CS 9-10. Thursday posts now cover Oct 29 to Dec 3, plus Jan 7 and Feb 4. Dec 10 onward still need posts (later producer runs).
- Social Oct 28 to Nov 3: no template posts due (figure series starts Nov 4). Weekly queue left as is.
- Cloudflare Pages builds recovered by 12:52Z. Press #151 (final art) re-sent to Codex; merges when clean, then lantern-ui #158.

### 2026-10-27 afternoon
- D355 Done: the CSEdWeek countdown is scheduled (33 posts, Dec 1-11 at 10:00 ET, IG/FB/Pinterest). It falls under D339 C.
- D368: figure pins stay on the "Free Online Courses for Kids" board, so a new board is no longer needed. Make's Pinterest connections return 401, and no Zapier Pinterest account is connected.
- Final art is live (press #151, lantern-ui #158).

### Monthly planner 2026-11-02 (January 2027)
- Jan 12 course was already set (How the Internet Reaches You 9-12). Added the Jan 26 short course (site #81) and Thursday blogs Jan 14, 21 and 28 (Jan 7 exists). The Wednesday figures for Jan 6, 13 and 20 are scheduled, and Jan 27 is the D383 engine Reel. D387: Chris approved A on 2026-11-03.
- Still open from earlier runs: the Thursday blogs for Dec 10, 17, 24 and 31 (producer).

### Producer run 2026-11-03 13:40Z
- Releases through Dec 15: Nov 10 gallery (built, launch posts already scheduled), Nov 24 chips unit (built, press updates[] set), Dec 8 Inside the Gadget (built, final art live). No date at risk.
- Blog: Nov 5 and Nov 12 posts merged with heroes. Next runs: Dec 10, 17, 24, 31 still need posts.
- Social Nov 4 to Nov 10: figure post Nov 4 and gallery posts Nov 9/10 were already scheduled. NEW: Nov 24 chips unit announce (T-14) on Nov 10, IG 19:00 (415281763), FB 19:30 (415281785), Pinterest 19:30 high-school board (415281811); hero image from lanternlearn.com/blog/why-ai-needs-chips.jpg, AI flag on per D369.
- Next run (Nov 10): schedule Nov 11-17 (smoke-alarm figure already scheduled; gallery recap Nov 17 already scheduled). Nov 19 chips preview (T-5) and Nov 23 teaser (T-1) fall in the Nov 17 run.
