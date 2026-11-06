# Release pipeline runbook

Scheduled releases for Lantern Learn (D337-D342, Chris's ask of 2026-10-27). Every routine below reads this file first. Rules that always apply: base all content on lantern-ui `standards/sources.json` (add any new source, with its license, in the same PR); use US spelling; use round numbers in marketing copy; every course is 100% free; every blog post has a `heroImage` and `heroAlt` (D332); social posts go to every connected Metricool channel (brand 6238542) and template posts have Chris's standing approval (D339 option 3), so they are scheduled directly; any new kind of post still needs a card; never ask Chris inside a thread (send decisions to the coordinator and continue on the recommendation); label decision options A, B, C, D, never numbers (D343); merge PRs once they're green.

## Cadence (D337, recommended; check decisions.md for the answer)
- **2nd Tuesday of each month:** a new course.
- **4th Tuesday of each month:** a small drop, such as a new unit in a live course, a figure pack, or a site feature.
- **Every Thursday:** one blog post. The Thursday before a release, that post is the release's preview.
- **Every Wednesday:** one "How does it work?" figure post (carousel and Reel on IG and FB, video pin on Pinterest).
- Existing routines keep running: the content ideas scan every 3 days and the Sunday weekly social posts.

## Where things live
| What | Where |
| --- | --- |
| Public calendar (source of truth for dates) | lanternlearn-site `src/data/releases.json`, shown at lanternlearn.com/releases and /releases.ics |
| Release log (written by the Release day workflow) | lanternlearn-site `src/data/release-log.json` |
| Course release and update dates | press `src/content/courses/<slug>/meta.json`: `released_on` (required), `updates[]` ({date, note}), `length_hours` (short courses) |
| Backlog and slate notes | `/mnt/project-files/releases/backlog.md` |
| Per-release working files (copy, social drafts, art) | `/mnt/project-files/releases/<release-id>/` |
| Ideas | `/mnt/project-files/content-ideas/YYYY-MM-DD.md` |

## Stages for each release (T is the release date)
1. **T-6 weeks: slate.** The monthly planner adds the release to `releases.json` with status `planned`, and sends the slate to the coordinator for a card.
2. **T-5 to T-3 weeks: build.** Read sources.json first. Build the course with the usual press pipeline (course-gen, the CI content rules, the 10+ min/day floor from D123, SOURCES.md). Set `publish: true` and `released_on: T`, then merge. The course stays "Coming <date>" until T and then goes live by itself (press #144). Add the course to lanternlearn-site `courses.json` (sync-courses.py) and the course pages in the same week. Note: catalog pages may list it early as "Coming".
3. **T-3 weeks: assets.** Make the cover and hero (characters must be illustrated, never shape-built). Write the preview blog post with `pubDate` = the Thursday before T, plus its hero. Draft the social set: announce (T-14), preview post (T-5, Thursday), teaser Reel (T-1), launch (T), and one-week recap (T+7).
4. **T-2 weeks: schedule (D339 option 3).** The Tuesday producer run schedules the next week's template posts (figure series, release sequence, CSEdWeek countdown) with `createScheduledPost` on every connected channel, after checking `getScheduledPosts` for duplicates. No card. Chris sees them in Metricool. A post that isn't one of these templates goes in with `createScheduledPostForReview` and gets one coordinator card.
5. **T: release.** At 00:07 ET the Release day workflow marks the release live and commits, and Pages rebuilds. The press course flips live at midnight New York time. At 07:42 ET the release-day routine checks the course URL returns 200 and shows no "Coming", that the calendar shows "Out now", and that the day's posts went out. It reports problems only.
6. **Revisions.** Any revision or modernization of a live course adds `{date, note}` to `updates[]` in the same PR, so the course page shows "Updated <date>" (D340).

## Course length (D341)
A course can run 1 to 36 weeks, or state `length_hours` for a short course ("About 3 hours"). Short courses keep the same per-day floor, sourcing, activity mix and checks. Choose the length from the topic's real scope, never to save effort. When the first short course ships, update the "Each course is 12 weeks" lines on lanternlearn.com /how-it-works.

## Routines
| Name | When (ET) | Does |
| --- | --- | --- |
| Content ideas scan | every 3 days, 08:43 | Ideas only (D335) |
| Monthly release planner (trig_01QNmXqC2wR8jTBNuFxM3Nzs) | 1st Monday, 08:21 | Plans month +2 from the ideas and the backlog, updates releases.json, sends the slate card |
| Weekly release producer (trig_01AoQJUFPwLb4uU2YdpuSB3M) | Tuesdays, 08:36 | Advances every release dated within the next 6 weeks by one stage; writes and merges the Thursday blog; schedules next week's template posts directly (D339 option 3) |
| Release day check (trig_01Y7LXKbkwaNLWJ92DKTRZQR) | Tuesdays and Thursdays, 07:42 | On release or post days: verifies it went live and fixes it or reports |
| Weekly social posts | Sundays, 19:55 | Existing course-Reel queue (unchanged) |
