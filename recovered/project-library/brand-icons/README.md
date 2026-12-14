# Favicons and BIMI logos (D120, D121)

Built 2026-10-09. PRs: lantern-ui #54, lanternlearn-site #14, rocketandraven-site #26, foxandfernbooks-site #14.
Merge lantern-ui #54 first (the sites pin its commit 34a336e).

- `bimi/*.svg`: the BIMI logos (SVG Tiny PS, square, solid background, 32 KB or less). Each site serves its own at `/bimi/logo.svg`.
- `preview.png`: the three logos side by side.
- `build_bimi.py`, `build_favicons.py`: how they were made (re-run if the badge art changes).

## DNS steps (Chris, Cloudflare)

All three domains are on Cloudflare DNS and Microsoft 365 mail. As of 2026-10-09 each has
DMARC `p=none`, SPF `include:spf.protection.outlook.com ~all`, Resend DKIM, and **no Microsoft 365 DKIM**.

### 1. Turn on Microsoft 365 DKIM (each domain)
1. security.microsoft.com > Email & collaboration > Policies & rules > Threat policies > Email authentication settings > DKIM tab.
2. Click the domain. The flyout shows two CNAME records (selector1._domainkey, selector2._domainkey) with your tenant's values.
3. In Cloudflare (step 2's clickpath), add both as Type CNAME, Proxy status **DNS only**.
4. Back in the DKIM flyout, switch "Sign messages for this domain with DKIM signatures" on.

### 2. Enforce DMARC (D121; each domain)
dash.cloudflare.com > Chris Brock LLC > select the domain > DNS > Records > find TXT `_dmarc` > Edit > replace Content with:

| Domain | Content |
| --- | --- |
| lanternlearn.com | `v=DMARC1; p=quarantine; pct=100; rua=mailto:4afb4c066fae4c7c995d7e2936b70de1@dmarc-reports.cloudflare.net` |
| rocketandraven.com | `v=DMARC1; p=quarantine; pct=100; rua=mailto:46ce1967df774c628706948ae56d8d3b@dmarc-reports.cloudflare.net` |
| foxandfernbooks.com | `v=DMARC1; p=quarantine; pct=100; rua=mailto:acfdfdd3767d4c7791673a48875aee28@dmarc-reports.cloudflare.net` |

(Use `p=reject` instead if D121 says reject.) Save. Check Email > DMARC Management for failing senders a few days later.

### 3. Add the BIMI record (after the site PRs are live)
Same DNS > Records page > Add record:
- Type: `TXT`
- Name: `default._bimi`
- Content: `v=BIMI1; l=https://<domain>/bimi/logo.svg; a=;`
  - lanternlearn.com: `v=BIMI1; l=https://lanternlearn.com/bimi/logo.svg; a=;`
  - rocketandraven.com: `v=BIMI1; l=https://rocketandraven.com/bimi/logo.svg; a=;`
  - foxandfernbooks.com: `v=BIMI1; l=https://foxandfernbooks.com/bimi/logo.svg; a=;`
- TTL: Auto > Save.

Note: Gmail and Apple Mail only show BIMI logos with a VMC or CMC certificate (the `a=` URL); without one, Yahoo/AOL and some others show them.
