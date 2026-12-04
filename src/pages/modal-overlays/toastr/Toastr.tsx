import {
  Button,
  Card,
  Checkbox,
  ComponentStatus,
  Input,
  Select,
  hideToast,
  promiseToast,
  showToast,
  successToast
} from '@nebular-react/core';
import {
  GlobalLogicalPosition,
  GlobalPhysicalPosition,
  GlobalPosition
} from '@nebular-react/hooks';
import React, { useState } from 'react';
import useStyles from './Toastr.styles';

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function ToastrDemo() {
  const positions: string[] = [
    GlobalPhysicalPosition.TOP_RIGHT,
    GlobalPhysicalPosition.TOP_LEFT,
    GlobalPhysicalPosition.BOTTOM_RIGHT,
    GlobalPhysicalPosition.BOTTOM_LEFT,
    GlobalLogicalPosition.TOP_END,
    GlobalLogicalPosition.TOP_START,
    GlobalLogicalPosition.BOTTOM_END,
    GlobalLogicalPosition.BOTTOM_START
  ];

  const quotes = [
    { title: 'Quote 1', body: 'We rock at React' },
    { title: 'Quote 2', body: 'Titles are not always needed' },
    { title: 'Quote 3', body: 'Toastr rock!' }
  ];

  const types: ComponentStatus[] = ['primary', 'success', 'info', 'warning', 'danger'];

  const { classes, cx } = useStyles();

  const [position, setPosition] = useState<GlobalPosition>(GlobalPhysicalPosition.TOP_RIGHT);
  const [title, setTitle] = useState<string>('HI there!');
  const [content, setContent] = useState<string>("I'm cool toaster!");
  const [autoClose, setAutoClose] = useState<number>(2000);
  const [type, setType] = useState<ComponentStatus>('primary');
  const [hideOnClick, setHideOnClick] = useState<boolean>(true);
  const [withIcon, setWithIcon] = useState<boolean>(true);

  const makeToast = () => {
    showToast({
      message: content,
      title,
      userConfig: {
        status: type,
        destroyByClick: hideOnClick,
        hasIcon: withIcon,
        position,
        autoClose
      }
    });
  };

  const openRandomToast = () => {
    const rType = types[Math.floor(Math.random() * types.length)];
    const rQuote = quotes[Math.floor(Math.random() * quotes.length)];
    showToast({
      message: rQuote.body,
      title: rQuote.title,
      userConfig: {
        status: rType,
        destroyByClick: hideOnClick,
        hasIcon: withIcon,
        position,
        autoClose
      }
    });
  };

  return (
    <div className="row">
      <div className="col-12">
        <Card className={cx(classes.root)}>
          <Card.Header>Toaster configuration</Card.Header>
          <Card.Body>
            <div className="row">
              <div className="col-md-6 col-sm-12">
                <div className="form-group">
                  <label className="label">Position:</label>
                  <Select
                    options={positions}
                    className="position-select"
                    defaultSelected="top-right"
                    onSelect={(value) => setPosition(value as GlobalPosition)}
                  />
                </div>

                <div className="form-group">
                  <label className="label" htmlFor="toastr-title">
                    Title:
                  </label>
                  <Input
                    id="toastr-title"
                    name="title"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                  />
                </div>

                <form>
                  <div className="form-group">
                    <label className="label" htmlFor="toastr-content">
                      Content:
                    </label>
                    <Input
                      id="toastr-content"
                      name="content"
                      value={content}
                      onChange={(event) => setContent(event.target.value)}
                    />
                  </div>
                </form>

                <div className="form-group">
                  <label className="label" htmlFor="toastr-timeout">
                    Time to hide toast, ms. 0 to persistent toast:
                  </label>
                  <Input
                    id="toastr-timeout"
                    type="number"
                    name="timeout"
                    value={autoClose}
                    onChange={(event) => setAutoClose(parseInt(event.target.value, 10))}
                  />
                </div>
              </div>

              <div className="col-md-6 col-sm-12">
                <div className="form-group">
                  <label className="label">Toast type:</label>
                  <Select
                    options={types}
                    defaultSelected="primary"
                    onSelect={(value) => setType(value as ComponentStatus)}
                  />
                </div>

                <div>
                  <Checkbox onCheck={(value) => setHideOnClick(value)} checked={hideOnClick}>
                    Hide on click
                  </Checkbox>
                </div>
                <div>
                  <Checkbox onCheck={(value) => setWithIcon(value)} checked={withIcon}>
                    Show toast with icon
                  </Checkbox>
                </div>
              </div>
            </div>
          </Card.Body>

          <Card.Footer>
            <Button onClick={() => makeToast()}>Show toast</Button>
            <Button status="success" onClick={() => openRandomToast()}>
              Random toast
            </Button>
          </Card.Footer>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>Promises, actions and limits</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0, maxWidth: 820 }}>
              Long-running requests can reuse a single toast while they settle. Actions stay
              available for undo flows, hovering pauses the countdown, and the provider keeps at
              most five toasts visible.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <Button
                size="small"
                onClick={() => {
                  promiseToast(wait(1200), {
                    loading: 'Saving changes.',
                    success: { title: 'Saved', message: 'Your changes were saved.' },
                    error: 'Could not save your changes.'
                  });
                }}
              >
                Promise (resolve)
              </Button>
              <Button
                size="small"
                status="danger"
                onClick={() => {
                  promiseToast(
                    new Promise<void>((_resolve, reject) => {
                      window.setTimeout(() => reject(new Error('Request failed')), 1200);
                    }),
                    {
                      loading: 'Saving changes.',
                      success: 'Saved',
                      error: { title: 'Error', message: 'Could not save your changes.' }
                    }
                  ).catch(() => undefined);
                }}
              >
                Promise (reject)
              </Button>
              <Button
                size="small"
                onClick={() => {
                  showToast({
                    message: 'The item was moved to the archive.',
                    title: 'Change saved',
                    userConfig: {
                      status: 'success',
                      autoClose: 8000,
                      actions: [
                        {
                          label: 'Undo',
                          appearance: 'outline',
                          onClick: (toast) => {
                            hideToast(toast.config.id);
                            successToast({
                              message: 'Change reverted',
                              title: 'Undo'
                            });
                          }
                        },
                        {
                          label: 'Dismiss',
                          onClick: (toast) => hideToast(toast.config.id)
                        }
                      ]
                    }
                  });
                }}
              >
                Toast with actions
              </Button>
              <Button
                size="small"
                onClick={() => {
                  showToast({
                    message: 'Hover this toast to keep it open.',
                    title: 'Pause on hover',
                    userConfig: { autoClose: 4000 }
                  });
                }}
              >
                Pause on hover
              </Button>
              <Button
                size="small"
                onClick={() => {
                  for (let index = 1; index <= 8; index += 1) {
                    showToast({
                      message: `The oldest toast is dismissed after five. (${index}/8)`,
                      title: `Toast ${index}`
                    });
                  }
                }}
              >
                Burst (max visible)
              </Button>
              <Button
                size="small"
                onClick={() => {
                  showToast({
                    message: 'A newer update replaced the previous one.',
                    title: 'Deduplicated toast',
                    userConfig: { dedupeKey: 'demo-dedupe', autoClose: 4000 }
                  });
                }}
              >
                Dedupe key
              </Button>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
