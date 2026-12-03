#!/usr/bin/env node
/**
 * Builds a Core x Demo x Storybook coverage matrix.
 *
 * The demo lives in a separate repository from NebularCore, so the script is
 * intentionally tolerant of a missing Core checkout: it still reports the demo
 * catalog size and exits successfully.
 *
 * Usage:
 *   node scripts/coverage-matrix.mjs           # print the matrix
 *   node scripts/coverage-matrix.mjs --write   # write docs/coverage-matrix.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.cwd();
const demoSource = path.join(root, 'src');
const catalogFile = path.join(demoSource, 'components/catalog/demo-catalog.ts');
const coreRoot = path.resolve(root, '..', 'NebularCore/src/nebular-react-core/src');
const outputFile = path.join(root, 'docs', 'coverage-matrix.md');
const write = process.argv.includes('--write');

// Utilities and providers are published from the Core but are not visual
// components, so they are left out of the component coverage matrix.
const internalDirectories = new Set([
  'LinkRouting',
  'OptionalPortal',
  'Portal',
  'Shared',
  'Transition'
]);

const aliases = {
  Charts: (symbol) => symbol.endsWith('Chart'),
  Typography: (symbol) => ['Blockquote', 'Paragraph', 'Text', 'Title'].includes(symbol)
};

function walk(directory, visit) {
  if (!fs.existsSync(directory)) return;

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue;
      walk(absolute, visit);
    } else {
      visit(absolute);
    }
  }
}

function countCatalogRoutes() {
  if (!fs.existsSync(catalogFile)) return 0;

  const source = fs.readFileSync(catalogFile, 'utf8');
  return (source.match(/\bentry\(/g) || []).length;
}

function collectDemoImports() {
  const imports = new Set();

  walk(demoSource, (file) => {
    if (!/\.(ts|tsx)$/.test(file) || /\.(test|spec)\.(ts|tsx)$/.test(file)) return;

    const source = fs.readFileSync(file, 'utf8');
    const patterns = [
      /import\s*\{([\s\S]*?)\}\s*from\s*['"]@nebular-react\/core['"]/g,
      /import\s*\{([\s\S]*?)\}\s*from\s*['"]@nebular-react\/core\/lib\/[^'"]+['"]/g
    ];

    for (const pattern of patterns) {
      for (const match of source.matchAll(pattern)) {
        match[1]
          .split(',')
          .map((item) =>
            item
              .replace(/\btype\b/g, '')
              .split(/\s+as\s+/)[0]
              .trim()
          )
          .filter(Boolean)
          .forEach((name) => imports.add(name));
      }
    }
  });

  return imports;
}

function collectCoreComponents() {
  if (!fs.existsSync(coreRoot)) return null;

  const directories = fs
    .readdirSync(coreRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(coreRoot, entry.name))
    .filter((directory) => fs.existsSync(path.join(directory, 'index.ts')))
    .filter((directory) => !internalDirectories.has(path.basename(directory)));

  return directories.map((directory) => {
    const name = path.basename(directory);
    let hasStory = false;

    walk(directory, (file) => {
      if (/\.stor(y|ies)\.tsx$/.test(file)) hasStory = true;
    });

    return { name, hasStory };
  });
}

function isDemoUsed(componentName, imports) {
  const normalized = componentName.toLowerCase();
  const alias = aliases[componentName];

  return [...imports].some((symbol) => {
    if (alias?.(symbol)) return true;

    const candidate = symbol.toLowerCase();
    return (
      candidate === normalized ||
      candidate.startsWith(normalized) ||
      normalized.startsWith(candidate)
    );
  });
}

function formatTableRows(rows) {
  return rows.map((row) => `| ${row.join(' | ')} |`).join('\n');
}

function buildReport() {
  const routes = countCatalogRoutes();
  const imports = collectDemoImports();
  const components = collectCoreComponents();
  const timestamp = new Date().toISOString().slice(0, 10);

  if (!components) {
    return [
      '# Cobertura Core x Demo x Storybook',
      '',
      `Gerado em ${timestamp}.`,
      '',
      'O checkout do NebularCore nao foi encontrado ao lado do demo.',
      '',
      `- Rotas no catalogo do demo: **${routes}**`,
      `- Simbolos importados de \`@nebular-react/core\`: **${imports.size}**`,
      '- Matriz de componentes: indisponivel sem o Core.',
      ''
    ].join('\n');
  }

  const matrix = components
    .map((component) => {
      const demo = isDemoUsed(component.name, imports);
      const status =
        demo && component.hasStory
          ? 'Completo'
          : demo
            ? 'Somente demo'
            : component.hasStory
              ? 'Somente Storybook'
              : 'Sem cobertura';

      return { ...component, demo, status };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  const summary = {
    total: matrix.length,
    demo: matrix.filter((item) => item.demo).length,
    storybook: matrix.filter((item) => item.hasStory).length,
    both: matrix.filter((item) => item.demo && item.hasStory).length,
    none: matrix.filter((item) => !item.demo && !item.hasStory).length
  };

  const gaps = matrix.filter((item) => !item.demo || !item.hasStory);
  const rows = matrix.map((item) => [
    item.name,
    item.demo ? 'Sim' : '-',
    item.hasStory ? 'Sim' : '-',
    item.status
  ]);

  return [
    '# Cobertura Core x Demo x Storybook',
    '',
    `Gerado em ${timestamp}.`,
    '',
    '## Resumo',
    '',
    '| Metrica | Total |',
    '| --- | ---: |',
    `| Componentes no Core | ${summary.total} |`,
    `| Consumidos pelo demo | ${summary.demo} |`,
    `| Com story no Storybook | ${summary.storybook} |`,
    `| Demo + Storybook | ${summary.both} |`,
    `| Sem demo e sem story | ${summary.none} |`,
    `| Rotas no catalogo do demo | ${routes} |`,
    `| Simbolos importados do Core | ${imports.size} |`,
    '',
    '## Matriz',
    '',
    '| Componente | Demo | Storybook | Status |',
    '| --- | :---: | :---: | --- |',
    formatTableRows(rows),
    '',
    '## Lacunas',
    '',
    gaps.length === 0
      ? 'Nenhuma lacuna encontrada.'
      : [
          '| Componente | Demo | Storybook | Status |',
          '| --- | :---: | :---: | --- |',
          formatTableRows(
            gaps.map((item) => [
              item.name,
              item.demo ? 'Demo' : '-',
              item.hasStory ? 'Storybook' : '-',
              item.status
            ])
          )
        ].join('\n'),
    ''
  ].join('\n');
}

const report = buildReport();

if (write) {
  fs.mkdirSync(path.dirname(outputFile), { recursive: true });
  fs.writeFileSync(outputFile, report, 'utf8');
  console.log(`Wrote ${path.relative(root, outputFile)}`);
} else {
  console.log(report);
}
