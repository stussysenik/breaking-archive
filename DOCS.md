# breaking archive — developer board

## Active

- Short-term: Expo monorepo boots on web and native with a proven frontend/backend seam
- API contract is live at `http://localhost:8797` with 108 sourced records
- Port 8787 is occupied by an unrelated process; the api owns 8797
- Open design questions: dark appearance in production, numerals on every surface, contribution via Hono or git-backed PR

## Tasks

- 2026-11-27 — slice 0: contract, seed data, drizzle/libsql schema, hono routes — closed
- 2026-11-27 — slice 1: expo scaffold, design tokens, uno css web layer, overview screen — closed
- 2026-11-27 — slice 2: remaining five surfaces with typed client — closed
- 2026-11-27 — slice 3: native export proof, boundary test, README, final verification — closed
- 2026-11-27 — quality gate: WCAG AA contrast, keyboard semantics, 44px targets, virtualized results — closed
- open: dark appearance in the app, filters in the URL, unsaved-draft guard, native Dynamic Type check
- 2026-11-27 — vercel deploy: bundled api function live at https://open-source-breaking-results-senik.vercel.app, repo pushed and described — closed

## Review

- 2026-11-27 — build 6/6, typecheck 10/10, tests 4/4, boundary pass, ios/android/web export pass, browser console clean on every surface
- 2026-11-27 — computed contrast #3d3d3d on #fcfcfc = 10.9:1, #5c5c5c = 6.5:1, both above WCAG AA 4.5:1

