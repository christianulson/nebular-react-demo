import {
  Card,
  CheckboxGroup,
  ColorPicker,
  CurrencyInput,
  Dropzone,
  FileInput,
  FormControl,
  Input,
  InputGroup,
  MaskedInput,
  NumberInput,
  PasswordInput,
  PinInput,
  RangeSlider,
  Rating,
  SegmentedControl,
  Slider,
  Textarea
} from '@nebular-react/core';
import React from 'react';

export function AdvancedFormsDemo() {
  return (
    <div className="row">
      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Form controls</Card.Header>
          <Card.Body>
            <FormControl label="E-mail" description="Used for sign in" required htmlFor="email">
              <Input id="email" type="email" placeholder="you@example.com" />
            </FormControl>
            <FormControl label="Password" htmlFor="password">
              <PasswordInput id="password" aria-label="Password" />
            </FormControl>
            <FormControl label="Notes" htmlFor="notes">
              <Textarea id="notes" aria-label="Notes" autosize minRows={3} />
            </FormControl>
            <FormControl label="Quantity" htmlFor="quantity">
              <NumberInput id="quantity" aria-label="Quantity" min={0} max={100} />
            </FormControl>
            <FormControl label="Website" htmlFor="website">
              <InputGroup before="https://">
                <Input id="website" aria-label="Website" placeholder="your-site.com" />
              </InputGroup>
            </FormControl>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Masks and selections</Card.Header>
          <Card.Body>
            <FormControl label="CPF" htmlFor="cpf">
              <MaskedInput id="cpf" mask="999.999.999-99" aria-label="CPF" />
            </FormControl>
            <FormControl label="Amount" htmlFor="amount">
              <CurrencyInput
                id="amount"
                currency="BRL"
                locale="pt-BR"
                defaultValue={1234.5}
                aria-label="Amount"
              />
            </FormControl>
            <FormControl label="Verification code">
              <PinInput length={6} oneTimeCode ariaLabel="Verification code" />
            </FormControl>
            <CheckboxGroup
              label="Permissions"
              defaultValue={['read']}
              data={[
                { label: 'Read', value: 'read' },
                { label: 'Write', value: 'write' },
                { label: 'Delete', value: 'delete' }
              ]}
            />
            <SegmentedControl
              data={['List', 'Grid', 'Board']}
              defaultValue="List"
              ariaLabel="View mode"
            />
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-12 col-lg-6 col-xxxl-4">
        <Card>
          <Card.Header>Values and files</Card.Header>
          <Card.Body>
            <Rating aria-label="Rating" defaultValue={3} />
            <Slider label="Opacity" defaultValue={40} />
            <RangeSlider label="Price range" defaultValue={[20, 80]} />
            <ColorPicker label="Accent" defaultValue="#3366ff" />
            <FileInput accept="image/*" buttonLabel="Choose image" clearable />
            <Dropzone accept="image/*" onDrop={() => undefined} ariaLabel="Drop images here">
              <span>Drop images here or click to browse</span>
            </Dropzone>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
