/**
 * Single source of truth for the demo navigation tree.
 *
 * `PageMenu` renders this tree in the classic layout, and the desktop start menu
 * derives its group flyouts from the exact same structure, so the two never drift.
 */

export interface PageMenuItem {
  id: string;
  title: string;
  /** Nebular icon name (without the pack prefix). */
  icon?: string;
  /** Router path, rendered with `Link`. */
  to?: string;
  /** Plain anchor for legacy routes that are not part of the router. */
  href?: string;
  /** Renders the item as a top-level group. */
  group?: boolean;
  /** Desktop app id when it differs from the menu id. */
  appId?: string;
  children?: PageMenuItem[];
}

export interface PageMenuGroup {
  id: string;
  title: string;
  groups?: PageMenuGroup[];
}

export const pageMenuItems: PageMenuItem[] = [
  { id: 'e-commerce', title: 'e-commerce', icon: 'shopping-cart-outline', to: '/' },
  { id: 'iot-dashboard', title: 'IoT Dashboard', icon: 'home-outline', to: '/iot-dashboard' },
  {
    id: 'new-components',
    title: 'New Components',
    group: true,
    children: [
      {
        id: 'select-advanced',
        title: 'Select & Autocomplete',
        icon: 'chevron-down-outline',
        to: '/components/select',
        appId: 'select'
      },
      {
        id: 'data-grid',
        title: 'DataGrid',
        icon: 'grid-outline',
        to: '/components/data-grid',
        appId: 'datagrid'
      },
      {
        id: 'advanced-forms',
        title: 'Advanced Forms',
        icon: 'edit-2-outline',
        to: '/components/advanced-forms'
      },
      {
        id: 'display-components',
        title: 'Display & Feedback',
        icon: 'layers-outline',
        to: '/components/display',
        appId: 'display'
      },
      {
        id: 'overlay-components',
        title: 'Overlays & Editor',
        icon: 'browser-outline',
        to: '/components/overlays',
        appId: 'overlays'
      },
      {
        id: 'nebular-charts',
        title: 'Nebular Charts',
        icon: 'pie-chart-outline',
        to: '/components/charts',
        appId: 'charts'
      },
      {
        id: 'advanced-charts',
        title: 'Advanced Charts',
        icon: 'bar-chart-outline',
        to: '/components/charts-advanced',
        appId: 'charts-advanced'
      },
      {
        id: 'data-views',
        title: 'Data Views',
        icon: 'list-outline',
        to: '/components/data-views'
      },
      {
        id: 'utilities',
        title: 'Utilities & Feedback',
        icon: 'settings-2-outline',
        to: '/components/utilities'
      },
      {
        id: 'layout-kit',
        title: 'Layout Kit',
        icon: 'grid-outline',
        to: '/components/layout-kit'
      },
      {
        id: 'content-kit',
        title: 'Content Kit',
        icon: 'image-outline',
        to: '/components/content-kit'
      },
      { id: 'editors', title: 'Editors & Diff', icon: 'text-outline', to: '/components/editors' },
      {
        id: 'form-builders',
        title: 'Form Builders',
        icon: 'build-outline',
        to: '/components/form-builders'
      },
      {
        id: 'workspace',
        title: 'Workspace & Collaboration',
        icon: 'briefcase-outline',
        to: '/components/workspace'
      },
      { id: 'media', title: 'Media & Files', icon: 'film-outline', to: '/components/media' },
      {
        id: 'scheduling',
        title: 'Scheduling',
        icon: 'calendar-outline',
        to: '/components/scheduling'
      },
      {
        id: 'insights',
        title: 'Insights & Diagnostics',
        icon: 'activity-outline',
        to: '/components/insights'
      },
      {
        id: 'charts-more',
        title: 'More Charts',
        icon: 'bar-chart-outline',
        to: '/components/charts-more'
      },
      {
        id: 'i18n',
        title: 'Internationalization',
        icon: 'globe-outline',
        to: '/components/i18n'
      },
      {
        id: 'catalog',
        title: 'Component Catalog',
        icon: 'search-outline',
        to: '/components/catalog'
      },
      {
        id: 'file-explorer',
        title: 'File Explorer',
        icon: 'folder-outline',
        to: '/components/file-explorer'
      },
      {
        id: 'navigation',
        title: 'Menu & Status Bars',
        icon: 'menu-outline',
        to: '/components/navigation'
      },
      {
        id: 'desktop-advanced',
        title: 'Desktop Advanced',
        icon: 'layers-outline',
        to: '/components/desktop-advanced'
      },
      {
        id: 'hooks',
        title: 'Hooks & Utilities',
        icon: 'code-outline',
        to: '/components/hooks'
      },
      {
        id: 'states',
        title: 'States & Feedback',
        icon: 'alert-circle-outline',
        to: '/components/states'
      },
      {
        id: 'desktop-mode',
        title: 'Desktop Mode',
        icon: 'monitor-outline',
        to: '/components/desktop',
        appId: 'desktop'
      },
      {
        id: 'components-lab',
        title: 'Components Lab',
        icon: 'flask-outline',
        to: '/components/lab',
        appId: 'lab'
      }
    ]
  },
  {
    id: 'features',
    title: 'Features',
    group: true,
    children: [
      {
        id: 'layout',
        title: 'Layout',
        icon: 'layout-outline',
        children: [
          { id: 'stepper', title: 'Stepper', to: '/layout/stepper' },
          { id: 'list', title: 'List', to: '/layout/list' },
          { id: 'accordion', title: 'Accordion', to: '/layout/accordion' },
          { id: 'tabs', title: 'Tabs', to: '/layout/tabs' }
        ]
      },
      {
        id: 'forms',
        title: 'Forms',
        icon: 'edit-2-outline',
        children: [
          { id: 'form-inputs', title: 'Form Inputs', to: '/forms/form-inputs' },
          { id: 'form-layouts', title: 'Form Layouts', to: '/forms/form-layouts' },
          { id: 'buttons', title: 'Buttons', to: '/forms/buttons' },
          { id: 'datepicker', title: 'Datepicker', to: '/forms/datepicker' }
        ]
      },
      {
        id: 'ui-features',
        title: 'UI Features',
        icon: 'keypad-outline',
        children: [
          { id: 'grid', title: 'Grid', to: '/ui-features/grid' },
          { id: 'icons', title: 'Icons', to: '/ui-features/icons' },
          { id: 'typography', title: 'Typography', to: '/ui-features/typography' },
          {
            id: 'animated-searches',
            title: 'Animated Searches',
            to: '/ui-features/animated-searches'
          }
        ]
      },
      {
        id: 'modal-overlays',
        title: 'Modal & Overlays',
        icon: 'browser-outline',
        children: [
          { id: 'dialog', title: 'Dialog', to: '/modal-overlays/dialog' },
          { id: 'window', title: 'Window', to: '/modal-overlays/window' },
          { id: 'popover', title: 'Popover', to: '/modal-overlays/popover' },
          { id: 'toastr', title: 'Toastr', to: '/modal-overlays/toastr' },
          { id: 'tooltip', title: 'Tooltip', to: '/modal-overlays/tooltip' }
        ]
      },
      {
        id: 'extra-components',
        title: 'Extra Components',
        icon: 'message-circle-outline',
        children: [
          { id: 'calendar', title: 'Calendar', to: '/extra-components/calendar' },
          { id: 'progress-bar', title: 'Progress Bar', to: '/extra-components/progress-bar' },
          { id: 'loader', title: 'Loader', to: '/extra-components/loader' },
          { id: 'alert', title: 'Alert', to: '/extra-components/alert' },
          { id: 'calendar-kit', title: 'Calendar Kit', to: '/extra-components/calendar-kit' },
          { id: 'chat', title: 'Chat', to: '/extra-components/chat' }
        ]
      },
      {
        id: 'maps',
        title: 'Maps',
        icon: 'map-outline',
        children: [
          { id: 'google-maps', title: 'Google Maps', to: '/maps/google-maps' },
          { id: 'leaflet-maps', title: 'Leaflet Maps', to: '/maps/leaflet-maps' },
          { id: 'bubble-maps', title: 'Bubble Maps', to: '/maps/bubble-maps' }
        ]
      },
      {
        id: 'charts',
        title: 'Charts',
        icon: 'pie-chart-outline',
        children: [
          { id: 'echarts', title: 'Echarts', to: '/charts/echarts' },
          { id: 'chartsjs', title: 'Charts.js', to: '/charts/chartsjs', appId: 'chartjs' }
        ]
      },
      {
        id: 'editors',
        title: 'Editors',
        icon: 'text-outline',
        children: [
          { id: 'tinymce', title: 'TinyMCE', to: '/editors/tinymce' },
          { id: 'ckeditor', title: 'CKEditor', to: '/editors/ckeditor' }
        ]
      },
      {
        id: 'tables-data',
        title: 'Tables & Data',
        icon: 'grid-outline',
        children: [
          { id: 'react-table', title: 'React Table', to: '/tables-data/react-table' },
          { id: 'tree-grid', title: 'Tree Grid', href: '/pages/tables-data/tree-grid' }
        ]
      }
    ]
  }
];

function buildPageMenuGroups(items: PageMenuItem[], parentId?: string): PageMenuGroup[] {
  return items
    .filter((item) => (item.children?.length ?? 0) > 0)
    .map((item) => {
      const id = parentId ? `${parentId}-${item.id}` : item.id;

      return {
        id,
        title: item.title,
        groups: buildPageMenuGroups(item.children ?? [], id)
      };
    });
}

function collectPageMenuAppGroups(
  items: PageMenuItem[],
  parentId: string | undefined,
  result: Record<string, string>
) {
  items.forEach((item) => {
    const id = parentId ? `${parentId}-${item.id}` : item.id;

    if (item.children?.length) {
      collectPageMenuAppGroups(item.children, id, result);
      return;
    }

    if (parentId) {
      result[item.appId ?? item.id] = parentId;
    }
  });
}

/** Group tree consumed by the desktop start menu. */
export const pageMenuGroups = buildPageMenuGroups(pageMenuItems);

/** Maps a desktop app id to its group id in `pageMenuGroups`. */
export const pageMenuAppGroupIds: Record<string, string> = {};
collectPageMenuAppGroups(pageMenuItems, undefined, pageMenuAppGroupIds);
