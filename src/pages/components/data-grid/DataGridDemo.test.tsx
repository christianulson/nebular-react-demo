import React from 'react';
import { screen } from '@testing-library/react';
import { DataGridDemo } from './DataGridDemo';
import { renderWithTheme } from '../../../test/render';

describe('DataGridDemo', () => {
  it('renders the standard and virtualized grids', () => {
    renderWithTheme(<DataGridDemo />);

    expect(
      screen.getByText('DataGrid — sorting, filters, selection, resize and export')
    ).toBeInTheDocument();
    expect(screen.getByText('DataGrid — virtualized (500 rows)')).toBeInTheDocument();
    expect(screen.getByText('DataGrid - server-side editing')).toBeInTheDocument();
    expect(screen.getByText('DataGrid - views persisted through an adapter')).toBeInTheDocument();
    expect(screen.getByText('DataGrid - column state adapter')).toBeInTheDocument();
  });
});
