# Plan B: Lantern Learn off GitHub (2026-11-05)

The GitHub account cbrock84 was suspended on 2026-11-05 and a reinstatement ticket is pending. This is the fallback, set up so the sites can keep running and be rebuilt even if GitHub never comes back. Production was not changed.

## What's in GitLab now (gitlab.com/ChrisBrock, all private)

| Repo | `main` | `recovery/2026-11-05` branch | Preview (Pages) |
|---|---|---|---|
| [lantern-ui](https://gitlab.com/ChrisBrock/lantern-ui) | `standards/sources.json` (Oct 12 copy) + README | none | none |
| [lanternlearn-site](https://gitlab.com/ChrisBrock/lanternlearn-site) | April 2026 source (18 files) | live build of lanternlearn.com (115 pages, 151 files) | https://recovery.lanternlearn-site-v2.pages.dev |
| [rocket-and-raven-press](https://gitlab.com/ChrisBrock/rocket-and-raven-press) | April 2026 source | live public build of learn.lanternlearn.com (64 courses, about 10,000 files) | https://recovery.rocket-and-raven-courses.pages.dev |
| [rocketandraven-site](https://gitlab.com/ChrisBrock/rocketandraven-site) | April 2026 source | `_redirects` (65 rules) + `bimi/logo.svg` | https://recovery.rocketandraven-site-v2.pages.dev |
| [foxandfernbooks-site](https://gitlab.com/ChrisBrock/foxandfernbooks-site) | April 2026 source | `_redirects` (45 rules) + `bimi/logo.svg` | https://recovery.foxandfernbooks-site.pages.dev |
| [hollyandhare-site](https://gitlab.com/ChrisBrock/hollyandhare-site) | April 2026 source | `_redirects` (one catch-all 301) | https://recovery.hollyandhare-site-v2.pages.dev |

Each recovery branch also has `recovered/pages-config/wrangler.toml` (the Pages project's bindings), `RECOVERY.md`, and a `.gitlab-ci.yml` that redeploys the branch to the preview alias only.

The retired repos (lanternlearn-ops-api, kdp-admin-dashboard) were not recreated. Local copies are on the Mac if ever needed.

## What is safe and needs no recovery

- **User data:** accounts, kids, progress, sessions, purchases and subscribers live in the KV namespaces (ROCKETANDRAVEN_*, RR_PURCHASES, rr-webhook-events, LANTERNLEARN_INDEX). Media and PDFs live in the R2 buckets rocket-and-raven-media and rocket-and-raven-pdfs. None of it depends on GitHub.
- **Secrets:** every Pages secret (JWT_SECRET, STRIPE_*, RESEND_API_KEY, OPENAI/GEMINI/ELEVENLABS keys, CERT_SIGNING_KEY, CRON_SECRET) stays on the existing Pages projects. Keep deploying to the same projects and nothing has to be re-entered.
- **Live sites:** the production deployments keep serving until something replaces them.
- **lantern-newsletter Worker** (emailpreferences.lanternlearn.com): deployed and running; its bundled code can be pulled from Cloudflare at any time.

## Gaps: what can't be recovered without GitHub

1. **Source code since April 2026 for every repo.** Only the April snapshots exist off GitHub. The live builds are output, not source.
2. **learn.lanternlearn.com server code.** The Pages Functions (sign-in, accounts, progress, certificates, Stripe, cron, AI grading, every `/api` route) can't be downloaded from Cloudflare. The press preview is a read-only snapshot: lessons and workbooks render, sign-in and saving don't.
3. **Course sources and tooling.** Course JSON, generators, decodable checker, `check-code.mjs`, the 10-minute floor CI test, the American-spelling CI test, mathviz helper modules, figures and 3D pipelines, `sync-courses.py`, prebuild checks.
4. **lantern-ui, apart from sources.json:** the `@lanternlearn/ui` package, `decisions.md`, bibles, rules, archived Workers. sources.json is the Oct 12 version; any later edit is lost.
5. **Build-time gating.** Release Tuesday dates baked in at build time stay frozen at the Nov 5 build, so scheduled courses won't appear on their dates until something can rebuild.
6. **Git history, PRs and review threads** for all repos.
7. **Redirect maps on the old domains:** rebuilt by probing known URLs, so an old URL that wasn't probed would now 404 instead of redirecting.
8. **Small mirror artifacts:** emails on lanternlearn.com pages were captured in Cloudflare's email-obfuscation form (this works fine on Cloudflare). Pages that need a signed-in user were captured signed out.

## Next steps

**If GitHub reinstates the account:** import each repo into GitLab with full history (GitLab's "Import project from GitHub"), then delete the recovery branches. Connect Cloudflare by creating new GitLab-connected Pages projects (an existing Pages project can't switch Git providers), or by turning off automatic builds on the current projects and deploying from GitLab CI with wrangler (this keeps domains and secrets).

**If GitHub never comes back:**
1. Create a Cloudflare API token with **Account > Cloudflare Pages > Edit** and add it, plus `CLOUDFLARE_ACCOUNT_ID=860ca208a567958b70703647fb8d2189`, as masked CI/CD variables in each GitLab repo (Settings > CI/CD > Variables).
2. Promote a recovery build to production only with Chris's OK: `wrangler pages deploy recovered/dist --project-name <project> --branch main`. The redirect sites and lanternlearn.com can run from the recovered builds as-is.
3. Rebuild the source for lanternlearn-site and rocket-and-raven-press from the April source plus the recovered HTML. The press Functions must be rewritten against the existing KV/R2 bindings in `recovered/pages-config/wrangler.toml`. That's weeks of work.
