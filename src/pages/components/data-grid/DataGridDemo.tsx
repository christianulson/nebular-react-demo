import {
  Badge,
  Button,
  Card,
  DataGrid,
  DataGridColumn,
  DataGridColumnState,
  DataGridColumnStateStorage,
  DataGridServerCellEdit,
  DataGridView,
  DataGridViewStorage,
  SegmentedControl
} from '@nebular-react/core';
import React, { useMemo, useRef, useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  salary: number;
}

const roles = ['Admin', 'Editor', 'Viewer'];
const firstNames = ['Alice', 'Bob', 'Carol', 'David', 'Eve', 'Frank', 'Grace', 'Heidi'];
const lastNames = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Lima', 'Pereira', 'Costa', 'Rocha'];

const data: User[] = Array.from({ length: 500 }, (_, index) => ({
  id: index + 1,
  name: `${firstNames[index % firstNames.length]} ${lastNames[index % lastNames.length]}`,
  email: `user${index + 1}@example.com`,
  role: roles[index % roles.length],
  status: index % 4 === 0 ? 'inactive' : 'active',
  salary: 3000 + (index % 20) * 450
}));

type DemoDensity = 'compact' | 'comfortable' | 'spacious';

const editableColumns: DataGridColumn<User>[] = [
  {
    key: 'name',
    title: 'Name',
    validateCell: (value) => (String(value ?? '').trim() ? null : 'Enter a name.')
  },
  {
    key: 'email',
    title: 'E-mail',
    validateCell: (value) => (String(value).includes('@') ? null : 'Enter a valid email.')
  },
  { key: 'role', title: 'Role', editable: false }
];

const applyUserEdit = (user: User, columnKey: string, value: unknown): User => {
  switch (columnKey) {
    case 'name':
      return { ...user, name: String(value) };
    case 'email':
      return { ...user, email: String(value) };
    case 'role':
      return { ...user, role: String(value) };
    default:
      return user;
  }
};

