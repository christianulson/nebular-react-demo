import { Button, Card } from '@nebular-react/core';
import {
  getPlatform,
  useBreakpoint,
  useFocusTrap,
  useListKeyManager,
  useMeasure,
  useOverlayLayer
} from '@nebular-react/hooks';
import { useNebularDir, useNebularLocale } from '@nebular-react/styles';
import React, { useState } from 'react';

const listOptions = [
  { label: 'Dashboard' },
  { label: 'Analytics' },
  { label: 'Reports' },
  { label: 'Settings', disabled: true },
  { label: 'Billing' }
];

function OverlayLayerPanel({ onClose }: { onClose(): void }) {
  const { elementRef, restoreFocus } = useFocusTrap();
  const { zIndex } = useOverlayLayer({
    onEscape: () => {
      restoreFocus();
      onClose();
    },
    lockScroll: true,
    restoreFocus
  });

  const close = () => {
    restoreFocus();
    onClose();
  };

  return (
    <div
      ref={elementRef}
      role="dialog"
      aria-modal="true"
      aria-label="Custom overlay layer"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: Math.max(zIndex, 1),
        display: 'grid',
        placeItems: 'center',
        padding: '1rem',
        background: 'rgba(0, 0, 0, 0.4)'
      }}
    >
      <div
        style={{
          width: 'min(28rem, 100%)',
          padding: '1rem',
          borderRadius: '0.5rem',
          background: 'var(--background-basic-color-1, #ffffff)'
        }}
      >
        <p style={{ marginTop: 0 }}>
          This layer is registered by <code>useOverlayLayer</code>. Managed z-index:{' '}
          <strong>{zIndex}</strong>.
        </p>
        <p style={{ fontSize: '0.82rem', opacity: 0.75 }}>
          Escape closes only the topmost registered layer, scroll is locked by reference count and{' '}
          <code>useFocusTrap</code> keeps Tab inside the dialog.
        </p>
        <Button size="small" onClick={close}>
          Close custom overlay
        </Button>
      </div>
    </div>
  );
}

function FocusTrapPanel({ onClose }: { onClose(): void }) {
  const { elementRef, restoreFocus } = useFocusTrap();

  const close = () => {
    restoreFocus();
    onClose();
  };

  return (
    <div
      ref={elementRef}
      role="dialog"
      aria-modal="true"
      aria-label="Focus trap demo"
      style={{
        padding: '0.85rem',
        border: '1px solid var(--color-primary-500, #3366ff)',
        borderRadius: '0.5rem',
        background: 'var(--background-basic-color-1, #ffffff)'
      }}
    >
      <p style={{ marginTop: 0 }}>
        Focus is trapped inside this panel. Press <kbd>Tab</kbd> to cycle through the buttons, then
        close it to restore focus to the trigger.
      </p>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <Button size="small" autoFocus>
          First action
        </Button>
        <Button size="small" appearance="outline">
          Second action
        </Button>
        <Button size="small" appearance="outline" onClick={close}>
          Close and restore focus
        </Button>
      </div>
    </div>
  );
}

