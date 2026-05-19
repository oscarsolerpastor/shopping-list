# Shopping List App

## Commands

- `pnpm run dev` — Start dev server
- `pnpm run build` — Typecheck (`tsc -b`) then build (`vite build`)
- `pnpm run lint` — ESLint
- `pnpm run preview` — Preview production build

## Typecheck + Build Order

Always run `pnpm run build` or `tsc -b && vite build` in that order. TypeScript errors block the build.

## TypeScript Gotchas

- `tsconfig.app.json` has `noUnusedLocals: true` and `noUnusedParameters: true` — unused code is a type error, not just a lint warning.
- `verbatimModuleSyntax: true` — use `import type` for type-only imports or ESLint will error.

## Tech Stack

- React 19 + TypeScript 6 + Vite
- Supabase (`@supabase/supabase-js`) — check `src/lib/` for client setup
- ESLint flat config (`eslint.config.js`) with `typescript-eslint` (not type-aware by default)

## Structure

- `src/components/` — UI components
- `src/hooks/` — React hooks
- `src/lib/` — Supabase client and utilities
- `src/types/` — TypeScript types
- `src/data/` — Static data or mocks
- `src/utils/` — Utility functions

## Not Configured

- No test framework installed
- No pre-commit hooks
- No CI workflows
