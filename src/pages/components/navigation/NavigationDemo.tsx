import { Button, Card, CommandBar, Icon, MenuBar, StatusBar } from '@nebular-react/core';
import React, { useState } from 'react';

const frameStyle: React.CSSProperties = {
  border: '1px solid var(--border-basic-color-3, #e4e9f2)',
  borderRadius: '0.5rem',
  overflow: 'hidden',
  background: 'var(--background-basic-color-1, #ffffff)'
};

const documentStyle: React.CSSProperties = {
  minHeight: 180,
  padding: '1rem 1.25rem',
  background: 'var(--background-basic-color-2, #f7f9fc)'
};

export function NavigationDemo() {
  const [lastAction, setLastAction] = useState('No command selected');
  const [commandAction, setCommandAction] = useState('No command selected');
  const [syncing, setSyncing] = useState(true);
  const progress = syncing ? 60 : 100;

  const select = (action: string) => () => setLastAction(action);
  const selectCommand = (action: string) => () => setCommandAction(action);

  return (
    <div className="row">
      <div className="col-12">
        <Card>
          <Card.Header>Menu, command &amp; status bars</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0, maxWidth: 820 }}>
              Application chrome for desktop-style products. <code>MenuBar</code> provides nested
              menus with roving focus, shortcuts and full keyboard navigation.{' '}
              <code>CommandBar</code> keeps the most used actions visible and moves the rest into an
              overflow menu. <code>StatusBar</code> renders aligned sections with tone, progress and
              live announcements.
            </p>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Application menu</Card.Header>
          <Card.Body>
            <div style={frameStyle}>
              <MenuBar ariaLabel="Application menu">
                <MenuBar.Menu label="File">
                  <MenuBar.Item shortcut="Ctrl+N" onSelect={select('New document')}>
                    New
                  </MenuBar.Item>
                  <MenuBar.Item shortcut="Ctrl+O" onSelect={select('Open document')}>
                    Open...
                  </MenuBar.Item>
                  <MenuBar.Separator />
                  <MenuBar.Item shortcut="Ctrl+S" onSelect={select('Save document')}>
                    Save
                  </MenuBar.Item>
                  <MenuBar.Item shortcut="Ctrl+Shift+S" onSelect={select('Save as')}>
                    Save as...
                  </MenuBar.Item>
                  <MenuBar.Separator />
                  <MenuBar.Item disabled shortcut="Ctrl+P">
                    Print
                  </MenuBar.Item>
                  <MenuBar.Item shortcut="Ctrl+Q" onSelect={select('Exit')}>
                    Exit
                  </MenuBar.Item>
                </MenuBar.Menu>
                <MenuBar.Menu label="Edit">
                  <MenuBar.Item shortcut="Ctrl+Z" onSelect={select('Undo')}>
                    Undo
                  </MenuBar.Item>
                  <MenuBar.Item shortcut="Ctrl+Y" onSelect={select('Redo')}>
                    Redo
                  </MenuBar.Item>
                  <MenuBar.Separator />
                  <MenuBar.Item shortcut="Ctrl+X" onSelect={select('Cut')}>
                    Cut
                  </MenuBar.Item>
                  <MenuBar.Item shortcut="Ctrl+C" onSelect={select('Copy')}>
                    Copy
                  </MenuBar.Item>
                  <MenuBar.Item shortcut="Ctrl+V" onSelect={select('Paste')}>
                    Paste
                  </MenuBar.Item>
                </MenuBar.Menu>
                <MenuBar.Menu label="View">
                  <MenuBar.Item shortcut="Ctrl++" onSelect={select('Zoom in')}>
                    Zoom in
                  </MenuBar.Item>
                  <MenuBar.Item shortcut="Ctrl+-" onSelect={select('Zoom out')}>
                    Zoom out
                  </MenuBar.Item>
                  <MenuBar.Item shortcut="Ctrl+0" onSelect={select('Actual size')}>
                    Actual size
                  </MenuBar.Item>
                  <MenuBar.Separator />
                  <MenuBar.Item onSelect={select('Toggle sidebar')}>Toggle sidebar</MenuBar.Item>
                </MenuBar.Menu>
              </MenuBar>
              <div style={documentStyle}>
                <p style={{ margin: 0, fontWeight: 600 }}>Quarterly report.md</p>
                <p style={{ margin: '0.5rem 0 0', color: 'var(--text-hint-color, #8f9bb3)' }}>
                  Open a menu and choose a command. The status below updates as you work.
                </p>
                <p style={{ margin: '1rem 0 0' }} role="status">
                  Last action: {lastAction}
                </p>
              </div>
              <StatusBar ariaLabel="Document status">
                <StatusBar.Section icon={<Icon icon="checkmark-circle-outline" />}>
                  Ready
                </StatusBar.Section>
                <StatusBar.Separator />
                <StatusBar.Section>main</StatusBar.Section>
                <StatusBar.Section align="end" progress={progress} tone="success" live>
                  {syncing ? 'Syncing' : 'Saved'}
                </StatusBar.Section>
                <StatusBar.Section>UTF-8</StatusBar.Section>
              </StatusBar>
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Command bar</Card.Header>
          <Card.Body>
            <div style={frameStyle}>
              <CommandBar ariaLabel="Document actions" maxVisibleItems={5}>
                <CommandBar.Group label="File">
                  <CommandBar.Item
                    icon={<Icon icon="save-outline" />}
                    onSelect={selectCommand('Save')}
                  >
                    Save
                  </CommandBar.Item>
                  <CommandBar.Item
                    icon={<Icon icon="folder-outline" />}
                    onSelect={selectCommand('Open')}
                  >
                    Open
                  </CommandBar.Item>
                  <CommandBar.Item icon={<Icon icon="printer-outline" />} disabled>
                    Print
                  </CommandBar.Item>
                  <CommandBar.Item
                    icon={<Icon icon="share-outline" />}
                    onSelect={selectCommand('Share')}
                  >
                    Share
                  </CommandBar.Item>
                </CommandBar.Group>
                <CommandBar.Separator />
                <CommandBar.Group label="Edit">
                  <CommandBar.Item
                    icon={<Icon icon="edit-outline" />}
                    onSelect={selectCommand('Undo')}
                  >
                    Undo
                  </CommandBar.Item>
                  <CommandBar.Item
                    icon={<Icon icon="repeat-outline" />}
                    onSelect={selectCommand('Redo')}
                  >
                    Redo
                  </CommandBar.Item>
                  <CommandBar.Item
                    icon={<Icon icon="copy-outline" />}
                    onSelect={selectCommand('Copy')}
                  >
                    Copy
                  </CommandBar.Item>
                </CommandBar.Group>
                <CommandBar.Separator />
                <CommandBar.Group label="View" align="end">
                  <CommandBar.Item
                    icon={<Icon icon="search-outline" />}
                    onSelect={selectCommand('Find')}
                  >
                    Find
                  </CommandBar.Item>
                  <CommandBar.Item
                    icon={<Icon icon="expand-outline" />}
                    onSelect={selectCommand('Full screen')}
                  >
                    Full screen
                  </CommandBar.Item>
                </CommandBar.Group>
              </CommandBar>
              <div style={documentStyle}>
                <p style={{ margin: 0, fontWeight: 600 }}>Quarterly report.md</p>
                <p style={{ margin: '0.5rem 0 0', color: 'var(--text-hint-color, #8f9bb3)' }}>
                  Save, Open, Print, Share and Undo stay visible; the remaining commands move into
                  the overflow menu.
                </p>
                <p style={{ margin: '1rem 0 0' }} role="status">
                  Last command: {commandAction}
                </p>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Compact command bar</Card.Header>
          <Card.Body>
            <CommandBar ariaLabel="Formatting" size="sm" appearance="subtle" compact>
              <CommandBar.Group label="Format">
                <CommandBar.Item
                  ariaLabel="Bold"
                  icon={<Icon icon="edit-outline" />}
                  onSelect={selectCommand('Bold')}
                >
                  Bold
                </CommandBar.Item>
                <CommandBar.Item
                  ariaLabel="Copy"
                  icon={<Icon icon="copy-outline" />}
                  onSelect={selectCommand('Copy')}
                >
                  Copy
                </CommandBar.Item>
              </CommandBar.Group>
              <CommandBar.Group label="View" align="end">
                <CommandBar.Item
                  ariaLabel="Find"
                  icon={<Icon icon="search-outline" />}
                  onSelect={selectCommand('Find')}
                >
                  Find
                </CommandBar.Item>
                <CommandBar.Item
                  ariaLabel="Full screen"
                  icon={<Icon icon="expand-outline" />}
                  onSelect={selectCommand('Full screen')}
                >
                  Full screen
                </CommandBar.Item>
              </CommandBar.Group>
            </CommandBar>
            <p style={{ margin: '1rem 0 0' }} role="status">
              Last command: {commandAction}
            </p>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Compact subtle menu</Card.Header>
          <Card.Body>
            <MenuBar ariaLabel="Compact application menu" size="sm" appearance="subtle">
              <MenuBar.Menu label="File">
                <MenuBar.Item shortcut="Ctrl+N">New</MenuBar.Item>
                <MenuBar.Item shortcut="Ctrl+S">Save</MenuBar.Item>
                <MenuBar.Item disabled>Print</MenuBar.Item>
              </MenuBar.Menu>
              <MenuBar.Menu label="Edit">
                <MenuBar.Item shortcut="Ctrl+Z">Undo</MenuBar.Item>
                <MenuBar.Item shortcut="Ctrl+Y">Redo</MenuBar.Item>
              </MenuBar.Menu>
              <MenuBar.Menu label="View">
                <MenuBar.Item>Zoom in</MenuBar.Item>
                <MenuBar.Item>Zoom out</MenuBar.Item>
              </MenuBar.Menu>
            </MenuBar>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Connection states</Card.Header>
          <Card.Body>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <StatusBar ariaLabel="Connected status">
                <StatusBar.Section icon={<Icon icon="wifi-outline" />} tone="success">
                  Connected
                </StatusBar.Section>
                <StatusBar.Separator />
                <StatusBar.Section align="end" progress={100} tone="success">
                  Backed up
                </StatusBar.Section>
              </StatusBar>
              <StatusBar ariaLabel="Reconnecting status">
                <StatusBar.Section icon={<Icon icon="sync-outline" />} tone="warning" live>
                  Reconnecting
                </StatusBar.Section>
                <StatusBar.Separator />
                <StatusBar.Section align="end" progress={35} tone="warning">
                  Retrying
                </StatusBar.Section>
              </StatusBar>
              <StatusBar ariaLabel="Offline status">
                <StatusBar.Section icon={<Icon icon="wifi-off-outline" />} tone="danger" live>
                  Offline
                </StatusBar.Section>
                <StatusBar.Separator />
                <StatusBar.Section align="end" tone="danger">
                  Changes stay on this device
                </StatusBar.Section>
              </StatusBar>
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Live sync</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0 }}>
              The right section uses <code>progress</code>, <code>tone</code> and <code>live</code>{' '}
              to announce the sync state. Toggle it to see the progress bar and the accessible live
              region update.
            </p>
            <Button size="small" onClick={() => setSyncing((value) => !value)}>
              {syncing ? 'Finish sync' : 'Start sync'}
            </Button>
            <div style={{ marginTop: '0.75rem' }}>
              <StatusBar ariaLabel="Sync progress">
                <StatusBar.Section icon={<Icon icon="cloud-upload-outline" />}>
                  {syncing ? 'Uploading changes' : 'All changes saved'}
                </StatusBar.Section>
                <StatusBar.Section align="end" progress={progress} tone="info" live>
                  {syncing ? 'Syncing' : 'Complete'}
                </StatusBar.Section>
              </StatusBar>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

export default NavigationDemo;
