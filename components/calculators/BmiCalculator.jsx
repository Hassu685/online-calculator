'use client';

import CalculatorForm from '../CalculatorForm';
import CalculatorInput from '../CalculatorInput';
import { SegmentedControl } from '../FormControls';
import { ResultNotes, ResultRows, ResultValue } from '../CalculatorResult';
import useCalculatorForm from './useCalculatorForm';
import { calculateBmi } from '@/lib/calculators/bmi';
import { formatNumber } from '@/lib/format';

const INITIAL = { heightUnit: 'cm', weightUnit: 'kg', heightCm: '', heightFt: '', heightIn: '', weight: '' };

const SEGMENTS = [
  { label: 'Under', width: 14 },
  { label: 'Healthy', width: 26 },
  { label: 'Over', width: 20 },
  { label: 'Obese', width: 40 },
];

export default function BmiCalculator() {
  const form = useCalculatorForm({ initialValues: INITIAL, calculate: calculateBmi });
  const { values, errors, setValue } = form;

  return (
    <CalculatorForm
      form={form}
      title="Enter your height and weight"
      emptyText="Enter your height and weight, then select Calculate to see your BMI."
      renderResult={(r) => (
        <>
          <ResultValue label="Your BMI" value={formatNumber(r.bmi, { maxDecimals: 1, minDecimals: 1 })} sub={r.category.label} />
          <div className="bmi-scale" role="img" aria-label={`BMI scale from 15 to 40. Your BMI of ${r.bmi} is in the ${r.category.label} range.`}>
            <div className="bmi-scale__bar">
              {SEGMENTS.map((s, i) => (
                <span key={s.label} className={`bmi-scale__seg bmi-scale__seg--${i + 1}`} style={{ width: `${s.width}%` }} />
              ))}
              <span className="bmi-scale__marker" style={{ left: `${r.markerPercent}%` }} />
            </div>
            <div className="bmi-scale__labels" aria-hidden="true">
              {SEGMENTS.map((s) => (
                <span key={s.label} style={{ width: `${s.width}%` }}>{s.label}</span>
              ))}
            </div>
          </div>
          <p className="result__text">{r.explanation}</p>
          <ResultRows
            rows={[
              { label: 'Healthy weight range for your height', value: r.healthyRange.text },
              { label: 'Adult range', value: r.category.range },
            ]}
          />
          <ResultNotes notes={['For information only. This is not a medical diagnosis or professional medical advice.']} />
        </>
      )}
    >
      <SegmentedControl
        legend="Height unit"
        name="bmi-height-unit"
        value={values.heightUnit}
        onChange={(v) => setValue('heightUnit', v, { clearResult: true })}
        options={[{ value: 'cm', label: 'Centimetres' }, { value: 'ftin', label: 'Feet & inches' }]}
      />
      {values.heightUnit === 'cm' ? (
        <CalculatorInput id="bmi-cm" label="Height" suffix="cm" value={values.heightCm} onChange={(v) => setValue('heightCm', v)} error={errors.heightCm} placeholder="175" />
      ) : (
        <div className="form__row">
          <CalculatorInput id="bmi-ft" label="Height (feet)" suffix="ft" inputMode="numeric" value={values.heightFt} onChange={(v) => setValue('heightFt', v)} error={errors.heightFt} placeholder="5" />
          <CalculatorInput id="bmi-in" label="Height (inches)" suffix="in" optional value={values.heightIn} onChange={(v) => setValue('heightIn', v)} error={errors.heightIn} placeholder="9" />
        </div>
      )}
      <SegmentedControl
        legend="Weight unit"
        name="bmi-weight-unit"
        value={values.weightUnit}
        onChange={(v) => setValue('weightUnit', v, { clearResult: true })}
        options={[{ value: 'kg', label: 'Kilograms' }, { value: 'lb', label: 'Pounds' }]}
      />
      <CalculatorInput id="bmi-weight" label="Weight" suffix={values.weightUnit} value={values.weight} onChange={(v) => setValue('weight', v)} error={errors.weight} placeholder={values.weightUnit === 'kg' ? '70' : '154'} />
    </CalculatorForm>
  );
}
