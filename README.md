# Nebular React Demo

Demo application for the [Nebular React](https://github.com/hirol888/nebular-react) UI library.

## Stack

- React 19
- Vite 8
- TypeScript 7 (`tsc`) with TypeScript 6 API for ESLint
- ESLint 9 (flat config, Airbnb Extended)
- Vitest 5 + Testing Library + axe

## Local library

This demo consumes the library **from source** through Vite/TypeScript aliases:

- `@nebular-react/core` → `../NebularCore/src/nebular-react-core/src`
- `@nebular-react/hooks` → `../NebularCore/src/nebular-react-hooks/src`
- `@nebular-react/styles` → `../NebularCore/src/nebular-react-styles/src`

That means changes in `NebularCore` are reflected by Vite HMR without rebuilding or publishing the
packages. The sibling folder must exist next to this repository.

## Commands

```sh
yarn dev          # Vite dev server
yarn build        # Typecheck + production build
yarn preview      # Preview production build
yarn typecheck    # TypeScript only
yarn lint         # ESLint
yarn lint:fix     # ESLint with autofix
yarn prettier     # Prettier check
yarn test         # Vitest
yarn coverage     # Vitest + coverage
yarn test:e2e     # Playwright E2E + axe accessibility checks
yarn verify       # Typecheck, lint, format, unit tests and build
yarn verify:full  # verify + Playwright E2E (used by CI)
```

## Structure

```
src/
  components/      - Demo components grouped by feature
  pages/           - Demo pages (charts, forms, tables, layouts, etc.)
  themes/          - Theme definitions (light, dark, cosmic, corporate)
  App.tsx          - Root component
  main.tsx         - Entrypoint
  test/            - Vitest setup
```

Routes are lazy-loaded in `src/components/layouts/page-routes/PageRoutes.tsx`, so each demo page is
its own chunk.
