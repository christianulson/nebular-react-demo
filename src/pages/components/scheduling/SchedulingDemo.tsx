import {
  AvailabilityEditor,
  Card,
  RecurrenceEditor,
  Scheduler,
  TimeSlotPicker
} from '@nebular-react/core';
import type {
  AvailabilitySchedule,
  SchedulerEvent,
  SchedulerRecurrence,
  TimeSlot
} from '@nebular-react/core';
import React, { useState } from 'react';

const slots: readonly TimeSlot[] = [
  { id: 'a', start: '2026-11-30T12:00:00Z', end: '2026-11-30T12:30:00Z' },
  { id: 'b', start: '2026-11-30T13:00:00Z', end: '2026-11-30T13:30:00Z', disabled: true },
  { id: 'c', start: '2026-12-01T18:00:00Z', end: '2026-12-01T18:45:00Z' }
];

const availability: AvailabilitySchedule = {
  timeZone: 'America/Sao_Paulo',
  week: {
    monday: [
      { start: '09:00', end: '12:00' },
      { start: '13:00', end: '18:00' }
    ],
    friday: [{ start: '09:00', end: '16:00' }]
  },
  overrides: [{ date: '2026-12-25', intervals: [] }]
};

const schedulerBase = new Date();
schedulerBase.setHours(10, 0, 0, 0);

const schedulerEvents: SchedulerEvent<Date>[] = [
  {
    id: 'design',
    title: 'Design review',
    start: new Date(schedulerBase),
    end: new Date(schedulerBase.getTime() + 60 * 60 * 1000)
  },
  {
    id: 'api',
    title: 'API review',
    start: new Date(schedulerBase.getTime() + 30 * 60 * 1000),
    end: new Date(schedulerBase.getTime() + 90 * 60 * 1000)
  },
  {
    id: 'standup',
    title: 'Daily standup',
    start: new Date(schedulerBase.getTime() + 4 * 60 * 60 * 1000),
    end: new Date(schedulerBase.getTime() + 4.5 * 60 * 60 * 1000)
  }
];

export function SchedulingDemo() {
  const [recurrence, setRecurrence] = useState<SchedulerRecurrence | null>({
    frequency: 'weekly',
    count: 4
  });
  const [slot, setSlot] = useState<TimeSlot>();
  const [schedule, setSchedule] = useState(availability);
  const [issues, setIssues] = useState(0);
  const [conflicts, setConflicts] = useState(0);

  return (
    <div className="row">
      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>RecurrenceEditor</Card.Header>
          <Card.Body>
            <RecurrenceEditor
              value={recurrence}
              onChange={setRecurrence}
              start={new Date('2027-03-10T15:00:00Z')}
              timeZone="America/New_York"
              locale="en-US"
              labels={{ legend: 'Repeating team meeting' }}
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6">
        <Card>
          <Card.Header>TimeSlotPicker</Card.Header>
          <Card.Body>
            <TimeSlotPicker
              slots={slots}
              value={slot?.id ?? null}
              onChange={setSlot}
              defaultTimeZone="America/Sao_Paulo"
              timeZones={['UTC', 'America/Sao_Paulo', 'Europe/Lisbon']}
              locale="pt-BR"
            />
            <p className="mt-2 mb-0">{slot ? `Selected slot: ${slot.id}` : 'No slot selected'}</p>
          </Card.Body>
        </Card>
      </div>

      <div className="col-12">
        <Card>
          <Card.Header>AvailabilityEditor</Card.Header>
          <Card.Body>
            <AvailabilityEditor
              value={schedule}
              onChange={(value, nextIssues) => {
                setSchedule(value);
                setIssues(nextIssues.length);
              }}
              timeZones={['UTC', 'America/Sao_Paulo', 'Europe/Lisbon']}
              locale="pt-BR"
            />
            <p className="mt-2 mb-0">Validation issues: {issues}</p>
          </Card.Body>
        </Card>
      </div>
      <div className="col-12">
        <Card>
          <Card.Header>Scheduler — conflict detection</Card.Header>
          <Card.Body>
            <p style={{ marginTop: 0 }}>
              Overlapping events are outlined and badged without blocking edits. The status below
              reports the conflicting pairs.
            </p>
            <Scheduler
              events={schedulerEvents}
              defaultView="week"
              conflictDetection
              editable
              onConflictsChange={(next) => setConflicts(next.length)}
              ariaLabel="Schedule with conflict detection"
            />
            <p role="status" style={{ margin: '0.75rem 0 0', fontSize: '0.82rem' }}>
              {conflicts === 0
                ? 'No overlapping events.'
                : `${conflicts} conflicting pair(s) highlighted.`}{' '}
              Edits still emit <code>onEventChange</code>.
            </p>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
