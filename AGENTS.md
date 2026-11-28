# Nebular

Antes de alterar o módulo, consulte o [README do módulo](README.md) e o [roadmap](docs/roadmap/README.md). Aplique também o AGENTS.md da raiz do AllApp quando trabalhar no monorepo.

## Regras do módulo

- Execute os scripts Yarn a partir do app. Mantenha exemplos e fixtures locais e use as APIs públicas da biblioteca.
- Valide rotas do exemplo, teclado e troca de tema ao alterar uma demonstração.

## Pontos de entrada

- [`src/App.tsx`](src/App.tsx)
- [`vite.config.ts`](vite.config.ts)

Nebular React demo application. Standalone Vite/React 19 app showcasing the Nebular React UI library.

Not part of the AllApp Nx workspace. Excluded from Nx scanning (listed in `.nxignore`).

## Structure

Standard Vite + React 19 project:

```
src/
  components/      — Demo components grouped by feature
  pages/           — Demo pages (charts, forms, tables, layouts, etc.)
  themes/          — Theme definitions (light, dark, cosmic, corporate)
  App.tsx          — Root component
  main.tsx         — Entrypoint
```

## Commands

```sh
yarn dev             # Vite dev server
yarn build           # Typecheck + production build
yarn preview         # Preview production build
yarn test            # Vitest unit tests
yarn test:e2e        # Playwright E2E + axe
yarn verify:full     # Full CI pipeline
```

## Dependencies

- `@nebular-react/core`, `@nebular-react/hooks`, `@nebular-react/styles` — aliased to `../NebularCore/src` (live source, no publish needed)
- React 19, Vite 8, TypeScript 7, ESLint 9, Vitest 5, Playwright
