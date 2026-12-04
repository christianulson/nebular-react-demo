import { screen } from '@testing-library/react';
import React from 'react';

import { renderWithTheme } from '../../../test/render';
import { ToastrDemo } from './Toastr';

describe('ToastrDemo', () => {
  it('renders the advanced toast actions', () => {
    renderWithTheme(<ToastrDemo />);

    expect(screen.getByText('Promises, actions and limits')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Promise (resolve)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Promise (reject)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Toast with actions' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pause on hover' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Burst (max visible)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dedupe key' })).toBeInTheDocument();
  });
});
