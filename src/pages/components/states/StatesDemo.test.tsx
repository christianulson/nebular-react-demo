import { fireEvent, screen } from '@testing-library/react';
import React from 'react';

import { renderWithTheme } from '../../../test/render';
import { StatesDemo } from './StatesDemo';

describe('StatesDemo', () => {
  it('switches between loading, error, empty and success states', () => {
    renderWithTheme(<StatesDemo />);

    expect(screen.getByText('States & feedback')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'error' }));
    expect(screen.getByText('Could not load dashboard')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(screen.getByText('Loading the dashboard data…')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'empty' }));
    expect(screen.getByText('Nothing here yet')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'success' }));
    expect(screen.getByText('Dashboard ready')).toBeInTheDocument();
  });

  it('renders permission, disabled and long-content examples', () => {
    renderWithTheme(<StatesDemo />);

    expect(screen.getByText('Access denied')).toBeInTheDocument();
    expect(screen.getByText('Disabled controls')).toBeInTheDocument();
    expect(screen.getByLabelText('Read-only identifier')).toBeDisabled();
    expect(screen.getByText('Long content')).toBeInTheDocument();
  });
});
