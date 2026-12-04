import {
  Button,
  Card,
  Desktop,
  DesktopAppFrame,
  DesktopLayoutPreferences,
  DesktopLayoutTemplates,
  DesktopSurface,
  DesktopWidgets,
  Icon,
  WindowBreadcrumb,
  WindowStatusBar,
  useDesktopWindow,
  type DesktopApp,
  type DesktopIcon,
  type DesktopLayoutSnapshot,
  type DesktopLayoutTemplate,
  type DesktopWidget,
  type DesktopWindowState,
  type VersionedLayoutTransport,
  type WindowBreadcrumbItem,
  type WindowStatusItem
} from '@nebular-react/core';
import React, { useMemo, useState } from 'react';

const breadcrumbItems: WindowBreadcrumbItem[] = [
  { key: 'home', label: 'Home', href: '#home' },
  { key: 'projects', label: 'Projects', href: '#projects' },
  { key: 'nebular', label: 'Nebular', href: '#nebular' },
  { key: 'desktop', label: 'Desktop advanced' }
];

const statusItems: WindowStatusItem[] = [
  { key: 'branch', label: 'main', tone: 'info' },
  { key: 'errors', label: '0 errors', tone: 'success' },
  { key: 'warnings', label: '2 warnings', tone: 'warning' }
];

const widgets: DesktopWidget[] = [
  {
    id: 'clock',
    title: 'Clock',
    description: 'Local time',
    content: <div style={{ fontSize: '1.8rem', fontWeight: 600, lineHeight: 1.1 }}>09:41</div>
  },
  {
    id: 'notes',
    title: 'Quick notes',
    description: 'A scratchpad pinned to the desktop.',
    defaultCollapsed: true,
    content: (
      <p style={{ margin: 0 }}>
        Review the weekly plan, reply to Ana and prepare the release notes before the standup.
      </p>
    )
  }
];

function windowSnapshot(index: number): DesktopLayoutSnapshot['windows'][number] {
  return {
    id: `window-${index}`,
    appId: 'notes',
    title: `Notes ${index}`,
    x: 40 + index * 24,
    y: 40 + index * 24,
    width: 420,
    height: 320,
    minimized: false,
    maximized: false,
    zIndex: index
  };
}

function createLayout(count: number, savedAt: string): DesktopLayoutSnapshot {
  return {
    version: 2,
    savedAt,
    windows: Array.from({ length: count }, (_value, index) => windowSnapshot(index + 1))
  };
}

function cloneSnapshot(snapshot: DesktopLayoutSnapshot | null): DesktopLayoutSnapshot | null {
  return snapshot ? (JSON.parse(JSON.stringify(snapshot)) as DesktopLayoutSnapshot) : null;
}

function createDemoTransport(initial: DesktopLayoutSnapshot): VersionedLayoutTransport {
  let snapshot = cloneSnapshot(initial);
  let revision = 'rev-1';
  let counter = 1;

  return {
    async load() {
      return snapshot
        ? { snapshot: cloneSnapshot(snapshot) as DesktopLayoutSnapshot, revision }
        : null;
    },
    async save(next) {
      snapshot = cloneSnapshot(next);
      counter += 1;
      revision = `rev-${counter}`;
      return { revision };
    }
  };
}

const surfaceDisplays = [
  {
    id: 'left',
    label: 'Left display',
    primary: true,
    bounds: { x: 0, y: 0, width: 640, height: 360 }
  },
  {
    id: 'right',
    label: 'Right display',
    bounds: { x: 640, y: 0, width: 640, height: 360 }
  }
];

const surfaceApps: DesktopApp[] = [
  {
    id: 'notes',
    title: 'Notes',
    icon: <Icon icon="file-text-outline" aria-hidden="true" />,
    content: <p style={{ margin: 0 }}>A window rendered by a standalone desktop surface.</p>
  },
  {
    id: 'tasks',
    title: 'Tasks',
    icon: <Icon icon="checkmark-square-outline" aria-hidden="true" />,
    content: (
      <p style={{ margin: 0 }}>Each surface only renders the windows assigned to its display.</p>
    )
  }
];

