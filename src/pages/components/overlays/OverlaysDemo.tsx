import {
  Button,
  Card,
  CommandPalette,
  ConfirmDialog,
  Drawer,
  HoverCard,
  Modal,
  RichTextEditor
} from '@nebular-react/core';
import React, { useEffect, useMemo, useRef, useState } from 'react';

export function OverlaysDemo() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');
  const [paletteLoading, setPaletteLoading] = useState(false);
  const [layeredOpen, setLayeredOpen] = useState(false);
  const [nestedOpen, setNestedOpen] = useState(false);
  const [recentPaletteOpen, setRecentPaletteOpen] = useState(false);
  const [recentStatus, setRecentStatus] = useState('No recents recorded');
  const recentIdsRef = useRef<string[]>([]);
  const recentStorage = useMemo(
    () => ({
      load: () => recentIdsRef.current,
      save: (ids: string[]) => {
        recentIdsRef.current = ids;
        setRecentStatus(ids.length ? `${ids.length} recent action(s)` : 'No recents recorded');
      }
    }),
    []
  );
  const [html, setHtml] = useState('<p>Hello from the new rich text editor.</p>');

  useEffect(() => {
    if (!paletteOpen || !paletteQuery.trim()) {
      setPaletteLoading(false);
      return undefined;
    }

    setPaletteLoading(true);
    const timer = window.setTimeout(() => setPaletteLoading(false), 300);
    return () => window.clearTimeout(timer);
  }, [paletteOpen, paletteQuery]);

  return (
    <div className="row">
      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Drawer</Card.Header>
          <Card.Body>
            <Button onClick={() => setDrawerOpen(true)}>Open drawer</Button>
            <Drawer
              opened={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              title="Filters"
              position="right"
              size={360}
            >
              <p>Drawer content rendered through a portal.</p>
              <Button onClick={() => setDrawerOpen(false)}>Close</Button>
            </Drawer>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Confirm dialog</Card.Header>
          <Card.Body>
            <Button status="danger" onClick={() => setConfirmOpen(true)}>
              Delete item
            </Button>
            <ConfirmDialog
              opened={confirmOpen}
              title="Delete item?"
              message="This action cannot be undone."
              danger
              onCancel={() => setConfirmOpen(false)}
              onConfirm={() => setConfirmOpen(false)}
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Command palette</Card.Header>
          <Card.Body>
            <Button onClick={() => setPaletteOpen(true)}>Open command palette</Button>
            <CommandPalette
              opened={paletteOpen}
              onClose={() => setPaletteOpen(false)}
              onSearch={setPaletteQuery}
              loading={paletteLoading}
              recentActions={[
                {
                  id: 'recent-profile',
                  label: 'Open profile',
                  description: 'Recently used',
                  onSelect: () => setPaletteOpen(false)
                }
              ]}
              actions={[
                {
                  id: 'profile',
                  label: 'Open profile',
                  description: 'Navigate to your profile',
                  group: 'Navigation',
                  onSelect: () => setPaletteOpen(false)
                },
                {
                  id: 'settings',
                  label: 'Open settings',
                  description: 'Manage preferences',
                  group: 'Navigation',
                  onSelect: () => setPaletteOpen(false)
                },
                {
                  id: 'theme',
                  label: 'Toggle theme',
                  group: 'Appearance',
                  onSelect: () => setPaletteOpen(false)
                }
              ]}
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Nested overlays</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0 }}>
              Escape reaches only the topmost layer. Scroll stays locked until the last layer
              closes, and focus returns to the trigger.
            </p>
            <Button onClick={() => setLayeredOpen(true)}>Open layered dialog</Button>
            <Modal
              opened={layeredOpen}
              onClose={() => {
                setNestedOpen(false);
                setLayeredOpen(false);
              }}
              title="Outer layer"
            >
              <p>This is the first layer. Opening a nested layer stacks it above this one.</p>
              <Button onClick={() => setNestedOpen(true)}>Open nested dialog</Button>
              <Modal
                opened={nestedOpen}
                onClose={() => setNestedOpen(false)}
                title="Nested layer"
                size={360}
              >
                <p>Only this layer handles Escape and owns the focus trap.</p>
                <Button onClick={() => setNestedOpen(false)}>Close nested dialog</Button>
              </Modal>
            </Modal>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Command palette with recents</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0 }}>
              Recent actions are persisted by an adapter, disabled actions are skipped and the
              palette supports nested pages.
            </p>
            <Button onClick={() => setRecentPaletteOpen(true)}>Open palette with recents</Button>
            <p role="status" style={{ margin: '0.5rem 0 0', fontSize: '0.8rem' }}>
              {recentStatus}
            </p>
            <CommandPalette
              opened={recentPaletteOpen}
              onClose={() => setRecentPaletteOpen(false)}
              recentStorage={recentStorage}
              maxRecent={3}
              onRecentActionsChange={(ids) =>
                setRecentStatus(
                  ids.length ? `${ids.length} recent action(s)` : 'No recents recorded'
                )
              }
              labels={{ clearRecent: 'Clear recent commands' }}
              actions={[
                {
                  id: 'profile',
                  label: 'Open profile',
                  group: 'Navigation',
                  onSelect: () => setRecentPaletteOpen(false)
                },
                {
                  id: 'settings',
                  label: 'Open settings',
                  group: 'Navigation',
                  onSelect: () => setRecentPaletteOpen(false)
                },
                {
                  id: 'layout',
                  label: 'Change layout',
                  group: 'Workspace',
                  children: [
                    {
                      id: 'layout-compact',
                      label: 'Compact layout',
                      onSelect: () => setRecentPaletteOpen(false)
                    },
                    {
                      id: 'layout-comfortable',
                      label: 'Comfortable layout',
                      onSelect: () => setRecentPaletteOpen(false)
                    }
                  ]
                },
                {
                  id: 'delete',
                  label: 'Delete workspace',
                  group: 'Danger zone',
                  disabled: true
                }
              ]}
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Hover card</Card.Header>
          <Card.Body>
            <HoverCard
              position="top"
              content={
                <div>
                  <strong>Han Solo</strong>
                  <div>Pilot and smuggler</div>
                </div>
              }
            >
              <Button appearance="ghost">Hover me</Button>
            </HoverCard>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Rich text editor</Card.Header>
          <Card.Body>
            <RichTextEditor value={html} onChange={setHtml} minHeight={180} />
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
