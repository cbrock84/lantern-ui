# Design rules

Standing visual, brand and interface rules for every Lantern Learn site, the
learning platform, email, figures and social media, distilled from Chris's
decisions in [`../decisions.md`](../decisions.md) and project memory as of
2026-12-24. How to apply rules and when to ask Chris is in
[`PRODUCT.md`](PRODUCT.md) section 0. Child-facing art and writing also follow
[`../standards/content-standards.md`](../standards/content-standards.md).

## 1. Design system

- **One shared kit.** Every site uses `@lanternlearn/ui` from this repo
  (`src/`) for header, footer, layout, SEO head, consent banner and article
  layout (D6). Fix shared things here, not in each site.
- **The look is "Playground"** (D127), with a skin per imprint. New pages use
  the existing skins and tokens.
- **Each new course gets an accent color no other course uses** (D432).
- **Cross-page fixes** go in the one shared build step:
  `scripts/rebuild/page-fixes.mjs` on the learning site and
  `scripts/rebuild/site-fixes.mjs` on lanternlearn.com (audit 2026-12-21).

## 2. Characters and art

- **Characters are illustrated, never built from shapes.** Chris rejected the
  flat, shape-built marks, so logos, roundels, OG images and heroes that show a
  character use the existing illustrated art (D128 reversed by D129; Chris
  2026-10-10).
- **Keep every character we have made.** Rocket, Raven and Nova (D9); Comet and
  Wren for high school (D225); the Tomorrow Trail cast and the logo fox for
  Fox & Fern (D452). Reuse them for shorts and posts; don't invent new casts.
- **Rocket and Raven appear in K-8 only;** high school uses Comet, Wren and
  Nova (D225).
- **Art is organic and illustrated.** Generated art has no text, letters,
  logos or brand marks, shoes and clothing included (D18; content standards
  section 7).
- **A person reviews AI art before it is published,** for model consistency,
  stray text or logos, and anything unsafe or off-brand.
- **Every image has alt text** that says what matters for the lesson or post.

## 3. Accessibility

- **WCAG 2.1 AA contrast** for all text and UI.
- **Workbook skins set `--on-green`, `--on-cyan` and `--on-magenta`** for text
  on colored fills; every new skin must set them (D316).
- **Check with the audit pattern:** a Playwright walk of the sitemap pages and
  workbook days (D316).
- **Tap targets** are large enough for a child's finger; hints stay hidden
  until tapped (D118).

## 4. Interface copy

- **Plain words, US spelling** (D325).
- **"100% free"**, never preview, sample or trial (D138).
- **Round numbers** in marketing (D147).
- **"Coming soon" or "Coming <date>"**, never "Live now" (D315).
- **"Fox & Fern"** in user-facing text (D313).

## 5. Site chrome

- **Footer social links are icons** for Instagram, Facebook and Pinterest; any
  other label shows as text (D331).
- **The Google preferred-source badge** shows after blog posts (D329).
- **The cookie banner** is the shared opt-in `ConsentBanner` (D312, D422; see
  SECURITY.md).

## 6. Email

- **Every transactional email uses the "Lantern Card" design** through
  `renderEmailShell`. Never hand-roll email HTML (D393).
- **Sender:** "Lantern Learn <hello@lanternlearn.com>". Never send from a
  rocketandraven.com address (D393).
- **Transactional email** passes `footerReason`, not an unsubscribe link;
  lifecycle email carries the unsubscribe link (D393).

## 7. Figures

- **Figures follow real-world physics and true scale.** Parts don't stretch or
  shrink unless they do in life (D321).
- **Borrow ideas, never code, art or copy** from sites without an open license
  (D320).
- **3D models** come from licensed sources such as SimReady (CC BY 4.0) and are
  credited (D384, D385).
- **Dated figures** are served at `/figure/<name>` and return 404 before their
  release date (D356).

## 8. Social and video

- **Each social graphic is custom made** for its post (D355).
- **Three fresh carousel or Reel formats each week,** with five music tracks in
  rotation (D388, D389).
- **Kept animation styles:** Machine Room, Factory Pass, Pop-up Book, ASCII
  Render and Pop-up Story (D409, D410).
- **Character animation:** puppets first, then 3D (D324).
- **Video work** loads the `video-expert` skill first (PRODUCT.md section 8).

## 9. Apps

- **Apple App Store marks** follow Apple's marketing guidelines: official badge,
  no altered marks (D414).
- **Store screenshots** use illustrated avatars, never geometric placeholders
  (app plan, 2026-10-10).
