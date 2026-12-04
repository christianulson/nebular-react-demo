/**
 * Metadata used by the demo catalog, document titles and automated checks.
 *
 * Keep this file framework-free: Playwright imports it directly to build the
 * accessibility and console-error route lists.
 */

export type DemoCategory =
  | 'Getting started'
  | 'Layout'
  | 'Forms'
  | 'UI Features'
  | 'Modals & overlays'
  | 'Components'
  | 'Data & tables'
  | 'Charts'
  | 'Editors'
  | 'Maps'
  | 'Desktop'
  | 'Tools';

export interface DemoCatalogItem {
  path: string;
  title: string;
  description: string;
  category: DemoCategory;
  tags: string[];
  status?: 'stable' | 'new' | 'lab';
  /** Include the route in the axe accessibility suite. */
  a11y?: boolean;
  /** Include the route in the console-error smoke suite. */
  console?: boolean;
}

export const demoCategories: DemoCategory[] = [
  'Getting started',
  'Layout',
  'Forms',
  'UI Features',
  'Modals & overlays',
  'Components',
  'Data & tables',
  'Charts',
  'Editors',
  'Maps',
  'Desktop',
  'Tools'
];

export const STORYBOOK_URL = 'https://hirol888.github.io/nebular-react/';

function entry(
  path: string,
  title: string,
  category: DemoCategory,
  description: string,
  tags: string[],
  options: Partial<Pick<DemoCatalogItem, 'status' | 'a11y' | 'console'>> = {}
): DemoCatalogItem {
  return { path, title, category, description, tags, ...options };
}

