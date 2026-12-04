import { Calendar, CalendarRange, DateRange } from '@nebular-react/core';
import { useDateFns } from '@nebular-react/hooks';
import React, { useState } from 'react';
import { DayCell } from './day-cell/DayCell';
import useStyles from './Calendar.styles';

export function CalendarDemo() {
  const [date, setDate] = useState<Date>();
  const [range, setRange] = useState<DateRange<Date>>();
  const [date2, setDate2] = useState<Date>();
  const [businessDate, setBusinessDate] = useState<Date>(new Date(2024, 0, 17));
  const { classes, cx } = useStyles();

  const { format } = useDateFns<Date>();

  return (
    <div className={cx(classes.root)}>
      <div className="calendar-container">
        <span className="subtitle">Selected date: {format(date, 'MMM D, YYYY')}</span>
        <Calendar
          date={date}
          boundingMonth
          showWeekNumber
          onDateChange={(value) => setDate(value)}
        />
      </div>

      <div className="calendar-container">
        <span className="subtitle">
          Selected range: {format(range?.start, 'MMM D, YYYY')} -{' '}
          {format(range?.end, 'MMM D, YYYY')}
        </span>
        <CalendarRange range={range} onRangeChange={(value) => setRange(value)} />
      </div>

      <div className="calendar-container">
        <span className="subtitle">Selected date: {format(date2, 'MMM D, YYYY')}</span>
        <Calendar<Date>
          date={date2}
          dayCellComponent={DayCell}
          onDateChange={(value) => setDate2(value)}
        />
      </div>

      <div className="calendar-container">
        <span className="subtitle">
          Business days: Monday to Friday. Holidays: 2024-01-01 and 2024-01-15.
        </span>
        <Calendar<Date>
          date={businessDate}
          visibleDate={new Date(2024, 0, 10)}
          businessDays={[1, 2, 3, 4, 5]}
          holidays={['2024-01-01', new Date(2024, 0, 15)]}
          isBusinessDay={(value) => value.getDay() !== 0 && value.getDay() !== 6}
          onDateChange={(value) => setBusinessDate(value)}
        />
      </div>
    </div>
  );
}