function AttentionDemoApp() {
  const { requestAttention } = useDesktopWindow();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <p style={{ margin: 0 }}>
        Click the button to flag this window as needing attention. The taskbar entry gets a badge
        and screen readers receive a status announcement. Focusing the window clears the flag.
      </p>
      <Button size="small" onClick={() => requestAttention()}>
        Request attention
      </Button>
    </div>
  );
}

const attentionApps: DesktopApp[] = [
  ...surfaceApps,
  {
    id: 'attention-demo',
    title: 'Attention demo',
    icon: <Icon icon="bell-outline" aria-hidden="true" />,
    content: <AttentionDemoApp />
  }
];

const attentionIcons: DesktopIcon[] = [
  {
    id: 'attention-notes',
    label: 'Notes',
    appId: 'notes',
    icon: <Icon icon="file-text-outline" aria-hidden="true" />
  },
  {
    id: 'attention-tasks',
    label: 'Tasks',
    appId: 'tasks',
    icon: <Icon icon="checkmark-square-outline" aria-hidden="true" />
  }
];

function createAttentionWindows(): DesktopWindowState[] {
  return [
    {
      id: 'attention-notes',
      appId: 'notes',
      title: 'Notes',
      x: 32,
      y: 32,
      width: 360,
      height: 240,
      minimized: false,
      maximized: false,
      zIndex: 1
    },
    {
      id: 'attention-demo',
      appId: 'attention-demo',
      title: 'Attention demo',
      x: 180,
      y: 120,
      width: 380,
      height: 260,
      minimized: false,
      maximized: false,
      zIndex: 2
    }
  ];
}

function createSurfaceWindows(): DesktopWindowState[] {
  return [
    {
      id: 'surface-left',
      appId: 'notes',
      title: 'Notes',
      displayId: 'left',
      x: 32,
      y: 32,
      width: 320,
      height: 220,
      minimized: false,
      maximized: false,
      zIndex: 1
    },
    {
      id: 'surface-right',
      appId: 'tasks',
      title: 'Tasks',
      displayId: 'right',
      x: 32,
      y: 32,
      width: 320,
      height: 220,
      minimized: false,
      maximized: false,
      zIndex: 1
    }
  ];
}

const embeddedDocument = `<!doctype html>
<html>
  <head><meta charset="utf-8" /><style>
    body { margin: 0; padding: 1.25rem; font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; }
    strong { color: #7dd3fc; }
  </style></head>
  <body>
    <strong>Sandboxed app</strong>
    <p>This iframe is rendered by DesktopAppFrame with a restrictive sandbox.</p>
  </body>
</html>`;

const embeddedSrc = `data:text/html;charset=utf-8,${encodeURIComponent(embeddedDocument)}`;

