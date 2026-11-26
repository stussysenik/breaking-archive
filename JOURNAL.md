# journal

append-only. one dated entry per decision. supersession is a new entry.

## 2026-11-27 — mock first

- owner wants a public, open archive of breaking/breakdancing competition results with linked battle videos
- target is expo web + native; stack named by owner: turborepo, drizzle, turso, uno css, tamagui, hono http/json
- mock is throwaway, lives in `docs/mocks/2026-11-27-breaking-results/`, nothing production imports it
- design authority: `github.com/stussysenik/constrained-todo` `docs/design-system.md` + `packages/design/src/tokens.ts`, read 2026-11-27 through `gh api`; local skill `scandinavian-design` at `~/Desktop/earworm/.agents/skills/scandinavian-design/SKILL.md`
- adaptation recorded: 560pt reading column held for prose, results matrix spans shell width; this is the surface changing, not the bar
- data seed is real and cited: wikipedia boty 1990–2025, red bull bc one 2004–2026, international b-boy championships 1996–2019
- media rows are honest fixtures: title + "link pending", no invented video ids
- design fork still open: keep dark appearance, and whether numerals appear on every screen or only overview/detail

## 2026-11-27 — mock verified

- Chrome at 1280×900 and 390×844; six surfaces activate; console empty on every pass
- captured `shot-overview.png`, `shot-results.png`, `shot-dark.png`, `shot-mobile.png`, `shot-inspect.png` from the rendered surface
- visual review found two defects, both fixed in the same mock: mobile header squeezed the nav into a two-row layout with a scrollable tab strip, and the years numeral counted the calendar (37) instead of the data set (36)
- inspect mode confirmed: clicking a region writes role, contents and invariant into the live inspector
- no production code created; expo/turborepo/drizzle/turso/uno/tamagui/hono scaffold still awaits owner review of this mock
