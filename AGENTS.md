# Nebular

Nebular React demo application. Standalone Vite/React 18 app showcasing the Nebular React UI library.

Not part of the AllApp Nx workspace. Excluded from Nx scanning (listed in `.nxignore`).

## Structure

Standard Vite + React 18 project:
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
npm run dev          # Vite dev server
npm run build        # Production build
npm run preview      # Preview production build
```

## Dependencies

- `@nebular-react/core`, `@nebular-react/hooks`, `@nebular-react/styles` — from NebularCore
- React 18, Vite 4, Emotion