export function DesktopAdvancedDemo() {
  const [activeTemplateId, setActiveTemplateId] = useState('focus');
  const [templateStatus, setTemplateStatus] = useState('No template applied');
  const [snapshot, setSnapshot] = useState<DesktopLayoutSnapshot>(() =>
    createLayout(3, '2026-02-07T09:30:00.000Z')
  );
  const [surfaceWindows, setSurfaceWindows] = useState<DesktopWindowState[]>(createSurfaceWindows);

  const transport = useMemo(
    () => createDemoTransport(createLayout(2, '2026-02-06T10:00:00.000Z')),
    []
  );

  const templates = useMemo<DesktopLayoutTemplate[]>(
    () => [
      {
        id: 'focus',
        name: 'Focus',
        description: 'One editor window and no distractions.',
        snapshot: createLayout(1, '2026-02-01T09:00:00.000Z')
      },
      {
        id: 'support',
        name: 'Support',
        description: 'Tickets, chat and customer details side by side.',
        snapshot: createLayout(3, '2026-02-02T09:00:00.000Z')
      }
    ],
    []
  );

  return (
    <div className="row">
      <div className="col-12">
        <Card>
          <Card.Header>Desktop advanced</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0, maxWidth: 820 }}>
              Building blocks for products that live inside the desktop: window chrome, floating
              widgets, saved layouts, standalone surfaces and sandboxed iframe apps. The desktop
              window manager itself is demonstrated on the <code>Desktop embedded</code> and{' '}
              <code>Desktop fullscreen</code> pages.
            </p>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Window breadcrumb &amp; status bar</Card.Header>
          <Card.Body>
            <div
              style={{
                border: '1px solid var(--border-basic-color-3, #e4e9f2)',
                borderRadius: '0.5rem',
                overflow: 'hidden',
                background: 'var(--background-basic-color-1, #ffffff)'
              }}
            >
              <WindowBreadcrumb items={breadcrumbItems} ariaLabel="Demo window path" />
              <div style={{ padding: '0.75rem', minHeight: '7rem' }}>
                <p style={{ margin: 0 }}>
                  Window-scoped chrome for document editors. The breadcrumb collapses middle items
                  into an accessible popover and the status bar exposes tone-aware items.
                </p>
              </div>
              <WindowStatusBar
                items={statusItems}
                start={
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Icon icon="checkmark-circle-2-outline" aria-hidden="true" /> Ready
                  </span>
                }
                end={<span>UTF-8</span>}
                bordered
                ariaLabel="Demo window status"
              />
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Desktop widgets</Card.Header>
          <Card.Body>
            <div
              style={{
                position: 'relative',
                height: 360,
                borderRadius: '0.5rem',
                background: 'var(--background-basic-color-2, #f7f9fc)',
                overflow: 'hidden'
              }}
            >
              <DesktopWidgets
                widgets={widgets}
                defaultPosition={{ x: 24, y: 24 }}
                defaultSize={{ width: 280, height: 300 }}
                bounds={{ width: 520, height: 340 }}
                resizable
                ariaLabel="Demo desktop widgets"
              />
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Layout templates &amp; preferences</Card.Header>
          <Card.Body>
            <div className="row">
              <div className="col-md-12 col-lg-6">
                <DesktopLayoutTemplates
                  templates={templates}
                  activeTemplateId={activeTemplateId}
                  onApply={(template) => {
                    setActiveTemplateId(template.id);
                    setTemplateStatus(`Applied "${template.name}" layout`);
                  }}
                  ariaLabel="Demo layout templates"
                />
                <p role="status" style={{ margin: '0.75rem 0 0', fontSize: '0.8rem' }}>
                  {templateStatus}
                </p>
              </div>
              <div className="col-md-12 col-lg-6">
                <DesktopLayoutPreferences
                  transport={transport}
                  snapshot={snapshot}
                  onApplySnapshot={(next) => setSnapshot(next)}
                  showSummary
                  enabled
                />
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Desktop surfaces</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0, maxWidth: 820 }}>
              A <code>DesktopSurface</code> renders the windows assigned to one display. Products
              with multiple monitors can mount one surface per screen while sharing the same window
              state.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', height: 360 }}>
              {surfaceDisplays.map((display) => (
                <div key={display.id} style={{ flex: '1 1 50%', minWidth: 0 }}>
                  <DesktopSurface
                    surfaceId={display.id}
                    surfaceLabel={`${display.label} surface`}
                    displays={surfaceDisplays}
                    apps={surfaceApps}
                    windows={surfaceWindows}
                    onWindowsChange={setSurfaceWindows}
                  />
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Attention, snap assist and icon selection</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0, maxWidth: 820 }}>
              Request attention from a window to badge its taskbar entry and announce the change.
              Snap a window with <kbd>Alt</kbd>+arrow or by dragging it to an edge; the free area
              becomes a snap assist chooser. Wallpaper icons support Ctrl/Cmd/Shift selection and
              marquee selection.
            </p>
            <div style={{ height: 380 }}>
              <Desktop
                ariaLabel="Attention and snap assist demo"
                apps={attentionApps}
                defaultWindows={createAttentionWindows()}
                icons={attentionIcons}
                iconSelection
              />
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Sandboxed iframe apps</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0, maxWidth: 820 }}>
              <code>DesktopAppFrame</code> embeds third-party apps without giving them same-origin
              access by default. Messages are only delivered when their origin is explicitly
              allowed.
            </p>
            <div
              style={{
                height: 240,
                overflow: 'hidden',
                borderRadius: '0.5rem'
              }}
            >
              <DesktopAppFrame
                src={embeddedSrc}
                title="Sandboxed demo app"
                appId="sandbox-demo"
                sandbox={['allow-scripts']}
                allowedOrigins={[]}
              />
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

export default DesktopAdvancedDemo;
