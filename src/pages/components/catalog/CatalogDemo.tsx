import { Card, EmptyState, Icon, Input } from '@nebular-react/core';
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  demoCatalog,
  demoCategories,
  STORYBOOK_URL,
  type DemoCatalogItem,
  type DemoCategory
} from '../../../components/catalog/demo-catalog';

type CategoryFilter = DemoCategory | 'all';

const statusLabels: Record<NonNullable<DemoCatalogItem['status']>, string> = {
  stable: 'Stable',
  new: 'New',
  lab: 'Lab'
};

const statusColors: Record<NonNullable<DemoCatalogItem['status']>, string> = {
  stable: 'var(--color-basic-600, #8f9bb3)',
  new: 'var(--color-success-500, #00b887)',
  lab: 'var(--color-warning-500, #ffaa00)'
};

function normalize(value: string) {
  return value.trim().toLowerCase();
}

export function matchesCatalogQuery(item: DemoCatalogItem, query: string): boolean {
  const term = normalize(query);

  if (!term) {
    return true;
  }

  return [item.title, item.description, item.category, ...item.tags].some((value) =>
    normalize(value).includes(term)
  );
}

export function filterCatalog(
  items: DemoCatalogItem[],
  query: string,
  category: CategoryFilter
): DemoCatalogItem[] {
  return items.filter(
    (item) => (category === 'all' || item.category === category) && matchesCatalogQuery(item, query)
  );
}

export function CatalogDemo() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const filtered = useMemo(() => filterCatalog(demoCatalog, query, category), [query, category]);
  const isFiltered = query.trim().length > 0 || category !== 'all';

  return (
    <div className="row">
      <div className="col-12">
        <Card>
          <Card.Header>Component catalog</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0, maxWidth: 780 }}>
              Search every route in the demo by name, description, category or tag. Each entry links
              to the live page and, when available, to its Storybook story.
            </p>

            <div
              style={{
                display: 'flex',
                gap: '0.75rem',
                flexWrap: 'wrap',
                alignItems: 'center',
                marginBottom: '0.75rem'
              }}
            >
              <div style={{ flex: '1 1 18rem', minWidth: '14rem' }}>
                <Input
                  type="search"
                  placeholder="Search components, charts, desktop…"
                  aria-label="Search demo routes"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
              <a
                href={STORYBOOK_URL}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: '0.875rem' }}
              >
                Open Storybook
              </a>
            </div>

            <div
              role="group"
              aria-label="Filter by category"
              style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}
            >
              <button
                type="button"
                aria-pressed={category === 'all'}
                onClick={() => setCategory('all')}
                style={categoryButtonStyle(category === 'all')}
              >
                All ({demoCatalog.length})
              </button>
              {demoCategories.map((item) => {
                const count = demoCatalog.filter((entry) => entry.category === item).length;

                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={category === item}
                    onClick={() => setCategory(item)}
                    style={categoryButtonStyle(category === item)}
                  >
                    {item} ({count})
                  </button>
                );
              })}
            </div>

            <p role="status" style={{ margin: '0.85rem 0 0.5rem', fontSize: '0.85rem' }}>
              {filtered.length} {filtered.length === 1 ? 'route' : 'routes'}
              {isFiltered ? ' match the current filters' : ' available'}
            </p>

            {filtered.length === 0 ? (
              <EmptyState
                icon={<Icon icon="search-outline" />}
                title="No routes found"
                description="Try a shorter term or clear the category filter."
                action={
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setCategory('all');
                    }}
                  >
                    Clear filters
                  </button>
                }
              />
            ) : (
              <ul
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(17rem, 1fr))',
                  gap: '0.75rem',
                  margin: 0,
                  padding: 0,
                  listStyle: 'none'
                }}
              >
                {filtered.map((item) => (
                  <li key={item.path}>
                    <article style={cardStyle}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          justifyContent: 'space-between',
                          gap: '0.5rem'
                        }}
                      >
                        <Link
                          to={item.path}
                          style={{
                            fontWeight: 600,
                            color: 'var(--color-primary-500, #3366ff)'
                          }}
                        >
                          {item.title}
                        </Link>
                        {item.status && (
                          <span
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: '0.04em',
                              color: statusColors[item.status]
                            }}
                          >
                            {statusLabels[item.status]}
                          </span>
                        )}
                      </div>
                      <p
                        style={{
                          margin: '0.35rem 0 0.5rem',
                          fontSize: '0.82rem',
                          lineHeight: 1.45
                        }}
                      >
                        {item.description}
                      </p>
                      <div
                        style={{
                          display: 'flex',
                          gap: '0.35rem',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          fontSize: '0.7rem'
                        }}
                      >
                        <span style={badgeStyle}>{item.category}</span>
                        <code>{item.path}</code>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

function categoryButtonStyle(active: boolean): React.CSSProperties {
  return {
    border: '1px solid var(--border-basic-color-3, #e4e9f2)',
    borderRadius: '999px',
    padding: '0.25rem 0.6rem',
    background: active ? 'var(--color-primary-500, #3366ff)' : 'transparent',
    color: active ? '#ffffff' : 'inherit',
    cursor: 'pointer',
    font: 'inherit',
    fontSize: '0.78rem'
  };
}

const cardStyle: React.CSSProperties = {
  height: '100%',
  padding: '0.75rem',
  border: '1px solid var(--border-basic-color-3, #e4e9f2)',
  borderRadius: '0.5rem',
  background: 'var(--background-basic-color-1, #ffffff)'
};

const badgeStyle: React.CSSProperties = {
  padding: '0.1rem 0.4rem',
  borderRadius: '999px',
  background: 'var(--background-basic-color-2, #f7f9fc)',
  color: 'var(--text-hint-color, #8f9bb3)'
};

export default CatalogDemo;
