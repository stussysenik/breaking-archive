# breaking archive — interactive mock, 2026-11-27

Companion to `mock.html`, `shot-overview.png`, `shot-results.png`, `shot-dark.png`, `shot-mobile.png` and `shot-inspect.png`. Throwaway. Nothing production imports it. Delete this folder to undo.

## Source of the system

- `scandinavian-design` skill — local copy at `~/Desktop/earworm/.agents/skills/scandinavian-design/SKILL.md`. Alpha-black neutrals on white, near-black inverted dark mode, one sparse accent, no emoji, calm lowercase writing.
- `constrained-todo` — private `github.com/stussysenik/constrained-todo`, authority is `docs/design-system.md` and `packages/design/src/tokens.ts`, read through `gh api` on 2026-11-27. The system is a primitive, not a theme pack.

The two agree: Scandinavian editorial monochrome, ink on paper, hierarchy from scale and weight, separation from space and hairlines, no cards.

## Tokens used

- Spacing: 0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96 — 4pt grid with a 2pt half-step
- Type: 11, 12, 13, 15, 17, 22, 26, 56 — Helvetica lineage, tracking tightens with size, tabular numerals
- Radii: 0, 2, 4, 8, 12, 20, full
- Layout: 52 header, 60 row, 44 control, 24 gutter, 560 reading column
- Motion: 120 / 200 / 320 / 520, reduced-motion respected
- Colour: twelve neutral steps per appearance; light `#fcfcfc … #1c1c1c`, dark `#000000 … #f2f2f2`; semantic roles only, accent defaults to ink

## Adaptations named

- The 560pt reading column holds for prose, contribution form, and event detail meta. The results matrix spans the shell width because a fixed 560pt column cannot carry seven columns of data. This changes the surface, not the bar.
- Region bars are ink blocks on a hairline track, not a coloured chart. A chart here is chrome and stays neutral.
- No cards anywhere. Rows are separated by hairlines.
- Video fixtures show `link pending` and an inert link-status button. No video id is invented, because a false playable link is a defect.

## Surfaces in the mock

| Surface | Role |
| --- | --- |
| overview | archive scale, worldwide coverage, latest changes |
| results | filterable results matrix, every row sourced |
| timeline | founding-year rail and founding ledger |
| battles | battle-video library with honest link status |
| contribute | source-required draft, pending changes, append-only history |
| detail | one event, its editions and its media |

`inspect` overlays every region with its role, contents and invariant; clicking a region writes those three fields into the inspector. `dark` switches appearance from the same tokens. Arrow-key navigation is not wired in this mock; tabs are.

## Data honesty

- Real and cited: BOTY crew 1990–2025, BOTY solo 2009–2023, BOTY b-girl 2009–2023, Red Bull BC One solo 2004–2025 and b-girl 2018–2025, International B-Boy Championships 1996–2019 — all from Wikipedia, one source url per row.
- Unsourced on purpose: founding years for UK B-Boy Championships, Freestyle Session, and WDSF World Breaking Championship read `not yet sourced` rather than a guessed year.
- Region edition counts derive only from Red Bull BC One host cities present in the cited table.

## Verification

- Mock renders in Chrome at 1280×900 and 390×844
- All six surfaces activate
- Light and dark both render from the same token block
- Inspect mode exposes role, contents and invariant on click
- Chrome console clean

## Open for owner

- Keep the dark appearance, or ship light only
- Put the 56pt numeral on every surface, or only on overview and event detail
- Whether `contribute` needs an editor that writes through a Hono route, or a git-backed PR flow

## Proposed production layout — not created yet

```
/
├─ apps/web/          expo router: (tabs) overview, results, timeline, battles, contribute
├─ apps/api/          hono http + json routes
├─ packages/design/   tokens + primitives (from constrained-todo contract)
├─ packages/db/       drizzle schema + turso client
├─ packages/data/     sourced records, one source url per row
├─ turbo.json · package.json · pnpm-workspace.yaml
└─ docs/              journal, decisions, research
```

One word per surface: `dev` brings up web and api together, `dev:web` and `dev:api` start one each.
