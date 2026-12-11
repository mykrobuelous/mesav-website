# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: Vite dev server with HMR
- `npm run build`: type-check (`tsc -b`, project references) then `vite build`
- `npm run lint`: oxlint (plugins: react, typescript, oxc; `rules-of-hooks` is an error)
- `npm run preview`: serve the production build
- `npx prettier --write <path>`: format (no npm script for it)

No test framework is set up.

## Stack

React 19 + TypeScript 7 (`tsc` runs from local `node_modules`, see `.vscode/settings.json`) + Vite 8 + Tailwind CSS v4 (via `@tailwindcss/vite`, no `tailwind.config`). `react-router` and `uuid` are installed. The project is an early scaffold: `src/App.tsx` is still a placeholder.

## Conventions

- **Formatting** (`.prettierrc`): 4-space indent, single quotes, semicolons, width 100, `prettier-plugin-tailwindcss` sorts classes using `src/index.css` as the stylesheet. Some config/util files still use tabs and double quotes; Prettier normalizes them.
- **Components** are typed as `React.FC<Props>`, accept an optional `className`, and merge it with `twMerge(...)` from `tailwind-merge`. Files open with section-comment banners (`// 📦 LIBRARIES IMPORT`, `/* ==== */ /*🧩 NAME - description*/`). Follow this pattern for new components.
- **TS strictness** (`tsconfig.app.json`): `verbatimModuleSyntax` means type-only imports must use `import type`. `erasableSyntaxOnly` rules out `enum`, `namespace`, and constructor parameter properties. `noUnusedLocals`/`noUnusedParameters` are on.
- **Path alias**: `@` → `src` is configured in `vite.config.ts` only. `tsconfig.app.json` has no matching `paths` entry, so `@/...` imports bundle but fail `tsc -b`. Add `"paths": { "@/*": ["./src/*"] }` before using the alias.
- **Shared code** goes in `src/shared/` (`styles/`, `utils/`).

## Styling

- Colors live only in the `@theme` color template in `src/index.css`: a **palette** (brand hex values: `royal-navy`, `midnight-navy`, `metallic-gold`, `antique-gold`, `champagne-gold`, `white`, `ivory`, `platinum`, `charcoal`, `facebook`) and **roles** that point at it with `var()` (`primary`, `primary-dark`, `navy`, `background`, `gold`, `gold-dark`, `gold-light`, `shadow`). Components use role or palette classes (`bg-navy`, `text-gold`, `text-charcoal/80`), never arbitrary hex values like `text-[#...]`.
- Custom Tailwind v4 utilities in `src/shared/styles/utilStyles.css` (defined with `@utility`): `flex-center`, `box` (white border, for debugging layout), `box-center`, `view-screen`, `view-full`, `grow-item-1/2` (hover scale), `item-shadow`.
- Base layer: Inter font everywhere, white text, scrollbars hidden globally, number-input spinners hidden.
- IDs: use `generateID()` from `src/shared/utils/idUtils.ts`, which returns a branded `IDBrand` string (uuid v4) rather than a plain `string`. The same file exports a `DistributiveOmit` helper for union types.
