import { fireEvent, screen } from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';

import { renderWithTheme } from '../../../test/render';
import { CatalogDemo } from './CatalogDemo';

function renderCatalog() {
  return renderWithTheme(
    <MemoryRouter>
      <CatalogDemo />
    </MemoryRouter>
  );
}

describe('CatalogDemo', () => {
  it('lists every route and filters by search term', () => {
    renderCatalog();

    expect(screen.getAllByText('Component catalog').length).toBeGreaterThan(0);
    expect(screen.getByText('E-commerce dashboard')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Search demo routes'), {
      target: { value: 'gantt' }
    });

    expect(screen.getByText('Data views')).toBeInTheDocument();
    expect(screen.queryByText('E-commerce dashboard')).not.toBeInTheDocument();
  });

  it('filters by category and clears empty results', () => {
    renderCatalog();

    fireEvent.click(screen.getByRole('button', { name: /^Charts \(/ }));

    expect(screen.getByText('Nebular charts')).toBeInTheDocument();
    expect(screen.queryByText('E-commerce dashboard')).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Search demo routes'), {
      target: { value: 'does-not-exist' }
    });

    expect(screen.getByText('No routes found')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));

    expect(screen.getByText('E-commerce dashboard')).toBeInTheDocument();
  });
});
