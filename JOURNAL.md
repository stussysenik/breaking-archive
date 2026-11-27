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

## 2026-11-27 — slice 0: contract, data, db, api

- owner approved expo build with web/native working and frontend/backend decoupling as the focus
- architecture: `apps/web` imports only `@breaking/contract` (typed HTTP client + zod schemas), `@breaking/design` (tokens) and tamagui; it never imports `apps/api`, drizzle, libsql or `@breaking/db`. api imports no expo or UI code. a boundary script will enforce this.
- local db is `file:./data/breaking.db`, remote is turso via `TURSO_DATABASE_URL` + `TURSO_AUTH_TOKEN`; same drizzle schema and libsql client for both
- tables created with idempotent DDL at boot instead of drizzle-kit migrations; this keeps slice 0 lean, and is the one deliberate deviation from a migration-led workflow
- seed is 108 sourced records, down from the mock's 110: two placeholder `—` winner rows were dropped rather than invent a name
- port 8787 was owned by an unrelated bun process, so api uses 8797; no other process was killed
- verified: all seven routes over HTTP, filter, valid post 201, invalid post 400, and four node:test cases pass
- typecheck green across contract, data, db and api

## 2026-11-27 — slice 1: expo web surface

- expo 58.1.0 + expo-router 58, tamagui 3.3.3, uno css 66.13.0 installed through pnpm workspaces and turbo
- tamagui is the universal component system; uno css generates a web-only stylesheet from the same tokens in `@breaking/design`. `src/platform.ts` keeps className off native views.
- tamagui's stock web config allows only shorthand style props; overridden to longhands for readable shared components, and documented in `apps/web/tamagui.config.ts`
- source of the visual defect found in browser: tamagui treats `lineHeight` as a ratio, so `53` became `2968px` and pushed all content below the fold. changed to `0.95`; verified by screenshot at desktop and mobile width.
- corrected a data attribution defect: international b-boy championships results were seeded under uk b-boy championships; now a separate event with its own source url
- favicon added so the browser console has no error
- verified: web at 1280×900 and 390×844 paints live api data, console clean, 4 api tests pass, boundary check passes, all 10 workspace typechecks pass
