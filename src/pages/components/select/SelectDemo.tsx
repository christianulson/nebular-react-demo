import {
  Autocomplete,
  Card,
  Combobox,
  MultiSelect,
  NativeSelect,
  Select
} from '@nebular-react/core';
import React, { useMemo, useState } from 'react';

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
  const [country, setCountry] = useState<string | null>('br');
  const [fruits, setFruits] = useState<string[]>(['apple']);
  const [fruit, setFruit] = useState('Banana');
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

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Combobox</Card.Header>
          <Card.Body>
            <Combobox
              aria-label="Shipping country"
              value={country}
              onChange={setCountry}
              options={[
                { value: 'br', label: 'Brazil' },
                { value: 'ca', label: 'Canada' },
                { value: 'de', label: 'Germany' }
              ]}
              fullWidth
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>NativeSelect</Card.Header>
          <Card.Body>
            <NativeSelect
              label="Favorite fruit"
              description="Rendered with the browser native select element."
              placeholder="Pick one"
              data={['Apple', 'Banana', 'Orange']}
              value={fruit}
              onChange={setFruit}
              required
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>MultiSelect</Card.Header>
          <Card.Body>
            <MultiSelect
              data={[
                { label: 'Apple', value: 'apple' },
                { label: 'Banana', value: 'banana' },
                { label: 'Cherry', value: 'cherry' },
                { label: 'Grape', value: 'grape' },
                { label: 'Mango', value: 'mango', disabled: true }
              ]}
              label="Fruits"
              description="Pick as many fruits as you like"
              placeholder="Select fruits"
              searchable
              clearable
              maxValues={3}
              value={fruits}
              onChange={setFruits}
            />
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