export function DataGridDemo() {
  const [density, setDensity] = useState<DemoDensity>('comfortable');
  const [serverRows, setServerRows] = useState<User[]>(data.slice(0, 12));
  const [serverStatus, setServerStatus] = useState(
    'Edit a name or e-mail. The request takes 700 ms; saving "fail@example.com" simulates a rejection.'
  );
  const [viewsRevision, setViewsRevision] = useState(0);
  const storedViews = useRef<DataGridView[] | null>(null);
  const [savedColumnState, setSavedColumnState] = useState<DataGridColumnState | null>(null);
  const savedColumnStateRef = useRef<DataGridColumnState | null>(null);
  const columnStateStorage = useMemo<DataGridColumnStateStorage>(
    () => ({
      load: () => savedColumnStateRef.current,
      save: (state) => {
        savedColumnStateRef.current = state;
        setSavedColumnState(state);
      }
    }),
    []
  );
  const viewStorage = useMemo<DataGridViewStorage>(
    () => ({
      load: () => storedViews.current,
      save: (views) => {
        storedViews.current = views;
      }
    }),
    []
  );
  const columns = useMemo<DataGridColumn<User>[]>(
    () => [
      { key: 'id', title: 'ID', sortable: true, width: 70 },
      { key: 'name', title: 'Name', sortable: true, filterable: true },
      { key: 'email', title: 'E-mail', filterable: true, minWidth: 220 },
      { key: 'role', title: 'Role', sortable: true, filterable: true },
      {
        key: 'status',
        title: 'Status',
        filterable: true,
        render: (user) => (
          <Badge text={user.status} status={user.status === 'active' ? 'success' : 'danger'} />
        )
      },
      {
        key: 'salary',
        title: 'Salary',
        align: 'right',
        sortable: true,
        render: (user) => `$${user.salary.toLocaleString('en-US')}`
      }
    ],
    []
  );

  return (
    <div className="row">
      <div className="col-12">
        <Card>
          <Card.Header>DataGrid — sorting, filters, selection, resize and export</Card.Header>
          <Card.Body>
            <div style={{ marginBottom: '0.75rem' }}>
              <SegmentedControl
                ariaLabel="Row density"
                value={density}
                onChange={(value) => setDensity(value as DemoDensity)}
                data={[
                  { label: 'Compact', value: 'compact' },
                  { label: 'Comfortable', value: 'comfortable' },
                  { label: 'Spacious', value: 'spacious' }
                ]}
              />
            </div>
            <DataGrid
              data={data.slice(0, 80)}
              columns={columns}
              getRowId={(user) => user.id}
              pageSize={8}
              density={density}
              withColumnFilters
              withSelection
              withColumnResize
              withColumnVisibility
              withColumnReorder
              withExport
              exportFileName="users.csv"
              exportDelimiter=";"
              exportBom={false}
              caption="Users"
              ariaLabel="Users data grid"
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>DataGrid — virtualized (500 rows)</Card.Header>
          <Card.Body>
            <DataGrid
              data={data}
              columns={columns}
              getRowId={(user) => user.id}
              pageSize={500}
              withPagination={false}
              virtualized
              virtualizedMaxHeight={360}
              ariaLabel="Virtualized users data grid"
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>DataGrid - server-side editing</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0 }}>
              The cell applies the value optimistically, waits for the request and rolls back on
              rejection. The status below announces every step.
            </p>
            <p role="status" aria-live="polite" style={{ marginTop: 0 }}>
              {serverStatus}
            </p>
            <DataGrid
              data={serverRows}
              columns={editableColumns}
              getRowId={(user) => user.id}
              pageSize={6}
              withCellEditing
              editMode="server"
              onServerCellEdit={async (edit: DataGridServerCellEdit, { signal }) => {
                setServerStatus(`Saving ${edit.columnKey} for row ${edit.rowId}.`);

                await new Promise<void>((resolve, reject) => {
                  const timer = window.setTimeout(resolve, 700);
                  signal.addEventListener(
                    'abort',
                    () => {
                      window.clearTimeout(timer);
                      reject(new DOMException('Edit cancelled', 'AbortError'));
                    },
                    { once: true }
                  );
                });

                if (String(edit.value).toLowerCase() === 'fail@example.com') {
                  throw new Error('The server rejected fail@example.com.');
                }

                setServerRows((current) =>
                  current.map((row) =>
                    row.id === Number(edit.rowId)
                      ? applyUserEdit(row, edit.columnKey, edit.value)
                      : row
                  )
                );
                setServerStatus(`Saved ${edit.columnKey} for row ${edit.rowId}.`);
              }}
              onEditError={(error, edit) =>
                setServerStatus(
                  `Rolled back ${edit.columnKey}: ${
                    error instanceof Error ? error.message : 'Unknown error'
                  }`
                )
              }
              caption="Server-side editing with optimistic updates"
              ariaLabel="Server-side editing data grid"
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>DataGrid - views persisted through an adapter</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0 }}>
              Save a view from the toolbar, reload the grid and confirm the view is loaded from the
              custom storage adapter instead of localStorage.
            </p>
            <div
              style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}
            >
              <Button size="small" onClick={() => setViewsRevision((value) => value + 1)}>
                Reload grid
              </Button>
              <Button
                size="small"
                appearance="outline"
                onClick={() => {
                  storedViews.current = null;
                  setViewsRevision((value) => value + 1);
                }}
              >
                Clear stored views
              </Button>
            </div>
            <DataGrid
              key={viewsRevision}
              data={data.slice(0, 20)}
              columns={columns}
              getRowId={(user) => user.id}
              pageSize={5}
              withViews
              viewStorage={viewStorage}
              withColumnResize
              withColumnVisibility
              caption="Views persisted through a custom adapter"
              ariaLabel="Views data grid"
            />
          </Card.Body>
        </Card>
      </div>
      <div className="col-12">
        <Card>
          <Card.Header>DataGrid - column state adapter</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0 }}>
              Resize, reorder, hide or pin a column. Saves are debounced and persisted through a
              custom adapter, independent of saved views.
            </p>
            <DataGrid
              data={data.slice(0, 20)}
              columns={columns}
              getRowId={(user) => user.id}
              pageSize={5}
              withColumnResize
              withColumnReorder
              withColumnVisibility
              withColumnMenu
              columnStateStorage={columnStateStorage}
              onColumnStateChange={setSavedColumnState}
              caption="Column state through an adapter"
              ariaLabel="Column state data grid"
            />
            <pre
              aria-label="Saved column state"
              style={{ maxHeight: 140, overflow: 'auto', fontSize: 12, marginBottom: 0 }}
            >
              {JSON.stringify(savedColumnState, null, 2)}
            </pre>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
