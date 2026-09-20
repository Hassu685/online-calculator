'use client';

import CalculatorForm from '../CalculatorForm';
import CalculatorInput from '../CalculatorInput';
import { SegmentedControl } from '../FormControls';
import { ResultNotes, ResultSteps, ResultValue } from '../CalculatorResult';
import useCalculatorForm from './useCalculatorForm';
import { PERCENTAGE_MODES, calculatePercentage } from '@/lib/calculators/percentage';

const FIELDS = {
  of: { a: { label: 'Percentage', suffix: '%', hint: 'The X in “X% of Y”' }, b: { label: 'Number', hint: 'The Y in “X% of Y”' }, title: 'What is X% of Y?' },
  whatPercent: { a: { label: 'Value (X)' }, b: { label: 'Total (Y)' }, title: 'X is what percentage of Y?' },
  change: { a: { label: 'Starting value' }, b: { label: 'New value' }, title: 'Percentage increase or decrease' },
  increase: { a: { label: 'Percentage increase', suffix: '%' }, b: { label: 'Number' }, title: 'Increase a number by a percentage' },
  decrease: { a: { label: 'Percentage decrease', suffix: '%' }, b: { label: 'Number' }, title: 'Decrease a number by a percentage' },
};

const INITIAL = { mode: 'of', a: '', b: '' };

export default function PercentageCalculator() {
  const form = useCalculatorForm({
    initialValues: INITIAL,
    calculate: (v) => calculatePercentage(v.mode, v),
  });
  const { values, errors, setValue } = form;
  const fields = FIELDS[values.mode];

  return (
    <CalculatorForm
      form={form}
      title="Enter your numbers"
      renderResult={(r) => (
        <>
          <ResultValue label={r.headline} value={r.display} />
          <ResultSteps steps={r.steps} />
          <ResultNotes notes={r.notes} />
        </>
      )}
    >
      <SegmentedControl
        legend="Calculation type"
        name="percentage-mode"
        value={values.mode}
        onChange={(mode) => setValue('mode', mode, { clearResult: true })}
        options={PERCENTAGE_MODES.map((m) => ({ value: m.id, label: m.label }))}
      />
      <p className="form__question">{fields.title}</p>
      <div className="form__row">
        <CalculatorInput
          id="pct-a"
          label={fields.a.label}
          value={values.a}
          onChange={(v) => setValue('a', v)}
          error={errors.a}
          hint={fields.a.hint}
          suffix={fields.a.suffix}
          placeholder="0"
        />
        <CalculatorInput
          id="pct-b"
          label={fields.b.label}
          value={values.b}
          onChange={(v) => setValue('b', v)}
          error={errors.b}
          hint={fields.b.hint}
          placeholder="0"
        />
      </div>
    </CalculatorForm>
  );
}
