import {
  Alert,
  Button,
  Card,
  EmptyState,
  Icon,
  Input,
  Result,
  Skeleton
} from '@nebular-react/core';
import React, { useState } from 'react';

type AsyncState = 'idle' | 'loading' | 'error' | 'empty' | 'success';

const asyncCopy: Record<AsyncState, string> = {
  idle: 'Pick a state to preview the transition.',
  loading: 'Loading the dashboard data…',
  error: 'The dashboard could not be loaded. Check the connection and retry.',
  empty: 'No records match the current filters.',
  success: 'The dashboard is ready.'
};

export function StatesDemo() {
  const [state, setState] = useState<AsyncState>('idle');

  return (
    <div className="row">
      <div className="col-12">
        <Card>
          <Card.Header>States &amp; feedback</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0, maxWidth: 820 }}>
              Empty, loading, error, permission, disabled and long-content states. Every state keeps
              a stable layout, an accessible announcement and a clear next action instead of leaving
              the user with a blank region.
            </p>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>State machine</Card.Header>
          <Card.Body>
            <div
              role="group"
              aria-label="Preview state"
              style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}
            >
              {(Object.keys(asyncCopy) as AsyncState[]).map((item) => (
                <Button
                  key={item}
                  size="small"
                  appearance={state === item ? 'filled' : 'outline'}
                  aria-pressed={state === item}
                  onClick={() => setState(item)}
                >
                  {item}
                </Button>
              ))}
            </div>

            <div
              style={{
                marginTop: '0.85rem',
                padding: '1rem',
                border: '1px solid var(--border-basic-color-3, #e4e9f2)',
                borderRadius: '0.5rem',
                minHeight: '9rem'
              }}
            >
              {state === 'loading' && (
                <div aria-busy="true" aria-live="polite">
                  <span role="status">{asyncCopy.loading}</span>
                  <div style={{ display: 'grid', gap: '0.5rem', marginTop: '0.75rem' }}>
                    <Skeleton height={18} width="60%" />
                    <Skeleton height={12} width="90%" />
                    <Skeleton height={12} width="72%" />
                  </div>
                </div>
              )}

              {state === 'error' && (
                <Result
                  status="error"
                  title="Could not load dashboard"
                  subTitle={asyncCopy.error}
                  extra={
                    <Button size="small" onClick={() => setState('loading')}>
                      Retry
                    </Button>
                  }
                />
              )}

              {state === 'empty' && (
                <EmptyState
                  icon={<Icon icon="inbox-outline" />}
                  title="Nothing here yet"
                  description={asyncCopy.empty}
                  action={
                    <Button size="small" onClick={() => setState('success')}>
                      Clear filters
                    </Button>
                  }
                />
              )}

              {state === 'success' && (
                <Result
                  status="success"
                  title="Dashboard ready"
                  subTitle={asyncCopy.success}
                  extra={
                    <Button size="small" appearance="outline" onClick={() => setState('idle')}>
                      Reset
                    </Button>
                  }
                />
              )}

              {state === 'idle' && (
                <p style={{ margin: 0, color: 'var(--text-hint-color, #8f9bb3)' }}>
                  {asyncCopy.idle}
                </p>
              )}
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Permission denied</Card.Header>
          <Card.Body>
            <Result
              status="403"
              title="Access denied"
              subTitle="Your profile does not include the reports.read permission."
              extra={
                <Button size="small" appearance="outline">
                  Request access
                </Button>
              }
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Disabled controls</Card.Header>
          <Card.Body>
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              <Input
                aria-label="Read-only identifier"
                defaultValue="INV-2026-0042"
                disabled
                fullWidth
              />
              <Button disabled>Submit invoice</Button>
              <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.75 }}>
                Disabled controls stay in the reading order but are removed from the tab sequence.
              </p>
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Feedback alerts</Card.Header>
          <Card.Body>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              <Alert status="success">Changes saved successfully.</Alert>
              <Alert status="warning">Your session expires in 5 minutes.</Alert>
              <Alert status="danger">The import failed. Review the highlighted rows.</Alert>
              <Alert status="info">A new version is available.</Alert>
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>Long content</Card.Header>
          <Card.Body>
            <div
              style={{
                padding: '0.65rem',
                border: '1px solid var(--border-basic-color-3, #e4e9f2)',
                borderRadius: '0.5rem',
                maxWidth: '100%',
                overflowWrap: 'anywhere'
              }}
            >
              <strong>Unbroken identifiers and translated strings</strong>
              <p style={{ margin: '0.35rem 0 0', fontSize: '0.82rem' }}>
                https://internal.example.com/reports/2026/02/very-long-segment-without-spaces-abcdefghijklmnopqrstuvwxyz0123456789
              </p>
              <p style={{ margin: '0.35rem 0 0', fontSize: '0.82rem' }}>
                A long translated sentence should wrap instead of pushing the layout wider than its
                container, including in right-to-left locales.
              </p>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

export default StatesDemo;
