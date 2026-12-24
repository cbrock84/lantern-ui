# Working rules for the Lantern Learn repos

This repo is the central home for Lantern Learn's shared code (`src/`), the
decision log (`decisions.md`), content standards (`standards/`) and the imprint
bibles (`bibles/`). Every other Lantern Learn repo points here from its own
`CLAUDE.md`.

## Standing rules

Read these before product, design or security work. They distill every owner
decision in `decisions.md`:

- `docs/PRODUCT.md`: brands, price, catalog, content, marketing, apps, repos and
  deploys.
- `docs/DESIGN.md`: design system, characters and art, accessibility, copy,
  email, figures, social.
- `docs/SECURITY.md`: children's privacy, data, consent, secrets, deploys.

## Decisions: decide what the rules cover, ask about the rest, always log

1. If a standing rule or an earlier decision covers the question, decide, do the
   work, and log it as `Default (Claude)` (D445).
2. Ask the owner only about money, legal, publishing (anything that goes live,
   including production deploys and merges that deploy on their own) and
   irreversible changes (D445). Ask each as a multiple-choice decision card,
   never as an open-ended question in prose. Letter the options A to D, put the
   recommended option first as A, and give each option a one-line consequence
   (D343).
3. Number each decision `D<n>`, continuing from the highest number in
   `decisions.md`, and put the number in the question text (e.g. "D16: ...").
4. Before asking, check `decisions.md` for an earlier decision on the same topic.
   If one exists, follow it, or ask whether to revisit it, citing its number.
5. After the answer, add or update the entry in `decisions.md` in the same
   change set as the work it affects: question, options, choice, date, who
   decided, status and links (PRs, files).
6. A reasonable default Claude picks without asking is still logged, marked
   `Default (Claude)`, so the owner can revisit it.
7. Keep the "Open" section of `decisions.md` current: anything waiting on the
   owner is listed there with its D number until it is answered.

## Content

- Anything written for children follows `standards/content-standards.md` and
  the relevant bible in `bibles/`.
- Never invent facts, sources, standards codes or citations. If something
  cannot be verified, leave it out and say so.
