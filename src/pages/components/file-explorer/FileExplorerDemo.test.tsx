import { screen } from '@testing-library/react';
import React from 'react';

import { renderWithTheme } from '../../../test/render';
import { FileExplorerDemo } from './FileExplorerDemo';

describe('FileExplorerDemo', () => {
  it('renders the single and dual pane explorers with seeded entries', async () => {
    renderWithTheme(<FileExplorerDemo />);

    expect(screen.getByText('File explorer')).toBeInTheDocument();
    expect(screen.getByText('Dual pane and permissions')).toBeInTheDocument();

    expect((await screen.findAllByText('Documents')).length).toBeGreaterThan(0);
    expect((await screen.findAllByText('README.txt')).length).toBeGreaterThan(0);

    expect(screen.getByRole('listbox', { name: 'Demo file explorer' })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Demo dual-pane file explorer' })).toBeInTheDocument();
  });
});