export function HooksDemo() {
  const { breakpointState } = useBreakpoint();
  const [measureRef, rect] = useMeasure<HTMLDivElement>();
  const [focusTrapOpen, setFocusTrapOpen] = useState(false);
  const [overlayLayerOpen, setOverlayLayerOpen] = useState(false);
  const keyManager = useListKeyManager(listOptions, undefined, 0, null);
  const platform = getPlatform();
  const { locale } = useNebularLocale();
  const dir = useNebularDir();

  const activeIndexValue = keyManager.activeItemIndex ?? 0;
  const activeItem = listOptions[activeIndexValue];

  return (
    <div className="row">
      <div className="col-12">
        <Card>
          <Card.Header>Hooks &amp; utilities</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0, maxWidth: 820 }}>
              Public hooks exported by <code>@nebular-react/core</code> and{' '}
              <code>@nebular-react/hooks</code>. They back the library components and are safe to
              reuse in application code.
            </p>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>useBreakpoint</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0 }}>
              Current breakpoint: <strong>{breakpointState.currBreakpoint.name}</strong> at{' '}
              {breakpointState.currBreakpoint.width}px. Resize the window to update it.
            </p>
            <p style={{ margin: 0, fontSize: '0.82rem', opacity: 0.75 }}>
              Previous breakpoint: {breakpointState.prevBreakpoint.name}
            </p>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>useMeasure</Card.Header>
          <Card.Body>
            <div
              ref={measureRef}
              style={{
                height: 96,
                borderRadius: '0.5rem',
                background: 'var(--background-basic-color-2, #f7f9fc)',
                display: 'grid',
                placeItems: 'center',
                fontSize: '0.82rem'
              }}
            >
              {Math.round(rect.width)} × {Math.round(rect.height)} px
            </div>
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.82rem', opacity: 0.75 }}>
              ResizeObserver-backed measurements for poppers, panels and responsive layouts.
            </p>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>useListKeyManager</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0 }}>
              Focus the list and use <kbd>ArrowUp</kbd>/<kbd>ArrowDown</kbd>, <kbd>Home</kbd>/
              <kbd>End</kbd> or type a letter. Disabled items are skipped.
            </p>
            <div
              role="listbox"
              aria-label="Hook key manager demo"
              tabIndex={0}
              onKeyDown={(event) => keyManager.onKeyDown(event.nativeEvent)}
              style={{
                border: '1px solid var(--border-basic-color-3, #e4e9f2)',
                borderRadius: '0.5rem',
                padding: '0.25rem',
                outlineOffset: 2
              }}
            >
              {listOptions.map((option, index) => (
                <div
                  key={option.label}
                  role="option"
                  tabIndex={-1}
                  aria-selected={index === activeIndexValue}
                  aria-disabled={option.disabled}
                  onClick={() => !option.disabled && keyManager.setActiveItemIndex(index)}
                  style={{
                    padding: '0.35rem 0.5rem',
                    borderRadius: '0.35rem',
                    cursor: option.disabled ? 'not-allowed' : 'pointer',
                    opacity: option.disabled ? 0.45 : 1,
                    background:
                      index === activeIndexValue
                        ? 'var(--color-primary-100, #e5efff)'
                        : 'transparent'
                  }}
                >
                  {option.label}
                </div>
              ))}
            </div>
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.82rem' }}>
              Active item: <strong data-testid="active-hook-item">{activeItem?.label}</strong>
            </p>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>useFocusTrap &amp; platform helpers</Card.Header>
          <Card.Body>
            {focusTrapOpen ? (
              <FocusTrapPanel onClose={() => setFocusTrapOpen(false)} />
            ) : (
              <Button size="small" onClick={() => setFocusTrapOpen(true)}>
                Open focus trap
              </Button>
            )}
            <dl
              style={{
                display: 'grid',
                gridTemplateColumns: 'max-content 1fr',
                gap: '0.25rem 0.75rem',
                margin: '0.85rem 0 0',
                fontSize: '0.82rem'
              }}
            >
              <dt>Browser</dt>
              <dd style={{ margin: 0 }}>{platform.isBrowser ? 'yes' : 'no'}</dd>
              <dt>Blink / WebKit</dt>
              <dd style={{ margin: 0 }}>
                {platform.BLINK ? 'Blink' : '—'} / {platform.WEBKIT ? 'WebKit' : '—'}
              </dd>
              <dt>Locale</dt>
              <dd style={{ margin: 0 }}>{locale}</dd>
              <dt>Direction</dt>
              <dd style={{ margin: 0 }}>{dir}</dd>
            </dl>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>useOverlayLayer</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0 }}>
              Registers a custom overlay with the shared stack manager: managed z-index, Escape on
              the top layer, reference-counted scroll lock and focus restoration.
            </p>
            <Button size="small" onClick={() => setOverlayLayerOpen(true)}>
              Open custom overlay
            </Button>
            {overlayLayerOpen && <OverlayLayerPanel onClose={() => setOverlayLayerOpen(false)} />}
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

export default HooksDemo;
