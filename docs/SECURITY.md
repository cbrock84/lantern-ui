# Security and privacy rules

Standing rules for children's privacy, data, accounts, secrets and deploys
across every Lantern Learn repo, distilled from Chris's decisions in
[`../decisions.md`](../decisions.md), project memory and the content standards
as of 2026-12-24. How to apply rules and when to ask Chris is in
[`PRODUCT.md`](PRODUCT.md) section 0. In short: privacy, cookie and policy
wording is legal, and deleting data is irreversible, so both go on a card.

## 1. Children

- **Children never make accounts, sign in or type personal details.** Kids use
  a grown-up's account through kid profiles with a display name only
  (content standards section 5).
- **Free text is collected on grown-up pages only.** Feedback, contact and
  bug reports never appear on kid pages, and forms ask grown-ups not to name
  their children (D7, D395).
- **No analytics or tracking on kid pages.** A platform test enforces this.
- **No links out of lessons.** Grown-up notes name outside sites in words, with
  an under-13 privacy line where needed (D376, D381).
- **No chat, comments or contact between users** in anything kids use.
- **Third-party content is ported, not embedded,** when it is unsuitable or
  hosted elsewhere; check it for age-appropriateness first (D301).

## 2. Data we keep

- **Keep only what a feature needs.** Lesson journal text is not stored on the
  server; the stored text was counted and deleted (D428, D437).
- **Account erasure runs daily** (`purge-accounts`, 05:30 UTC) (D427).
- **The weekly progress email** goes on Sundays only to families active that
  week (D423, D427).
- **Every feedback report gets a receipt**; a daily digest goes to hello@
  (D396, D397).
- **Deleting user data needs a card,** even when it looks routine. D437 found a
  deletion had been run before Chris approved it; that must not happen again.
- **Adding a new kind of stored personal data** needs a privacy-policy update,
  which is a legal decision. Lesson-view counting stays off until its privacy
  update is approved (D391).

## 3. Analytics and consent

- **Google Analytics loads only after the visitor allows it.** One analytics
  choice in the banner, Consent Mode denied by default (D312, D422).
- **Cloudflare Web Analytics** is cookieless and is how traffic is measured
  (D303).
- **No marketing pixels.** Adding one, or a separate marketing consent choice,
  is a legal decision (D422).
- **The apps load no analytics at all** (D137).

## 4. Production data access

- **Reading production storage is allowed, read-only,** for rebuilds and
  checks (Chris 2026-11-22, 2026-11-23).
- **Personal data stays out** of commits, chat, project files and memory.
  Reports mask emails.
- **Any write to production data** (KV, R2, databases) other than a deploy is a
  card.

## 5. Admin access

- **Admin owners are listed in `ADMIN_EMAILS`** in rocket-and-raven-press
  `wrangler.toml` and changed by PR only; the Cloudflare dashboard value is
  overwritten on every deploy.
- **Owner-only pages** (analytics, settings, prices, page SEO, account audit)
  check `ADMIN_EMAILS`, not the admins list.

## 6. Secrets and tokens

- **Never paste a token into a website.** Chris pastes; Claude may prefill the
  rest of the form (Chris 2026-11-28).
- **Never commit a secret** or write one into project files or memory.
- **Use the right token for the job:** `CLOUDFLARE_PAGES_TOKEN` for Pages
  deploys and KV or R2 reads; `CLOUDFLARE_API_TOKEN` for Workers and DNS.
- **Rotate paired secrets together.** `CRON_SECRET` lives on both the cron
  Worker and the learning site.
- **Known expiry:** the GitLab backup token `GITLAB_MIRROR_TOKEN` expires
  2027-11-29; renew it before then.

## 7. Deploys and git

- **Production deploys go on a card,** posted by the thread doing the work.
  That includes merges into branches that deploy on their own: rocket-and-raven
  press `rebuild/2026-11-18-full` and apps-v1 `apps/` or `packages/` (D436,
  D441, D442; PRODUCT.md section 7).
- **Record the deployment id and rollback id** for every production deploy.
- **Preview first** with test accounts on example.com addresses (D400).
- **Never force-push** a shared branch. The GitLab backup never forces; it
  saves a GitLab-only tip as `gitlab-saved/<branch>-<sha8>` before moving a
  branch (D443).
- **Cloudflare Git builds stay off;** turning them on is a card (D444).

## 8. Email and domains

- **DMARC is quarantine** with DKIM signing on the brand domains (D121).
- **BIMI logos must keep serving** from the redirect domains, so they never get
  a catch-all redirect (D327).
- **Keep the `lantern-newsletter` Worker;** it serves the unsubscribe links
  (D328).

## 9. AI crawlers and agents

- **robots.txt Content-Signal:** search yes, AI input yes, AI training no
  (D370).
- **No agent registration, OAuth or MCP server** exists, so those checks fail
  by design (D373, D374).

## 10. Legal wording

- **Claude drafts** privacy, cookie and policy text in a PR; Chris approves it
  (D17).
- **Not yet reviewed by a lawyer:** the learning site's cookie page and the
  app section of the privacy page, changed 2026-12-21 (D422), and the feedback
  privacy note (D400). Chris chose to keep them as is and review when revenue
  starts or a paid product launches (D456).
