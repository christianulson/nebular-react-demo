import { defineConfig } from 'vitest/config';
import * as path from 'path';
import react from '@vitejs/plugin-react';

const nebularCore = path.resolve(import.meta.dirname, '../NebularCore/src');

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom', '@emotion/react', '@emotion/cache', '@emotion/utils'],
    alias: [
      {
        find: /^react$/,
        replacement: path.resolve(import.meta.dirname, 'node_modules/react')
      },
      {
        find: /^react\/jsx-runtime$/,
        replacement: path.resolve(import.meta.dirname, 'node_modules/react/jsx-runtime.js')
      },
      {
        find: /^react\/jsx-dev-runtime$/,
        replacement: path.resolve(import.meta.dirname, 'node_modules/react/jsx-dev-runtime.js')
      },
      {
        find: /^react-dom$/,
        replacement: path.resolve(import.meta.dirname, 'node_modules/react-dom')
      },
      {
        find: /^react-dom\/client$/,
        replacement: path.resolve(import.meta.dirname, 'node_modules/react-dom/client.js')
      },
      {
        find: /^@nebular-react\/core$/,
        replacement: path.join(nebularCore, 'nebular-react-core/src')
      },
      {
        find: /^@nebular-react\/core\/lib\/(.*)$/,
        replacement: `${path.join(nebularCore, 'nebular-react-core/src')}/$1`
      },
      {
        find: /^@nebular-react\/hooks$/,
        replacement: path.join(nebularCore, 'nebular-react-hooks/src')
      },
      {
        find: /^@nebular-react\/styles$/,
        replacement: path.join(nebularCore, 'nebular-react-styles/src')
      }
    ]
  },
  server: {
    fs: {
      allow: [path.resolve(import.meta.dirname, '..')]
    }
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    testTimeout: 15000,
    exclude: ['**/node_modules/**', '**/dist/**', 'e2e/**'],
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    server: {
      deps: {
        inline: [/NebularCore/]
      }
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json-summary'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/main.tsx', 'src/test/**', 'src/**/*.d.ts'],
      thresholds: {
        statements: 3,
        branches: 0,
        functions: 2,
        lines: 3
      }
    }
  }
});
