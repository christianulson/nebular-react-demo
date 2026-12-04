import {
  Card,
  FileExplorer,
  FileExplorerDualPane,
  createMemoryFileSystemProvider,
  type FileEntry
} from '@nebular-react/core';
import React, { useMemo, useState } from 'react';

const seed: FileEntry[] = [
  {
    id: 'documents',
    name: 'Documents',
    path: '/Documents',
    type: 'folder',
    modifiedAt: '2026-02-02'
  },
  {
    id: 'reports',
    name: 'Reports',
    path: '/Documents/Reports',
    type: 'folder',
    modifiedAt: '2026-02-04'
  },
  {
    id: 'report',
    name: 'quarterly-report.pdf',
    path: '/Documents/Reports/quarterly-report.pdf',
    type: 'file',
    mimeType: 'application/pdf',
    size: 284_000,
    modifiedAt: '2026-02-05'
  },
  {
    id: 'notes',
    name: 'notes.md',
    path: '/Documents/notes.md',
    type: 'file',
    mimeType: 'text/markdown',
    size: 1_840,
    modifiedAt: '2026-02-06',
    url: 'data:text/markdown;charset=utf-8,%23%20Release%20notes%0A%0A-%20File%20explorer%20demo'
  },
  {
    id: 'assets',
    name: 'Assets',
    path: '/Assets',
    type: 'folder',
    modifiedAt: '2026-01-20'
  },
  {
    id: 'logo',
    name: 'logo.svg',
    path: '/Assets/logo.svg',
    type: 'file',
    mimeType: 'image/svg+xml',
    size: 4_200,
    modifiedAt: '2026-01-20',
    url: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="12" fill="%233366ff"/><text x="32" y="40" text-anchor="middle" fill="white" font-size="24">N</text></svg>'
  },
  {
    id: 'readme',
    name: 'README.txt',
    path: '/README.txt',
    type: 'file',
    mimeType: 'text/plain',
    size: 620,
    modifiedAt: '2026-02-07',
    permissions: { read: true, write: false, delete: false, download: true }
  }
];

export function FileExplorerDemo() {
  const [view, setView] = useState<'list' | 'grid' | 'details'>('list');
  const provider = useMemo(() => createMemoryFileSystemProvider(seed), []);
  const readOnlyProvider = useMemo(() => createMemoryFileSystemProvider(seed), []);

  return (
    <div className="row">
      <div className="col-12">
        <Card>
          <Card.Header>File explorer</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0, maxWidth: 820 }}>
              <code>FileExplorer</code> talks to a <code>FileSystemProvider</code> instead of a
              folder on disk. This demo uses the in-memory provider with search, views, selection,
              rename, move, trash, upload and download. The details panel exposes properties and a
              custom text preview. Switch the view or open a folder to explore the interaction
              model.
            </p>

            <div
              style={{
                display: 'flex',
                gap: '0.5rem',
                flexWrap: 'wrap',
                marginBottom: '0.75rem'
              }}
            >
              {(['list', 'grid', 'details'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={view === item}
                  onClick={() => setView(item)}
                  style={toggleStyle(view === item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div style={{ height: 440 }}>
              <FileExplorer
                provider={provider}
                defaultPath="/"
                view={view}
                onViewChange={(next) => setView(next)}
                searchable
                multiple
                defaultDetailsPanel
                renderPreview={(entry) =>
                  entry.mimeType?.startsWith('text/') ? (
                    <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{entry.name}</pre>
                  ) : undefined
                }
                ariaLabel="Demo file explorer"
              />
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Dual pane and permissions</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0, maxWidth: 820 }}>
              The dual-pane explorer shares the same provider, so a move or copy made in one pane is
              visible in the other. The explorer below is read-only and the <code>README.txt</code>{' '}
              entry declares its own permissions, which disables rename and delete for that item.
            </p>
            <div style={{ height: 460 }}>
              <FileExplorerDualPane
                provider={readOnlyProvider}
                defaultPrimaryPath="/"
                defaultSecondaryPath="/Documents"
                readOnly
                tabs
                ariaLabel="Demo dual-pane file explorer"
              />
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

function toggleStyle(active: boolean): React.CSSProperties {
  return {
    border: '1px solid var(--border-basic-color-3, #e4e9f2)',
    borderRadius: '999px',
    padding: '0.25rem 0.7rem',
    background: active ? 'var(--color-primary-500, #3366ff)' : 'transparent',
    color: active ? '#ffffff' : 'inherit',
    cursor: 'pointer',
    font: 'inherit',
    fontSize: '0.78rem',
    textTransform: 'capitalize'
  };
}

export default FileExplorerDemo;
