import { screen } from '@testing-library/react';
import React from 'react';

import { renderWithTheme } from '../../../test/render';
import { ChatDemo } from './Chat';

describe('ChatDemo', () => {
  it('renders the attachment composer and existing attachment', async () => {
    renderWithTheme(<ChatDemo />);

    expect(screen.getByText('Attachments with progress and cancel')).toBeInTheDocument();
    expect(screen.getByText('Presence and message actions')).toBeInTheDocument();
    expect(screen.getByText('Here is the contract for review.')).toBeInTheDocument();
    expect(await screen.findByText('contract.pdf')).toBeInTheDocument();
  });
});
