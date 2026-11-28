# Plan B rebuild of lantern-ui (2026-11-06)

- `npm test` now runs `node --test test/unit/*.test.mjs` (the old `node --test test/unit/` form fails on Node 22). 15 unit tests pass.
- `standards/sources.json` is unchanged (blob 3ee7586557cb36589515aaf580364e4d84720dad, same as before the rebuild). It stays the foundational source list.
- `decisions.md`: D1 to D25 are the surviving Sep 23 copy. Entries D26 and later are reconstructed from project memory and marked as such. 215 numbers have a record; the numbers with none are listed at the end of the file.
- `test/fixture.test.mjs` needs the `test/fixture` Astro site, which was not recovered. `npm run test:fixture` does not run.
- `recovered/` holds files copied from the project library and the transcript recovery, kept for reference.
- lanternlearn-site now vendors this package (`vendor/lantern-ui` there) so it builds without a registry.
