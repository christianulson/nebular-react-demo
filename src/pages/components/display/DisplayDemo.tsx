import {
  Breadcrumbs,
  Button,
  Card,
  Descriptions,
  Divider,
  EmptyState,
  LoadingOverlay,
  PageHeader,
  Pagination,
  Popconfirm,
  ScrollArea,
  Scheduler,
  Skeleton,
  Spoiler,
  Stat,
  Table,
  Timeline,
  Transfer,
  Tree,
  TreeTable
} from '@nebular-react/core';
import React, { useState } from 'react';

const treeData = [
  {
    value: 'src',
    label: 'src',
    children: [
      { value: 'components', label: 'components' },
      { value: 'pages', label: 'pages' },
      { value: 'utils', label: 'utils' }
    ]
  },
  {
    value: 'public',
    label: 'public',
    children: [{ value: 'images', label: 'images' }]
  }
];

const transferData = [
  { value: 'read', label: 'Read' },
  { value: 'write', label: 'Write' },
  { value: 'delete', label: 'Delete' },
  { value: 'admin', label: 'Admin' }
];

const treeTableData = [
  {
    id: 'src',
    data: { name: 'src', type: 'folder' },
    children: [
      { id: 'src-components', data: { name: 'components', type: 'folder' } },
      { id: 'src-pages', data: { name: 'pages', type: 'folder' } },
      { id: 'src-index', data: { name: 'index.ts', type: 'file' } }
    ]
  },
  {
    id: 'package',
    data: { name: 'package.json', type: 'file' }
  }
];

const schedulerEvents = [
  {
    id: 1,
    title: 'Daily sync',
    start: new Date(2026, 10, 18, 9, 0),
    end: new Date(2026, 10, 18, 9, 30),
    color: '#3366ff'
  },
  {
    id: 2,
    title: 'Release review',
    start: new Date(2026, 10, 19, 14, 0),
    end: new Date(2026, 10, 19, 15, 0),
    color: '#00b887'
  }
];

export function DisplayDemo() {
  const [transferValue, setTransferValue] = useState<string[]>(['read']);

  return (
    <div className="row">
      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Breadcrumbs & Divider</Card.Header>
          <Card.Body>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '#' },
                { label: 'Components', href: '#' },
                { label: 'Display' }
              ]}
            />
            <Divider label="Section" />
            <Stat
              label="Active users"
              value="12,430"
              hint="Last 30 days"
              trend={{ value: '+12%', direction: 'up' }}
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Timeline & Descriptions</Card.Header>
          <Card.Body>
            <Timeline
              items={[
                { title: 'Created', time: '09:00', active: true },
                { title: 'Reviewed', time: '10:30' },
                { title: 'Published', time: '11:15' }
              ]}
            />
            <Descriptions
              columns={2}
              items={[
                { label: 'Name', value: 'Alice' },
                { label: 'Role', value: 'Admin' },
                { label: 'Team', value: 'Platform' },
                { label: 'Status', value: 'Active' }
              ]}
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Scroll area & Spoiler</Card.Header>
          <Card.Body>
            <ScrollArea maxHeight={120} tabIndex={0} aria-label="Scrollable example">
              <p>
                Scrollable content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <p>
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                ex ea commodo consequat.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur.
              </p>
            </ScrollArea>
            <Spoiler maxHeight={60} showLabel="Read more" hideLabel="Show less">
              <p>
                This content is collapsible. Lorem ipsum dolor sit amet, consectetur adipiscing
                elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </Spoiler>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Loading overlay</Card.Header>
          <Card.Body>
            <LoadingOverlay visible>
              <div style={{ minHeight: 100 }}>Content behind the overlay</div>
            </LoadingOverlay>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Tree</Card.Header>
          <Card.Body>
            <Tree data={treeData} defaultExpandedValues={['src']} ariaLabel="Project files" />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Transfer</Card.Header>
          <Card.Body>
            <Transfer
              data={transferData}
              value={transferValue}
              onChange={setTransferValue}
              searchable
              titles={['Available', 'Selected']}
              ariaLabel="Permissions"
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Page header, pagination and skeleton</Card.Header>
          <Card.Body>
            <PageHeader
              title="Users"
              description="Manage access and permissions"
              actions={<Button>New user</Button>}
            />
            <Pagination total={10} defaultPage={3} />
            <Skeleton height={16} width="80%" visible />
            <Skeleton height={16} width="60%" visible />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Empty state, table and popconfirm</Card.Header>
          <Card.Body>
            <EmptyState
              title="No users"
              description="Invite someone to get started"
              action={<Button>Invite user</Button>}
            />
            <Table striped withBorder>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Alice</td>
                  <td>Admin</td>
                </tr>
                <tr>
                  <td>Bob</td>
                  <td>Viewer</td>
                </tr>
              </tbody>
            </Table>
            <Popconfirm
              title="Delete user?"
              message="This action cannot be undone."
              onConfirm={() => undefined}
            >
              <Button status="danger">Delete</Button>
            </Popconfirm>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>TreeTable</Card.Header>
          <Card.Body>
            <TreeTable
              data={treeTableData}
              columns={[
                { key: 'name', title: 'Name' },
                { key: 'type', title: 'Type' }
              ]}
              defaultExpandedIds={['src']}
              selectable
              caption="Project files"
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Scheduler</Card.Header>
          <Card.Body>
            <Scheduler events={schedulerEvents} defaultView="month" ariaLabel="Team schedule" />
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
