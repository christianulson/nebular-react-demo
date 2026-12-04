import { fireEvent, screen } from '@testing-library/react';
import React from 'react';

import { renderWithTheme } from '../../../test/render';
import { HooksDemo } from './HooksDemo';

describe('HooksDemo', () => {
  it('moves the active item with the keyboard and toggles the focus trap', () => {
    renderWithTheme(<HooksDemo />);

    expect(screen.getByText('Hooks & utilities')).toBeInTheDocument();
    expect(screen.getByText('useBreakpoint')).toBeInTheDocument();
    expect(screen.getByText('useMeasure')).toBeInTheDocument();
    expect(screen.getByText('useListKeyManager')).toBeInTheDocument();
    expect(screen.getByText('useOverlayLayer')).toBeInTheDocument();
    expect(screen.getByTestId('active-hook-item')).toHaveTextContent('Dashboard');

    const listbox = screen.getByRole('listbox', { name: 'Hook key manager demo' });
    fireEvent.keyDown(listbox, { key: 'ArrowDown' });
    expect(screen.getByTestId('active-hook-item')).toHaveTextContent('Analytics');

    fireEvent.keyDown(listbox, { key: 'End' });
    expect(screen.getByTestId('active-hook-item')).toHaveTextContent('Billing');

    fireEvent.click(screen.getByRole('button', { name: 'Open focus trap' }));
    expect(screen.getByRole('dialog', { name: 'Focus trap demo' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close and restore focus' }));
    expect(screen.queryByRole('dialog', { name: 'Focus trap demo' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Open custom overlay' }));
    expect(screen.getByRole('dialog', { name: 'Custom overlay layer' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close custom overlay' }));
    expect(screen.queryByRole('dialog', { name: 'Custom overlay layer' })).not.toBeInTheDocument();
  });
});
