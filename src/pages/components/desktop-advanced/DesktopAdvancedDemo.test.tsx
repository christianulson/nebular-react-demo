import { screen } from '@testing-library/react';
import React from 'react';

import { renderWithTheme } from '../../../test/render';
import { DesktopAdvancedDemo } from './DesktopAdvancedDemo';

describe('DesktopAdvancedDemo', () => {
  it('renders desktop widgets, layout tools, surfaces and the sandboxed frame', async () => {
    renderWithTheme(<DesktopAdvancedDemo />);

    expect(screen.getAllByText('Desktop advanced').length).toBeGreaterThan(0);
    expect(screen.getByText(/Window breadcrumb/)).toBeInTheDocument();
    expect(screen.getByText('Desktop widgets')).toBeInTheDocument();
    expect(screen.getAllByText(/Layout templates/).length).toBeGreaterThan(0);
    expect(screen.getByText('Desktop surfaces')).toBeInTheDocument();
    expect(screen.getByText('Attention, snap assist and icon selection')).toBeInTheDocument();
    expect(screen.getByText('Sandboxed iframe apps')).toBeInTheDocument();

    expect(screen.getByTitle('Sandboxed demo app')).toBeInTheDocument();
    expect((await screen.findAllByText('Quick notes')).length).toBeGreaterThan(0);
    expect((await screen.findAllByText('Focus')).length).toBeGreaterThan(0);
  });
});