export const demoCatalog: DemoCatalogItem[] = [
  entry(
    '/',
    'E-commerce dashboard',
    'Getting started',
    'Storefront overview with KPI cards, charts, orders and recent activity.',
    ['dashboard', 'e-commerce', 'charts']
  ),
  entry(
    '/iot-dashboard',
    'IoT dashboard',
    'Getting started',
    'Device telemetry, status cards and time-series monitoring.',
    ['dashboard', 'iot', 'telemetry', 'charts']
  ),
  entry('/layout/stepper', 'Stepper', 'Layout', 'Multi-step navigation and validation.', [
    'stepper',
    'wizard',
    'navigation'
  ]),
  entry('/layout/list', 'List', 'Layout', 'Simple and interactive list patterns.', [
    'list',
    'items'
  ]),
  entry('/layout/accordion', 'Accordion', 'Layout', 'Collapsible content sections.', [
    'accordion',
    'collapse'
  ]),
  entry('/layout/tabs', 'Tabs', 'Layout', 'Tab navigation with panels.', ['tabs', 'navigation']),
  entry('/forms/form-inputs', 'Form inputs', 'Forms', 'Inputs, statuses, shapes and sizes.', [
    'input',
    'form',
    'validation'
  ]),
  entry('/forms/form-layouts', 'Form layouts', 'Forms', 'Grid and responsive form composition.', [
    'form',
    'layout',
    'grid'
  ]),
  entry('/forms/buttons', 'Buttons', 'Forms', 'Appearances, statuses, sizes and groups.', [
    'button',
    'button-group',
    'split-button'
  ]),
  entry(
    '/forms/datepicker',
    'Datepicker',
    'Forms',
    'Date, range, month, quarter, time zone and preset pickers.',
    ['datepicker', 'calendar', 'time', 'time-zone', 'presets']
  ),
  entry('/ui-features/grid', 'Grid', 'UI Features', 'Responsive layout grid.', ['grid', 'layout']),
  entry('/ui-features/icons', 'Icons', 'UI Features', 'Icon packs, sizes and colors.', [
    'icon',
    'fonts',
    'svg'
  ]),
  entry(
    '/ui-features/typography',
    'Typography',
    'UI Features',
    'Headings, text and inline styles.',
    ['typography', 'text']
  ),
  entry(
    '/ui-features/animated-searches',
    'Animated searches',
    'UI Features',
    'Search fields with animated states.',
    ['search', 'input', 'animation']
  ),
  entry(
    '/modal-overlays/dialog',
    'Dialog',
    'Modals & overlays',
    'Dialogs, backdrops and focus handling.',
    ['dialog', 'modal', 'focus-trap']
  ),
  entry('/modal-overlays/window', 'Window', 'Modals & overlays', 'Floating window overlays.', [
    'window',
    'overlay'
  ]),
  entry('/modal-overlays/popover', 'Popover', 'Modals & overlays', 'Contextual popovers.', [
    'popover',
    'overlay'
  ]),
  entry(
    '/modal-overlays/toastr',
    'Toastr',
    'Modals & overlays',
    'Toast notifications with promises, actions, pause and limits.',
    ['toastr', 'notification', 'promise']
  ),
  entry(
    '/modal-overlays/tooltip',
    'Tooltip',
    'Modals & overlays',
    'Tooltips for mouse and keyboard.',
    ['tooltip', 'overlay']
  ),
  entry(
    '/extra-components/calendar',
    'Calendar',
    'Components',
    'Date selection, business days and holidays.',
    ['calendar', 'date', 'holidays']
  ),
  entry(
    '/extra-components/progress-bar',
    'Progress bar',
    'Components',
    'Determinate and indeterminate progress.',
    ['progress', 'loading']
  ),
  entry('/extra-components/loader', 'Loader', 'Components', 'Loading indicators and sizes.', [
    'loader',
    'loading'
  ]),
  entry('/extra-components/alert', 'Alert', 'Components', 'Inline status messages.', [
    'alert',
    'feedback'
  ]),
  entry(
    '/extra-components/calendar-kit',
    'Calendar kit',
    'Components',
    'Composable calendar building blocks.',
    ['calendar', 'calendar-kit']
  ),
  entry(
    '/extra-components/chat',
    'Chat',
    'Components',
    'Chat messages, presence, reactions, message actions, attachments and upload progress.',
    ['chat', 'messages', 'attachments', 'presence', 'reactions']
  ),
  entry('/maps/google-maps', 'Google Maps', 'Maps', 'Google Maps integration.', ['map', 'google'], {
    a11y: false,
    console: false
  }),
  entry(
    '/maps/leaflet-maps',
    'Leaflet maps',
    'Maps',
    'Leaflet map integration.',
    ['map', 'leaflet'],
    {
      a11y: false,
      console: false
    }
  ),
  entry(
    '/maps/bubble-maps',
    'Bubble maps',
    'Maps',
    'Bubble map visualization.',
    ['map', 'bubble'],
    {
      a11y: false,
      console: false
    }
  ),
  entry('/charts/echarts', 'ECharts', 'Charts', 'ECharts integration.', ['chart', 'echarts'], {
    a11y: false,
    console: false
  }),
  entry('/charts/chartsjs', 'Chart.js', 'Charts', 'Chart.js integration.', ['chart', 'chartjs'], {
    a11y: false,
    console: false
  }),
  entry(
    '/editors/ckeditor',
    'CKEditor',
    'Editors',
    'CKEditor integration.',
    ['editor', 'ckeditor'],
    {
      a11y: false,
      console: false
    }
  ),
  entry('/editors/tinymce', 'TinyMCE', 'Editors', 'TinyMCE integration.', ['editor', 'tinymce'], {
    a11y: false,
    console: false
  }),
  entry('/tables-data/react-table', 'React Table', 'Data & tables', 'TanStack Table integration.', [
    'table',
    'data'
  ]),
  entry(
    '/components/catalog',
    'Component catalog',
    'Tools',
    'Searchable index of every demo route.',
    ['catalog', 'search', 'docs'],
    { status: 'new' }
  ),
  entry(
    '/components/select',
    'Select & autocomplete',
    'Components',
    'Select, autocomplete, combobox, multi-select, async create, pagination and cached search.',
    ['select', 'autocomplete', 'combobox', 'creatable', 'pagination', 'search-cache']
  ),
  entry(
    '/components/data-grid',
    'DataGrid',
    'Data & tables',
    'Sorting, filters, server-side editing, saved views, column state and configurable export.',
    ['data-grid', 'table', 'virtualization', 'server-editing', 'column-state']
  ),
  entry(
    '/components/advanced-forms',
    'Advanced forms',
    'Forms',
    'Masks, currency, rating, color, files and password strength.',
    ['form', 'mask', 'currency', 'rating']
  ),
  entry(
    '/components/display',
    'Display & feedback',
    'Components',
    'Breadcrumbs, timeline, tree, table, scheduler and status cards.',
    ['display', 'feedback', 'timeline', 'tree']
  ),
  entry(
    '/components/overlays',
    'Overlays & editors',
    'Modals & overlays',
    'Drawer, confirm dialog, nested overlays, command palette recents and rich text editor.',
    ['drawer', 'command-palette', 'overlay-stack', 'rich-text']
  ),
  entry(
    '/components/charts',
    'Nebular charts',
    'Charts',
    'Line, area, bar, donut, pie, scatter and sparkline charts with accessible descriptions.',
    ['chart', 'line', 'bar', 'pie', 'a11y']
  ),
  entry(
    '/components/charts-advanced',
    'Advanced charts',
    'Charts',
    'Funnel, treemap, waterfall, radar, gauge and heatmap.',
    ['chart', 'funnel', 'radar', 'gauge']
  ),
  entry(
    '/components/charts-more',
    'More charts',
    'Charts',
    'BoxPlot, sankey, sunburst, word cloud and more.',
    ['chart', 'sankey', 'sunburst', 'wordcloud']
  ),
  entry(
    '/components/data-views',
    'Data views',
    'Data & tables',
    'Gantt with mixed time zones, pivot table, diff viewer, virtual list and infinite scroll.',
    ['gantt', 'time-zone', 'pivot', 'diff', 'virtual-list']
  ),
  entry(
    '/components/utilities',
    'Utilities',
    'Components',
    'Code blocks, JSON, barcode, phone, split pane, wizard and more.',
    ['utilities', 'code', 'wizard']
  ),
  entry(
    '/components/layout-kit',
    'Layout kit',
    'Layout',
    'Container, flex, stack, grid, aspect ratio, affix and watermark.',
    ['layout', 'grid', 'watermark']
  ),
  entry(
    '/components/content-kit',
    'Content kit',
    'Components',
    'Markdown, mentions, signature, cropper, file manager and org chart.',
    ['markdown', 'signature', 'file-manager']
  ),
  entry(
    '/components/editors',
    'Editors',
    'Editors',
    'Code, JSON, Markdown, template, emoji and icon pickers.',
    ['editor', 'code', 'markdown']
  ),
  entry(
    '/components/form-builders',
    'Form builders',
    'Forms',
    'Schema form, designer, property grid, decision table and import preview.',
    ['schema', 'form-designer', 'decision-table']
  ),
  entry(
    '/components/workspace',
    'Workspace',
    'Components',
    'Dock layout, toolbar, table of contents, inline edit and audit trail.',
    ['workspace', 'dock', 'audit']
  ),
  entry(
    '/components/media',
    'Media & files',
    'Components',
    'Media player, file preview, annotations, upload queue and masonry.',
    ['media', 'file-preview', 'upload']
  ),
  entry(
    '/components/scheduling',
    'Scheduling',
    'Components',
    'Recurrence editor, time slots, availability and scheduler conflict detection.',
    ['scheduling', 'recurrence', 'availability', 'conflicts']
  ),
  entry(
    '/components/insights',
    'Insights & diagnostics',
    'Components',
    'KPI cards, log viewer, trace waterfall and chat sources.',
    ['insights', 'logs', 'trace']
  ),
  entry(
    '/components/i18n',
    'Internationalization',
    'Components',
    'Locales en-US, pt-BR, es-ES and fr-FR, message overrides, RTL and localized formatters.',
    ['i18n', 'locale', 'rtl', 'es-ES', 'fr-FR']
  ),
  entry(
    '/components/file-explorer',
    'File explorer',
    'Data & tables',
    'File system provider, views, details panel, tabs, dual pane, trash, permissions and simulated failures.',
    ['file-explorer', 'files', 'upload', 'permissions', 'details'],
    { status: 'new' }
  ),
  entry(
    '/components/navigation',
    'Menu & status bars',
    'Layout',
    'MenuBar, CommandBar and StatusBar with nested menus, overflow and live status.',
    ['menu-bar', 'command-bar', 'status-bar', 'navigation', 'shortcuts'],
    { status: 'new' }
  ),
  entry(
    '/components/desktop-advanced',
    'Desktop advanced',
    'Desktop',
    'Widgets, layout preferences, templates, surfaces, attention, snap assist, icons, iframe apps and window chrome.',
    ['desktop', 'widgets', 'layout', 'surface', 'attention', 'snap-assist', 'iframe'],
    { status: 'new' }
  ),
  entry(
    '/components/desktop',
    'Desktop embedded',
    'Desktop',
    'Window manager embedded in the classic layout.',
    ['desktop', 'windows', 'taskbar']
  ),
  entry(
    '/desktop',
    'Desktop fullscreen',
    'Desktop',
    'Fullscreen desktop with workspaces, command palette and flyout start menu.',
    ['desktop', 'windows', 'taskbar', 'fullscreen']
  ),
  entry(
    '/components/hooks',
    'Hooks & utilities',
    'Tools',
    'Public hooks for breakpoints, measuring, key navigation, focus and overlay layers.',
    ['hooks', 'breakpoint', 'measure', 'focus', 'overlay'],
    { status: 'new' }
  ),
  entry(
    '/components/states',
    'States & feedback',
    'Tools',
    'Empty, loading, error, disabled, permission and long-text states.',
    ['states', 'empty', 'loading', 'error', 'i18n'],
    { status: 'new' }
  ),
  entry(
    '/components/lab',
    'Components lab',
    'Tools',
    'Anchor, cascader, dashboard grid, kanban, tour, mind map and workflow designer.',
    ['lab', 'kanban', 'mindmap', 'workflow'],
    { status: 'lab' }
  )
];

export const demoCatalogByPath = new Map(demoCatalog.map((item) => [item.path, item]));

export function demoDocumentTitle(pathname: string): string {
  const normalized = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const item = demoCatalogByPath.get(normalized);

  return item ? `${item.title} · Nebular React Demo` : 'Nebular React Demo';
}
