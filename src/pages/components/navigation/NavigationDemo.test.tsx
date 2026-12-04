import { fireEvent, screen, within } from '@testing-library/react';
import React from 'react';

import { renderWithTheme } from '../../../test/render';
import { NavigationDemo } from './NavigationDemo';

describe('NavigationDemo', () => {
  it('renders the application menu and status bars', () => {
    renderWithTheme(<NavigationDemo />);

    expect(screen.getByText('Menu, command & status bars')).toBeInTheDocument();
    expect(screen.getAllByRole('menubar').length).toBeGreaterThan(0);
    expect(screen.getByText('Command bar')).toBeInTheDocument();
    expect(screen.getByText('Compact command bar')).toBeInTheDocument();
    expect(screen.getByRole('toolbar', { name: 'Document actions' })).toBeInTheDocument();
    expect(screen.getByText('Last action: No command selected')).toBeInTheDocument();
    expect(screen.getAllByText('Last command: No command selected').length).toBeGreaterThan(0);
    expect(screen.getByRole('group', { name: 'Document status' })).toBeInTheDocument();
    expect(screen.getByLabelText('Connected status')).toBeInTheDocument();
  });

  it('updates the last action and live sync state', () => {
    renderWithTheme(<NavigationDemo />);

    const menu = screen.getAllByRole('menubar')[0];
    fireEvent.click(within(menu).getByRole('menuitem', { name: 'File' }));
    fireEvent.click(within(menu).getByRole('menuitem', { name: /New/ }));

    expect(screen.getByText('Last action: New document')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Finish sync' }));
    expect(screen.getByRole('button', { name: 'Start sync' })).toBeInTheDocument();
  });
});
