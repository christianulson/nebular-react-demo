import { screen } from '@testing-library/react';
import React from 'react';

import { renderWithTheme } from '../../../test/render';
import { DatepickerDemo } from './Datepicker';

describe('DatepickerDemo', () => {
  it('renders the time zone slot and static presets', () => {
    renderWithTheme(<DatepickerDemo />);

    expect(screen.getByText('Datepicker with time zone slot')).toBeInTheDocument();
    expect(screen.getByText('Static and dynamic presets')).toBeInTheDocument();
    expect(screen.getByLabelText('Date with time zone picker')).toBeInTheDocument();
  });
});
