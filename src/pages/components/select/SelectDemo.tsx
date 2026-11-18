import { Autocomplete, Card, Select } from '@nebular-react/core';
import React, { useMemo } from 'react';

const groupedOptions = [
  {
    type: 'group' as const,
    label: 'Frontend',
    options: [
      { type: 'option' as const, label: 'React', value: 'react' },
      { type: 'option' as const, label: 'Vue', value: 'vue' },
      { type: 'option' as const, label: 'Angular', value: 'angular' }
    ]
  },
  {
    type: 'group' as const,
    label: 'Backend',
    options: [
      { type: 'option' as const, label: 'Node.js', value: 'node' },
      { type: 'option' as const, label: '.NET', value: 'dotnet' },
      { type: 'option' as const, label: 'Go', value: 'go' }
    ]
  }
];

export function SelectDemo() {
  const virtualizedOptions = useMemo(
    () =>
      Array.from({ length: 1000 }, (_, index) => ({
        type: 'option' as const,
        label: `Option ${index + 1}`,
        value: `option-${index + 1}`
      })),
    []
  );

  const autocompleteData = useMemo(
    () => Array.from({ length: 200 }, (_, index) => `Suggestion ${index + 1}`),
    []
  );

  return (
    <div className="row">
      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Searchable + clearable</Card.Header>
          <Card.Body>
            <Select
              options={['Light', 'Cosmic', 'Corporate', 'Dark']}
              placeholder="Choose a theme"
              searchable
              clearable
              allowDeselect
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Loading</Card.Header>
          <Card.Body>
            <Select
              options={[]}
              placeholder="Loading options..."
              loading
              nothingFoundMessage="Nothing found"
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Multiple + search</Card.Header>
          <Card.Body>
            <Select
              options={groupedOptions}
              multiple
              searchable
              clearable
              placeholder="Choose technologies"
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Virtualized (1.000 options)</Card.Header>
          <Card.Body>
            <Select
              options={virtualizedOptions}
              searchable
              virtualized
              virtualizedMaxHeight={280}
              placeholder="Search among 1.000 options"
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Autocomplete</Card.Header>
          <Card.Body>
            <Autocomplete
              data={autocompleteData}
              placeholder="Start typing..."
              activeFirst
              dropdownWidth={280}
            />
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
