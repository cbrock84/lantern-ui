# Deep sweep 2026-11-09

Second pass over all 52 saved session transcripts (Jul to Nov 5 2026), on top of `recovery/2026-11-06-transcripts`.
Files were rebuilt from what sessions wrote (Write, heredocs), edited (Edit), or printed (cat, git show, sed/head windows, Read).

Where things go:
- `high`: complete copy, placed at its real path. If the path already existed, this copy is from a later session.
- `medium (stitched)`: pieced together from several views in one session, under `recovered/stitched/`. Compare before using.
- `maybe incomplete`: under `recovered/partial/`. May be missing lines.
- `alternate`: a complete but much shorter copy than the branch one, under `recovered/alternate/`. Probably an older or scratch version.
- `fragments only`: no full copy anywhere; the pieces seen are in `recovered/fragments/<path>.md`.

Untested. Not merged. Review before use.

| Path | Confidence | Status | Source | Last seen | Lines | Branch lines | Branch last seen |
|---|---|---|---|---|---|---|---|
| `archive/workers/README.md` | high | missing | heredoc | 2026-10-21T00:44 | 11 |  |  |
| `bibles/rocket-and-raven.md` | high | missing | bash-cat | 2026-10-10T21:12 | 368 |  |  |
| `bibles/fox-and-fern.md` | medium (stitched) | newer | stitched | 2026-10-10T23:44 | 145 | 104 | 2026-09-23T22:26 |
| `bibles/rocket-and-raven-art-prompts.md` | maybe incomplete (stitched from partial views) | missing | stitched | 2026-10-11T03:56 | 39 |  |  |
| `docs/aeo-agent-readiness.md` | fragments only | fragments-only | fragments | 2026-10-28T00:46 | 2 |  |  |
| `standards/content-standards.md` | fragments only | fragments-only | fragments | 2026-10-27T03:31 | 12 |  |  |
