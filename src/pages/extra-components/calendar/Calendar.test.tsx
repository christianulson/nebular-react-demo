import { screen } from '@testing-library/react';
import React from 'react';

import { renderWithTheme } from '../../../test/render';
import { CalendarDemo } from './Calendar';

describe('CalendarDemo', () => {
  it('renders the business days calendar', () => {
    renderWithTheme(<CalendarDemo />);

    expect(screen.getByText(/Business days: Monday to Friday\. Holidays:/)).toBeInTheDocument();
  });
});
