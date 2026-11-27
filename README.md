# breaking archive

An open, sourced record of breaking competition results. Every result carries
a source url. Contributions are queued for review. Battle video links stay
`link pending` until a source is supplied.

## Run

| Command | Surface |
| --- | --- |
| `pnpm dev` | api on 8797, web on 8081, uno css watcher |
| `pnpm dev:web` | web and its css watcher only |
| `pnpm dev:api` | api only |
| `pnpm typecheck` | all workspaces, strict TypeScript |
| `pnpm test` | api contract tests |
| `pnpm boundary` | fails if the frontend imports backend code or the api imports UI code |
| `pnpm --filter @breaking/web export:ios` | ios js bundle |
| `pnpm --filter @breaking/web export:android` | android js bundle |
| `pnpm --filter @breaking/web export:web` | static web bundle |

Copy `.env.example` to `.env` to override ports or point at Turso. Local
development uses a file database and needs no cloud credentials.

## Architecture

```
apps/web     expo router: web, ios, android
apps/api     hono http + json
packages/contract   zod schemas + typed fetch client
packages/design     tokens, one source for tamagui and uno css
packages/db         drizzle schema + libsql client
packages/data       sourced seed records
```

The seam is one-way. `apps/web` imports only `@breaking/contract`,
`@breaking/design` and tamagui. It never imports drizzle, libsql, `@breaking/db`
or the api app. `apps/api` imports no expo or UI code. `pnpm boundary` enforces
both directions.

Tamagui owns universal component styling. Uno CSS generates a web-only
stylesheet from the same token block in `@breaking/design`; `src/platform.ts`
keeps `className` off native views.

## Data

Seed records come from cited Wikipedia tables for Battle of the Year, Red Bull
BC One and the International B-Boy Championships. Unrecorded founding years
read `not yet sourced` instead of a guess. The mock and its screenshots live in
`docs/mocks/2026-11-27-breaking-results/` and are not imported by production.

## Records

- `JOURNAL.md` holds decisions and verification, append-only
- `DOCS.md` is the developer board
