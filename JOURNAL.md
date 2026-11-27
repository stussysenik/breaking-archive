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

## 2026-11-27 — slice 2 and 3: all surfaces, exports, quality gate

- results, timeline, battles, contribute and event detail ported onto the typed client; a sourced contribution was submitted through the browser form and appeared in pending changes with status pending
- `pnpm dev` starts api on 8797 and web on 8081 with the css watcher; SIGINT on the web listener released 8081 (verified with lsof)
- ios, android and static web bundles all export from expo 58
- expo install --check flagged typescript 5.9.3; workspace moved to 6.0.3 and the deprecated `baseUrl` removed, now reports "Dependencies are up to date"
- api default port changed from 8787 to 8797 after an unrelated process was found owning 8787; no other process was killed
- design context recorded in `.impeccable.md` from the approved mock and design.md rather than re-interviewing the owner

## 2026-11-27 — accessibility and UX quality gate

- contrast measured in the browser: old muted #7f7f7f on #fcfcfc was 3.90:1 and failed WCAG AA; semantic roles now use #3d3d3d (10.9:1) and #5c5c5c (6.5:1), verified from computed styles
- tamagui forwarded `accessibilityLabel` and `accessibilityRole` to the DOM on web and React rejected both; `src/platform.ts` now emits aria-label and role/aria-level on web and RN a11y props on native, console clean again
- real `<button>` elements replace pressable boxes, all controls are at least 44px, a skip link is first in tab order with a visible 2px focus ring, inputs carry labels and correct inputMode, status text is aria-live polite
- loading no longer shows a false zero; it reads loading… until the api answers
- results uses FlatList for native virtualization and `content-visibility: auto` on web rows, verified as computed style
- design context in `.impeccable.md` fixes the bar: WCAG AA, Vercel-style contrast, Apple 44pt targets, IxF laws (Fitts, Jakob, feedback, recognition over recall)
- known gaps, not claimed as passing: dark appearance is only in the mock, filter state is not in the URL, unsaved-draft navigation warning is not wired, and Dynamic Type scaling on native was not measured

## 2026-11-27 — vercel deploy and github publish

- api deployed to vercel as one esbuild-bundled function (source scripts/api-handler.ts, build scripts/build-api.mjs, libsql external); first builds failed on @breaking/db module resolution and on the Node req/res versus Web Request adapter, handler now answers both
- vercel team senik project open-source-breaking-results created, ssoProtection cleared so the .vercel.app alias serves content without auth
- working build dpl_7rYzWE6m8rm2vRSPu7M6pc3RMLoG served the alias via vercel alias set; stable url https://open-source-breaking-results-senik.vercel.app serving
- live evidence: page 200, /api/health 200 {"status":"ok","results":108}, /api/stats 200 {events:9 results:108 years:36}, /api/results year=2025 200 {total:3}
- code pushed to github.com/stussysenik/breaking-archive main, tip read back equal to local 3bc8c744b0ea54a7bb327f72a7f0fce05d755767
- repo description set with live url; public visibility confirmed
- gates re-run after deploy wiring: build 6/6, typecheck 10/10, tests 4/4 pass, boundary pass, ios/android/web exports pass
2026-11-27 — desktop sync: local work pushed to remote; tip verified against remote ref
